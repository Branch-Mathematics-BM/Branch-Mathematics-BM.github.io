from fractions import Fraction as F
from itertools import product
from math import prod
from random import Random

def likelihood(p,w):
    d=len(p)
    return [prod((p[(i+j)%d] if x else 1-p[(i+j)%d])
                 for j,x in enumerate(w)) for i in range(d)]

def favors(e,i):
    v=(e+e)[i:i+len(e)]
    c=[x-min(v) for x in v]
    return tuple(int(t<c[j]) for t in range(max(c)) for j in range(len(e)))

def step(M,s,w):
    for x in w:
        s=M[s][x]
    return s

def classify(e,r):
    p=[q/(1+q) for q in (F(2)**x for x in e)]
    hi=e.index(max(e)); lo=e.index(min(e))
    A,B=favors(e,hi),favors(e,lo)
    inv=tuple(1-x for x in A)
    la,lb,lbar=(likelihood(p,w) for w in (A,B,inv))
    assert la[hi]==max(la) and la.count(la[hi])==1
    assert lb[lo]==max(lb) and lb.count(lb[lo])==1
    assert len(set(a*b for a,b in zip(la,lbar)))==1
    def target(q):
        return sum(x*y for x,y in zip(q,p))/sum(q)
    tol=F(1,1000)
    k=1
    while target([y**k for y in lb])>p[lo]+tol:
        k*=2
    for size in (1,3,9):
        M=[(r.randrange(size),r.randrange(size)) for _ in range(size)]
        seen={}; s=0; j=0
        while s not in seen:
            seen[s]=j; j+=1; s=step(M,s,A)
        m=seen[s]; n=j; period=n-m
        while target([x**(n-m)*y**k for x,y in zip(la,lb)])<p[hi]-tol:
            n=m+2*(n-m)
        assert (n-m)%period==0
        left=step(M,0,A*m); right=step(M,0,A*n)
        assert left==right
        assert step(M,left,inv*m+B*k)==step(M,right,inv*m+B*k)
        low=target([x**k for x in lb])
        high=target([x**(n-m)*y**k for x,y in zip(la,lb)])
        assert high-low>=p[hi]-p[lo]-2*tol

if __name__=='__main__':
    R=Random(2724)
    count=0
    for d in range(2,5):
        for e in product((-2,0,1),repeat=d):
            if any(all(e[i]==e[(i+j)%d] for i in range(d)) for j in range(1,d)):
                continue
            classify(e,R)
            count+=1
    print(f'PASS: {count} primitive rational cycles and {3*count} finite-observer collision checks.')
