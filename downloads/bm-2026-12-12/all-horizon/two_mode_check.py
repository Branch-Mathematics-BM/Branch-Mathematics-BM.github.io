"""Exact threshold extrema for a rational sequence with two decaying real modes."""
from fractions import Fraction as F
from itertools import product

def positive_candidates(c,a,b,l,m):
    assert 0 < m < l < 1
    result = [(0,c+a+b),(None,c)]
    # A+B*(m/l)**n has the sign of s[n+1]-s[n].
    A,B = a*(l-1), b*(m-1)
    s0 = A+B
    if s0*A < 0:
        r=m/l
        def crossed(n):
            return (A+B*r**n)*A >= 0
        hi=1
        while not crossed(hi): hi*=2
        lo=0
        while hi-lo>1:
            mid=(lo+hi)//2
            if crossed(mid): hi=mid
            else: lo=mid
        for n in (hi,hi+1):
            result.append((n,c+a*l**n+b*m**n))
    return result

def candidates(c,a,b,l,m):
    """Pairs (finite step or None for limiting value, exact margin)."""
    c,a,b,l,m=map(F,(c,a,b,l,m))
    assert 0 < abs(l) < 1 and 0 < abs(m) < 1
    if l>0 and m>0 and l!=m:
        return positive_candidates(c,a,b,l,m) if l>m else positive_candidates(c,b,a,m,l)
    result=[]
    for parity in (0,1):
        s,t=a*l**parity,b*m**parity
        L,M=l*l,m*m
        if L == M:
            es=[(0,c+s+t),(None,c)]
        elif L > M:
            es=positive_candidates(c,s,t,L,M)
        else:
            es=positive_candidates(c,t,s,M,L)
        result.extend((None if n is None else 2*n+parity,y) for n,y in es)
    return result

def checks():
    u,v=(1,-1,0),(1,1,-2)
    K=[[F(1,3)+F(u[i]*u[j],4)+F(v[i]*v[j],24) for j in range(3)] for i in range(3)]
    assert all(sum(row)==1 and min(row)>0 for row in K)
    law=[F(1,3)+F(u[i]+v[i],12) for i in range(3)]
    laws=[]
    for i in range(25):
        assert law==[F(1,3)+(F(1,2)**i*u[j]+F(1,4)**i*v[j])/12 for j in range(3)]
        laws.append(law)
        law=[sum(law[k]*K[k][j] for k in range(3)) for j in range(3)]
    laws.append([F(1,3)]*3)
    checks=0
    for scope in product((0,1),repeat=3):
        if not any(scope): continue
        for fail in product((0,1),repeat=3):
            if any(f>a for f,a in zip(fail,scope)): continue
            for q in (F(i,32) for i in range(33)):
                w=[f-q*s for f,s in zip(fail,scope)]
                c=sum(w)/3
                a=sum(x*y for x,y in zip(w,u))/12
                b=sum(x*y for x,y in zip(w,v))/12
                predicted = [v for n,v in candidates(c,a,b,F(1,2),F(1,4))]
                # By step 23 the first-difference sign, if nonconstant,
                # has reached its limiting sign (explicitly checked here).
                A,B=-a/2,-b*F(3,4)
                assert not A or abs(A)>abs(B)*F(1,2)**23
                direct = [sum(x*y for x,y in zip(p,w)) for p in laws]
                assert (min(predicted),max(predicted))==(min(direct),max(direct))
                checks+=1
    print(f'Exact conditional threshold comparisons: {checks}')
    vals=(-F(2,3),-F(1,2), F(1,2), F(2,3))
    checks=0
    for a,b,l,m in product(range(-4,5),range(-4,5),vals,vals):
        tested=[v for _,v in candidates(0,a,b,l,m)]
        # A separate finite sum baseline plus limit: prove tails monotone
        # by bounding the smaller spectral term in each parity difference.
        for p in (0,1):
            pairs=sorted(((l*l,a*l**p),(m*m,b*m**p)),reverse=True)
            (L,s),(M,t)=pairs
            assert L==M or not s or abs(s*(L-1))>abs(t*(M-1))*(M/L)**20
        direct=[a*l**n+b*m**n for n in range(43)]+[F(0)]
        assert (min(tested),max(tested))==(min(direct),max(direct))
        checks+=1
    print(f'Exact signed-mode comparisons: {checks}')
    risk=candidates(F(2,3),F(1,12),-F(1,12),F(1,2),F(1,4))
    assert max(risk,key=lambda pair:pair[1])==(1,F(11,16))
    assert all(y<F(1) for n,y in candidates(1,-1,0,F(1,2),F(1,4)) if n is not None)
    print('Receiver fixture: worst risk 11/16 at step 1; initial and limiting risk 2/3')

if __name__=='__main__':
    checks()
