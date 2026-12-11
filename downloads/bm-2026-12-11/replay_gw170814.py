#!/usr/bin/env python3
"""Fixed, reproducible GW170814 H1/L1 correlation and handoff control."""
from hashlib import sha256
from pathlib import Path
from math import sqrt
import json
import sys
import numpy as np
from scipy import signal

FS=4096
CENTER=16.53
ON=((-0.10,.008),(-.06,.008),(-.05,.005))
OFF=tuple(range(-13,-2))+tuple(range(3,14))
BANDS=((35,350),(43,300))
MAX_LAG=40
SCALE=2**20
FILES = {
 "H-H1_LOSC_CLN_4_V1-1186741845-32.txt.gz":"83c965394a55108091c689c1c458fa18410dbbe4fee32364d905e0562471262d",
 "L-L1_LOSC_CLN_4_V1-1186741845-32.txt.gz":"6f18a52d8e2466dbb092ad8be503943d83dee8a24bf0c5b11b93aa943cdd430f",
}

def load(p):
    assert sha256(p.read_bytes()).hexdigest()==FILES[p.name]
    x=np.loadtxt(p)
    assert x.shape==(32*FS,) and np.isfinite(x).all()
    return x*1e21

def filter_trace(x, band):
    f0,p0=signal.welch(x[2*FS:14*FS],fs=FS,nperseg=FS*2)
    f1,p1=signal.welch(x[19*FS:31*FS],fs=FS,nperseg=FS*2)
    assert np.array_equal(f0,f1)
    psd=np.interp(np.fft.rfftfreq(len(x),1/FS),f0,(p0+p1)/2)
    x=(x-np.mean(x))*signal.windows.tukey(len(x),alpha=.125)
    w=np.fft.irfft(np.fft.rfft(x)/np.sqrt(psd),n=len(x))
    filtered=signal.sosfiltfilt(signal.butter(4,band,btype='bandpass',fs=FS,output='sos'),w)
    return filtered / np.std(filtered[2*FS:14*FS])

def exact(x,y):
    parts = len(x),x.sum(),y.sum(),x@x,y@y,x@y
    return tuple(int(i) for i in parts)

def quotient(s):
    n,x,y,xx,yy,xy=s
    return (n*xy-x*y)/sqrt((n*xx-x*x)*(n*yy-y*y))

def scan(h,l,i,j):
    hh=np.rint(h*SCALE).astype(np.int64)
    ll=np.rint(l*SCALE).astype(np.int64)
    largest=max(int(np.abs(hh).max()),int(np.abs(ll).max()))
    assert max(i,j)<len(hh)-MAX_LAG and i>=MAX_LAG
    assert (j-i)*largest**2 < 2**62
    ordinary, reduced = [],[]
    for dt in range(-MAX_LAG,MAX_LAG+1):
        a,b=hh[i+dt:j+dt],ll[i:j]
        total=exact(a,b)
        for n in (31,127,251):
            packets=[exact(a[k:k+n],b[k:k+n]) for k in range(0,len(a),n)]
            assert tuple(map(sum,zip(*reversed(packets))))==total
        x,y=h[i+dt:j+dt],l[i:j]
        x,y=x-x.mean(),y-y.mean()
        ordinary.append(float((x@y)/sqrt((x@x)*(y@y))))
        reduced.append(quotient(total))
    k=max(range(len(ordinary)),key=lambda i:abs(ordinary[i]))
    q=max(range(len(reduced)),key=lambda i:abs(reduced[i]))
    assert k==q
    return {"lag_ms":1000*(k-MAX_LAG)/FS,"correlation":ordinary[k],
            "max_error":max(abs(a-b) for a,b in zip(ordinary,reduced))}

def main(directory):
    h,l=(load(directory/f) for f in FILES)
    results=[]
    for band in BANDS:
        hh,ll=filter_trace(h,band),filter_trace(l,band)
        for w in ON:
            sizes = round((CENTER+w[1])*FS)-round((CENTER+w[0])*FS)
            def at(c):
                i=round((c+w[0])*FS)
                return scan(hh,ll,i,i+sizes)
            on=at(CENTER)
            off=[dict(offset_s=o,**at(CENTER+o)) for o in OFF]
            results.append(dict(band_hz=band,window_s=w,on=on,off=off,
                               controls_at_least_as_strong=sum(abs(x['correlation'])>=abs(on['correlation']) for x in off)))
    print(json.dumps(dict(event="GW170814",files_sha256=FILES,gps_start=1186741845,
         sample_rate=FS,hypotheses_per_window=2*MAX_LAG+1,records=results),indent=2))

if __name__=="__main__":
    main(Path(sys.argv[1]) if len(sys.argv)>1 else Path("."))
