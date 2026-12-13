"""Finite exact replay for zero detected failures and conditional risk."""
from fractions import Fraction as F
from itertools import product
from math import prod, expm1, log

def clean_upper(n,alpha=.05,sensitivity=1.0):
    if not n or not sensitivity:return 1.0
    return min(1.0,-expm1(log(alpha)/n)/sensitivity)

def plan_within(floor, alpha, sensitivity):
    """On a clean transcript only, check prespecified threshold exactly."""
    assert 0<alpha<1 and 0<=floor<=1
    assert all(0<=x<=1 for x in sensitivity)
    return prod(1-floor*s for s in sensitivity)<=alpha

def contexts_replay(flat,alpha,by_mean=False):
    # A fair random context precedes each test; each clean child can adapt
    # its next hazard to the entire previous sequence of clean contexts.
    # The two branch outcomes are a clean read or an observed detection.
    # Detections cannot trigger later zero-failure certification.
    first=F(0)
    def walk(idx,n,prob,survival,total):
        nonlocal first
        if idx>=len(flat): return
        pair=flat[idx]
        for u,h in enumerate(pair):
            p=prob*(1-h)/2
            if not p:continue
            n1=n+1; z=survival*(1-h); a=total+h
            cross=((1-a/n1)**n1<=alpha) if by_mean else (z<=alpha)
            if cross:
                first+=p
                continue
            walk(2*idx+1+u,n1,p,z,a)
    walk(0,0,F(1),F(1),F(0))
    assert first<=alpha
    return first

def run():
    grid=(F(0),F(1,4),F(1,2),F(1))
    n=0
    # All tuples of six hazards permit two independent, observable contextual
    # outcomes at each of three decision nodes (depth two).
    for a in product(grid,repeat=6):
        flat=(a[0:2],a[2:4],a[4:6])
        for alpha in (F(1,16),F(1,8),F(1,4),F(1,2),F(3,4)):
            pc=contexts_replay(flat,alpha)
            pm=contexts_replay(flat,alpha,True)
            assert pc<=alpha and pm<=alpha
            n+=2
    print('Exact adaptive-context crossing checks:',n)
    q=F(1,100); alpha=F(1,20)
    for eta,need in ((F(1),299),(F(2,5),748)):
        assert not plan_within(q,alpha,[eta]*(need-1))
        assert plan_within(q,alpha,[eta]*need)
        print(f'For a 1% persistent miss floor and detector sensitivity {eta}: {need} clean tests.')
    assert not plan_within(q,alpha,[F(0)]*1000)
    # Shared hidden block status: duplicate all ten reports in each block.
    p=F(1,20); blocks=30; repeats=10
    clean=(1-p)**blocks
    iid=(1-p)**(blocks*repeats)
    assert clean>alpha and iid<alpha
    print(f'300 clean independent tests: 95% upper {100*clean_upper(300):.4f}%')
    print(f'The same 300 reports in 30 perfectly repeated independent blocks: 95% upper {100*clean_upper(30):.4f}% on block risk')
    print(f'With independent reports but 40% conditional detection: 95% upper {100*clean_upper(300,sensitivity=.4):.4f}%')

if __name__=='__main__':run()
