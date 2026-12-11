#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from collections import deque

def nth_until(base,x,target,wet=False):
    n=0
    val=base*(1-x if wet else x)
    while (val>1-target if wet else val>=target):
        val*=base
        n+=1
    return n

def pred(a,b,T,x):
    if a*x<T<=1-b+b*x:return 0
    return nth_until(a,x,T) if T<=a*x else nth_until(b,x,T,True)

def exhaustive(a,b,T,x,N):
    f=lambda y:a*y
    g=lambda y:1-b+b*y
    q=deque([(f(x),g(x),0)])
    nstates=0
    while q:
        l,h,n=q.popleft(); nstates+=1
        if l<T<=h:return n,nstates
        if n<N:
            q.append((f(l),f(h),n+1))
            q.append((g(l),g(h),n+1))
    return None,nstates

checks=nodes=0
slopes=[F(1,5),F(1,2),F(33,50),F(337,1000),F(4,5),F(9,10)]
for a,b,T in product(slopes,slopes,[F(1,4),F(1,2),F(2,3),F(3,4),F(4,5)]):
    N=max(pred(a,b,T,F(0)),pred(a,b,T,F(1)))
    assert N==max(nth_until(a,F(1),T),nth_until(b,F(0),T,True))
    for i in range(11):
        x=F(i,10); w=pred(a,b,T,x)
        assert w<=N
        found,n=exhaustive(a,b,T,x,w)
        assert found==w,(a,b,T,x,w,found)
        checks+=1; nodes+=n
assert pred(F(9,10),F(9,10),F(1,2),F(1))==6
assert pred(F(33,50),F(337,1000),F(1,2),F(1))==1
rules=(lambda y:F(33,50)*y,lambda y:F(663,1000)+F(337,1000)*y)
assert [f(F(0))>=F(1,2) for f in rules]==[False,True]
strings=0
for s in product((0,1),repeat=10):
    reads=0
    for i,e in enumerate(s):
        x=F(1-i%2)
        truth=rules[e](x)>=F(1,2)
        got=True if i%2==0 else truth
        reads+=i%2
        assert got==truth
    assert reads==5
    strings+=1
print(f'{checks:,} exact shortest-suffix cases; {nodes:,} exhaustively visited suffix nodes; {strings:,} reset strings')
