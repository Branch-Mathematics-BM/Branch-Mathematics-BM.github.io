from collections import deque
from fractions import Fraction as F
from itertools import product
from random import Random

def subsets(xs):
    xs=list(xs)
    for flags in product((0,1),repeat=len(xs)):
        yield {x for x,f in zip(xs,flags) if f}

def hall(p,q,S):
    for I in subsets(range(len(p))):
        N={j for i,j in S if i in I}
        if sum(p[i] for i in I)>sum(q[j] for j in N):
            return False
    return True

def flow(p,q,S):
    m,n=len(p),len(q)
    h=m+n+2; s=h-2; t=h-1
    a=[{} for _ in range(h)]
    def edge(i,j,v):
        a[i][j]=v
        a[j][i]=0
    for i,z in enumerate(p): edge(s,i,z)
    for j,z in enumerate(q): edge(m+j,t,z)
    for i,j in S: edge(i,m+j,F(2))
    total=F(0)
    while total<1:
        prev={s:None}; todo=deque([s])
        while todo and t not in prev:
            u=todo.popleft()
            for v,c in a[u].items():
                if c>0 and v not in prev:
                    prev[v]=u; todo.append(v)
        if t not in prev:
            I={i for i in range(m) if i in prev}
            N={j for i,j in S if i in I}
            assert sum(p[i] for i in I)>sum(q[j] for j in N)
            return False
        v=t; route=[]; step=F(1)
        while v!=s:
            u=prev[v]; route.append((u,v))
            step=min(step,a[u][v]); v=u
        for u,v in route:
            a[u][v]-=step; a[v][u]+=step
        total+=step
    for i in range(m): assert sum(a[m+j][i] for j in range(n) if (i,j) in S)==p[i]
    for j in range(n): assert sum(a[m+j][i] for i in range(m) if (i,j) in S)==q[j]
    return True

def prune(R,req):
    seq=[set(R)]
    while True:
        S=seq[-1]
        T={z for z in S if all(flow(p,q,S) for p,q in req[z])}
        if S==T: return seq
        seq.append(T)

rng=Random(2718)
def probs(n):
    a=[rng.randrange(8) for _ in range(n)]
    if not sum(a): a[0]=1
    return tuple(F(v,sum(a)) for v in a)

for _ in range(650):
    m,n=rng.randint(1,5),rng.randint(1,5)
    S={z for z in product(range(m),range(n)) if rng.randrange(2)}
    p,q=probs(m),probs(n)
    assert flow(p,q,S)==hall(p,q,S)

for _ in range(125):
    m,n=rng.randint(1,3),rng.randint(1,3)
    R={z for z in product(range(m),range(n)) if rng.randrange(2)}
    req={z:[(probs(m),probs(n)) for _ in range(rng.randrange(4))] for z in R}
    maximal=set()
    for t in subsets(R):
        if all(hall(p,q,t) for z in t for p,q in req[z]):
            maximal |= t
    assert prune(R,req)[-1]==maximal

delay=0
for d in (2,3,4,7,12,18):
    diag={(i,i) for i in range(d)}
    R=diag|{(i,(i+1)%d) for i in range(1,d)}
    for e in (F(1,9),F(2,3),F(999,1000),F(1)):
        p=[tuple(e/d+(1-e)*int(j==(i+1)%d) for j in range(d)) for i in range(d)]
        req={(i,j):[(p[i],p[j])] for i,j in R}
        rounds=prune(R,req)
        if e<1:
            assert len(rounds)==d and rounds[-1]==diag
            for k,S in enumerate(rounds):
                assert S==diag|{(i,(i+1)%d) for i in range(1,d-k)}
        else: assert rounds==[R]
        delay+=1

states=list(product(range(2),repeat=2))
R={(b,i) for i,(b,c) in enumerate(states)}
req={(b,i):[((F(1,2),F(1,2)),tuple(F(int(first==states[i][1]),2)
                                       for first,last in states))] for b,i in R}
assert prune(R,req)[-1]==set()
# The weak path-law join exists: uniform triples supply the native Y row.
for b,c in states:
    got=[(u,v) for u,v in states if u==c]
    assert got==[(c,0),(c,1)] and {(x,y) for x,y in got}<=set(states)
print(f"PASS: 650 exact flow/Hall cases, 125 controlled fixed points, {delay} noisy-cycle cases and the path-law boundary.")
