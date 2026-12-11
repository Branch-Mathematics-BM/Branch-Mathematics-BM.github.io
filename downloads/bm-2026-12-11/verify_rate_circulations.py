#!/usr/bin/env python3
"""Exact replay of rates, deadlines, and phase lengths in the two-mode scheduler."""
from fractions import Fraction as F
from math import ceil

def legal(word):
    return all(set(word[i:i+3]) >= {'X','Y'} for i in range(len(word)-2))

def verify():
    N=240
    witnesses={}
    checks=0
    for a in range(N//3+1):
        for b in range(N//3+1):
            if a*b==0: continue
            for s in range(2,N-3*(a+b)+1,2):
                p=3*(a+b)+s
                e=max(abs(F(2*a+b,p)-F(1,2)),abs(F(a+2*b,p)-F(1,2)))
                assert e==F(s+abs(a-b),2*p)
                witnesses[p]=min(e,witnesses.get(p,F(1)))
                checks+=1
    thresholds={F(1,i) for i in range(7,237)}|{F(i,251) for i in range(2,42)}
    for e in thresholds:
        P=6*ceil((1/e-2)/6)+2
        assert min(p for p,err in witnesses.items() if err<=e)==P
        k=(P-2)//6
        word='XYX'*k+'-'+'YXY'*k+'-'
        assert legal(word+word[:2]) and F(word.count('X'),P)==F(1,2)-F(1,P)
    word=''.join('XYX'*k+'-'+'YXY'*k+'-' for k in range(1,101))
    assert legal(word)
    assert word.count('-')==200 and word.count('X')==word.count('Y')
    assert F(1,2)-F(word.count('X'),len(word))==F(1,305)
    print(f'{checks:,} period-count checks; {len(thresholds)} exact tolerance optima; {len(word):,} deadline slots.')

if __name__=='__main__': verify()
