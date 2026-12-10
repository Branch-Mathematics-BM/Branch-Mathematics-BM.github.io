#!/usr/bin/env python3
"""Rational replay of sharp shared binary Root witness and uniform repair."""
from fractions import Fraction as F

def prob_from_moments(k, m):
    return [sum((-1 if (x&s).bit_count()%2 else 1)*v
                for s,v in m.items())/2**k for x in range(2**k)]

def verify(k, free, biased):
    d=len(free)
    a=F(1,5) if biased else F(0)
    baseline={s:a**s.bit_count() for s in range(2**k)}
    baseline[0]=F(1)
    p0=prob_from_moments(k,baseline)
    e=min(p0)*2**k/(4*d)
    checks=0
    def law(changes):
        m={s:v+changes.get(s,F(0)) for s,v in baseline.items()}
        p=prob_from_moments(k,m)
        assert min(p)>0 and sum(p)==1
        for s,v in m.items():
            assert sum((-1 if (x&s).bit_count()%2 else 1)*px
                       for x,px in enumerate(p))==v
        return p
    def violation(p):
        out=[]
        for s in free:
            available=sum(px for x,px in enumerate(p) if (x&s).bit_count()%2==0)
            target=(1+baseline[s]+e)/2
            assert 0<target<1
            out.append(max(F(0),target-available))
        out.append(max(F(0),p[0]-p0[0]))
        return out
    for omitted in range(d+1):
        moves={s: (-(d-1)*e if j==omitted else e) for j,s in enumerate(free)}
        v=violation(law(moves))
        assert v[omitted]>0 and all(value==0 for j,value in enumerate(v) if j!=omitted)
        checks+=1
    r=d*e/(2**k+2*d)
    assert violation(law({s:e-2*r for s in free}))==[r]*(d+1)
    return checks+1

if __name__=='__main__':
    cases=0
    for k in range(2,7):
        free=[s for s in range(2**k) if s.bit_count()>=2]
        for subset in (free,free[::2],free[-1:]):
            for biased in (False,True):
                cases+=verify(k,subset,biased)
    k=3; free=[3,5,6,7]; e=F(1,8)
    assert len(free)*e/(2**k+2*len(free))==F(1,32)
    print(f'{cases} exact deletion/repair laws checked, plus the three-bit 1/32 value.')
