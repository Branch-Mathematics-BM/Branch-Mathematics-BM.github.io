#!/usr/bin/env python3
from fractions import Fraction as F
from math import lcm

def visit(a, b, k):
    aa, bb = [1]*k, [1]*k
    aa[0] += a-k
    bb[0] += b-k
    return ''.join('XYX'*i+'-'+'YXY'*j+'-' for i,j in zip(aa,bb))

pairs=windows=0
for a in range(1,41):
    for b in range(1,41):
        for k in range(1,min(a,b)+1):
            s=visit(a,b,k)
            n=len(s)
            x,y,r=(F(s.count(c),n) for c in 'XY-')
            assert (2*(2*x-y)/(3*r),2*(2*y-x)/(3*r))==(F(a,k),F(b,k))
            unit=lcm(((2*x-y)/3).denominator,((2*y-x)/3).denominator,(r/2).denominator)
            assert n%unit==0
            cyc=s+s[:2]
            assert all('X' in cyc[i:i+3] and 'Y' in cyc[i:i+3] for i in range(n))
            pairs+=1
            windows+=n

s=visit(499,499,3)
assert len(s)==3000 and s.count('X')==s.count('Y')==1497
assert F(499,1000)==F(3*499,6*499+6)

t=b=j=0
history=''
for k in range(1,701):
    for c in ('XYX' if k%2 else 'YXY')*(2*k-1)+'-':
        t+=1
        b+=(c=='X')-(c=='Y')
        j+=c=='-'
        history=(history+c)[-3:]
        assert len(history)<3 or ('X' in history and 'Y' in history)
        assert j+abs(b)<=2*k+2
    assert t==3*k*k+k and j+abs(b)==2*k
print(f'{pairs:,} exact mixed periods; {windows:,} cyclic windows; {t:,} all-horizon slots')
