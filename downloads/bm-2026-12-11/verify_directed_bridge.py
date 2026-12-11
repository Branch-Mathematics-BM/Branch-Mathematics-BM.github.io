#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import permutations
edges={(0,1):1,(1,0):9,(0,2):9,(2,0):1,(1,2):1,(2,1):1}
a=(9,1,-1)
def cycles(k):
    out={}
    for n in (2,3):
        for w in permutations(range(3),n):
            if w[0]!=min(w):continue
            e=list(zip(w,w[1:]+w[:1]))
            out[w]=F(sum(abs(a[i]-a[j]) for i,j in e),sum(k[x] for x in e))
    rho=max(out.values())
    # Maximal walk potential from a super-source, exact rational arithmetic.
    phi=[F(0)]*3
    for _ in range(3):
        new=phi[:]
        for (i,j),cost in k.items():
            new[j]=max(new[j],phi[i]+abs(a[i]-a[j])-rho*cost)
        phi=new
    assert all(abs(a[i]-a[j])-rho*cost<=phi[j]-phi[i] for (i,j),cost in k.items())
    return out
x=cycles(edges)
assert sorted(x.values())==[F(20,19),F(8,5),F(2),F(2),F(20,3)]
y=cycles({e:1 if 2 not in e else 100 for e in edges})
assert max(y.values())==8
assert F(2,8)<F(2*100,10)
assert all(F(edges[j,2]+edges[2,j],a[j]+1)==1 for j in (0,1))
t=j=b=0
for r in range(1,501):
    for c in 'XYXYXYXYX'*(6*r-4)+'-X-'+'Y'*(6*r)+'-':
        t+=1
        j+=c=='-'
        b+=(c=='X')-(c=='Y')
        assert j+abs(b)<=6*r
    assert b==-3*r and j==3*r and t==30*r*r-2*r
print(f'{len(x)+len(y)} exact cycle ratios and potentials; {t:,} constructive bridge slots')
