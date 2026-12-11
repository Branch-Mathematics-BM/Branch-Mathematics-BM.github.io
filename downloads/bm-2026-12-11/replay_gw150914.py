#!/usr/bin/env python3
"""Check whether six integer sums carry a fixed GW150914 lag query."""
from decimal import Decimal
from hashlib import sha256
from math import fsum, sqrt
from pathlib import Path
import json

FS = 16384
SCALE = 10 ** 9
WINDOWS = ((.34, .448), (.38, .448), (.39, .445), (.28, .34))
BATCHES = (127, 251, 512)
MAX_LAG = FS // 100


def load(path):
    lines = path.read_text().splitlines()
    rows = [tuple(map(Decimal, line.split())) for line in lines
            if line.strip() and not line.startswith("#")]
    t, v = zip(*rows)
    assert len(t) == 3441
    assert all(abs(float(y-x) - 1/FS) < 1e-14 for x,y in zip(t,t[1:]))
    return [float(x) for x in t], [float(x) for x in v], [round(x*SCALE) for x in v]


def six(a, b):
    return len(a), sum(a), sum(b), sum(x*x for x in a), sum(y*y for y in b), sum(x*y for x,y in zip(a,b,strict=True))


def combine(roots):
    return tuple(map(sum, zip(*roots, strict=True)))


def decode(root):
    n,a,b,aa,bb,ab = root
    return (n*ab-a*b) / sqrt((n*aa-a*a)*(n*bb-b*b))


def reference(a,b):
    am,bm=fsum(a)/len(a),fsum(b)/len(b)
    x=[v-am for v in a]
    y=[v-bm for v in b]
    return fsum(v*w for v,w in zip(x,y,strict=True))/sqrt(fsum(v*v for v in x)*fsum(w*w for w in y))


def run(directory):
    ph,pl=(directory/f"fig1-observed-{d}.txt" for d in ("H","L"))
    hashes = {p.name: sha256(p.read_bytes()).hexdigest() for p in (ph, pl)}
    assert hashes == {
        "fig1-observed-H.txt": "63f88f88897d681102c2472c69f3eebea01ef76c15fedc839e268d2ae96fc2a0",
        "fig1-observed-L.txt": "49432c2c5bac6b11ee0096d1fece25fbdd4d9a38d602e0d596086845472d0194",
    }, "These are not the pinned observed files from LIGO Figure 1"
    t,h,hq=load(ph)
    tt,l,lq=load(pl)
    assert t==tt
    report=[]
    for start,end in WINDOWS:
        inds=[i for i,x in enumerate(t) if start<=x<end]
        j,k=inds[0],inds[-1]+1
        assert j>=MAX_LAG and k+MAX_LAG<=len(t)
        original, quantized = {}, {}
        for lag in range(-MAX_LAG,MAX_LAG+1):
            a,b = hq[j+lag:k+lag],lq[j:k]
            direct=six(a,b)
            for step in BATCHES:
                roots=[six(a[p:p+step],b[p:p+step]) for p in range(0,len(a),step)]
                assert combine(roots)==direct==combine(reversed(roots))
            quantized[lag]=decode(direct)
            original[lag]=reference(h[j+lag:k+lag],l[j:k])
        q=min(quantized,key=quantized.get)
        raw=min(original,key=original.get)
        assert q==raw
        report.append({"window_seconds":[start,end],"pairs_per_lag":k-j,"best_lag_samples":q,
                       "hanford_delay_ms":1000*q/FS,"most_negative_correlation":original[raw],
                       "max_quantization_error":max(abs(original[d]-quantized[d]) for d in original)})
    return {"files_sha256":hashes,
            "sample_rate_hz":FS,"lags_per_window":2*MAX_LAG+1,"block_layouts":list(BATCHES),
            "windows":report}


if __name__=="__main__":
    import sys
    print(json.dumps(run(Path(sys.argv[1]) if len(sys.argv)>1 else Path(".")),indent=2))
