#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from math import ceil

def lift(words,k):
    steps=[2*w.count('X')-len(w) for w in words]
    a=[F(len(w),p) for w,p in zip(words,steps)]
    graph={(i,s):[] for i in range(len(words)) for s in (-1,1)}
    for (i,j),c in k.items():
        for s,t in product((-1,1),repeat=2):
            if (t-s)*steps[i]>=0:
                graph[i,s].append(((j,t),(a[i]-a[j])*t,c))
    return graph,steps

def solve(words,k):
    graph,steps=lift(words,k)
    best=F(0); cyc=None; count=0
    def dfs(s,v,path,r,c):
        nonlocal best,cyc,count
        for w,x,y in graph[v]:
            if w==s:
                count+=1
                if (r+x)/(c+y)>best:
                    best=(r+x)/(c+y)
                    cyc=path
            elif w>s and w not in path:dfs(s,w,path+[w],r+x,c+y)
    for v in graph:dfs(v,v,[v],F(0),0)
    phi=dict.fromkeys(graph,F(0))
    for _ in graph:
        new=phi.copy()
        for v in graph:
            for w,r,c in graph[v]:new[w]=max(new[w],phi[v]+r-best*c)
        phi=new
    for v in graph:
        for w,r,c in graph[v]:
            assert r-best*c<=phi[w]-phi[v]
            # Independently check interpolation on ordered integer portal balances.
            for E,x,y in product(range(1,4),range(-3,4),range(-3,4)):
                if abs(x)>E or abs(y)>E or (y-x)*steps[v[0]]<0:continue
                def P(z,b):
                    return ((E-b)*phi[z[0],-1]+(E+b)*phi[z[0],1])/2
                rc=r*w[1]*y
                assert rc-best*c*E<=P(w,y)-P(v,x)
    return best,cyc,count,steps

def replay(words,k,cyc,rho,steps,cycles,budget=None):
    N=len(cyc)
    i=next(i for i in range(N) if cyc[i][1]!=cyc[(i+1)%N][1])
    cyc=cyc[i:]+cyc[:i]
    j=b=t=0
    C=sum(k[cyc[i][0],cyc[(i+1)%N][0]] for i in range(N))
    stepmax=max(map(abs,steps))
    L=max(map(len,words))
    err=N*(C+stepmax)+L
    cushion=4*err+2*C
    for r in range(cycles):
        if budget is not None and budget-j-cushion<3*err+C:break
        for z,(i,s) in enumerate(cyc):
            nxt,v=cyc[(z+1)%N]
            c=k[i,nxt]
            target=(j+c+cushion if budget is None else budget-j-c-cushion)
            rounds=1 if v==s else max(1,ceil(F(v*target-b,steps[i])))
            for ch in words[i]*rounds+'-'*c:
                b+=(ch=='X')-(ch=='Y'); j+=ch=='-'; t+=1
                if budget is not None:assert j+abs(b)<=budget
            assert abs(b-v*target)<=err
    if budget is None:
        assert abs(F(t)-rho*j*j/2)<=20*(cushion+C)*(j+1)*max(map(len,words))
    else:
        assert budget-j<=cushion+3*err+2*C
        assert abs(F(t)-rho*budget*budget/2)<=20*(cushion+C)*(budget+1)*max(map(len,words))
    return t

W=('XYXYXYXYX','X','Y')
g={(0,1):1,(1,0):9,(0,2):9,(2,0):1,(1,2):1,(2,1):1}
strict={e:1 if 2 not in e else 100 for e in g}
models=[(W,g,F(20,3)),(W,strict,F(1,10)),(('XYX','YXY','X'),dict.fromkeys(g,1),F(6)),(('XYX','YY','XYXYX'),g,None)]
total=checks=0
for words,k,expected in models:
    rho,cyc,n,steps=solve(words,k)
    checks+=n
    if expected is not None:assert rho==expected,(rho,cyc)
    assert rho>0 and cyc is not None
    total+=replay(words,k,cyc,rho,steps,30)
    total+=replay(words,k,cyc,rho,steps,10000,5000 if k!=strict else 22000)
z,_,n,_=solve(('XYX','X','YYY'),{(0,1):1,(1,0):1})
assert z==0
checks+=n
print(f'{checks} exact lifted cycles plus interpolated potential checks; {total:,} constructed slots; zero-score case')
