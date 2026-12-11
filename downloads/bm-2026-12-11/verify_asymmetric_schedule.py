#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from math import ceil, gcd

def portal_dp(a,b,u,v,d):
    assert u+v>0
    best,j,i,starts=0,0,0,{0:0}
    while starts:
        w=(a,b)[i%2]
        z=(u,v)[i%2]
        delta=w.count('X')-w.count('Y')
        live={}
        nxt={}
        for x in (range(-d,d+1) if delta>0 else range(d,-d-1,-1)):
            if x in live:
                best=max(best,live[x]+min(z,d-j-abs(x)))
                if j+z+abs(x)<=d:
                    nxt[x]=live[x]+z
            if x not in live and x not in starts:continue
            t=max(starts.get(x,-1),live.get(x,-1))
            y=x
            for c in w:
                y+=1 if c=='X' else -1
                if j+abs(y)>d:break
                t+=1
                best=max(best,t)
            else:
                live[y]=max(live.get(y,-1),t)
        j+=z
        i+=1
        starts=nxt
    return best

def replay(a,b,u,v,n,d=None):
    p=a.count('X')-a.count('Y')
    q=b.count('Y')-b.count('X')
    h=F(u+v,2)
    W=F(len(a),p)+F(len(b),q)
    ell=max(len(a),len(b))
    g=F(abs(u-v),2)
    K=ceil(max(p,q)+ell+h+g)+1
    t=j=bal=0
    weighted=F(0)
    for i in range(1,n+1):
        target=h*i if d is None else d-h*i-K
        if target<1 and d is not None:break
        w,z,k,sgn=(a,u,p,1) if i%2 else (b,v,q,-1)
        rounds=max(1,ceil((target-sgn*bal)/k))
        cap=d if d is not None else (u+v)*i+int(g)+max(p,q)+ell
        for c in w*rounds+'-'*z:
            t+=1
            bal+=(c=='X')-(c=='Y')
            j+=c=='-'
            assert j+abs(bal)<=cap
        assert target<=sgn*bal<target+k
        wgt=F(len(w),k)
        assert t-j==weighted+wgt*sgn*bal
        weighted+=W*sgn*bal
        if d is None:
            assert abs(t-W*h*i*i/2)<=i*(W*(h+max(p,q))+h+g)
    return t

words=[('XYX','YXY'),('XXYXX','YYYX'),('X','YY'),('XYXXXX','YYXYYYY'),('YXX','XYY')]
budgets=(24,49,100,180)
samples=slots=0
for (a,b),(u,v) in product(words,[(0,1),(1,0),(1,1),(1,4),(4,2),(5,5)]):
    h=F(u+v,2)
    g=F(abs(u-v),2)
    W=F(len(a),2*a.count('X')-len(a))+F(len(b),2*b.count('Y')-len(b))
    for d in budgets:
        exact=portal_dp(a,b,u,v,d)
        witness=replay(a,b,u,v,ceil(d/h)+1,d)
        terms=sum(max(0,d-h*i+g) for i in range(1,ceil((d+g)/h)+1))
        upper=W*terms+d+2*d*W+max(len(a),len(b))+max(u,v)
        assert witness<=exact<=upper
        samples+=1
    slots+=replay(a,b,u,v,211)
for d in range(1,31):
    assert portal_dp('XYX','YXY',1,1,d)==3*d*d-2*d+2
    samples+=1
for a,b in words:
    p,q=2*a.count('X')-len(a),2*b.count('Y')-len(b)
    g=gcd(p,q)
    w=a*(q//g)+b*(p//g)
    assert w.count('X')==w.count('Y')
print(f'{samples} exact finite-horizon cases; {slots:,} constructive slots; {len(words)} zero-delay cycles')
