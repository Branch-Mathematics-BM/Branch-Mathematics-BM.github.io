"""Exact receiver-verdict experiments on a finite, declared candidate menu."""
from functools import lru_cache
from itertools import product
from math import inf
from random import Random

def solve(rows, labels, costs, permitted=None):
    # rows are model-indexed vectors of noiseless named probe outcomes.
    n=len(rows); full=(1<<n)-1
    if n==0 or n!=len(labels) or any(len(r)!=len(costs) for r in rows):
        raise ValueError('invalid experiment table')
    qs=tuple(range(len(costs)) if permitted is None else permitted)
    if any(not 0<=q<len(costs) or costs[q]<=0 for q in qs):
        raise ValueError('probe costs must be positive')
    bylabel={}; masks={}
    for i,label in enumerate(labels): bylabel[label]=bylabel.get(label,0)|(1<<i)
    for q in qs:
        groups={}
        for i,row in enumerate(rows): groups[row[q]]=groups.get(row[q],0)|(1<<i)
        masks[q]=groups
    @lru_cache(None)
    def plan(state):
        outcomes=[g for g,z in bylabel.items() if state&z]
        if len(outcomes)<=1: return 0,None
        best=(inf,None)
        for q in qs:
            sub=[s for z in masks[q].values() if (s:=state&z)]
            if len(sub)<=1: continue
            price=costs[q]+max(plan(s)[0] for s in sub)
            if price<best[0]: best=(price,q)
        return best
    def certificate(state):
        price,q=plan(state)
        if q is None:
            labs={labels[i] for i in range(n) if state>>i&1}
            if len(labs)==1: return ('verdict',next(iter(labs)))
            for i in range(n):
                if state>>i&1:
                    for j in range(i+1,n):
                        if state>>j&1 and labels[i]!=labels[j] and all(rows[i][k]==rows[j][k] for k in qs):
                            return ('indistinguishable',i,j)
            raise AssertionError('unavailable experiment without a conflicting signature')
        return ('probe',q,{o:certificate(s) for o,z in masks[q].items() if (s:=state&z)})
    return full,plan,certificate

def run(tree,row):
    while tree[0]=='probe':
        tree=tree[2].get(row[tree[1]],('out-of-menu',))
    return tree

def truth(i): return tuple(i>>j&1 for j in range(4))
def affine(i): return i.bit_count()%2==0

def exhaustive():
    rows=[truth(i) for i in range(16)]; labels=[affine(i) for i in range(16)]
    _,plan,_=solve(rows,labels,[1]*4)
    _,identify,_=solve(rows,list(range(16)),[1]*4)
    # Independent budget feasibility consumes named probes explicitly.
    # It enumerates outcomes as lists, not masks of prebuilt transitions.
    @lru_cache(None)
    def feasible(laws,remaining,depth):
        if all(affine(i)==affine(laws[0]) for i in laws):return True
        if not depth:return False
        for q in remaining:
            rest=tuple(j for j in remaining if j!=q)
            sub=[[i for i in laws if truth(i)[q]==o] for o in (0,1)]
            if all(not z or feasible(tuple(z),rest,depth-1) for z in sub):return True
        return False
    # Independently precompute tests' signatures; pair separation is
    # necessary and sufficient for a fixed set of observations.
    valid=[]
    for m in range(16):
        conflict=tuple(sum(1<<j for j in range(16) if (j&m)==(i&m) and labels[i]!=labels[j])
                       for i in range(16))
        valid.append((m.bit_count(),m,conflict))
    valid.sort()
    strict=0; saves_identity=0
    for s in range(1,1<<16):
        I=tuple(i for i in range(16) if s>>i&1)
        b,q=plan(s); z=identify(s)[0]
        assert feasible(I,(0,1,2,3),b)
        assert b==0 or not feasible(I,(0,1,2,3),b-1)
        fixed=next(k for k,m,conflict in valid if not any(conflict[i]&s for i in I))
        assert b<=fixed and b<=z
        strict+=b<fixed; saves_identity+=b<z
    print('Exhaustive nonempty menus of 2-input Boolean laws: 65535')
    print('Menus where adaptivity beats best fixed probe set:',strict)
    print('Menus where class certification beats full adaptive identification:',saves_identity)

def weighted():
    rng=Random(20261213)
    for _ in range(500):
        n=rng.randrange(2,8); k=rng.randrange(1,5)
        rows=[tuple(rng.randrange(3) for _ in range(k)) for _ in range(n)]
        label=[rng.randrange(3) for _ in range(n)]
        cost=[rng.randrange(1,5) for _ in range(k)]
        allow=tuple(j for j in range(k) if rng.randrange(4))
        s,p,c=solve(rows,label,cost,allow)
        def brute(I,Q,b):
            if len({label[i] for i in I})==1:return True
            for j in Q:
                if cost[j]>b:continue
                gg=[tuple(i for i in I if rows[i][j]==v) for v in range(3)]
                if all(not g or brute(g,tuple(a for a in Q if a!=j),b-cost[j]) for g in gg):
                    return True
            return False
        budget=p(s)[0]
        if budget==inf:
            kind,i,j=c(s);assert kind=='indistinguishable'
            assert label[i]!=label[j] and all(rows[i][q]==rows[j][q] for q in allow)
            assert not brute(tuple(range(n)),allow,sum(cost[j] for j in allow))
        else:
            assert brute(tuple(range(n)),allow,budget)
            assert not budget or not brute(tuple(range(n)),allow,budget-1)
            tree=c(s);assert all(run(tree,row)==('verdict',g) for row,g in zip(rows,label))
    print('Seeded unequal-cost / missing-probe / ternary-output cases: 500')

def fixture():
    menu=[0,2,3,5,8]; rows=[truth(i) for i in menu]; lab=[affine(i) for i in menu]
    s,p,c=solve(rows,lab,[1]*4);tree=c(s)
    assert p(s)[0]==2
    assert solve([truth(i) for i in range(16)],[affine(i) for i in range(16)],[1]*4)[1](65535)[0]==4
    assert solve(rows,list(range(len(menu))),[1]*4)[1](s)[0]==3
    assert min(m.bit_count() for m in range(16) if all((i&m)!=(j&m) or affine(i)==affine(j) for i in menu for j in menu))==3
    assert solve(rows,lab,[1]*4,(1,))[2](s)[0]=='indistinguishable'
    assert all(run(tree,truth(i))==('verdict',affine(i)) for i in menu)
    outsiders=[i for i in range(16) if i not in menu]
    wrong=[i for i in outsiders if run(tree,truth(i)) not in (('out-of-menu',),('verdict',affine(i)))]
    assert 1 in wrong
    I=(0,1,2,3)
    def receiver_width(f):
        out=[x>>1 for x in I]
        trans=[(truth(f)[x]<<1)|(x&1) for x in I]
        while True:
            g={}; new=[g.setdefault((a,out[b]),len(g)) for a,b in zip(out,trans)]
            if new==out:return len(g)
            out=new
    widest={i:receiver_width(i) for i in menu+[1]}
    print('Five-law policy:',tree)
    print('Out-of-menu truth tables mislabeled by the same policy:',wrong)
    print('Actual minimum continuing widths for menu and hidden law 1:',widest)
    sw,pw,cw=solve(rows,[widest[i] for i in menu],[1]*4)
    assert all(run(cw(sw),truth(i))==('verdict',widest[i]) for i in menu)
    print('Probe cost for exact continuing-width verdict on the five-law menu:',pw(sw)[0])

if __name__=='__main__': exhaustive(); weighted(); fixture()
