from fractions import Fraction as F
from math import gcd

def inverses(x,a,b):
    return [y for y in (x/a,(x-1+b)/b) if 0<=y<1]

def decide(x,r):
    if x==1: return 1
    d,p=x.denominator,r.numerator
    if gcd(d,p)>1: return None
    todo,seen=[x],set()
    while todo:
        y=todo.pop()
        if y in seen: continue
        if (d*y).denominator!=1:
            assert gcd(y.denominator,p)>1
            return None
        seen.add(y)
        todo.extend(inverses(y,r,r))
    return 1+len(seen)

def reach_overlap(x,a,b):
    while not 1-b<=x<=a:
        x,=inverses(x,a,b)
    return x

def strip(d,l):
    k=0
    while d%l==0:
        d//=l
        k+=1
    return k

ns=[F(n,d) for d in range(2,75) for n in range(1,d) if gcd(n,d)==1]
cases=0
for a,b,l in [(F(2,3),F(2,3),2),(F(3,4),F(3,5),3),(F(5,8),F(5,7),5)]:
    assert a*a>=1-b and b*b>=1-a
    for x in ns:
        y=reach_overlap(x,a,b)
        h=max(inverses(y,a,b),key=lambda z:strip(z.denominator,l))
        k=strip(h.denominator,l)
        assert k>0
        h2=inverses(h,a,b)
        assert h2 and all(strip(z.denominator,l)>k for z in h2)
        if a==b: assert decide(x,a) is None
        cases+=1
for q in range(3,90):
    for p in range(q//2+1,q):
        if gcd(p,q)!=1: continue
        r=F(p,q)
        if r*r+r<1:
            t=r/(1+r)
            assert decide(t,r)==3
            cases+=1
for r in [F(3,5),F(2,3),F(3,4),F(7,11)]:
    assert decide(F(0),r)==2 and decide(F(1),r)==1
print(f'{cases:,} exact overlap cases passed.')
