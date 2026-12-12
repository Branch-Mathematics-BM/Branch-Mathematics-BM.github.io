from fractions import Fraction as F
from itertools import product
from math import factorial
from decimal import Decimal, localcontext

def log_bounds(r,N=100):
    assert r>=1
    z=(r-1)/(r+1)
    l=2*sum((z**(2*j+1)/F(2*j+1) for j in range(N)),F(0))
    err=2*z**(2*N+1)/((2*N+1)*(1-z*z))
    return l,l+err

def sign(t):
    low,high=log_bounds(1+t)
    r=2*t/(1+t)
    if high<r:return -1
    if r<low:return 1
    raise AssertionError("precision insufficient for sign")

l,r=F(3),F(4)
assert sign(l)==-1 and sign(r)==1
for _ in range(70):
    m=(l+r)/2
    if sign(m)==-1:l=m
    else:r=m
def decimal(x):
    return Decimal(x.numerator)/Decimal(x.denominator)
with localcontext() as ctx:
    ctx.prec=44
    t=decimal((l+r)/2)
    c=t.sqrt()/(1+t)
    print("Root approx:",round(t,19))
    print("Sharp heat coefficient approx:",round(c,19))
# Compare c^2 with rational squared bounds, exactly, using monotonicity for t>1.
assert F('0.4023')**2<r/(1+r)**2<=l/(1+l)**2<F('0.4025')**2
print("Exact interval certificate: 0.4023 < c < 0.4025")

def lagrange(n):
    cols=[]
    for j in range(n):
        p=[F(1)]
        for k in range(n):
            if k==j:continue
            old=p
            p=[F(0)]*(len(old)+1)
            for i,x in enumerate(old):
                p[i] -= k*x/F(j-k)
                p[i+1]+= x/F(j-k)
        cols.append(p)
    return cols
def diff_at(p,r,i):
    return sum(p[k]*F(factorial(k),factorial(k-r))*i**(k-r) for k in range(r,len(p)))
checks=monomials=0
for n in range(2,11):
    cols=lagrange(n)
    for r in range(1,n):
        D=[]
        for i in range(n):
            row=tuple(diff_at(col,r,i) for col in cols)
            # Independent reconstruction on every basis monomial.
            for k in range(n):
                got=sum(j**k*x for j,x in enumerate(row))
                exp=0 if k<r else F(factorial(k),factorial(k-r))*i**(k-r)
                assert got==exp
                monomials+=1
            formula=sum(map(abs,row))
            exact=max(abs(sum(a*x for x,a in zip(row,p))) for p in product((-1,1),repeat=n))
            assert exact==formula
            D.append(exact)
            checks+=1
        if n==3: assert max(D)==4
print("Exact Lagrange derivative norm rows (all sign vectors per row):",checks)
print("Exact monomial reconstruction comparisons:",monomials)
