from itertools import product
from functools import lru_cache
from fractions import Fraction as F
import json
def classes(seq):
    out={}; return tuple(out.setdefault(t,len(out)) for t in seq)
@lru_cache(None)
def partitions(n):
    if not n:return ((),)
    return tuple(p+(t,) for p in partitions(n-1) for t in range(max(p,default=-1)+2))
def next_partition(obs,P,K):
    n=len(P)
    return classes(tuple((obs[i],tuple(-1 if g[i]<0 else P[g[i]] for g in K)) for i in range(n)))
def depth(obs,K):
    P=classes(obs); levels=[P]
    while True:
        Q=next_partition(obs,P,K)
        if P==Q:return levels
        levels.append(Q);P=Q
def pair_length(obs,K,i,j):
    # Independent shortest word oracle: breadth-first search on state pairs,
    # with an explicit unavailable state not present in source partition.
    frontier={(i,j)}; visited=set()
    dist=0
    while frontier:
        if any(((-1 if a==-1 else obs[a])!=(-1 if b==-1 else obs[b])) for a,b in frontier):
            return dist
        visited|=frontier
        frontier={(g[a] if a>=0 else -1,g[b] if b>=0 else -1)
                  for a,b in frontier for g in K}-visited
        dist+=1
    return None
def check_depth(n,obs,K,count):
    levels=depth(obs,K)
    p=len(set(obs))
    assert len(levels)-1 <= n-p
    for i in range(n):
        for j in range(i):
            expected=pair_length(obs,K,i,j)
            actual=next((k for k,P in enumerate(levels) if P[i]!=P[j]),None)
            assert actual==expected
            count["shortest distinguishing pair"]+=1
    for P,Q in zip(levels,levels[1:]):
        for g in K:
            roots={}
            for i in range(n):
                trans=-1 if g[i]<0 else P[g[i]]
                assert roots.setdefault(Q[i],trans)==trans
                count["tagged countdown handoff"]+=1
    count["finite menus"]+=1
def count_memory(n,R,T,g,count):
    P=depth(tuple(zip(R,T)),(g,))[-1]
    expected=max(len({P[i] for i in range(n) if R[i]==v}) for v in set(R))
    best=n+1
    for A in partitions(n):
        S=tuple(zip(R,A)); check={}
        for i in range(n):
            sig=(T[i],S[g[i]])
            if check.setdefault(S[i],sig)!=sig:break
        else:best=min(best,len(set(A)))
    assert expected==best
    count["minimum legacy tag counts"]+=1
def context(K,count):
    # all 2×3 binary response tables: derive row and column classes,
    # independently exhaust each local interface partition pair.
    B=(K[:3],K[3:])
    Q0=classes(B)
    Q1=classes(zip(*B))
    joint=len(set(K))
    admissible=[]
    for a,b in product(partitions(2),partitions(3)):
        trace={}
        if all(trace.setdefault((a[i],b[j]),B[i][j])==B[i][j] for i,j in product(range(2),range(3))):
            admissible.append((len(set(a)),len(set(b))))
    assert (len(set(Q0)),len(set(Q1))) in admissible
    assert all(u>=len(set(Q0)) and v>=len(set(Q1)) for u,v in admissible)
    assert len(set(Q0))*len(set(Q1))>=joint
    for U,V in product(range(8),repeat=2):
        agree=lambda a,b,subset: all(B[a][j]==B[b][j] for j in range(3) if subset>>j&1)
        assert agree(0,1,U|V)==(agree(0,1,U) and agree(0,1,V))
        if U&V==V and agree(0,1,U):assert agree(0,1,V)
        count["adaptive context identities"]+=1
    count["independent interface minimality"]+=1
def run():
    from collections import Counter
    count=Counter()
    for n in range(1,5):
        for obs,g in product(partitions(n),product(range(-1,n),repeat=n)):
            check_depth(n,obs,(g,),count)
        for R,T,g in product(partitions(n),partitions(n),product(range(n),repeat=n)):
            count_memory(n,R,T,g,count)
    n=3
    for obs,g,f in product(partitions(n),product(range(-1,n),repeat=n),product(range(-1,n),repeat=n)):
        check_depth(n,obs,(g,f),count)
    for n in range(2,19):
        for p in range(2,n+1):
            m=n-p+2; obs=(0,)+(1,)*(m-1)+tuple(range(2,p))
            g=tuple(max(i-1,0) if i<m else i for i in range(n))
            assert len(depth(obs,(g,)))-1==n-p
            count["sharp total chains"]+=1
        obs=(0,)*n; g=tuple(range(-1,n-1))
        assert len(depth(obs,(g,)))-1==n-1
        count["sharp partial chains with constant task"]+=1
    for case in product(range(2),repeat=6):context(case,count)
    for H,R,u in product(range(1,18),range(5),range(5)):
        c=[R+sum(((i+u)**2)%7 for i in range(h)) for h in range(H+1)]
        d=[c[0]]+[c[i]-c[i-1] for i in range(1,len(c))]
        assert sum(c)==sum((H+1-j)*d[j] for j in range(H+1))
        assert (H+1)*c[-1]-sum(c)==sum(j*d[j] for j in range(1,H+1))
        count["retention accounting identities"]+=1
    # Independent direct iterates of z -> Lz with defects ±δ.
    for L,d in product((F(0),F(1,2),F(1),F(3,2),F(2)),(F(0),F(1,8),F(1))):
        a=b=F(0)
        for k in range(1,30):
            a,b=L*a+d,L*b-d
            assert abs(a-b)==2*d*sum(L**j for j in range(k))
            count["sharp generic residual recurrence"]+=1
    print(json.dumps(dict(sorted(count.items())),indent=2))
    print("TOTAL",sum(count.values()))
if __name__=="__main__":run()
