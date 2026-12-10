#!/usr/bin/env python3
"""Exact integer-mass replay for parallel-path Root compatibility."""
from collections import defaultdict
from itertools import combinations_with_replacement, product

def advance(A, p, q, t, L, U, D):
    """Mass of A=1 is A; endpoint masses p,q; shared edge 11 mass t."""
    def lo(s):
        return max(0, s+t-p) + max(0, A-s+q-t-D+p)
    def hi(s):
        return min(s,t) + min(A-s,q-t)
    knots = [L,U] + [s for s in (p-t, A+q-t-D+p, t, A-q+t) if L<=s<=U]
    return min(map(lo,knots)), max(map(hi,knots))

def path_interval(D, margins, shared):
    L = U = margins[0]
    for p,q,t in zip(margins,margins[1:],shared):
        assert max(0,p+q-D)<=t<=min(p,q)
        L,U=advance(margins[0],p,q,t,L,U,D)
    return L,U

def replay(n, D):
    states=list(product((0,1),repeat=n))
    seen=defaultdict(set)
    for ids in combinations_with_replacement(range(len(states)),D):
        rows=[states[i] for i in ids]
        margins=tuple(sum(r[j] for r in rows) for j in range(n))
        shared=tuple(sum(r[j]*r[j+1] for r in rows) for j in range(n-1))
        seen[margins,shared].add(sum(r[0]*r[-1] for r in rows))
    for (margins,shared),values in seen.items():
        lo,hi=path_interval(D,margins,shared)
        assert values==set(range(lo,hi+1)), (margins,shared,values,lo,hi)
    return len(seen)

if __name__ == '__main__':
    count=sum(replay(n,D) for n,D in [(2,6),(3,6),(4,5),(5,3)])
    free=path_interval(4,(2,2,2),(0,2)) # both edges deterministic, endpoints opposite
    same=path_interval(4,(2,2,2),(2,2))
    loose=path_interval(4,(2,2,2),(1,1))
    assert (free,same,loose)==((0,0),(2,2),(0,2))
    def joins(*intervals):
        return max(l for l,u in intervals)<=min(u for l,u in intervals)
    assert joins(loose,free) and joins(loose,same) and not joins(free,same)
    print(f'{count:,} exact path tables checked; overlapping-cycle witness passed.')
