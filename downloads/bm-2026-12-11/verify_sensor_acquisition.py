#!/usr/bin/env python3
from fractions import Fraction as F
from functools import lru_cache
from itertools import product

rules=((lambda x:F(33,50)*x),(lambda x:F(663,1000)+F(337,1000)*x))
INF=10**9

def solve(mapset,thresh):
    alert=lambda x:x>=thresh
    def agree(l,h):return alert(l)==alert(h)
    @lru_cache(None)
    def v(n,l,h):
        if not n:return 0
        child=[(f(l),f(h)) for f in mapset]
        u=(min(a for a,_ in child),max(b for _,b in child))
        skip=v(n-1,*u) if agree(*u) else INF
        read=min(INF,1+max(v(n-1,*z) for z in child)) if all(agree(*z) for z in child) else INF
        return min(skip,read)
    @lru_cache(None)
    def oracle(n,S):
        if not n:return 0
        child=[frozenset(f(x) for x in S) for f in mapset]
        u=frozenset.union(*child)
        skip=oracle(n-1,u) if len({alert(x) for x in u})==1 else INF
        read=min(INF,1+max(oracle(n-1,z) for z in child)) if all(len({alert(x) for x in z})==1 for z in child) else INF
        return min(skip,read)
    return v,oracle

def exhaustive():
    models=(rules,(lambda x:x/2,lambda x:(x+1)/2),(lambda x:x/3+F(1,5),lambda x:x/2+F(1,6)))
    count=0
    for model,T,n in product(models,[F(1,8),F(1,3),F(1,2),F(33,50),F(9,10)],range(6)):
        v,oracle=solve(model,T)
        for gen in product((0,1),repeat=4):
            S=frozenset(F(i,3) for i,y in enumerate(gen) if y)
            if not S:continue
            assert v(n,min(S),max(S))==oracle(n,S)
            count+=1
    return count

f,g=rules
v,_=solve(rules,F(1,2))
assert v(1,F(1),F(1))==0 and v(2,F(1),F(1))==2
assert f(f(F(1)))-F(1,2)<0<f(g(F(25,33)))-F(1,2)
replays=0
for n in range(1,10):
    assert v(n,F(1),F(1))==(0 if n==1 else n)
    for s in product((0,1),repeat=n):
        x=F(1)
        for e in s[:-1]:x=rules[e](x)
        guess=(x>=F(25,33))
        if guess:assert rules[s[-1]](x)>=F(1,2)
        replays+=1
print(f'{exhaustive():,} exact extrema-versus-full-belief cases; {replays:,} dry/wet strings')
