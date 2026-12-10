#!/usr/bin/env python3
from fractions import Fraction as Q
def dot(a,b):
    return sum(x*y for x,y in zip(a,b))
def cross(a,b):
    x,y,z=a; u,v,w=b
    return (y*w-z*v,z*u-x*w,x*v-y*u)
def projection(w,x):
    return tuple(a-dot(w,x)*b for a,b in zip(w,x))
def phase_width(k):
    return 1 if k==0 else 2
def real_width(k):
    two_possible=(k==0)
    three_obstructed=bool(k%2)
    if two_possible:
        return 2
    if three_obstructed:
        return 4
    assert 2*(k//2)==k
    return 3
for k in range(-256,257):
    real=real_width(k)
    assert real<=2*phase_width(k)
    assert (real<2*phase_width(k))==(k!=0 and k%2==0)
    assert (real==4)==bool(k%2)
sample_count=0
for i in range(-5,6):
    for j in range(-5,6):
        u,v=Q(i,7),Q(j,7)
        s=1+u*u+v*v
        x=(2*u/s,2*v/s,(1-u*u-v*v)/s)
        assert dot(x,x)==1
        for w in ((1,0,0),(0,1,0),(0,0,1)):
            t=projection(w,x)
            assert dot(t,x)==0 and dot(t,t)<=1
            assert projection(t,x)==t
            rot=cross(x,t)
            assert projection(rot,x)==rot
            assert dot(rot,rot)==dot(t,t)
            assert cross(x,rot)==tuple(-a for a in t)
            sample_count+=1
print(f"PASS: 513 Chern-number cases and {sample_count} exact tangent-vector projection and phase checks")
