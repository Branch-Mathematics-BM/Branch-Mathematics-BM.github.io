from fractions import Fraction as F
from itertools import combinations, product
from random import Random

B=set(product(range(2),repeat=2))
G=set(product(range(2),repeat=3))

def edge(p,q,S):
    lo=max(F(0),p+q-1); hi=min(p,q)
    for z in (lo,hi,F(0),p,q,p+q-1):
        if lo<=z<=hi and all(a==0 or xy in S for xy,a in
            zip(((0,0),(0,1),(1,0),(1,1)),(1-p-q+z,q-z,p-z,z))):
            return True
    return False

def independent_solution(s,b):
    t=len(s)
    M=[[F(1 if i==0 else v[i-1]) for v in s]+[b[i]] for i in range(4)]
    for j in range(t):
        k=next((i for i in range(j,4) if M[i][j]),None)
        if k is None: return False
        M[j],M[k]=M[k],M[j]
        c=M[j][j]; M[j]=[v/c for v in M[j]]
        for i in range(4):
            if i==j: continue
            c=M[i][j]
            if c: M[i]=[x-c*y for x,y in zip(M[i],M[j])]
    return all(M[i][-1]>=0 for i in range(t)) and all(M[i][-1]==0 for i in range(t,4))

def global_law(p,S):
    # Any feasible nonnegative solution has one with independent support.
    for k in range(1,min(4,len(S))+1):
        for s in combinations(sorted(S),k):
            if independent_solution(s,(F(1),*p)): return True
    return False

def join(L,R):
    return {z for z in G if z[:2] in L and z[1:] in R}

rng=Random(892)
rounds=0
for case in range(96):
    P=[[[F(rng.randrange(5),4) for _ in range(2)] for _ in range(3)] for _ in range(2)]
    if case%4==0: L,R=set(B),set(B)
    elif case%4==1: L,R=B-{(1,1)},B-{(1,1)}
    else: L,R=({x for x in B if rng.randrange(4)} for _ in range(2))
    S=join(L,R)
    for _ in range(9):
        TL={x for x in L if all(edge(T[0][x[0]],T[1][x[1]],L) for T in P)}
        TR={x for x in R if all(edge(T[1][x[0]],T[2][x[1]],R) for T in P)}
        SS={x for x in S if all(global_law([T[i][x[i]] for i in range(3)],S) for T in P)}
        assert SS==join(TL,TR)
        rounds+=1
        if (L,R)==(TL,TR): break
        L,R,S=TL,TR,SS
    else: raise AssertionError("path pruning bound exceeded")

T={z for z in G if sum(z)<=1}
for i in range(61):
    p=F(i,60)
    assert edge(p,p,B-{(1,1)})==(p<=F(1,2))
    assert global_law([p]*3,T)==(p<=F(1,3))

for n in range(3,12):
    equality={(0,0),(1,1)}; opposite=B-equality
    assert edge(F(1,2),F(1,2),equality) and edge(F(1,2),F(1,2),opposite)
    assert not any(all(x[i]==x[i+1] for i in range(n-1)) and x[-1]!=x[0]
                   for x in product(range(2),repeat=n))
print(f"PASS: 96 controlled path cases ({rounds} rounds), 61 triangle rates, and 9 cycle witnesses.")
