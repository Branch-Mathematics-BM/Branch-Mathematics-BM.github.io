from fractions import Fraction as F
from itertools import product
from random import Random

def project(table, idx):
    out={}
    for k,p in table.items():
        key=tuple(k[i] for i in idx)
        out[key]=out.get(key,F(0))+p
    return {x:p for x,p in out.items() if p}

def glue(L,R,joint):
    return {(a,b,c,d):u*v/joint[b,c]
            for (a,b,c),u in L.items() for (bb,cc,d),v in R.items()
            if (b,c)==(bb,cc) and u and v}

rng=Random(170)
zeros=0
for _ in range(400):
    S=list(product(range(2),repeat=2))
    weights=[rng.randrange(5) for _ in S]
    if not sum(weights): weights[0]=1
    G={s:F(w,sum(weights)) for s,w in zip(S,weights) if w}
    zeros+=len(G)<4
    L={};R={}
    for (b,c),w in G.items():
        l=F(rng.randrange(7),6); r=F(rng.randrange(7),6)
        for a in (0,1): L[a,b,c]=w*(l if a else 1-l)
        for d in (0,1): R[b,c,d]=w*(r if d else 1-r)
    assert project(L,(1,2))==project(R,(0,1))==G
    J=glue(L,R,G)
    assert sum(J.values())==1
    assert project(J,(0,1,2))=={x:p for x,p in L.items() if p}
    assert project(J,(1,2,3))=={x:p for x,p in R.items() if p}
assert zeros>0

marker=(-1,-1)
contexts=0
for n in range(2,21):
    N=range(n)
    S=[marker,*product(N,repeat=2)]
    L={(a,b,c) for a in N for b,c in S if (b,c)==marker or (c-b)%n==a}
    R={(b,c,d) for d in N for b,c in S if (b,c)==marker or (c-b)%n==d}
    assert {x[1:] for x in L}=={x[:2] for x in R}==set(S)
    full={(a,b,c,d) for a,b,c in L for d in N if (b,c,d) in R}
    viable=set()
    for a,b,c,d in full:
        allowed=[(e,f) for e,f in product(N,repeat=2)
                 if (a,e,f) in L and (e,f,d) in R]
        possible=set(e for e,f in allowed)==set(N) and set(f for e,f in allowed)==set(N)
        if possible:
            assert len(allowed)==n and a==d
            viable.add((a,b,c,d))
        else:
            assert not allowed and a!=d and (b,c)==marker
        contexts+=1
    assert {x[:3] for x in viable}==L and {x[1:] for x in viable}==R
    assert full-viable=={(a,*marker,d) for a,d in product(N,repeat=2) if a!=d}
    for a,b,c,d in viable:
        laws={(a,i,(i+a)%n,d):F(1,n) for i in N}
        assert set(laws)<=viable
        assert project(laws,(1,))==project(laws,(2,))=={(i,):F(1,n) for i in N}

rects=0
for n in range(2,9):
    parts=[{i for i in range(n) if b>>i&1} for b in range(1<<n)]
    diag={(i,i) for i in range(n)}
    ok=[]
    for X,Y in product(parts,repeat=2):
        R=set(product(X,Y))
        if R and R<=diag: ok.append(R)
        rects+=1
    assert len(ok)==n and all(len(r)==1 for r in ok) and set.union(*ok)==diag

print(f"PASS: 400 exact glues ({zeros} with zero rows), {contexts} offset contexts, {rects} marker rectangles.")
