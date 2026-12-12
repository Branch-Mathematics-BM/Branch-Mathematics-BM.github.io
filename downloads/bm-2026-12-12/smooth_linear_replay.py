from fractions import Fraction as F
from itertools import product

count=tighter=0
for s,b,lo in product(range(1,13),range(7),(F(i,8) for i in range(13))):
    if 2*b*lo>=s: continue
    delta=s*lo-b*lo*lo
    assert delta>=0 and 4*b*delta<s*s
    root=(s-2*b*lo)
    assert root*root==s*s-4*b*delta
    rho=2*delta/(s+root)
    assert rho==lo and rho<=2*delta/s
    tighter+=rho<2*delta/s
    # B = [[0,b],[-delta,s]]. Find all invariant line candidates
    # from trace/determinant via eigenvalues rather than the Riccati equation.
    eigs=((s-root)/2,(s+root)/2)
    assert sum(eigs)==s and eigs[0]*eigs[1]==b*delta
    cand=[None, F(delta,s)] if b==0 else [F(e,b) for e in eigs]
    for z in cand:
        if z is None:
            assert b==0
        else:
            v=(1,z); Bv=(b*z,-delta+s*z)
            assert Bv==(b*z*v[0], b*z*v[1])
    for l1,l2 in product(range(5),repeat=2):
        if l1<l2: continue
        def err(z):
            return F(l1) if z is None else (l2+l1*z*z)/(1+z*z)
        exact=min(map(err,cand))
        assert exact==l2+(l1-l2)*rho*rho/(1+rho*rho)
        r=2*delta/s
        assert exact<=l2+(l1-l2)*r*r/(1+r*r)
        count+=1
print('Scalar repair/eigenline response comparisons:',count)
print('Input triples where graph-radius improvement is strict:',tighter)
