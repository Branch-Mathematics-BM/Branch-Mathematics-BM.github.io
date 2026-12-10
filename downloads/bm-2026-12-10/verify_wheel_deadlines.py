#!/usr/bin/env python3
"""Exact replay of service deadlines, rates, and phase periods on odd wheels."""
from collections import Counter
from fractions import Fraction as F
from math import gcd

def cyclic_deadline(word, n):
    k=len(word)
    largest=0
    for v in range(n+1):
        occ=[i for i,s in enumerate(word) if v in s]
        assert occ
        largest=max(largest,max(b-a for a,b in zip(occ,occ[1:]+[occ[0]+k])))
    return largest

def check(word,n,h,r,D,expected=None):
    assert all(not any(i in S and (i+1)%n in S for i in range(n))
               and (n not in S or S=={n}) for S in word)
    p=len(word)
    cnt=Counter(v for S in word for v in S)
    assert F(cnt[n],p)==h and all(F(cnt[i],p)==r for i in range(n))
    gap=cyclic_deadline(word,n)
    assert gap<=D and (expected is None or gap==expected)
    assert all(any(word[i]!=word[(i+d)%p] for i in range(p))
               for d in range(1,p) if p%d==0)
    return p

def verify(m):
    n=2*m+1
    def rim(t):
        return {(t+2*j)%n for j in range(m)}
    P=3*m+1; hub={3*j for j in range(m)}
    t=0; word=[]
    for i in range(P):
        if i in hub: word.append({n})
        else: word.append(rim(t)); t+=1
    assert gcd(m,P)==1
    total=check(word,n,F(m,P),F(m,P),5,4 if m==1 else 5)
    colors=[{n},set(range(0,2*m,2)),set(range(1,2*m,2)),{2*m}]
    total+=check(colors,n,F(1,4),F(1,4),4,4)
    P=4*n//gcd(n,3)
    t=0; word=[]
    for i in range(P):
        if i%4==0: word.append({n})
        else: word.append(rim(t)); t+=1
    assert t%n==0
    total+=check(word,n,F(1,4),F(3*m,4*n),4,4)
    return total

if __name__=='__main__':
    print(f'300 exact cyclic schedules checked, {sum(verify(m) for m in range(1,101)):,} slots.')
