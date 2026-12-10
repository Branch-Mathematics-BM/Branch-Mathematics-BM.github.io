#!/usr/bin/env python3
from fractions import Fraction as F
from math import isqrt
checks=0
for e0 in range(17):
 for h0 in range(17):
  e,h=F(e0,16),F(h0,16)
  A=(e-h)**2-12*e*h
  B=2*h*(e-h)+12*e*h
  C=h*h
  assert 4*A*C-B*B == -192*e*e*h*h
  for t0 in range(17):
   t=F(t0,16); x,y=e*t,h*(1-t)
   Q=(x-y)**2+16*x*y
   assert Q==A*t*t+B*t+C
   assert 16*(-3*x*y/4)==(x+y)**2-Q
   assert (x+y)**2<=Q
   if x*y==0:
    assert Q==(x+y)**2
   if e==h and t==F(1,2):
    assert Q==4*e*e
   checks+=1
# p=1/2 gives the equal-shift scalar factor 1; p=0,1 gives factor 2/3.
for p, target in [(F(0),F(2,3)),(F(1,2),F(1)),(F(1),F(2,3))]:
 assert (3*target-1)**2==1+12*p*(1-p)
# Projectors with shifts 3/4 and 1/4: Bell gives 1/3; endpoint gives 1/2.
dp,dm=F(3,4),F(1,4)
def projective(t): return F(2,3)*(t*dp+(1-t)*dm)
assert projective(F(1,2))==F(1,3)
assert projective(F(1))==F(1,2)
print(f"PASS: {checks} exact filter/block identities and scalar/mirror/projector boundary checks")
