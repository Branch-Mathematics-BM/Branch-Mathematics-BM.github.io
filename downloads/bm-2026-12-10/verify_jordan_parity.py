from fractions import Fraction as F
from math import factorial
from random import Random

def shift(x,k):
    return x[k:]+(0,)*k

def exp_shift(t,x):
    return tuple(sum(t**k*shift(x,k)[i]*F(1,factorial(k)) for k in range(len(x)))
                 for i in range(len(x)))

def derivative_stencil(q):
    # Expand each Lagrange cardinal polynomial, then read its linear coefficient.
    w=[]
    for j in range(q+1):
        p=[F(1)]
        for k in range(q+1):
            if k==j: continue
            p=[F(1,j-k)*((p[i-1] if i else 0)-k*(p[i] if i<len(p) else 0))
               for i in range(len(p)+1)]
        w.append(p[1])
    return w

rng=Random(942)
stencils=0
for q in range(1,9):
    c=derivative_stencil(q)
    for k in range(q+1):
        assert sum(a*j**k for j,a in enumerate(c)) == (k==1)
    for h in (F(1), F(-2,3), F(7,8)):
        w=tuple(F(rng.randrange(-9,10),5) for _ in range(q+1))
        for L in (1,3,7,30):
            pieces=[exp_shift(j*L*h,tuple(a*z/(L*h) for z in w)) for j,a in enumerate(c)]
            assert tuple(map(sum,zip(*pieces)))==shift(w,1)
            stencils+=1

trials=0
for n in range(1,40):
    for h in (F(1),F(-2,3)):
        for _ in range(8):
            x=tuple(F(rng.randrange(-10,11),7) for _ in range(3))
            p,m=exp_shift(n*h,x),exp_shift(-n*h,x)
            assert tuple(a-b for a,b in zip(p,m))==tuple(2*n*h*a for a in shift(x,1))
            assert p[1:]==(x[1]+n*h*x[2],x[2])
            # A^k on the code is (z0+k*z1,z1), in the max norm.
            def advance(z,k):
                return z[0]+k*z[1],z[1]
            def add(a,b):
                return tuple(x+y for x,y in zip(a,b))
            def sub(a,b):
                return tuple(x-y for x,y in zip(a,b))
            err={j:tuple(F(rng.randrange(-4,5),4) for _ in range(2)) for j in range(-n,n)}
            z=tuple(F(rng.randrange(-10,11),4) for _ in range(2))
            u=v=z
            for j in range(n):
                u=add(advance(u,1),err[j])
                v=advance(sub(v,err[-1-j]),-1)
            residual=sub(sub(u,v),(2*n*z[1],0))
            assert max(map(abs,residual))<=2*n+n*n
            assert sum(range(n))+sum(range(1,n+1))==n*n
            trials+=1
print(f'PASS: {stencils} exact stencil identities and {trials} opposite-time/recurrence checks.')
