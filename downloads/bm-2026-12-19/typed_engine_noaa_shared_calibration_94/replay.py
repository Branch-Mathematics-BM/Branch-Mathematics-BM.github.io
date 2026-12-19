#!/usr/bin/env python3
import datetime as dt
import hashlib
import itertools
import json
import pathlib
import sys
import urllib.request
from collections import Counter
from fractions import Fraction
from functools import lru_cache

URL = "https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-CO_Boulder_14_W.txt"
SHA = "66863f27832be77e646944022e4085a1135799853430e428c4d27939593b48af"

def inplace(a, e, lo, hi):
    v = a.get(e)
    a[e] = (lo, hi) if v is None else (min(lo, v[0]), max(hi, v[1]))

def direct(bits, k):
    a = {0: (0, 0)}
    for x in bits:
        b = {}
        for s, (lo, hi) in a.items():
            if x != 1:
                inplace(b, 0, lo, hi)
            if x != 0:
                f = int(s == k-1)
                inplace(b, min(s+1, k), lo+f, hi+f)
        a = b
    return a

@lru_cache(maxsize=None)
def missing(k, length, s):
    out = {}
    e = min(k, s+length)
    q = int(s < k and e == k)
    inplace(out, e, q, q)
    first = k+1 if s == k else k-s
    for e in range(min(k+1, length)):
        p = length-e-1
        q = int(e == k)
        mx = 0 if p < first else 1+(p-first)//(k+1)
        inplace(out, e, q, q+mx)
    return tuple(out.items())

def blocks(bits, k):
    a = {0: (0, 0)}
    updates = 0
    for x, g in itertools.groupby(bits):
        d = sum(1 for _ in g)
        b = {}
        for s, (lo, hi) in a.items():
            if x == 0:
                inplace(b, 0, lo, hi)
            elif x == 1:
                e = min(k, s+d)
                z = int(s < k and e == k)
                inplace(b, e, lo+z, hi+z)
            else:
                for e, (m, M) in missing(k, d, s):
                    inplace(b, e, lo+m, hi+M)
        a = b
        updates += 1
    return a, updates

def extrema(d):
    return min(a for a,b in d.values()), max(b for a,b in d.values())

def union(rows):
    merged = []
    for a,b in sorted(rows):
        if merged and a <= merged[-1][1]+1:
            merged[-1][1] = max(b, merged[-1][1])
        else:
            merged.append([a,b])
    return merged

def main():
    raw = (pathlib.Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else urllib.request.urlopen(URL,timeout=60).read())
    assert hashlib.sha256(raw).hexdigest()==SHA
    data=[]
    start=dt.datetime(2024,1,1,1)
    for i,line in enumerate(raw.decode("ascii").splitlines()):
        f=line.split()
        assert len(f)==38
        time=dt.datetime.strptime(f[1]+f[2],"%Y%m%d%H%M")
        assert time==start+dt.timedelta(hours=i)
        v=Fraction(f[29])*1000
        assert v.denominator==1
        if v<0:
            assert f[29]=="-99.000"
        else:
            assert v<=1000
        data.append(None if v<0 else int(v))
    assert len(data)==8784 and data.count(None)==4941
    report=Counter()
    rows=[]
    for i in range(0,len(data),168):
        x=data[i:i+168]
        observed={v for v in x if v is not None}
        for c,k in itertools.product((50,80,150,250),(3,12)):
            states={}
            for t in sorted({c-5,c,c+5}|{v for v in observed if c-5<v<=c+5}):
                bits=[-1 if v is None else int(v<=t) for v in x]
                want=direct(bits,k)
                got,nblocks=blocks(bits,k)
                assert want==got
                states[t]=extrema(got)
                report["cutoff_checks"]+=1
                report["slot_steps"]+=len(bits)
                report["block_steps"]+=nblocks
            full=union(states.values())
            two=union([states[c-5],states[c+5]])
            report["windows_cutoff_k"]+=1
            report["endpoint_only_missed_set"]+=int(full!=two)
            report["endpoint_only_missed_extrema"]+=int(full[0][0]!=two[0][0] or full[-1][1]!=two[-1][1])
            report["nominal_missed_set"]+=int(full!=[list(states[c])])
            report["uncertain_nominal"]+=int(states[c][0]!=states[c][1])
            report["uncertain_shared_band"]+=int(full[0][0]!=full[-1][1])
            report["gapped_shared_band"]+=int(len(full)>1)
            rows.append([i+1,len(x),x.count(None),c,k,len(states),list(states[c]),two,full])
    print(json.dumps({"source_sha256":SHA,"summary":dict(sorted(report.items())),
      "columns":["start_hour_index","hours","missing","nominal_cutoff","min_run","cutoffs_checked","nominal","band_endpoints_only","full_cutoff_union"],
      "rows":rows},sort_keys=True,separators=(",",":")))

if __name__=="__main__":
    main()
