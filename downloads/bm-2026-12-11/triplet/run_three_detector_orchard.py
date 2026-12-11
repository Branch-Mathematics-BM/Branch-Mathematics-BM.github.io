#!/usr/bin/env python3
"""Gravity Orchard: coherent-in-lag geometry, NOT a coherent likelihood."""
import hashlib, importlib.util, json, pathlib, sys
import numpy as np
H=(-2161414.92636,-3834695.17889,4600350.22664)
L=(-74276.0447238,-5496283.71971,3224257.01744)
V=(4546374.09900,842989.697626,4378576.96241)
C=299792458.; FS=4096; MS=1000/FS; MAX=round(.030*FS)
M=(np.array([H,V])-L)*1000/C
P=np.linalg.inv(M@M.T)
LIMITS=(np.sqrt(np.diag(M@M.T)).tolist()+[1000*np.linalg.norm(np.subtract(H,V))/C])
VFILE='V-V1_LOSC_CLN_4_V1-1186741845-32.txt.gz'
VSHA='b3b00c0feba1d0325f3568f9b908510bdd2f9bce5bd45e2c93acb677fc7f74d2'
LAGS=np.arange(-MAX,MAX+1)
X,Y=np.meshgrid(LAGS*MS,LAGS*MS,indexing='ij')
D=np.stack([X,Y],axis=-1)
NORM2=np.einsum('...i,ij,...j->...',D,P,D)
PAIR=(abs(X)<=LIMITS[0])&(abs(Y)<=LIMITS[1])&(abs(X-Y)<=LIMITS[2])
PHYS=NORM2<=1
assert not np.any(PHYS&~PAIR)
def imported(path):
    spec=importlib.util.spec_from_file_location(path.stem,path)
    mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
    return mod
def summary(m,i,j):
    h,v=D[i,j]
    return dict(h_minus_l_ms=float(h),v_minus_l_ms=float(v),h_minus_v_ms=float(h-v),
                score=float(m[i,j]),pairwise_pass=bool(PAIR[i,j]),sphere_pass=bool(PHYS[i,j]),
                min_direction_norm=float(np.sqrt(NORM2[i,j])))
def maxim(m,mask):
    i,j=np.unravel_index(np.argmax(np.where(mask,m,-np.inf)),m.shape)
    return summary(m,i,j)
def direct(h,l,v):
    a,b,c=np.corrcoef([h,l,v])[[0,1,0],[1,2,2]]
    return max(a+b+c,a-b-c,-a+b-c,-a-b+c)/3
def standardize(a):
    a=a-a.mean(axis=-1,keepdims=True);return a/np.linalg.norm(a,axis=-1,keepdims=True)
def scan(data,start,n,check_seed=None):
    h,l,v=data
    k=start+np.arange(n)
    assert k[0]-MAX>=0 and k[-1]+MAX<len(h)
    hh=h[k[None,:]+LAGS[:,None]];vv=v[k[None,:]+LAGS[:,None]];ll=l[k]
    hs,vs,ls=standardize(hh),standardize(vv),standardize(ll)
    a=hs@ls;b=vs@ls;c=hs@vs.T
    a2,b2=a[:,None],b[None,:]
    m=np.maximum.reduce([a2+b2+c,a2-b2-c,-a2+b2-c,-a2-b2+c])/3
    h_l=int(LAGS[np.argmax(abs(a))]);v_l=int(LAGS[np.argmax(abs(b))])
    h_v=int(LAGS[np.argmax(abs(hs@vs[MAX]))])
    direct_error=0.;checks=0
    if check_seed is not None:
        rng=np.random.default_rng(check_seed)
        for i,j in rng.integers(len(LAGS),size=(128,2)):
            q=direct(hh[i],ll,vv[j]); direct_error=max(direct_error,abs(q-m[i,j])); checks+=1
        assert direct_error<2e-14
    return dict(unconstrained=maxim(m,True),pairwise=maxim(m,PAIR),joint=maxim(m,PHYS),
        independent=dict(h_minus_l_ms=h_l*MS,v_minus_l_ms=v_l*MS,h_minus_v_ms=h_v*MS,
        closure_residual_ms=(h_l-v_l-h_v)*MS,abs_hl_score=float(abs(a).max())),
        direct_checks=checks,max_direct_score_error=direct_error)
def run(root):
    old=imported(root/'bm_gw170814/replay_gw170814.py'); directory=root/'bm_gw170814'; vf=directory/VFILE
    assert hashlib.sha256(vf.read_bytes()).hexdigest()==VSHA
    v=np.loadtxt(vf)*1e21;assert v.shape==(32*FS,) and np.all(np.isfinite(v))
    h,l=[old.load(directory/f) for f in old.FILES];assert old.FS==FS
    assert np.count_nonzero(PAIR&~PHYS)>0
    i,j=np.unravel_index(np.argmax(np.where(PAIR,NORM2,-1)),PAIR.shape)
    counterexample=summary(np.zeros_like(X),i,j); del counterexample['score']
    rng=np.random.default_rng(310184)
    normals=rng.normal(size=(10000,3));normals/=np.linalg.norm(normals,axis=1,keepdims=True)
    d=normals@M.T
    check=np.einsum('...i,ij,...j->...',d,P,d);assert np.max(check)<=1+1e-12
    normal=np.linalg.svd(M)[2][-1]
    representatives=d@P@M
    rep=representatives+np.sqrt(np.clip(1-check,0,None))[:,None]*normal
    assert np.max(abs(np.linalg.norm(rep,axis=1)-1))<1e-12
    assert np.max(np.abs(rep@M.T-d))<1e-11
    entries=[]
    for band in old.BANDS:
        data=[old.filter_trace(x,band) for x in [h,l,v]]
        for a,b in old.ON:
            n=round((old.CENTER+b)*FS)-round((old.CENTER+a)*FS)
            def at(offset,seed=None): return scan(data,round((old.CENTER+offset+a)*FS),n,seed)
            event=at(0,437+len(entries));controls=[dict(seconds_from_event=o,**at(o,2000+len(entries)) ) for o in old.OFF]
            rank={k:sum(c[k]['score']>=event[k]['score'] for c in controls) for k in ('unconstrained','pairwise','joint')}
            rank['independent_HL']=sum(t['independent']['abs_hl_score']>=event['independent']['abs_hl_score'] for t in controls)
            entries.append(dict(band_Hz=band,window_s=[a,b],event=event,
                       controls=controls,controls_at_least_as_strong=rank))
    ref=np.array([8.,14.])
    return dict(label='GW170814 finite lag and polarity correlation gate; no likelihood or sky fit',
        source='https://dcc.ligo.org/LIGO-P1700341/public',
        official_summary='https://ligo.org/science-summaries/gw170814/',
        gps_start=1186741845,fs_Hz=FS,
        input_hashes=dict(old.FILES,**{VFILE:VSHA}),detector_xyz_m=dict(H=H,L=L,V=V),
        pair_limits_ms=LIMITS,grid_points=int(D.shape[0]*D.shape[1]),pair_pass=int(PAIR.sum()),joint_pass=int(PHYS.sum()),
        extra_false_grafts_from_pair_tests=int((PAIR&~PHYS).sum()),pairwise_pass_counterexample=counterexample,
        published_rounded_timings_ms=ref.tolist(),published_pair_norm=float(np.sqrt(ref@P@ref)),
        geometry_direction_replay=len(d),records=entries,
        direct_implementation_max_score_difference=max(q['max_direct_score_error'] for r in entries for q in [r['event'],*r['controls']]),
        direct_checks=sum(q['direct_checks'] for r in entries for q in [r['event'],*r['controls']]))
if __name__=='__main__':
    root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
    tri=run(root)
    prev=(root/'bm_black_hole_joint/joint_results.json').read_bytes()
    previous=json.loads(prev)
    # Immutable pinned earlier receiver output as a typed Source. This can in
    # turn be replaced by the full result of the earlier replay entry point.
    assert 'M87_dynamics_comparison' in previous['joint_response']
    solar=imported(root/'bm_gravity_orchard/gravity_orchard_standalone.py').run()
    assert solar['receiver']['Leaves']['black_hole_observational_root']['sha256']==hashlib.sha256(prev).hexdigest()
    sparc=(root/'bm_sparc/results.json').read_bytes()
    prediction=json.loads(sparc)
    solar['receiver']['Leaves']['GW170814_network_arrival']=tri
    solar['receiver']['Leaves']['galaxy_prediction_audit']=dict(
        source_sha256=hashlib.sha256(sparc).hexdigest(),
        split_galaxy_counts=prediction['split_galaxy_counts'],
        MAE_dex=prediction['final_equal_galaxy_MAE_dex'],
        qualification='same-survey Galaxy holdout; no predictive win over published model')
    print(json.dumps(dict(gravity_orchard=solar,earlier_black_hole_joint_sha256=hashlib.sha256(prev).hexdigest(),
        earlier_black_hole_joint=previous,
        receiver='one source-scoped Gravity Orchard, no pooling of incompatible observables'),indent=2,sort_keys=True,allow_nan=False))
