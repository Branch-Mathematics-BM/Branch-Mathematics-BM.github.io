"""Independent numerical checks by direct LP in the original variables."""
from itertools import combinations
from math import isclose,isfinite,inf
from random import Random
import csv
import numpy as np
from scipy.optimize import linprog
from model import bounds,repair,forecast,examples,F,Row
from applications import write,central,select

def solve(A,B,c,limits):
    res=linprog(c,A_ub=np.array(A) if A else None,b_ub=B if B else None,
                bounds=limits,method='highs')
    if res.status==3:
        return -inf
    if res.status==2:
        return inf
    if not res.success:
        raise ArithmeticError(res.message)
    return res.fun

def matrix(rr,d=1,target='T',positive=False,extra=False):
    gr=sorted({r.group for r in rr}|{target})
    size=d+len(gr)+int(extra)
    A,B=[],[]
    for r in rr:
        for sign in [-1,1]:
            v=np.zeros(size)
            x=np.array(r.x if d>1 else [r.x],float)
            assert not r.a or (positive and d==1)
            v[:d]=sign*x-float(r.a)
            v[d+gr.index(r.group)]=sign
            if extra:v[-1]=-1
            A.append(v)
            B.append(float(r.e+sign*r.z))
    limits=[(0 if positive else None,None)]*d+[(None,None)]*len(gr)
    if extra:limits.append((0,None))
    objective=np.zeros(size)
    objective[d+gr.index(target)]=1
    return A,B,limits,objective

def interval(rr,x,d=1,group='T',positive=False):
    A,B,limits,c=matrix(rr,d,group,positive)
    c[:d]=x
    return solve(A,B,c,limits),-solve(A,B,-c,limits)

def consistent(rr,d=1,positive=False):
    A,B,limits,c=matrix(rr,d,positive=positive)
    return solve(A,B,0*c,limits)==0

def extra_cost(rr,positive=False):
    A,B,limits,c=matrix(rr,positive=positive,extra=True)
    c*=0
    c[-1]=1
    return solve(A,B,c,limits)

def same(a,b):
    assert isclose(float(a),float(b),abs_tol=2e-7,rel_tol=1e-8),(a,b)

def exhaustive():
    tbl=[]
    for allrows in examples():
        n=len(allrows)
        for size in range(n+1):
            for rr in combinations(allrows,size):
                a,b,*_=bounds(rr)
                ok=a<=b
                assert consistent(rr)==ok
                assert ok==(n!=4 or size<4)
                l=u=success=''
                if n==6:
                    l,u,*_=forecast(rr,'T',F(2))
                    low,high=interval(rr,2)
                    same(l,low)
                    same(u,high)
                    success=(u-l<=F(5,8))
                    assert success==(size==6)
                tbl.append(dict(example=n,subset=' '.join(r.name for r in rr),n=size,
                      feasible=ok,lo=str(a),hi=str(b),L=str(l),U=str(u),precision_met=success))
    write('all_subsets.csv',tbl)
    print('Subsets verified:',len(tbl))

def sharp(d,prec):
    # d=1 uses scalar x to match the exact arithmetic implementation.
    def vec(x):
        return tuple(x) if d>1 else float(x[0])
    e=d/4
    rr=[]
    zero=np.zeros(d)
    def pair(name,x,z):
        rr.extend([Row(name+'0',name,vec(zero),0,e), Row(name+'1',name,vec(x),z,e)])
    for j,t in enumerate(np.eye(d)):
        pair('A'+str(j)+'-',t,2*e)
        if prec:
            pair('B'+str(j)+'-',t,1/4-2*e)
    pair('T',np.ones(d),3*d/8 if prec else -2*e-1/4)
    return rr

def dimensions():
    tbl=[]
    for d in range(1,11):
        for prec in (False,True):
            rows=sharp(d,prec)
            assert len(rows)==(4*d+2 if prec else 2*d+2)
            for omit in [None]+rows:
                rr=[r for r in rows if r!=omit]
                ok=consistent(rr,d)
                assert ok==(prec or omit is not None)
                l=u=''
                if prec:
                    l,u=interval(rr,2,d)
                    if omit:
                        assert u-l>5*d/8+1e-6
                    else:
                        same(l,d/8)
                        same(u,3*d/4)
                tbl.append(dict(d=d,task='precision' if prec else 'conflict',
                     removed=omit.name if omit else 'none',n=len(rr),feasible=ok,L=l,U=u))
    write('dimension_deletions.csv',tbl)
    print('Sharpness checks, d=1 to 10:',len(tbl))

def randomized():
    random=Random(551123)
    n=0
    for trial in range(400):
        pos=bool(trial%2)
        s=F(random.randint(0 if pos else -8,8),4)
        rr=[]
        for g in range(random.randint(1,6)):
            b=F(random.randint(-20,20),4)
            for j,x in enumerate(random.sample(range(10),random.randint(2,6))):
                a=F(random.randint(0,3),10) if pos else F(0)
                z=b+s*x+F(random.randint(-2,2),10)
                if trial%4 in (2,3):
                    z+=F(random.randint(-10,10),4)
                rr.append(Row(str(len(rr)),str(g),F(x),z,F(random.randint(2,5),10),a))
        exact=repair(rr,pos)[0]
        same(exact,extra_cost(rr,pos))
        low,high,*_=bounds(rr,positive=pos)
        assert consistent(rr,positive=pos)==(low<=high)
        if low<=high:
            n+=1
            l,u,names=forecast(rr,'0',F(11),positive=pos)
            assert len(names)<=6
            ll,uu=interval(rr,11,group='0',positive=pos)
            same(l,ll)
            same(u,uu)
            part=[r for r in rr if r.name in names]
            assert forecast(part,'0',F(11),positive=pos)[:2]==(l,u)
    print('Random feasible forecasts:',n,'of 400 fits and repair checks')

def real_data():
    for separate in [True,False]:
        for k in [0,1,2]:
            rows=central(separate,k)
            min_e=extra_cost(rows,True)
            same(min_e,repair(rows,True)[0])
    rows=central(True,2)
    for name in ['none']+[r.name for r in rows]:
        rr=[r for r in rows if r.name!=name]
        l,u=interval(rr,10,group='GCs',positive=True)
        a,b,_=forecast(rr,'GCs',F(10),positive=True)
        same(a,l)
        same(b,u)
    for f in [.4,.5,.6]:
        rr,_,_=select(f)
        same(extra_cost(rr),repair(rr)[0])
    print('Catalog LP checks passed for 6 mass fits, 56 forecast sets and 3 radial fits.')

if __name__=='__main__':
    exhaustive()
    dimensions()
    randomized()
    real_data()

