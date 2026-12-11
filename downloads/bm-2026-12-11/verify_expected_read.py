#!/usr/bin/env python3
from functools import lru_cache
from fractions import Fraction as Q
from itertools import product
from collections import deque

def oracle(p,qx,qy):
    D=({'rx':(1,1-p),'ry':(2,p)},{'c':(1,qx),'a':(3,1-qx)},
       {'c':(2,qy),'b':(4,1-qy)},{'d':(3,Q(1))},{'d':(5,Q(1))},{'d':(5,Q(1))})
    o=(0,0,0,0,0,1)
    N=len(o)
    def pair(u,v):
        q=deque([(u,v)]); seen={(u,v)}
        while q:
            a,b=q.popleft()
            if o[a]!=o[b]:return False
            for k in D[a].keys()&D[b].keys():
                uv=(D[a][k][0],D[b][k][0])
                if uv not in seen:seen.add(uv);q.append(uv)
        return True
    compat=[[pair(i,j) for j in range(N)] for i in range(N)]
    def norm(v):
        total=sum(v)
        return tuple(x/total for x in v)
    @lru_cache(None)
    def go(n,belief,continues,force=None):
        ix=[i for i,x in enumerate(belief) if x]
        if len({o[i] for i in ix})>1 or continues and not all(compat[i][j] for i in ix for j in ix):
            return None
        if n==0:return Q(0)
        branches={}
        for i in ix:
            for a,(j,r) in D[i].items():
                branches.setdefault(a,[Q(0)]*N)[j]+=belief[i]*r
        skip=go(n-1,norm([sum(v[i] for v in branches.values()) for i in range(N)]),continues)
        kids=[(sum(v),go(n-1,norm(v),continues)) for v in branches.values()]
        read=None if any(x is None for _,x in kids) else 1+sum(w*x for w,x in kids)
        if force=='read':return read
        if force=='skip':return skip
        nums=[v for v in (read,skip) if v is not None]
        return min(nums) if nums else None
    return go

S=lambda n,q:sum(q**j for j in range(n))
A=lambda n,q:S(n//2,q*q)
cases=0
for p,x,y in product((Q(1,8),Q(1,4),Q(1,2),Q(3,4),Q(7,8)),
                     (Q(1,5),Q(1,3),Q(1,2),Q(2,3),Q(4,5)),
                     (Q(1,5),Q(1,3),Q(1,2),Q(2,3),Q(4,5))):
    go=oracle(p,x,y)
    B=tuple(map(Q,(1,0,0,0,0,0)))
    for n,continues in product(range(13),(False,True)):
        k=n if continues else max(0,n-1)
        r=1+p*A(n,y)
        s=(1-p)*S(k,x)+p*S(k,y)
        assert go(n+1,B,continues,'read')==r
        assert go(n+1,B,continues,'skip')==s
        assert go(n+1,B,continues)==min(r,s)
        cases+=1
    assert 1+p/(1-y*y)>=r and (1-p)/(1-x)+p/(1-y)>=s
assert 1+Q(1,4)<1+Q(1,2)<1+Q(3,4)
print(f'{cases:,} exact stochastic Bellman comparisons; both starting actions checked; stopping versus continuing verified')
