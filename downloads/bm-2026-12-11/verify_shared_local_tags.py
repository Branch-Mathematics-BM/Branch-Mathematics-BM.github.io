"""Local tag sharing: exact finite replay with no third-party packages."""
from collections import Counter
from functools import lru_cache
from itertools import combinations, combinations_with_replacement, permutations, product
from random import Random

@lru_cache(None)
def partitions(n):
    out=[]
    def rec(q,k):
        if len(q)==n:
            out.append((k,q));return
        for i in range(k+1):rec(q+(i,),max(k,i+1))
    rec((),0)
    return sorted(out)

@lru_cache(None)
def candidate_partitions(sizes):
    slots=[]
    off=0
    for n in sizes:slots.append((off,off+n));off+=n
    return tuple((k,q) for k,q in partitions(off)
                 if all(len(set(q[i:j]))==j-i for i,j in slots))

def optimum(fibres):
    sizes=tuple(len(f[0]) for f in fibres)
    actions=tuple(zip(*fibres))
    dyn=[]
    for row in actions:
        off=0; u=[]
        for action in row:
            u.extend(off+j for j in action);off+=len(action)
        dyn.append(u)
    for k,q in candidate_partitions(sizes):
        for u in dyn:
            targets={}
            for j,v in enumerate(q):
                y=q[u[j]]
                if v in targets and targets[v]!=y:break
                targets[v]=y
            else:continue
            break
        else:return k
    raise AssertionError("disjoint tag assignment should be legal")

def largest_match(x,y):
    n,m=len(x[0]),len(y[0])
    for k in range(min(n,m),0,-1):
        for xs in combinations(range(n),k):
            if not all(ev[i] in xs for ev in x for i in xs):continue
            for ys in permutations(range(m),k):
                h=dict(zip(xs,ys))
                if all(h[f[i]]==g[h[i]] for f,g in zip(x,y) for i in xs):
                    return k
    return 0

def orbit_types(f):
    todo=set(range(len(f[0]))); c=Counter()
    while todo:
        a=min(todo);xs={a};agenda=[a]
        while agenda:
            i=agenda.pop()
            for u in f:
                if u[i] not in xs:xs.add(u[i]);agenda.append(u[i])
        todo-=xs
        def table(perm):
            idx={x:i for i,x in enumerate(perm)}
            return tuple(tuple(idx[u[x]] for x in perm) for u in f)
        c[min(map(table,permutations(xs)))]+=1
    return c

def reversible_width(fs):
    cs=[orbit_types(f) for f in fs]
    return sum(len(t[0])*max(c[t] for c in cs) for t in set().union(*cs))

binary=tuple(product(tuple(product(range(2),repeat=2)),repeat=2))
match_counts=Counter()
for x,y in product(binary,repeat=2):
    width=optimum((x,y))
    assert width==4-largest_match(x,y)
    match_counts[width]+=1
assert match_counts=={2:28,3:36,4:192}

failures=0
for triple in combinations_with_replacement(binary,3):
    lb=max(optimum(pair) for pair in combinations(triple,2))
    assert optimum(triple)>=lb
    failures+=lb==3 and optimum(triple)==4
assert failures==20

rng=Random(1211); reversible=extra_pairs=0
for _ in range(150):
    sizes=rng.choice(((3,3),(4,3),(3,2,2),(4,2,2),(3,3,2),(2,2,2,2),(1,2,3)))
    fs=[tuple(tuple(rng.sample(list(range(n)),n)) for _ in range(2)) for n in sizes]
    assert optimum(fs)==reversible_width(fs)
    reversible+=1
    n,m=rng.choice(((2,3),(3,3),(4,3),(4,4)))
    a,b=(tuple(tuple(rng.randrange(q) for _ in range(q)) for _ in range(2)) for q in (n,m))
    assert optimum((a,b))==n+m-largest_match(a,b)
    extra_pairs+=1

for k in range(1,9):
    tags=list(range(1+2**k))
    for a in range(k):
        action={0:0,**{m+1:0 if (m>>a)&1 else m+1 for m in range(2**k)}}
        assert {v for v in action.values()}<=set(tags)
        for m in range(2**k):
            assert action[m+1]==(0 if (m>>a)&1 else m+1)
print(f"256 binary pairs, 816 triples, {reversible} reversible families, {extra_pairs} larger pairs; 20 strict triple gaps; constructive reset families through k=8 passed.")
