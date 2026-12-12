"""Rank-based affine continuation vs explicit deterministic minimization."""
from itertools import product
from random import Random
from dataclasses import dataclass

def dot(a,b,q):
    return sum(x*y for x,y in zip(a,b)) % q

class Escape(ValueError): pass

class Basis:
    def __init__(self,q):
        self.q=q; self.rows={}
    def reduce(self,row,rhs=0):
        q=self.q; row=list(row)
        for p,(v,t) in sorted(self.rows.items()):
            k=row[p]
            if k:
                row=[(x-k*y)%q for x,y in zip(row,v)]; rhs=(rhs-k*t)%q
        return tuple(row),rhs
    def add(self,row,rhs=0):
        v,t=self.reduce(row,rhs)
        if not any(v):
            if t: raise ValueError('inconsistent affine domain')
            return False
        p=next(i for i,x in enumerate(v) if x)
        inv=pow(v[p],-1,self.q)
        self.rows[p]=(tuple(x*inv%self.q for x in v),t*inv%self.q)
        return True

def pull(row,M,q):
    return tuple(sum(a*b for a,b in zip(row,col))%q for col in zip(*M))

def run_action(x,action,q):
    M,t=action
    return tuple((dot(row,x,q)+c)%q for row,c in zip(M,t))

def symbolic(q,domain,observations,actions):
    b=Basis(q); masks=[]
    for u,v in domain: b.add(u,v)
    for M,t in actions:
        for u,v in domain:
            row,residual=b.reduce(pull(u,M,q),(v-dot(u,t,q))%q)
            if any(row) or residual: raise Escape('action leaves declared domain')
    def retain(v):
        if any(b.reduce(v)[0]):
            b.add(v); masks.append(v)
    for u in observations: retain(u)
    i=0
    while i<len(masks):
        for M,_ in actions: retain(pull(masks[i],M,q))
        i+=1
    # Separate symbolic elimination with tags. A pivot equation stores
    # row*x = constant+coefficients*label; no label values are enumerated.
    n=len(observations[0]) if observations else (len(domain[0][0]) if domain else (len(actions[0][1]) if actions else 0))
    d=len(masks); tagged={}
    def reduce_tag(v,r):
        v=list(v); r=list(r)
        for p,(w,t) in sorted(tagged.items()):
            k=v[p]
            if k:
                v=[(u-k*y)%q for u,y in zip(v,w)]
                r=[(u-k*y)%q for u,y in zip(r,t)]
        return v,r
    def insert(v,r):
        v,r=reduce_tag(v,r)
        if not any(v): return
        p=next(i for i,x in enumerate(v) if x)
        h=pow(v[p],-1,q)
        tagged[p]=([h*x%q for x in v],[h*x%q for x in r])
    zeros=(0,)*d
    for row,rhs in domain: insert(row,(rhs,)+zeros)
    for j,row in enumerate(masks):
        insert(row,(0,)+tuple(int(j==k) for k in range(d)))
    def expr(row,offset=0):
        assert len(row)==n
        v,r=reduce_tag(row,(0,)+zeros)
        assert not any(v)
        return ((offset-r[0])%q,)+tuple(-x%q for x in r[1:])
    updates=tuple(tuple(expr(pull(row,M,q),dot(row,t,q)) for row in masks) for M,t in actions)
    return Root(q,tuple(masks),tuple(expr(u) for u in observations),updates)

@dataclass(frozen=True)
class Root:
    q:int
    masks:tuple
    outputs:tuple
    updates:tuple
    def encode(self,x):
        return tuple(dot(row,x,self.q) for row in self.masks)
    def evaluate(self,z,exprs):
        return tuple((c+dot(row,z,self.q))%self.q for c,*row in exprs)
    def response(self,z):
        return self.evaluate(z,self.outputs)
    def advance(self,z,j):
        return self.evaluate(z,self.updates[j])

def explicit(native,outputs,transitions):
    def number(values):
        m={}
        return tuple(m.setdefault(x,len(m)) for x in values)
    classes=number(outputs)
    while True:
        nxt=number((classes[i],tuple(classes[t[i]] if t[i]>=0 else -1 for t in transitions))
                   for i in range(len(native)))
        if nxt==classes: return classes
        classes=nxt

def compare(q,native,obs,domain,actions):
    index={x:i for i,x in enumerate(native)}
    out=[tuple(dot(u,x,q) for u in obs) for x in native]
    tt=[tuple(index[run_action(x,a,q)] for x in native) for a in actions]
    labels=explicit(native,out,tt)
    root=symbolic(q,domain,obs,actions)
    packed=[root.encode(x) for x in native]
    assert len(set(labels))==len(set(packed))==len(set(zip(labels,packed)))==q**len(root.masks)
    for i,z in enumerate(packed):
        assert root.response(z)==out[i]
        assert all(root.advance(z,j)==packed[t[i]] for j,t in enumerate(tt))
    # Verify the concrete reduced lookup tables exist, not only equal counts.
    for i in range(len(native)):
        for j in range(i):
            if packed[i]==packed[j]:
                assert out[i]==out[j]
                assert all(packed[t[i]]==packed[t[j]] for t in tt)

def exhaustive(q):
    X=list(product(range(q),repeat=2))
    zero=(0,0); all_rows=[u for u in X if u!=zero]
    lines=[u for u in all_rows if next(a for a in u if a)==1]
    domains=[((),X)]
    domains += [(((u,b),),[x for x in X if dot(u,x,q)==b])
                for u,b in product(lines,range(q))]
    domains += [((((1,0),x[0]),((0,1),x[1])),[x]) for x in X]
    assert len(set(tuple(xs) for _,xs in domains))==1+q*(q+1)+q*q
    obs=[()]+[(u,) for u in X]+[((1,0),(0,1))]
    valid=escape=menus=0; rng=Random(20261212)
    for eqs,xs in domains:
        allowed=[]
        for a,b,t in product(X,repeat=3):
            action=((a,b),t)
            if any(run_action(x,action,q) not in xs for x in xs):
                try: symbolic(q,eqs,[(1,0)],[action])
                except Escape: escape+=1
                else: raise AssertionError('accepted an escaping action')
                continue
            allowed.append(action)
            for os in obs: compare(q,xs,os,eqs,[action]); valid+=1
        for _ in range(100):
            aa=rng.choices(allowed,k=2); os=rng.sample(X,k=rng.randrange(4))
            compare(q,xs,os,eqs,aa); menus+=1
    print(f'GF({q}): {valid} exhaustive domain/action/observable cases, {escape} exhaustive escape refusals, {menus} seeded two-action menus')

def examples():
    # Same observable modulo-3 counter in two encodings; 11 is unused.
    code=((0,0),(1,0),(0,1))
    for s,x in enumerate(code):
        assert run_action(x,(((1,1),(1,0)),(1,0)),2)==code[(s+1)%3]
    assert run_action((1,1),(((1,1),(1,0)),(1,0)),2)==(1,1)
    assert symbolic(3,(),[(1,)],[(((1,),),(1,))]).masks==((1,),)
    # Nonaffine partial update: availability itself forces an extra class.
    xs=[x for x in product(range(3),repeat=2) if x!=(2,2)]; index={x:i for i,x in enumerate(xs)}
    t=[index.get((a,(b+1)%3),-1) for a,b in xs]
    cls=explicit(xs,[a for a,b in xs],[t])
    assert len(set(cls))==4
    assert cls[index[(2,0)]]!=cls[index[(2,1)]]
    assert cls[index[(1,0)]]==cls[index[(1,2)]]
    print('Matched modulo-3 counter: 3 live classes, 2 fixed binary bits, one trit.')
    print('Guarded 8-world ternary fixture: 3 current-output classes, 4 continuing classes.')
    n=8; powers=[3**i for i in range(n)]; packed={}; step_checks=0
    for s in product(range(3),repeat=n):
        i=sum(x*p for x,p in zip(s,powers)); packed[i]=s
    assert len(packed)==6561 and max(packed).bit_length()==13
    for i,s in packed.items():
        for j,p in enumerate(powers):
            expected=s[:j]+((s[j]+1)%3,)+s[j+1:]
            assert packed[i+(1 if i//p%3<2 else -2)*p]==expected
            step_checks+=1
    print(f'Eight independently readable modulo-3 counters: 6561 classes, 13 packed bits, 16 separately allocated bits ({step_checks} exact packed update checks).')
    for q,r in ((2,3),(3,2)):
        for f in product(range(r),repeat=q):
            preserves_addition=all(f[(a+b)%q]==(f[a]+f[b])%r for a,b in product(range(q),repeat=2))
            assert preserves_addition==(all(v==0 for v in f))
    print('All maps of a bit into a trit and vice versa checked: only zero is additive.')

if __name__=='__main__':
    exhaustive(2); exhaustive(3); examples()
