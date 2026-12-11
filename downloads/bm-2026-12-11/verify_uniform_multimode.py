#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from collections import deque
from math import ceil

def exact(words,k,d):
    start=(0,0,False,0,0,0)
    D={start:0}
    q=deque([start])
    best=0
    while q:
        z=q.popleft()
        i,p,f,r,j,b=z
        t=D[z]
        if r: N=[((i,0,False,r-1,j+1,b),1)]
        else:
            w=words[i]
            pos=(p+1)%len(w)
            N=[((i,pos,f or pos==0,0,j,b+2*(w[p]=='X')-1),1)]
            if f and p==0:N.extend(((x,0,False,k,j,b),0) for x in range(len(words)) if x!=i)
        for n,dt in N:
            if n[4]+abs(n[5])<=d and t+dt>D.get(n,-1):
                D[n]=t+dt
                best=max(best,t+dt)
                q.append(n)
    return best

def best_modes(words):
    step=[2*w.count('X')-len(w) for w in words]
    wt=[F(len(w),abs(s)) for w,s in zip(words,step)]
    return [max((i for i,s in enumerate(step) if s*p>0),key=lambda i:wt[i]) for p in (1,-1)],step,wt

def replay(words,k,n):
    I,step,wt=best_modes(words)
    bal=j=t=0
    sig=1
    W=wt[I[0]]+wt[I[1]]
    ptraw=F(0)
    for s in range(1,n+1):
        i=I[(s-1)%2]
        count=max(1,ceil(F(k*s-sig*bal,abs(step[i]))))
        bal+=step[i]*count
        t+=len(words[i])*count+k
        j+=k
        assert 2*k*s<=j+abs(bal)<2*k*s+abs(step[i])
        assert t-j==ptraw+wt[i]*sig*bal
        ptraw+=W*sig*bal
        sig=-sig
    return t

models=[('XYX','YXY','X'),('XXY','Y','YXYXY'),('YYX','X','XYXYX','Y'),('X','YYY','XYXYXYX','YXY'),('XX','YYX','XYX','YYYX')]
checks=slots=0
for words,k,d in product(models,range(1,4),range(1,15)):
    I,step,wt=best_modes(words)
    W=sum(wt[i] for i in I)
    t=exact(words,k,d)
    cap=W*sum(max(0,d-k*s) for s in range(1,d//k+1))+2*d*W+d+max(map(len,words))
    assert t<=cap
    checks+=1
for words,k in product(models,range(1,5)):slots+=replay(words,k,400)
# An inferior same-sign mode does not improve this finite envelope.
for d in range(1,20):
    assert exact(('XYX','YXY','X'),1,d)==3*d*d-2*d+2
    checks+=1
sample='XYX-'+'XY'*400
bal=j=0
for c in sample:
    bal+=(c=='X')-(c=='Y')
    j+=c=='-'
    assert j+abs(bal)<=3
assert len(sample)>282
print(f'{checks} exact finite searches; {slots:,} constructive slots; neutral-mode separation')
