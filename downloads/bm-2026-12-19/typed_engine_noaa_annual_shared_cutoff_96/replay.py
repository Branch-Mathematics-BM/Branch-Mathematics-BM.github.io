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
    windows=[data[i:i+168] for i in range(0,len(data),168)]
    assert len(windows)==53 and len(windows[-1])==48
    output=[]
    comparisons=0
    for c,k in itertools.product((50,80,150,250),(3,12)):
        L,U=c-5,c+5
        initial=[0,0]
        events={}
        independent={0}
        for x in windows:
            ts=sorted({L}|{v for v in x if v is not None and L<v<=U})
            def block_at(t):
                return extrema(blocks([-1 if v is None else int(v<=t) for v in x],k)[0])
            rows=[block_at(t) for t in ts]
            initial=[x+y for x,y in zip(initial,rows[0])]
            for t,old,new in zip(ts[1:],rows,rows[1:]):
                dl,dh=events.get(t,(0,0))
                events[t]=(dl+new[0]-old[0],dh+new[1]-old[1])
            per_window={z for l,h in rows for z in range(l,h+1)}
            independent={v+z for v in independent for z in per_window}
        vals=[(L,*initial)]
        for t in sorted(set(events)|{U,c}):
            l,h=vals[-1][1:]
            dl,dh=events.get(t,(0,0))
            vals.append((t,l+dl,h+dh))
        for t,l,h in vals:
            lo,hi=0,0
            for x in windows:
                got=extrema(direct([-1 if v is None else int(v<=t) for v in x],k))
                lo+=got[0];hi+=got[1]
                comparisons+=1
            assert (lo,hi)==(l,h)
        shared={z for _,l,h in vals for z in range(l,h+1)}
        assert shared <= independent
        output.append({"nominal":c,"k":k,"trace":vals,
          "shared_intervals":union((z,z) for z in sorted(shared)),
          "independent_intervals":union((z,z) for z in sorted(independent)),
          "independent_only_counts":len(independent-shared)})
    print(json.dumps({"source_sha256":SHA,"windows":len(windows),
      "window_cutoff_checks":comparisons,"bands":output},sort_keys=True,separators=(",",":")))

if __name__=="__main__":
    main()
