"""Two-tag profile criterion, constructive solver and independent replay."""
from itertools import product
from random import Random

def rows(V,S,C):
    n=len(V[0]); bit={}; out=[]
    for a,step in enumerate(V):
        for r,v in enumerate(step):
            i=bit.setdefault((a,C[a][r]),n+len(bit))
            out.append(((1<<r)^(1<<v)^(1<<i),S[a][r]))
    return out

def solve(eq):
    pivot={}
    for i,(mask,v) in enumerate(eq):
        proof=1<<i
        while mask:
            p=mask.bit_length()-1
            if p not in pivot:
                pivot[p]=(mask,v,proof)
                break
            m,b,w=pivot[p]
            mask^=m;v^=b;proof^=w
        else:
            if v:return None,proof
    solution=0
    for p in sorted(pivot):
        m,b,_=pivot[p]
        if ((solution&m).bit_count()&1)!=b:solution|=1<<p
    return solution,None

def brute(V,S,C):
    n=len(V[0])
    for h0 in product((0,1),repeat=n):
        h=tuple((i,1-i) for i in h0)
        dictionary={}
        valid=True
        for a,step in enumerate(V):
            for r,v in enumerate(step):
                for b in (0,1):
                    key=(a,C[a][r],h[r][b]);value=h[v][b^S[a][r]]
                    if dictionary.setdefault(key,value)!=value:
                        valid=False
        if valid:return True
    return False

counts=[0,0]
def test(V,S,C):
    eq=rows(V,S,C);x,w=solve(eq)
    assert (x is not None)==brute(V,S,C)
    if x is not None:
        assert all(((x&m).bit_count()&1)==b for m,b in eq)
        counts[0]+=1
    else:
        m=b=0
        for i,(u,v) in enumerate(eq):
            if (w>>i)&1:m^=u;b^=v
        assert m==0 and b==1
        counts[1]+=1

assert solve(rows([(1,2,0)],[(1,0,0)],[(0,0,0)]))[0] is not None
assert solve(rows([(1,0)],[(1,0)],[(0,0)]))==(None,3)
for n in range(1,5):
    for V,S in product(product(range(n),repeat=n),product(range(2),repeat=n)):
        test([V],[S],[(0,)*n])
for v0,v1,s0,s1,c0,c1 in product(product(range(2),repeat=2),product(range(2),repeat=2),
    product(range(2),repeat=2),product(range(2),repeat=2),[(0,0),(0,1)],[(0,0),(0,1)]):
    test([v0,v1],[s0,s1],[c0,c1])
rng=Random(2718)
for _ in range(1200):
    n=rng.randint(2,7); m=rng.randint(2,4)
    def mat(k):return [tuple(rng.randrange(k) for _ in range(n)) for _ in range(m)]
    test(mat(n),mat(2),mat(rng.randint(1,n)))
print(f"{sum(counts)} exact comparisons, including {counts[1]} independently checked failure certificates.")
