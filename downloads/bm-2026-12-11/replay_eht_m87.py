#!/usr/bin/env python3
"""M87* fixed amplitude-only template replay against direct residual scoring."""
from hashlib import sha256
from io import BytesIO, StringIO
from math import remainder
import csv
import json
from pathlib import Path
from tarfile import open as tar_open
import numpy as np
from scipy.special import j0, j1

SHA="8fa8964ad5b1c80dd78bc3e023f849bb33312b2d8af95d6718439f529f361911"
GRID=np.arange(10,100.001,.25)
ANGLES=GRID * (np.pi/180/3600/1e6)
CAL=((.05,.01),(.10,.02))
BLOCKS=(73,257)

def fit(r,y,s):
    u=np.outer(np.pi*ANGLES,r)
    models=[np.abs(j0(u)),np.exp(-u*u/(4*np.log(2))),np.abs(2*j1(u)/u)]
    out=[]
    for frac,floor in CAL:
        w=1/(s*s+(frac*y)**2+floor**2)
        res={}
        for name,m in zip(("thin_ring","gaussian_fwhm","uniform_disk"),models):
            a=np.sum(m*m*w,axis=1)
            b=m@(w*y)
            c=np.sum(w*y*y)
            amp=np.maximum(0,b/a)
            direct=np.sum(w*(y-amp[:,None]*m)**2,axis=1)
            for step in BLOCKS:
                tmp=np.zeros((2,len(GRID)))
                const=0.
                for i in range(0,len(r),step):
                    block=slice(i,i+step)
                    f,ww,yy=m[:,block],w[block],y[block]
                    tmp[0]+=np.sum(f*f*ww,axis=1)
                    tmp[1]+=f@(ww*yy)
                    const+=np.sum(ww*yy*yy)
                gain=np.maximum(0,tmp[1]/tmp[0])
                reduced=const-2*gain*tmp[1]+gain**2*tmp[0]
                assert np.allclose(reduced,direct,rtol=2e-11,atol=1e-7)
                assert np.argmin(reduced)==np.argmin(direct)
            i=int(np.argmin(direct))
            res[name]={'size_uas':float(GRID[i]),'flux_jy':float(amp[i]),'weighted_residual':float(direct[i])}
        out.append(dict(weight_fraction=frac,floor_jy=floor,models=res))
    return out

def main(p):
    assert sha256(p.read_bytes()).hexdigest()==SHA
    all_results=[]
    phase_example=None
    with tar_open(p,'r:gz') as t:
        files=sorted((m for m in t.getmembers() if m.name.endswith('StokesI.csv')),key=lambda m:m.name)
        assert len(files)==8
        for m in files:
            src=t.extractfile(m).read()
            u,v,y,s=np.loadtxt(BytesIO(src),delimiter=',',usecols=(3,4,5,7)).T
            r=np.hypot(u,v)
            cut=(r>=1e9)&(r<=8e9)&(s>0)&(y>=5*s)
            assert np.isfinite([r,y,s]).all()
            if "101_hi" in m.name:
                phases={}
                baseline_keys={("AA","AZ"),("AZ","LM"),("LM","AA")}
                rows=csv.reader(x for x in StringIO(src.decode()) if not x.startswith("#"))
                for tm,a,b,uu,vv,amp,phi,noise in rows:
                    if tm=="02.46249998" and float(noise)>0 and float(amp)>=5*float(noise):
                        phases[a,b]=float(phi)
                        phases[b,a]=-float(phi)
                assert baseline_keys <= phases.keys()
                phase=remainder(sum(phases[k] for k in sorted(baseline_keys)),360)
                assert abs(phase-49.5355)<1e-10
                phase_example={"utc_decimal_hour":"02.46249998","triangle":["AA","AZ","LM"],
                               "closure_phase_deg":phase,"conjugated_closure_phase_deg":-phase}

            all_results.append(dict(file=m.name.split('/')[-1],source_sha256=sha256(src).hexdigest(),
                     rows=len(r),eligible=int(np.sum(cut)),fits=fit(r[cut],y[cut],s[cut])))
    print(json.dumps(dict(source_sha256=SHA,grid_uas=[10,100,.25],minimum_snr=5,
             baseline_Glambda=[1,8],blocks=BLOCKS,phase_example=phase_example,results=all_results),indent=2))

if __name__=='__main__':
    import sys
    main(Path(sys.argv[1] if len(sys.argv)>1 else 'EHTC_FirstM87Results_Apr2019_csv.tgz'))
