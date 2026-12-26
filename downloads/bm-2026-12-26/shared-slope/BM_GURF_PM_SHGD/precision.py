"""Sharp precision check using table rows and simultaneous bounds."""
from math import log10
from applications import central,write,out
from model import F,forecast,bounds,groups,inequalities

def check():
    # The two critical comparisons imply 28020 - 14220 k - 23 k^2 <= 0.
    def poly(t):
        return 28020-14220*t-23*t*t
    lo,hi=F('1.96422376756619'),F('1.96422376756620')
    assert poly(lo)>0>poly(hi)
    a,b,p,q=bounds(central(True,lo),positive=True)
    assert a>b
    l,h,j,k=bounds(central(True,hi),positive=True)
    assert l<=h and (p,q)==(j,k)
    assert p==('NGC 7619','NGC 307') and q==('NGC 3079','NGC 4151')
    # Certify feasibility at the algebraic root. For the two binding inequalities
    # equality is automatic. For every other ordered pair use the tighter boxes
    # at lo and both bounds of an enclosing interval for the root's slope.
    n=0
    for c,d,pair in inequalities(central(True,lo)):
        if pair in (p,q):
            continue
        assert c<=min(d*l,d*h)
        n+=1
    print('Certified bracket',float(lo),float(hi),'slope',float(l),float(h),'remaining checks',n)
    tab=[]
    for k in [F('1'),F('1.95'),lo,hi,F('2'),F('2.01'),F('2.05'),F('2.1'),F('2.2'),F('2.5')]:
        rows=central(True,k)
        a,b,p,q=bounds(rows,positive=True)
        row=dict(k=str(k),k_decimal=float(k),feasible=a<=b,smin=float(a),smax=float(b),
                 lower=' | '.join(p),upper=' | '.join(q),L='',U='',factor='',support='')
        if a<=b:
            l,h,s=forecast(rows,'GCs',F(10),positive=True)
            row.update(L=float(l),U=float(h),factor=10**float((h-l)/2),support=' | '.join(s))
        tab.append(row)
    write('box_sensitivity.csv',tab)
    rows=central(True,2)
    t=F(10)
    assert max(r.x+r.a for r in rows if r.group=='GCs')==F('9.93')
    L,U,active=forecast(rows,'GCs',t,positive=True)
    assert (L,U)==(F(38887,2850),F(160251,11500))
    assert len(active)==6
    mini=[r for r in rows if r.name in active]
    assert forecast(mini,'GCs',t,positive=True)[:2]==(L,U)
    # 10^((U-L)/2) <= 1.40, equivalent to guaranteeing log loss <= log10(1.40)
    assert 10**float((U-L)/2)<1.4
    print('prediction', float(L),float(U),float((U+L)/2), 10**float((U+L)/2),active)
    tab=[]
    for remove in ['none']+[r.name for r in rows]:
        subset=[r for r in rows if r.name!=remove]
        l,h,s=forecast(subset,'GCs',t,positive=True)
        assert l<=L and h>=U
        changed=(l,h)!=(L,U)
        assert changed==(remove in active)
        factor=10**float((h-l)/2)
        assert (factor>1.4)==changed
        tab.append(dict(omit=remove,n=len(subset),L=str(l),U=str(h),low=float(l),high=float(h),
                   halfwidth=float((h-l)/2),factor=factor,changed=changed,support=' | '.join(s)))
    write('precision_deletions.csv',tab)
    # Check explicit feasible joint endpoints, including every unobserved intercept.
    tab=[]
    for tag,s,z in [('L',F(29,57),L),('U',F(63,115),U)]:
        for g,block in groups(rows).items():
            a=max(r.z-r.e-s*(r.x+r.a) for r in block)
            b=min(r.z+r.e-s*(r.x-r.a) for r in block)
            intercept=z-s*t if g=='GCs' else (a+b)/2
            assert a<=intercept<=b
            for r in block:
                x=max(r.x-r.a,(r.z-r.e-intercept)/s)
                y=intercept+s*x
                assert abs(x-r.x)<=r.a and abs(y-r.z)<=r.e
                tab.append(dict(endpoint=tag,galaxy=r.name,method=g,slope=str(s),intercept=str(intercept),
                                x=str(x),z=str(y)))
    write('precision_completions.csv',tab)
    # Check every triple of the specific four-row minimum repair witness.
    part=[r for r in central() if r.name in active[:4]]
    assert len(part)==4
    assert bounds(part,positive=True)[:2]==(F(119,97),F(15,128))
    for r in part:
        a,b,*_=bounds([v for v in part if v!=r],positive=True)
        assert a<=b
    # A smaller original inconsistency also exists elsewhere in the 55 rows.
    a,b,*_=bounds([r for r in central() if r.name in ('NGC 2748','NGC 4501')],positive=True)
    assert a==0 and b==F(-20,9)
    print('All six and only these six are essential for this particular target.')
if __name__=='__main__':
    check()

