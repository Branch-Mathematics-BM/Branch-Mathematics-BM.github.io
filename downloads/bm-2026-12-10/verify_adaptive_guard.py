from fractions import Fraction as F
from itertools import product

def step(n,s,a):
    if a==0: return ((s<<1) | (s>>(n-1))) & ((1<<n)-1)
    if a==1: return s & ~1
    if a==2: return s if not s&1 else -1
    raise ValueError

def native(n,x,a):
    if a==0: return x if x==n else (x+1)%n
    if a==1: return n if x==0 else x
    if a==2: return x if x!=0 else None
    raise ValueError

def refine(n,S):
    order=[-1]+sorted(S)
    ids={s:i for i,s in enumerate(order)}
    colors=[2 if s<0 else int(not s&1) for s in order]
    while True:
        groups={}; out=[]
        for i,s in enumerate(order):
            moves=[-1]*3 if s<0 else [step(n,s,a) for a in range(3)]
            sig=(colors[i],*(colors[ids[x]] for x in moves))
            out.append(groups.setdefault(sig,len(groups)))
        if len(groups)==len(set(colors)): return len(groups)
        colors=out

checks=0; total=0
for n in range(1,13):
    initial=(1<<n)-1
    known={initial}; work=[initial]
    for s in work:
        for a in (0,1):
            x=step(n,s,a)
            if x not in known:
                known.add(x); work.append(x)
    assert len(known)==1<<n
    assert refine(n,known)==(1<<n)+1
    for s in known:
        X={n}|{i for i in range(n) if s>>i&1}
        for a in range(3):
            T=step(n,s,a)
            if T<0: assert any(native(n,x,a) is None for x in X)
            else:
                assert {native(n,x,a) for x in X}=={n}|{i for i in range(n) if T>>i&1}
            checks+=1
    total+=len(known)

for n in range(1,24):
    for c in range(1,14):
        m=n+2*c
        W=(n+m)//2
        def posterior(a,b):
            p=F(3,4)**a*F(1,4)**b
            q=F(1,4)**a*F(3,4)**b
            return p/(p+q)
        low,high=posterior(n,W),posterior(m,W)
        assert low==F(1,1+3**c) and high==1-low
        assert low<F(1,2)<high
print(f"PASS: {total} reachable beliefs, {checks} native transition checks, and 299 exact posterior separations.")
