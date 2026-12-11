"""Predict held-out SPARC galaxies. Python 3 + NumPy + SciPy."""
import csv, hashlib, json, pathlib, zipfile
import numpy as np
from scipy.optimize import minimize_scalar
base=pathlib.Path(__file__).resolve().parent
sources={'Rotmod_LTG.zip':'https://astroweb.case.edu/SPARC/Rotmod_LTG.zip',
         'SPARC_Lelli2016c.mrt':'https://astroweb.case.edu/SPARC/SPARC_Lelli2016c.mrt'}
C=1e6/3.085677581491367e19
def split(name): return hashlib.sha256(('bm-sparc-v1:'+name).encode()).hexdigest()
def import_rows():
    rows=[line.split() for line in (base/'SPARC_Lelli2016c.mrt').read_text().splitlines()]
    tab={parts[0]:parts for parts in rows if len(parts)==19 and parts[17] in ('1','2','3')
         and parts[1].isdigit() and parts[5].replace('.','',1).isdigit()}
    nraw=0; eligible={}
    with zipfile.ZipFile(base/'Rotmod_LTG.zip') as f:
        files=[n for n in f.namelist() if n.endswith('_rotmod.dat') and '/' not in n]
        assert len(files)==175 and len(tab)==175
        for p in files:
            n=p.removesuffix('_rotmod.dat')
            data=np.loadtxt(f.open(p)); nraw+=len(data)
            row=tab[n]; inc=float(row[5]); quality=int(row[17]); rd=float(row[11])
            if inc<30 or quality>2 or rd<=0: continue
            r,v,e,gas,disk,bul,*_=data.T
            ggas=gas*np.abs(gas); bar=ggas+.5*disk*np.abs(disk)+.7*bul*np.abs(bul)
            ok=(r>0)&(v>0)&(e>=0)&(e<=.1*v)&(bar>0)
            if int(ok.sum())<3: continue
            eligible[n]=np.column_stack([r[ok],np.log10(C*bar[ok]/r[ok]),np.log10(r[ok]/rd),
                                     ggas[ok]/bar[ok],np.log10(C*v[ok]**2/r[ok])])
    names=sorted(eligible,key=split); a=len(names)*3//5;b=len(names)*4//5
    def pack(names):
        ids=np.concatenate([np.full(len(eligible[n]),i) for i,n in enumerate(names)])
        v=np.vstack([eligible[n] for n in names])
        return names,ids,v
    assert len(set(names))==len(names)
    return [pack(g) for g in [names[:a],names[a:b],names[b:]]],nraw
def per_g(values,ids): return np.bincount(ids,weights=values)/np.bincount(ids)
def mae(pred,d): return per_g(abs(pred-d[2][:,4]),d[1]).mean()
def rar(x,log_a0):
    frac=-np.expm1(-np.power(10.,.5*(x-log_a0)))
    return x-np.log10(frac)
def cell(d,edges):
    v=d[2]
    return 6*np.searchsorted(edges[0],v[:,1],side='right')+2*np.searchsorted(edges[1],v[:,2],side='right')+(v[:,3]>=.5)
def feature(d):
    x=d[2][:,1]+10; r=d[2][:,2]; g=np.clip(d[2][:,3],-1,1)
    return np.column_stack((x,r,g,x*x,r*r,g*g,x*r,x*g,r*g))
def bias_train(d,c,base_pred):
    res=d[2][:,4]-base_pred; tables=[]
    for k in range(18):
        m=c==k
        means=[res[(d[1]==j)&m].mean() for j in np.unique(d[1][m])]
        n=len(means)
        tables.append((n,float(sum(means)/(n+8)) if n>=8 else 0.))
    return tables
def run():
    (train,val,test),nraw=import_rows()
    opt=minimize_scalar(lambda a:mae(rar(train[2][:,1],a),train),
                        method='bounded',bounds=(-11,-9),options={'xatol':1e-10})
    assert opt.success
    edges=[np.quantile(train[2][:,i],[1/3,2/3]) for i in (1,2)]
    tc,vc,hc=[cell(d,edges) for d in (train,val,test)]
    assert all(0<=a.min()<=a.max()<18 for a in [tc,vc,hc])
    tp,vp,hp=[rar(d[2][:,1],opt.x) for d in (train,val,test)]
    table=bias_train(train,tc,tp); keep=[]; decisions=[]
    for k,(n,bias) in enumerate(table):
        m=vc==k
        delta=abs(vp[m]-val[2][m,4])-abs(vp[m]+bias-val[2][m,4])
        grouped=[delta[val[1][m]==j].mean() for j in np.unique(val[1][m])]
        gain=float(np.mean(grouped)) if grouped else None
        allow=n>=8 and len(grouped)>=4 and gain>=.002
        keep.append(bias if allow else 0.)
        decisions.append(dict(cell=k,train_galaxies=n,validation_galaxies=len(grouped),
                   raw_bias_dex=bias,accepted=bool(allow),validation_gain_dex=gain))
    ft,fv,fh=[feature(d) for d in (train,val,test)]
    mean=ft.mean(axis=0); sd=ft.std(axis=0)
    assert np.all(sd>0)
    ft,fv,fh=[np.column_stack((np.ones(len(f)),(f-mean)/sd)) for f in (ft,fv,fh)]
    w=1./np.bincount(train[1])[train[1]]; w=w/w.sum()
    gram=ft.T @ (ft*w[:,None]); rhs=ft.T @ ((train[2][:,4]-tp)*w)
    scores=[]
    for l in (0.,.001,.01,.1,1.,10.):
        coefficient=np.linalg.solve(gram+np.diag([0.]+[l]*9),rhs)
        scores.append((mae(vp+fv@coefficient,val),l,coefficient))
    best_ridge=min(scores,key=lambda q:q[:2])
    branch=hp+np.array([keep[int(i)] for i in hc])
    flat=hp+np.take(keep,hc)
    assert np.array_equal(branch,flat)
    pred=dict(RAR_published=rar(test[2][:,1],np.log10(1.2e-10)),RAR_refit=hp,
              ordinary_ridge=hp+fh@best_ridge[2],unguarded_table=hp+np.take([x[1] for x in table],hc),
              BM_gated_table=branch)
    err={k:per_g(abs(a-test[2][:,4]),test[1]) for k,a in pred.items()}
    rng=np.random.default_rng(20261211); boot=rng.integers(len(test[0]),size=(50000,len(test[0])))
    def diff(a,b):
        x=err[a]-err[b]; ci=np.quantile(x[boot].mean(axis=1),[.025,.975])
        return dict(a=a,b=b,mean_dex=float(x.mean()),pct_95_galaxy_bootstrap=list(ci),
                    a_strict_wins=int(np.sum(x<0)),a_strict_losses=int(np.sum(x>0)),ties=int(np.sum(x==0)))
    out=dict(source={f:dict(url=url,sha256=hashlib.sha256((base/f).read_bytes()).hexdigest()) for f,url in sources.items()},
          test_contract_hash=hashlib.sha256((base/'TEST_CONTRACT.md').read_bytes()).hexdigest(),
          split_galaxy_counts=[len(d[0]) for d in (train,val,test)], split_row_counts=[len(d[1]) for d in (train,val,test)],
          galaxy_names={k:d[0] for k,d in zip(('train','validation','test'),(train,val,test))},
          raw_archive_rows=nraw,refit_a0_m_s2=10**opt.x,ridge_lambda=best_ridge[1],
          scoring='unweighted mean of per-galaxy mean absolute log10 acceleration error',
          final_equal_galaxy_MAE_dex={k:float(v.mean()) for k,v in err.items()},gates=decisions,
          test_rows_changed=int(np.sum(branch!=hp)),test_galaxies_changed=int(len(np.unique(test[1][branch!=hp]))),
          matched_ordinary_flat_table_bitwise_equal=True,
          contrasts=[diff('BM_gated_table',m) for m in pred if m!='BM_gated_table'])
    with (base/'test_predictions.csv').open('w') as f:
        wr=csv.writer(f);wr.writerow(['galaxy','r_kpc','log10_gbar','log10_gobs','cell',*pred])
        for i, (j,v,k) in enumerate(zip(test[1],test[2],hc)):
            wr.writerow([test[0][j],v[0],v[1],v[4],k,*[p[i] for p in pred.values()]])
    return out
if __name__=='__main__':
    print(json.dumps(run(),indent=2,sort_keys=True,allow_nan=False))
