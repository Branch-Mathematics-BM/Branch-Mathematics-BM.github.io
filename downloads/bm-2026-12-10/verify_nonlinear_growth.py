#!/usr/bin/env python3
from fractions import Fraction as Q
from math import factorial, comb

def stencil(d):
    # Derivatives at zero of node Lagrange polynomials.
    w=[-sum(Q(1,j) for j in range(1,d))]
    w.extend(Q((-1)**(j-1)*comb(d-1,j),j) for j in range(1,d))
    return w

def jordan(d,t):
    return [[t**(j-i)/factorial(j-i) if j>=i else Q(0) for j in range(d)] for i in range(d)]

def main():
    checks=0
    for d in range(2,13):
        w=stencil(d)
        assert all(sum(w[j]*j**k for j in range(d))==int(k==1) for k in range(d))
        for n in range(1,31):
            for h in (Q(1),Q(-2,3),Q(5,4)):
                s=n*h; rows=jordan(d,s)
                # Exact two-sided growth in infinity norm.
                size=max(sum(abs(v) for v in row) for row in rows)
                lower=abs(h)**(d-1)/factorial(d-1)*n**(d-1)
                upper=sum(abs(h)**k/factorial(k) for k in range(d))*n**(d-1)
                assert lower<=size<=upper
                # Last-two-coordinate projection commutes with the native sampled update.
                assert [row[-2:] for row in rows[-2:]]==jordan(2,s)
                assert all(value==0 for row in rows[-2:] for value in row[:-2])
                # The affine stencil exactly leaves only the first superdiagonal.
                matrices=[jordan(d,j*s) for j in range(d)]
                assert all(sum(w[j]*matrices[j][a][b]/s for j in range(d))==int(b==a+1)
                           for a in range(d) for b in range(d))
                checks+=1
    print(f"PASS: {checks} exact stencil, growth, and shear-factor cases through depth 12")
if __name__=="__main__": main()
