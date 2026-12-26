"""Exploratory model checks. Runs from any working directory."""
from model import Row, F, bounds, repair, inequalities, groups, forecast
from collections import Counter,defaultdict
from math import log2, isclose
from statistics import median
from pathlib import Path
import csv,json

base=Path(__file__).resolve().parent
out=base/'results'
out.mkdir(exist_ok=True)

def read(file):
    with (base/'data'/file).open() as f:
        return list(csv.DictReader(f))

def write(file,rows):
    with (out/file).open('w',newline='') as f:
        w=csv.DictWriter(f,fieldnames=rows[0])
        w.writeheader()
        w.writerows(rows)

def central(group=True,k=1):
    return [Row(r['galaxy'],r['method'] if group else 'all',F(r['x']),F(r['y']),F(r['dy'])*k,F(r['dx'])*k)
            for r in read('central.csv')]

def halo_tests():
    cases=[]
    for grouped in (True,False):
        for k in (0,1,2):
            a=central(grouped,k)
            if k==1:print('counts', Counter(r.group for r in a))
            lo,hi,p,q=bounds(a,positive=True)
            m,l,h,cert=repair(a,True)
            fixed=max([F(0)]+[(c-d)/2 for c,d,_ in inequalities(a)])
            print('central',grouped,k,'initial',str(lo),str(hi),p,q,
                  'extra',str(m),float(m),'slope',str(l),str(h),cert)
            cases.append(dict(method_intercepts=grouped,box_k=k,lower=str(lo),upper=str(hi),
                         lower_rows=' | '.join(p),upper_rows=' | '.join(q),
                         minimum_extra_dex=str(m),decimal_extra=float(m),factor=10**float(m),
                         optimal_slope_low=str(l),optimal_slope_high=str(h),
                         support=' | '.join(cert),extra_for_slope_one=float(fixed)))
    write('central_summary.csv',cases)

    a=central()
    m,l,h,cert=repair(a,True)
    low,high,p,q=bounds(a,positive=True)
    for label,ids in [('original',list(dict.fromkeys(p+q))),('repair',cert)]:
        rows=[r for r in a if r.name in ids]
        print(label,rows)
        tests=[]
        for omit in [None]+rows:
            part=[r for r in rows if r!=omit]
            lo,hi,*_=bounds(part,positive=True)
            add,*_=repair(part,True)
            tests.append(dict(removed=omit.name if omit else 'none',lo=str(lo),hi=str(hi),
                              fits=lo<=hi,min_extra_dex=str(add)))
        print(tests)
        write('central_'+label+'_support.csv',tests)
    per=[]
    for g,part in groups(a).items():
        lo,hi,p,q=bounds(part,positive=True)
        r,s,t,w=repair(part,True)
        per.append(dict(group=g,n=len(part),lo=str(lo),hi=str(hi),minimum_extra=str(r),smin=str(s),smax=str(t),support=' | '.join(w)))
    print(per)
    write('central_by_method.csv',per)

def sparc_points():
    data=defaultdict(list)
    for v in read('sparc.csv'):
        r=float(v['r_kpc'])
        y=(10**float(v['log10_gobs'])-10**float(v['log10_gbar']))*r*3.085677581491367e13
        data[v['galaxy']].append((r,y))
    return {g:sorted(points) for g,points in sorted(data.items())}

def select(f):
    skip=[]
    result=[]
    detail=[]
    for g,points in sparc_points().items():
        rho=points[0][0]+f*(points[-1][0]-points[0][0])
        a=min(points,key=lambda ry:(round(abs(ry[0]-rho),7),ry[0]))
        b=points[-1]
        if a[0]>=b[0] or min(a[1],b[1])<=0:
            skip.append(g)
            continue
        for j,(r,y) in enumerate((a,b)):
            result.append(Row(g+'/'+str(j),g,log2(r),log2(y)))
        detail.append(dict(galaxy=g,r1=a[0],r2=b[0],Y1=a[1],Y2=b[1],s=log2(b[1]/a[1])/log2(b[0]/a[0])))
    return result,detail,skip

def radial_tests():
    summary=[]
    for f in (.4,.5,.6):
        rows,detail,skip=select(f)
        e,s,t,support=repair(rows)
        assert isclose(s,t,abs_tol=1e-8)
        fixed=max(c/2 for c,d,ids in inequalities(rows))
        pars=[d['s'] for d in detail]
        print('SPARC',f,len(rows),skip,'extra',e,'s',s,support,2**e, fixed,2**fixed)
        print('shapes',sum(x>0 for x in pars),median(pars),min(pars),max(pars))
        active=list(dict.fromkeys(n.split('/')[0] for n in support))
        for d in detail:
            d['active']=d['galaxy'] in active
            d['min_e_at_best_s']=abs(log2(d['Y2']/d['Y1'])-s*log2(d['r2']/d['r1']))/2
            if d['active']:print('active',d)
        write(f'radii_{int(f*100)}.csv',detail)
        summary.append(dict(fraction=f,galaxies=len(pars),skipped=' | '.join(skip),positive=sum(x>0 for x in pars),
           median_s=median(pars),best_s=s,least_halfwidth=e,factor=2**e,
           fixed_zero_halfwidth=fixed,zero_factor=2**fixed,groups=' | '.join(active)))
        if f==.5:
            reduced=[]
            for g in [None]+list(groups(rows)):
                aux=[r for r in rows if r.group!=g]
                m,l,h,supp=repair(aux)
                reduced.append(dict(omit=g or 'none',extra=m,factor=2**m,slope=l,active=' | '.join(supp)))
            write('radii_50_omit.csv',reduced)
            print('leave one out', min(x['factor'] for x in reduced),max(x['factor'] for x in reduced))
    write('radial_summary.csv',summary)

if __name__=='__main__':
    halo_tests()
    radial_tests()
    a,b=read('paths.csv')
    ratio=float(a['total_gas'])/float(b['total_gas'])
    print('path ratio, log2 difference and minimax error',ratio,log2(ratio),log2(ratio)/2)

