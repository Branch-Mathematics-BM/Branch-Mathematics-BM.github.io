#!/usr/bin/env python3
from itertools import product
from functools import lru_cache
from collections import deque

def solve(rows,out):
    n=len(out)
    def pair(i,j):
        seen={(i,j)}
        q=deque([(i,j)])
        while q:
            u,v=q.popleft()
            if out[u]!=out[v]:return False
            for a in rows[u].keys()&rows[v].keys():
                uv=(rows[u][a],rows[v][a])
                if uv not in seen:seen.add(uv);q.append(uv)
        return True
    pairs=tuple(tuple(pair(i,j) for j in range(n)) for i in range(n))
    def safe(S):return all(pairs[i][j] for i in S for j in S)
    def read(S):
        t={}
        for i in S:
            for a,j in rows[i].items():t.setdefault(a,set()).add(j)
        return tuple(frozenset(v) for v in t.values())
    allbeliefs=[frozenset(i for i in range(n) if s>>i&1) for s in range(1,2**n)]
    Z={S for S in allbeliefs if len({out[i] for i in S})==1}
    while True:
        W={S for S in Z if all(T in Z for T in read(S))}
        if Z==W:break
        Z=W
    assert Z=={S for S in allbeliefs if safe(S)}
    INF=10**9
    @lru_cache(None)
    def value(H,S,forever):
        if len({out[i] for i in S})>1 or forever and not safe(S):return INF
        if H==0:return 0
        kids=read(S)
        return min(value(H-1,frozenset.union(*kids),forever),
                   min(INF,1+max(value(H-1,T,forever) for T in kids)))
    return pairs,safe,read,value,len(allbeliefs)

o=[0,0,0,0,0,1,0]
rows=[{'rx':1,'ry':2},{'c':1,'a':3},{'c':2,'b':4},{'d':3},{'d':5},{'d':5},{'e':6}]
pairs,safe,read,value,checked=solve(rows,o)
assert pairs[3][6] and pairs[6][4] and not pairs[3][4]
R=frozenset([0]); B=frozenset([1,2]); Y=frozenset([2]); YV=frozenset([2,4])
assert safe(B) and B in read(B) and not safe(frozenset.union(*read(B)))
assert YV==frozenset.union(*read(Y)) and safe(YV)
assert not safe(frozenset.union(*read(YV)))
# Verify the exact optimized prefix formula for infinite-safe policies.
for H in range(1,101):
    assert value(H,R,True)==min(H-1,1+(H-1)//2)
    assert value(H,Y,True)==H//2
    assert value(H,B,True)==H
for raw in product(range(-1,3),repeat=6):
    d=tuple({a:v for a,v in enumerate(raw[2*i:2*i+2]) if v>=0} for i in range(3))
    if all(d):
        *_,n=solve(d,(0,0,1))
        checked+=n
print(f'{checked:,} belief-safety comparisons; 300 exact prefix costs; nontransitivity and strict greedy failure')
