#!/usr/bin/env python3
from fractions import Fraction as Q
from math import factorial, comb
from itertools import permutations

def poly_mul(p,q,d):
    return [sum(p[i]*q[k-i] for i in range(k+1)) for k in range(d)]
def inv_unit(p):
    assert p[0]==1
    y=[Q(1)]
    for k in range(1,len(p)):
        y.append(-sum(p[i]*y[k-i] for i in range(1,k+1)))
    return y
def apply(p,x):
    d=len(x)
    return [sum(p[k]*x[i+k] for k in range(d-i)) for i in range(d)]
def stencil(d):
    # Derivatives at zero of Lagrange basis polynomials at 0,...,d-1.
    out=[]
    for j in range(d):
        coeff=[Q(1)]+[Q(0)]*(d-1)
        for t in range(d):
            if t==j: continue
            p=[Q(-t,j-t),Q(1,j-t)]+[Q(0)]*(d-2)
            coeff=poly_mul(coeff,p,d)
        out.append(coeff[1])
    assert all(sum(c*j**k for j,c in enumerate(out))==int(k==1) for k in range(d))
    return out
checks=0
for d in range(1,13):
    x=[Q((-1)**i*(i+3),i+1) for i in range(d)]
    v=x[1:]+[Q(0)]
    if d>1: c=stencil(d)
    for h in (Q(1),Q(-2,3),Q(5,4)):
        for n in (-7,-1,1,3,31):
            s=h*n
            U=[s**k/factorial(k) for k in range(d)]
            G=[s**k/factorial(k+1) for k in range(d)]
            inverse=inv_unit(G)
            balanced=apply(inverse,x)
            assert balanced[-1]==x[-1]
            assert [a-b for a,b in zip(apply(U,balanced),balanced)]==[s*a for a in v]
            assert apply(U,x)[1:]==apply(U[:-1],x[1:])
            if d>1:
                assert [sum(c[j]*(s*j)**k/factorial(k)/s for j in range(d)) for k in range(d)]==[int(k==1) for k in range(d)]
            checks+=1
G=[[Q(1,(i+j+1)*factorial(i)*factorial(j)) for j in range(3)] for i in range(3)]
trace=sum(G[i][i] for i in range(3))
minors=sum(G[i][i]*G[j][j]-G[i][j]**2 for i in range(3) for j in range(i+1,3))
det=Q(0)
for p in permutations(range(3)):
    sign=(-1)**sum(p[i]>p[j] for i in range(3) for j in range(i+1,3))
    det+=sign*G[0][p[0]]*G[1][p[1]]*G[2][p[2]]
assert [8640*t for t in [1,-trace,minors,-det]]==[8640,-11952,921,-1]
poly=lambda x: ((8640*x-11952)*x+921)*x-1
assert poly(Q("1.30149"))<0<poly(Q("1.30150"))
# Gram is positive semidefinite with trace <2, so at most one root can exceed 1.
assert trace<2
print(f"PASS: {checks} exact orbit/quotient checks through depth 12, stencil and Gram bracket")
