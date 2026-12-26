"""Retrospective SPARC one-anchor comparison; Python 3 standard library."""
import argparse, hashlib, json, math, pathlib, statistics, zipfile
p=argparse.ArgumentParser()
p.add_argument('--source-dir',type=pathlib.Path,default=pathlib.Path('.'))
p.add_argument('--full',action='store_true')
args=p.parse_args()
H={'Rotmod_LTG.zip':'0a80cc90714828cc28b7dd57923576714d209f2490328c087c4a4ad607faf588',
   'SPARC_Lelli2016c.mrt':'5aa0501f6b0d881fa579030e315e7b5b6ef561a5bd3a07472f9929c7e5728243'}
for f,h in H.items(): assert hashlib.sha256((args.source_dir/f).read_bytes()).hexdigest()==h
tab={}
for line in (args.source_dir/'SPARC_Lelli2016c.mrt').read_text().splitlines():
    a=line.split()
    if len(a)==19 and a[17] in ('1','2','3') and a[1].isdigit() and a[5].replace('.','',1).isdigit(): tab[a[0]]=a
eligible={}; raw=0
with zipfile.ZipFile(args.source_dir/'Rotmod_LTG.zip') as z:
    files=[x for x in z.namelist() if x.endswith('_rotmod.dat') and '/' not in x]
    assert len(files)==len(tab)==175
    for file in files:
        name=file.removesuffix('_rotmod.dat')
        rows=[list(map(float,l.split())) for l in z.read(file).decode().splitlines() if l.strip() and not l.lstrip().startswith('#')]
        raw+=len(rows)
        a=tab[name]
        if float(a[5])<30 or int(a[17])>2 or float(a[11])<=0: continue
        valid=[]
        for r,v,e,g,d,b,*_ in rows:
            B=g*abs(g)+.5*d*abs(d)+.7*b*abs(b)
            if r>0 and v>0 and 0<=e<=.1*v and B>0: valid.append([r,v,e,B])
        if len(valid)>=3:
            valid.sort()
            assert all(u[0]<v[0] for u,v in zip(valid,valid[1:]))
            eligible[name]=valid
names=sorted(eligible,key=lambda n:hashlib.sha256(('bm-sparc-v1:'+n).encode()).hexdigest())
a,b=len(names)*3//5,len(names)*4//5
splits={n:('train' if j<a else 'validation' if j<b else 'test') for j,n in enumerate(names)}
assert [a,b-a,len(names)-b]==[84,28,29]
assert [sum(len(eligible[n]) for n in names if splits[n]==s) for s in ('train','validation','test')]==[1521,537,630]
def mean(x): return statistics.fmean(x) if x else None
def med(x): return statistics.median(x) if x else None
def fmt(x): return None if x is None else round(x,9)
def solve(M,y):
    # Independent Cholesky direct solve for symmetric positive definite covariance.
    n=len(y); L=[[0.]*n for _ in y]
    for i in range(n):
        for j in range(i+1):
            t=M[i][j]-sum(L[i][k]*L[j][k] for k in range(j))
            L[i][j]=math.sqrt(t) if i==j else t/L[j][j]
    x=[]
    for i in range(n): x.append((y[i]-sum(L[i][k]*x[k] for k in range(i)))/L[i][i])
    return sum(v*v for v in x)
def sign(x,tol=1e-10): return 1 if x>tol else -1 if x<-tol else 0
def var(row):
    _,v,e,_=row
    return 4*v*v*e*e+2*e**4
ledger=[]; max_id=0.; max_sq_id=0.; max_cov=0.; cov_checks=0
for n in names:
    rows=eligible[n]
    for pct in (40,50,60):
        rad=[round(r[0]*1_000_000) for r in rows]
        assert all(abs(x/1_000_000-r[0])<1e-10 for x,r in zip(rad,rows))
        target=(100-pct)*rad[0]+pct*rad[-1]
        i=min(range(1,len(rows)-1),key=lambda j:(abs(100*rad[j]-target),rad[j]))
        r0,v0,e0,B0=rows[i]; O0=v0*v0; K=max(0.,O0-B0)
        later=[]
        for j in range(i+1,len(rows)):
            r,v,e,B=rows[j]; O=v*v
            pred=[B,B+K,O0]
            ap=[100*abs(math.sqrt(x)/v-1) for x in pred]
            residual=[x-O for x in pred]
            if K>0:
                delta=B-B0
                max_id=max(max_id,abs((pred[1]-pred[2])-delta)/max(1,abs(B),abs(O0)))
                m=residual[1]**2-residual[2]**2
                rhs=2*residual[2]*delta+delta**2
                max_sq_id=max(max_sq_id,abs(m-rhs)/max(1,residual[1]**2,residual[2]**2,abs(rhs)))
            later.append(dict(index=j,r=r,v=v,err=e,B=B,pred_squared=pred,ape=ap,residual_squared_speed=residual))
        covariance=None
        if K>0:
            ii=[j for j in range(i+1,len(rows)) if var(rows[j])>0]
            if var(rows[i])>0 and ii:
                d=[var(rows[j]) for j in ii]; d0=var(rows[i])
                covariance={'n':len(ii),'anchor_variance':d0,'later_indices':ii,'scores':[]}
                for k in (1,2):
                    y=[later[j-i-1]['residual_squared_speed'][k] for j in ii]
                    s=sum(t*t/w for t,w in zip(y,d))
                    h=sum(t/w for t,w in zip(y,d))
                    score=s-h*h/(1/d0+sum(1/w for w in d))
                    diag=sum(t*t/(w+d0) for t,w in zip(y,d))
                    direct=solve([[d0+(d[j] if j==k else 0) for j in range(len(d))] for k in range(len(d))],y)
                    max_cov=max(max_cov,abs(score-direct)/max(1,abs(direct))); cov_checks+=1
                    covariance['scores'].append([score/len(d),diag/len(d)])
        ledger.append(dict(name=n,split=splits[n],pct=pct,anchor_index=i,anchor=rows[i],K=K,all_retained_rows=rows,later=later,covariance=covariance))
assert max_id<1e-12 and max_sq_id<1e-8 and max_cov<1e-8
def comparison(cases):
    e=[r['later'][-1]['ape'] for r in cases]
    l=[[mean([x['ape'][k] for x in r['later']]) for k in range(3)] for r in cases]
    out={'galaxies':len(cases),'active':sum(r['K']>0 for r in cases),'clipped':sum(r['K']==0 for r in cases)}
    for key,rows in [('endpoint',e),('later_equal_galaxy',l)]:
        dif=[x[1]-x[2] for x in rows]
        out[key]={'median':[fmt(med([x[k] for x in rows])) for k in range(3)],
                  'mean':[fmt(mean([x[k] for x in rows])) for k in range(3)],
                  'extra_minus_flat_mean':fmt(mean(dif)),'extra_minus_flat_median':fmt(med(dif)),
                  'extra_wins_ties_losses':[sum(sign(x)==s for x in dif) for s in (-1,0,1)]}
    out['endpoint_underprediction']=[sum(r['later'][-1]['residual_squared_speed'][k]<0 for r in cases) for k in range(3)]
    out['active_later_sign_strata']={}
    for s in (-1,0,1):
        xs=[x for r in cases if r['K']>0 for x in r['later'] if sign(x['B']-r['anchor'][3])==s]
        out['active_later_sign_strata'][str(s)]=[sum(sign(x['ape'][1]-x['ape'][2])==t for x in xs) for t in (-1,0,1)]
    cv=[r['covariance']['scores'] for r in cases if r['covariance']]
    out['covariance_sensitivity']={'galaxies':len(cv),'median_scores_extra_flat':[[fmt(med([x[k][j] for x in cv])) for k in range(2)] for j in range(2)],
          'extra_wins_ties_losses':[[sum(sign(x[0][j]-x[1][j])==s for x in cv) for s in (-1,0,1)] for j in range(2)]}
    return out
summary={'input_sha256':H,'raw_rows':raw,'eligible_galaxies':len(names),'eligible_rows':sum(map(len,eligible.values())),
         'model_order':['baryonic_no_anchor','extra_K_over_r','flat_one_anchor'],
         'covariance_score_order':['shared_anchor','diagonal_only'],
         'later_cases':sum(len(r['later']) for r in ledger),'identity_max_relative':max_id,
         'squared_error_identity_max_relative':max_sq_id,'covariance_direct_checks':cov_checks,'covariance_max_relative':max_cov,
         'covariance_pair_order_reversals':sum((r['covariance']['scores'][0][0]-r['covariance']['scores'][1][0])*(r['covariance']['scores'][0][1]-r['covariance']['scores'][1][1])<0 for r in ledger if r['covariance']),
         'comparisons':{}}
for pct in (40,50,60):
    cs=[r for r in ledger if r['pct']==pct]
    summary['comparisons'][str(pct)]={s:comparison([r for r in cs if s=='all' or r['split']==s]) for s in ('all','train','validation','test')}
    summary['comparisons'][str(pct)]['all_active']=comparison([r for r in cs if r['K']>0])
    summary['comparisons'][str(pct)]['all_clipped']=comparison([r for r in cs if r['K']==0])
if args.full: summary['ledger']=ledger
print(json.dumps(summary,sort_keys=True,separators=(',',':'),allow_nan=False))
