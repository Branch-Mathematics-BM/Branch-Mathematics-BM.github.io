#!/usr/bin/env python3
"""Exact rational checks for one-step exclusion samplers and wheel repair."""
from fractions import Fraction as F
from itertools import product

def verify_law(n,edges,law,target):
    assert sum(w for w,_ in law)==1
    assert all(w>=0 and not any(u in S and v in S for u,v in edges) for w,S in law)
    assert [sum(w for w,S in law if i in S) for i in range(n)]==list(target)

def wheel(m):
    n=2*m+1
    edges={tuple(sorted((i,(i+1)%n))) for i in range(n)} | {(i,n) for i in range(n)}
    return n,edges

def rim_sampler(m,h,r):
    n,_=wheel(m)
    w=r*n/m
    ans=[(h,{n}),(1-h-w,set())]
    ans.extend((w/n,{(start+2*j)%n for j in range(m)}) for start in range(n))
    return ans

def wheel_cases(m):
    n,edges=wheel(m)
    target=F(1,3)
    for e in edges:
        a,b=e
        if b==n:
            path=[(a+j)%n for j in range(1,n)]
            hub_set={a,n}
        else:
            start=0 if e==(0,n-1) else b
            path=[(start+j)%n for j in range(n)]
            hub_set={n}
        law=[(target,hub_set),(target,set(path[::2])),(target,set(path[1::2]))]
        verify_law(n+1,edges-{e},law,[target]*(n+1))
    assert n*target+m*target-m==F(1,3)
    for h,r,radius in [(F(m,n+m), F(m,n+m),F(1,3*(n+m))),
                       (target,F(2*m,3*n),F(1,3*n)),
                       (F(m-1,3*m),target,F(1,3*m))]:
        assert n*r+m*h==m
        assert max(target-h,target-r)==radius
        verify_law(n+1,edges,rim_sampler(m,h,r),[r]*n+[h])
    return len(edges)+3

def bip_checks():
    edges={(0,2),(0,3),(1,3),(1,4)}
    cases=0
    for p in product(range(6), repeat=5):
        if any(p[u]+p[v]>5 for u,v in edges): continue
        law=[(F(1,5),{v for v,x in enumerate(p)
                     if (i<x if v<2 else i>=5-x)}) for i in range(5)]
        verify_law(5,edges,law,[F(x,5) for x in p])
        cases+=1
    return cases

if __name__=='__main__':
    print(f'{sum(wheel_cases(m) for m in range(1,13))} wheel laws and {bip_checks()} bipartite laws checked exactly.')
