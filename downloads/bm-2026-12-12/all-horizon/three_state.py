"""A rational three-state kernel with infinitely many exposed reachable laws."""
from fractions import Fraction as F
from itertools import product

pi=(F(1,3),)*3
u=(1,-1,0)
v=(1,1,-2)
K=tuple(tuple(F(1,3)+F(u[i]*u[j],4)+F(v[i]*v[j],24) for j in range(3)) for i in range(3))
start=tuple(pi[i]+F(u[i]+v[i],12) for i in range(3))
def step(p):
    return tuple(sum(p[i]*K[i][j] for i in range(3)) for j in range(3))
assert all(sum(r)==1 and all(x>0 for x in r) for r in K)
assert step(pi)==pi
assert step(u)==tuple(F(a,2) for a in u)
assert step(v)==tuple(F(a,4) for a in v)
law=start; pts=[]
for k in range(129):
    x=F(1,2)**k
    assert law==tuple(pi[i]+(x*u[i]+x*x*v[i])/12 for i in range(3))
    pts.append((x,x*x));law=step(law)
pts.append((F(0),F(0)))
for i,j in product(range(len(pts)),repeat=2):
    x,y=pts[i]; a,b=pts[j]
    assert b-2*x*a+x*x==(a-x)**2
    assert (b-2*x*a+x*x==0)==(i==j)
print('Exact Markov trajectory checks: 129')
print('Exact tangent exposure comparisons:',len(pts)**2)
