"""Exact query limits for affine certification under a trusted degree cap."""
from itertools import product
from math import comb, prod
from random import Random

def grid(q,n,d):
    return sorted((x for x in product(range(q),repeat=n) if sum(x)<=d),key=lambda x:(sum(x),x))

def smallgrid(q,n,d):
    # Structured sampling without generating the full cube.
    if n==0:
        yield ()
    else:
        for i in range(min(q-1,d)+1):
            for ys in smallgrid(q,n-1,d-i):
                yield (i,)+ys

def newton(q,n,d,oracle):
    coeff={}
    for a in sorted(smallgrid(q,n,d),key=lambda x:(sum(x),x)):
        v=oracle(a)
        for b,c in coeff.items():
            if all(y<=x for x,y in zip(a,b)):
                v-=c*prod(comb(x,y) for x,y in zip(a,b))
        coeff[a]=v%q
    return coeff

def evaluate(q,coeff,x):
    return sum(c*prod(comb(xi,bi) for xi,bi in zip(x,a)) for a,c in coeff.items())%q

def rank(rows,q):
    b={}
    for row in rows:
        a=list(row)
        for i,t in b.items():
            u=a[i]
            if u:a=[(x-u*y)%q for x,y in zip(a,t)]
        if any(a):
            i=next(i for i,x in enumerate(a) if x)
            b[i]=[x*pow(a[i],-1,q)%q for x in a]
    return len(b)

def checks():
    rng=Random(20261213); total=0; evaluated=0
    for q,n,maxn in ((2,2,6),(3,1,4)):
        for n in range(n,maxn+1):
            xs=list(product(range(q),repeat=n))
            for d in range(2,n*(q-1)+1):
                exponents=grid(q,n,d)
                assert set(exponents)==set(smallgrid(q,n,d))
                for _ in range(8):
                    weights=[rng.randrange(q) for b in exponents]; reads=[]
                    def true(x):
                        return sum(w*prod(t**e for t,e in zip(x,b)) for b,w in zip(exponents,weights))%q
                    def ask(x):
                        reads.append(x);return true(x)
                    inferred=newton(q,n,d,ask)
                    assert len(reads)==len(set(reads))==len(exponents)
                    assert all(evaluate(q,inferred,x)==true(x) for x in xs)
                    assert all(c==0 for a,c in inferred.items() if sum(a)>1)==all(w==0 for b,w in zip(exponents,weights) if sum(b)>1)
                    total+=1;evaluated+=len(xs)
    print('Polynomial identification runs:',total,'; held-in-and-out grid evaluations:',evaluated)
    total=0
    for q,n in ((2,2),(2,3),(2,4),(3,1),(3,2),(3,3)):
        xs=list(product(range(q),repeat=n))
        for d in range(2,n*(q-1)+1):
            ex=grid(q,n,d); N=len(ex); A=n+1
            M=[[prod(xi**ei for xi,ei in zip(x,e))%q for e in ex] for x in xs]
            L=[[1,*x] for x in xs]
            cases=range(1<<len(xs)) if len(xs)<=9 else [rng.randrange(1<<len(xs)) for _ in range(300)]+[0,(1<<len(xs))-1]
            for s in cases:
                ii=[k for k in range(len(xs)) if s>>k&1]
                rd=rank([M[i] for i in ii],q);ra=rank([L[i] for i in ii],q)
                ambiguous=(N-rd)>(A-ra)
                if len(ii)<N:
                    assert ambiguous
                if rd==N:
                    assert not ambiguous
                total+=1
    print('Independent observation-subset rank checks:',total)
    for q,k in ((2,56),(3,66)):
        assert sum(1 for _ in smallgrid(q,10,2))==k
    print('Ten inputs: degree-two promise requires 56 binary / 66 ternary queries; unrestricted requires 1024 / 59049.')

def continuation_example():
    states=list(product(range(2),repeat=2))
    xs=[x for x,y in states]
    def minimum(action):
        def parts(seq):
            m={}
            return tuple(m.setdefault(x,len(m)) for x in seq)
        q=parts(xs); transfer=[states.index(action(x,y)) for x,y in states]
        while True:
            r=parts((q[i],q[j]) for i,j in enumerate(transfer))
            if r==q:return len(set(q))
            q=r
    affine=lambda x,y: (0,y)
    nonlinear=lambda x,y: (x*y,y)
    assert [z for z in states if affine(*z)!=nonlinear(*z)]==[(1,1)]
    assert (minimum(affine),minimum(nonlinear))==(2,3)
    print('Same three sampled updates, different exact minimum continuing widths: 2 vs 3.')

if __name__=='__main__': checks(); continuation_example()
