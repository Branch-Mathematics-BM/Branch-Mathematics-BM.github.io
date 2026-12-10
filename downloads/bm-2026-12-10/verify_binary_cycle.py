#!/usr/bin/env python3
from fractions import Fraction as Q
from collections import defaultdict, deque
from itertools import product
from random import Random

def odd_min(in_cost,out_cost):
    prev=[0,None]; parents=[]
    for yes,no in zip(in_cost,out_cost):
        new=[None,None]; parent=[None,None]
        for p in (0,1):
            if prev[p] is None: continue
            for z,c in ((0,no),(1,yes)):
                target=p^z; val=prev[p]+c
                if new[target] is None or val<new[target]:
                    new[target]=val; parent[target]=(p,z)
        parents.append(parent); prev=new
    z=[]; p=1
    for parent in reversed(parents):
        p,bit=parent[p]; z.append(bit)
    return prev[1],tuple(reversed(z))

def choose(lo,hi):
    assert all(a<=b for a,b in zip(lo,hi))
    worst,w=odd_min([1-a for a in lo],hi)
    if worst<1: return None,worst
    val,F=odd_min([1-a for a in lo],lo)
    if val>=1: return lo,worst
    end=[a if z else b for a,b,z in zip(lo,hi,F)]
    den=sum(1-x if z else x for x,z in zip(end,F))-val
    t=(1-val)/den
    d=[a+t*(b-a) for a,b in zip(lo,end)]
    assert odd_min([1-a for a in d],d)[0]>=1
    return d,worst

def edge(p,q,d):
    return ((1-(p+q+d)/2,(q-p+d)/2),((p-q+d)/2,(p+q-d)/2))

def split(tables):
    n=len(tables); S=2*n; T=S+1
    cap=defaultdict(Q); orig={}; adj=defaultdict(list)
    def add(a,b,v):
        assert v>=0
        cap[a,b]=v; orig[a,b]=v
        adj[a].append(b); adj[b].append(a)
    need=sum(tables[-1][a][1] for a in (0,1))
    add(S,1,need)
    for i in range(n-1):
        for a,b in product(range(2),repeat=2):
            add(2*i+a,2*(i+1)+b,tables[i][a][b])
    for a in (0,1): add(2*(n-1)+a,T,tables[-1][a][1])
    total=Q(0)
    while total<need:
        prev={S:None}; queue=deque([S])
        while queue and T not in prev:
            a=queue.popleft()
            for b in adj[a]:
                if b not in prev and cap[a,b]>0: prev[b]=a; queue.append(b)
        if T not in prev: return None
        path=[]; b=T
        while b!=S:
            a=prev[b]; path.append((a,b)); b=a
        delta=min(cap[e] for e in path)
        for a,b in path:
            cap[a,b]-=delta; cap[b,a]+=delta
        total+=delta
    out=[]
    for u in (0,1):
        flows=[]
        for i in range(n-1):
            rows=[]
            for a in (0,1):
                row=[]
                for b in (0,1):
                    e=(2*i+a,2*(i+1)+b)
                    row.append(orig[e]-cap[e] if u else cap[e])
                rows.append(row)
            flows.append(rows)
        marginal=[sum(tables[-1][a][b] for a in (0,1)) if b==u else 0 for b in (0,1)]
        for rows in flows:
            assert [sum(row) for row in rows]==marginal
            marginal=[sum(rows[a][b] for a in (0,1)) for b in (0,1)]
        assert marginal==[tables[-1][a][u] for a in (0,1)]
        out.append(flows)
    for i in range(n-1):
        for a,b in product(range(2),repeat=2):
            assert sum(f[i][a][b] for f in out)==tables[i][a][b]
    return out

def main():
    lo=[Q(1,10),Q(1,10),Q(1)]
    assert choose(lo,lo)==(None,Q(1,5))
    assert split([edge(a,b,d) for a,b,d in zip([Q(2,5),Q(1,2),Q(3,5)],[Q(1,2),Q(3,5),Q(2,5)],lo)]) is None
    rng=Random(12010); checks=0
    for n in range(3,12):
        for _ in range(20):
            words=[[rng.randrange(2) for i in range(n)] for j in range(7)]
            p=[sum(Q(w[i],len(words)) for w in words) for i in range(n)]
            actual=[sum(Q(w[i]!=w[(i+1)%n],len(words)) for w in words) for i in range(n)]
            lo=[];hi=[]
            for i,(a,b) in enumerate(zip(p,p[1:]+p[:1])):
                lo.append(rng.choice([abs(a-b),actual[i]]))
                hi.append(rng.choice([min(a+b,2-a-b),actual[i]]))
            d,_=choose(lo,hi)
            assert d is not None and all(a<=c<=b for a,b,c in zip(lo,hi,d))
            assert split([edge(p[i],p[(i+1)%n],d[i]) for i in range(n)]) is not None
            checks+=1
    window_checks=0
    for n in range(3,256,2):
        k=(n-1)//2; D=2*n*n; H=2*n*k+1
        desired=[H-(n if i==0 else 0) for i in range(n)]
        w=[0]*n
        for t in range(1,n):
            i=t*k%n
            w[i]=w[(i-k)%n]+desired[i]-desired[i-1]
        assert w[0]-w[-k]==desired[0]-desired[-1]
        shift=Q(D-sum(w),n)
        w=[v+shift for v in w]
        assert min(w)>=Q(D,2*n) and sum(w)==D and n*H>k*D
        for i in range(n):
            assert sum(w[(i-t)%n] for t in range(k))==desired[i]
            inds={2*(i+t)%n for t in range(k)}
            assert len(inds)==k and not any((j+1)%n in inds for j in inds)
            window_checks+=1
    print(f"PASS: {checks} exact cycle samplers, triangle rejection, {window_checks} odd-cycle windows and independent sets")
if __name__=="__main__": main()
