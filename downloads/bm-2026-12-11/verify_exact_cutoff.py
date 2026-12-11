#!/usr/bin/env python3
from fractions import Fraction as Q
from itertools import product
from math import floor, ceil
from collections import deque

def formula(a,b,u,v,d):
    ans=(a*d,0)
    if d<=u:return ans
    c=u+v
    for e in (0,1):
        lo=1-e
        I=e*u
        hi=(d-I)//c
        if (d-I)%c==0 and (u if e else v)==0:hi-=1
        if lo>hi:continue
        def f(k):
            s=2*k+e
            J=c*k+I
            js=c*k*(k+e)+u*(k+e)
            return J+(a+b)*(s*d-js)+(b if e else a)*(d-J)
        alpha=(f(2)-2*f(1)+f(0))//2
        beta=f(1)-f(0)-alpha
        vertex=max(lo,min(hi,Q(-beta,2*alpha)))
        for k in (floor(vertex),ceil(vertex)):
            ans=max(ans,(f(k),2*k+e))
    return ans

def exact(x,y,u,v,d):
    # State is (mode, word position, has finished round, idle left, J, balance).
    start=(0,0,False,0,0,0)
    dist={start:0}
    todo=deque([start])
    best=0
    while todo:
        z=todo.popleft()
        k,p,f,left,j,b=z
        t=dist[z]
        moves=[]
        if left:
            moves.append(((k,0,False,left-1,j+1,b),1))
        else:
            w=(x,y)[k]
            q=(p+1)%len(w)
            moves.append(((k,q,f or q==0,0,j,b+(1 if w[p]=='X' else -1)),1))
            if p==0 and f:moves.append(((1-k,0,False,(u,v)[k],j,b),0))
        for n,dt in moves:
            if n[4]+abs(n[5])<=d and dist.get(n,-1)<t+dt:
                dist[n]=t+dt
                best=max(best,t+dt)
                todo.append(n)
    return best

def witness(a,b,u,v,d,s):
    x='XY'*(a//2)+'X'
    y='YX'*(b//2)+'Y'
    j=z=0
    out=[]
    for i in range(s+1):
        k=i%2
        sign=1-2*k
        cost=(u,v)[k] if i<s else 0
        R=d-j-cost
        rounds=R-sign*z
        assert rounds>=int(i<s)
        out.extend([(x,y)[k]*rounds,'-'*cost])
        j+=cost
        z=sign*R
    j=z=0
    for ch in ''.join(out):
        j+=ch=='-'
        z+=(ch=='X')-(ch=='Y')
        assert j+abs(z)<=d
    return sum(map(len,out))

checks=slots=0
for a,b,u,v,d in product((1,3,5,9),(1,3,7),range(4),range(4),range(13)):
    if u+v==0:continue
    t,s=formula(a,b,u,v,d)
    assert t==exact('XY'*(a//2)+'X','YX'*(b//2)+'Y',u,v,d),(a,b,u,v,d,t,s)
    assert t==witness(a,b,u,v,d,s)
    checks+=1
    slots+=t
for d in range(1,501):assert formula(3,3,1,1,d)[0]==3*d*d-2*d+2
assert exact('XXY','YYX',1,1,1)==1 and formula(3,3,1,1,1)[0]==3
print(f'{checks:,} exact prefix searches, {slots:,} constructive slots, 500 symmetric checks, and one boundary counterexample')
