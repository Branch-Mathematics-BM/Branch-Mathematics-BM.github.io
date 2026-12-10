#!/usr/bin/env python3
"""Exact replay of fair-bit odd-clique Roots and their optimal repairs."""
from fractions import Fraction
from itertools import combinations

def disagreements(n, cuts):
    edges=list(combinations(range(n),2))
    counts=dict.fromkeys(edges,0)
    for side in cuts:
        for i,j in edges:
            counts[i,j]+=(i in side)!=(j in side)
    return {e:Fraction(c,len(cuts)) for e,c in counts.items()}

def verify(m):
    n=2*m+1
    edges=list(combinations(range(n),2))
    E=len(edges)
    B=m*(m+1)
    q=Fraction(m,2*m-1)
    assert E*q-B==q
    assert max(s*(n-s) for s in range(n+1))==B
    pair_checks=0
    for dead in edges:
        remaining=set(range(n))-set(dead)
        cuts=list(map(set,combinations(sorted(remaining),m)))
        vals=disagreements(n,cuts)
        assert all(v==(0 if e==dead else q) for e,v in vals.items())
        assert sum(abs(q-v) for v in vals.values())==q
        pair_checks+=E
    bal=disagreements(n,list(map(set,combinations(range(n),m))))
    delta=Fraction(1,(2*m-1)*(2*m+1))
    assert all(q-v==delta for v in bal.values())
    assert sum(abs(q-v) for v in bal.values())==q
    return E+pair_checks

if __name__=='__main__':
    print(f'{sum(verify(m) for m in range(1,6)):,} exact pair checks on K3 through K11.')
