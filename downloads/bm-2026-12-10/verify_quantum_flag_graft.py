from fractions import Fraction as F
from itertools import product
from math import prod

# Scalar and Pauli coefficients. Positivity iff scalar>=0 and scalar^2>=|vector|^2.
def table(a):
    k=len(a); n=2**k
    return {s:(F(1,n),*(x*u/n for x,u in zip(s,a))) for s in product((-1,1),repeat=k)}

def check(a,expected):
    rows=table(a); k=len(a)
    assert all(sum(e[i] for e in rows.values())==int(i==0) for i in range(k+1))
    assert all(e[0]>=0 and e[0]**2>=sum(x*x for x in e[1:]) for e in rows.values())==expected
    for i in range(k):
        for z in (-1,1):
            l=tuple(sum(e[j] for s,e in rows.items() if s[i]==z)
                    for j in range(k+1))
            assert l==(F(1,2),*(z*u/2 if j==i else F(0) for j,u in enumerate(a)))

def clip(a,d):
    return tuple(max(F(0),x-2*d) for x in a)

N=0
vals=tuple(F(i,10) for i in range(11))
for k in (2,3):
    for a in product(vals,repeat=k):
        need=sum(x*x for x in a)>1
        check(a,not need)
        if need:
            lo,hi=F(0),F(1,2)
            for _ in range(9):
                m=(lo+hi)/2
                if sum(x*x for x in clip(a,m))<=1: hi=m
                else: lo=m
            assert sum(x*x for x in clip(a,lo))>1
            check(clip(a,hi),True)
        N+=1
r=F(3,5)
check((r,r),True); check((r,r,r),False)
for i in range(3):
    plus=tuple(F(1,4) if j==0 else (r/4 if j==i+1 else 0) for j in range(4))
    flipped=(plus[0],*(-v for v in plus[1:]))
    assert tuple(u+v for u,v in zip(plus,flipped))==(F(1,2),0,0,0)
print(f"PASS: {N} rational visibility and repair cases; flagged pair/triple witness verified.")
