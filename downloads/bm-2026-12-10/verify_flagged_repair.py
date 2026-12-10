#!/usr/bin/env python3
from fractions import Fraction as F

def inside(a,b):
    assert F(1,4)<=a<=1 and F(1,4)<=b<=1
    t=4*a-(3-2*b)
    return t<=0 or t*t<=12*b*(1-b)

def clipped(delta):
    return (1-delta,F(1,2)-delta)

assert inside(F(3,4), F(3,4))
assert not inside(F(1), F(1,2))
n=4096
first=next(j for j in range(n//8) if inside(*clipped(F(j,n))))
lo,hi=F(first-1,n),F(first,n)
assert not inside(*clipped(lo)) and inside(*clipped(hi))
# Integer-square brackets certify comparisons to the exact radical root.
assert (3-12*lo)**2>6>(3-12*hi)**2

# Discrete lower and upper brackets for the supporting sum at b=1/2.
best=max(j for j in range(n//4,n+1) if inside(F(j,n),F(1,2)))
amin,amax=F(best,n),F(best+1,n)
assert (4*amin-2)**2<3<(4*amax-2)**2
assert (1-amin)/2<lo

checks=0
for d in range(2,12):
    for i in range(17):
        for j in range(17):
            p,g=F(i,16),F(j,16)
            mixp=[p]+[(1-p)/(d*d-1)]*(d*d-1)
            mixg=[g]+[(1-g)/(d*d-1)]*(d*d-1)
            assert sum(mixp)==sum(mixg)==1
            assert sum(abs(x-y) for x,y in zip(mixp,mixg))==2*abs(p-g)
            checks+=1
print(f"PASS: frontier brackets at 1/{n} resolution and {checks} exact Weyl-mixture identities")
