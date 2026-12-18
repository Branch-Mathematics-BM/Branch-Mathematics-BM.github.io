import argparse, functools, hashlib, json, urllib.request
from datetime import datetime, timezone, timedelta
from pathlib import Path

URL = "https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-CO_Boulder_14_W.txt"
SHA = "66863f27832be77e646944022e4085a1135799853430e428c4d27939593b48af"
N = 8784
START = datetime(2024, 1, 1, tzinfo=timezone.utc)
H = 3
B = 6

def parse(data):
    seen = {}
    for line in data.decode("ascii").splitlines():
        p = line.split()
        if not p:
            continue
        assert len(p) == 38
        dt = datetime.strptime(p[1] + p[2], "%Y%m%d%H%M").replace(tzinfo=timezone.utc)
        i, rem = divmod(int((dt - START).total_seconds()), 3600)
        i -= 1  # NOAA hour-end UTC tag labels the preceding slot.
        assert not rem and 0 <= i < N and i not in seen
        seen[i] = tuple(float(p[j]) for j in [28,29,30,34])
    return [seen.get(i, (None,None,None,None)) for i in range(N)], N - len(seen)

@functools.lru_cache(maxsize=200000)
def direct_step(states,symbol,k):
    nxt=set()
    for a,r in states:
        if a==H:
            nxt.add((H,0))
            continue
        if symbol!=1:
            nxt.add((a,0))
        if symbol!=0:
            s=min(r+1,k)
            v=a+int(r<k and s==k)
            nxt.add((v,0 if v==H else s))
    return frozenset(nxt)

def direct(w,k):
    states=frozenset({(0,0)})
    for symbol in w:
        states=direct_step(states,symbol,k)
    return sum(1<<a for a in {a for a,r in states})

def assumed_high(w,k):
    a=r=0
    for x in w:
        if x==1:
            if r<k:
                r+=1
                if r==k:
                    a+=1
                    if a==H:
                        break
        else:
            r=0
    return a

def composed_engine(k):
    width=k+1
    sat=H*width
    def step(s,x):
        if s==sat:
            return 1<<sat
        a,r=divmod(s,width)
        mask=(1<<(a*width)) if x!=1 else 0
        if x!=0:
            j=s if r==k else (s+1 if r<k-1 else (sat if a==H-1 else (a+1)*width+k))
            mask|=1<<j
        return mask
    relation=[[step(s,x) for s in range(sat+1)] for x in range(3)]
    def advance(mask, rel):
        out=0
        while mask:
            b=mask&-mask
            out|=rel[b.bit_length()-1]
            mask^=b
        return out
    @functools.lru_cache(None)
    def block(t):
        masks=[1<<s for s in range(sat+1)]
        for x in t:
            masks=[advance(m,relation[x]) for m in masks]
        return masks
    def counts(relations):
        x=1
        for r in relations:
            x=advance(x,r)
        out=0
        for a in range(H):
            if (x>>(a*width))&((1<<width)-1):
                out|=1<<a
        if (x>>sat)&1:
            out|=1<<H
        return out
    return block,counts

def water(v):
    return round(v*1000) if v is not None and 0<=v<=1 else None

def temperature(v):
    return v if v is not None and -90<=v<=80 else None

def runs(mask):
    found=[]
    start=None
    for i, x in enumerate(mask+[False]):
        if x and start is None:
            start=i
        if not x and start is not None:
            found.append((start,i))
            start=None
    return found

def audit(rows):
    cross={label:{"moisture_available":0,"moisture_missing":0} for label in ["warm","cold","unavailable"]}
    sibling={"both":0,"5cm_only":0,"20cm_only":0,"neither":0}
    month={}
    for i,(a,b,c,z) in enumerate(rows):
        q=temperature(z)
        key="unavailable" if q is None else "warm" if q>=.5 else "cold"
        has=water(b) is not None
        cross[key]["moisture_available" if has else "moisture_missing"]+=1
        k=(START+timedelta(hours=i)).strftime("%Y-%m")
        month.setdefault(k,[0,0])[int(not has)]+=1
        if not has:
            u,v=water(a) is not None,water(c) is not None
            sibling["both" if u and v else "5cm_only" if u else "20cm_only" if v else "neither"]+=1
    gaps=runs([water(b) is None for a,b,c,z in rows])
    return {"temperature_vs_moisture":cross,"available_depths_during_10cm_gap":sibling,
      "monthly_valid_missing":month,"gap_count":len(gaps),
      "five_longest_gaps_hour_indices_exclusive":sorted(gaps,key=lambda z:z[0]-z[1])[:5]}

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("station",nargs="?")
    ap.add_argument("--records")
    args=ap.parse_args()
    data=Path(args.station).read_bytes() if args.station else urllib.request.urlopen(URL,timeout=60).read()
    digest=hashlib.sha256(data).hexdigest()
    assert digest==SHA
    values, absent=parse(data)
    results=[]
    f=open(args.records,"w") if args.records else None
    for t in [50,100,150]:
        w=[]
        for a,b,c,z in values:
            m,q=water(b),temperature(z)
            s=0 if (q is not None and q<.5) or (m is not None and m>=t) else 1 if q is not None and m is not None else 2
            w.append(s)
        for k in [3,12,24]:
            block,counts=composed_engine(k)
            relations=[block(tuple(w[i:i+B])) for i in range(0,N,B)]
            for size in [168,720]:
                rec={"threshold_milli":t,"run_hours":k,"window_hours":size,
                     "certain_cap":0,"ruled_out_cap":0,"unresolved_cap":0,
                     "unresolved_assumed_clear":0,"unresolved_assumed_alert":0,
                     "distinct_count_sets":{}}
                for stop in range(size,N+1,B):
                    start=stop-size
                    window=w[start:stop]
                    x=direct(window,k)
                    y=counts(relations[start//B:stop//B])
                    assert x==y,(t,k,size,stop,x,y)
                    bits=[a for a in range(H+1) if x>>a&1]
                    key=",".join(map(str,bits))
                    bucket=rec["distinct_count_sets"]
                    bucket[key]=bucket.get(key,0)+1
                    a=assumed_high(window,k)
                    assert x>>a&1
                    if x==(1<<H): rec["certain_cap"]+=1
                    elif not (x>>H)&1: rec["ruled_out_cap"]+=1
                    else:
                        rec["unresolved_cap"]+=1
                        if a<H: rec["unresolved_assumed_clear"]+=1
                        else: rec["unresolved_assumed_alert"]+=1
                    if f:
                        f.write(json.dumps([t,k,size,stop,bits,a],separators=(",",":"))+"\n")
                results.append(rec)
    if f:
        f.close()
    print(json.dumps({"sha256":digest,"url":URL,"hours":N,"absent_rows":absent,
                      "audit":audit(values),
                      "total_cases":sum(sum(r["distinct_count_sets"].values()) for r in results),
                      "cases":results},indent=2))
if __name__=="__main__":
    main()
