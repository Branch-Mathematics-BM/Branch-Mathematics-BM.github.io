#!/usr/bin/env python3
from functools import lru_cache
from itertools import product
from collections import deque

def classes(o,d,H):
    def canon(v):
        labels={}
        return tuple(labels.setdefault(w,len(labels)) for w in v)
    P=[canon(o)]
    for _ in range(H):
        P.append(canon((o[i],tuple(P[-1][j] for j in row)) for i,row in enumerate(d)))
    return P

def pair_dist(o,d,a,b):
    q=deque([(a,b,0)]); seen={(a,b)}
    while q:
        i,j,n=q.popleft()
        if o[i]!=o[j]:return n
        for v,w in zip(d[i],d[j]):
            if (v,w) not in seen:
                seen.add((v,w)); q.append((v,w,n+1))
    return None

def verify(o,d,H=5):
    P=classes(o,d,H+1)
    N=len(o)
    assert P[H]==P[H+1]
    pairs=0
    for i,j in product(range(N),repeat=2):
        w=pair_dist(o,d,i,j)
        for h in range(H+1):
            assert (P[h][i]==P[h][j])==(w is None or w>h)
            pairs+=1
    @lru_cache(None)
    def oracle(h,S):
        if len({o[i] for i in S})>1:return 999
        if h==0:return 0
        kids=tuple(frozenset(d[i][a] for i in S) for a in range(len(d[0])))
        return min(oracle(h-1,frozenset.union(*kids)),min(999,1+max(oracle(h-1,K) for K in kids)))
    @lru_cache(None)
    def quotient(h,s):
        if not h:return 0
        read=len({P[h-1][v] for v in d[s]})>1
        return read+max(quotient(h-1,v) for v in d[s])
    beliefs=0
    for h,mask in product(range(H+1),range(1,2**N)):
        S=frozenset(i for i in range(N) if mask>>i&1)
        expected=quotient(h,min(S)) if len({P[h][i] for i in S})==1 else 999
        assert oracle(h,S)==expected,(h,S,o,d)
        beliefs+=1
    return pairs,beliefs

pairs=beliefs=systems=0
for N in (2,3):
    outsets=list(product((0,1),repeat=N)) if N==2 else [(0,0,1),(0,1,0)]
    for o,raw in product(outsets,product(range(N),repeat=2*N)):
        d=tuple(raw[2*i:2*i+2] for i in range(N))
        a,b=verify(o,d)
        pairs+=a; beliefs+=b;systems+=1

o=(0,0,1);d=((1,1),(0,2),(1,1));P=classes(o,d,8)
for path in product(range(2),repeat=12):
    state=read=0
    for i,e in enumerate(path):
        must=len({P[-1][v] for v in d[state]})>1
        assert must==bool(i%2)
        read+=must
        state=d[state][e]
        assert o[state]==(e if i%2 else 0)
    assert read==6
# A final output can hide a continuing distinction: one-step optimum 0 from 0,
# but indefinitely both successors enter different equivalence classes.
d=((0,1),(1,2),(2,2));P=classes(o,d,3)
assert len({P[0][v] for v in d[0]})==1 and len({P[-1][v] for v in d[0]})==2
print(f'{systems:,} total machines; {pairs:,} pair/depth comparisons; {beliefs:,} exact belief costs; 4,096 half-rate strings')
