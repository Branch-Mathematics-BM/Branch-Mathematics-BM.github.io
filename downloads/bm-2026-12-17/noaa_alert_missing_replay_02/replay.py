import collections, datetime as dt, hashlib, json, pathlib, sys, urllib.request

YEAR=2024
STATIONS=("FL_Everglades_City_5_NE","GA_Brunswick_23_S","SC_McClellanville_7_NE")
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/"
ROOT=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path(".")
N=8784
W=(24,168,720)
TH=(50,80,150,250)
INF=1001
ORIGIN=dt.datetime(YEAR,1,1)
H=dt.timedelta(hours=1)

def data(station):
    slots=[None]*N; seen=set(); sources=[]
    for year in (YEAR,YEAR+1):
        fn=f"CRNH0203-{year}-{station}.txt"
        p=ROOT/fn
        if not p.exists():
            with urllib.request.urlopen(f"{BASE}{year}/{fn}",timeout=25) as r: p.write_bytes(r.read())
        b=p.read_bytes()
        sources.append(dict(url=f"{BASE}{year}/{fn}",sha256=hashlib.sha256(b).hexdigest(),bytes=len(b)))
        for raw in b.splitlines():
            a=raw.split()
            if len(a)!=38: raise ValueError((fn,raw))
            time=dt.datetime.strptime((a[3]+a[4]).decode(),"%Y%m%d%H%M")
            off,part=divmod(time-ORIGIN,H)
            if part: raise ValueError(raw)
            if not 0<=off<N: continue
            if off in seen: raise ValueError(("duplicate",station,time))
            seen.add(off)
            v=a[29]
            if v==b"-99.000": continue
            u,sep,f=v.partition(b".")
            if sep!=b"." or len(f)!=3: raise ValueError(v)
            t=int(u)*1000+int(f)
            if not 0<=t<=1000 or v.startswith(b"-"): raise ValueError(v)
            slots[off]=t
    return slots,sources,N-len(seen)

def merge(x,y): return min(x[0],y[0]),x[1]+y[1]

def tree(xs):
    p=1<<(len(xs)-1).bit_length()
    a=[(INF,0)]*(2*p)
    for i,x in enumerate(xs,p):
        if x is not None: a[i]=(x,1)
    for i in range(p-1,0,-1): a[i]=merge(a[i*2],a[i*2+1])
    def query(l,r):
        l+=p; r+=p; z=(INF,0)
        while l<r:
            if l%2: z=merge(z,a[l]); l+=1
            if r%2: r-=1; z=merge(z,a[r])
            l//=2; r//=2
        return z
    return query

def prefix(x):
    a=[0]
    for v in x: a.append(a[-1]+v)
    return a

def classify(low,missing): return "yes" if low else "unresolved" if missing else "no"

out={"year":YEAR,"time_basis":"local standard hourly end stamps","windows_hours":W,
     "thresholds_thousandths":TH,"stride_hours":6,"stations":{},"totals":collections.Counter()}
for name in STATIONS:
    xs,sources,absent=data(name)
    query=tree(xs)
    gap=prefix(v is None for v in xs)
    low={t:prefix(v is not None and v<t for v in xs) for t in TH}
    by={}; example=None
    for w in W:
        for t in TH:
            arr=collections.Counter()
            for end in range(0,N,6):
                r=end+1; l=r-w
                if l<0: continue
                minval,valid=query(l,r)
                summary=classify(minval<t,valid<w)
                reference=classify(low[t][r]!=low[t][l],gap[r]!=gap[l])
                raw=xs[l:r]
                oracle=classify(any(v is not None and v<t for v in raw),None in raw)
                if summary!=reference or summary!=oracle: raise AssertionError((name,t,w,l))
                arr[summary]+=1
                out["totals"][summary]+=1
                if summary=="unresolved" and example is None:
                    example={"hours":w,"threshold_thousandths":t,
                             "end_local_standard":str(ORIGIN+end*H),
                             "observed_slots":valid,"minimum_thousandths":minval if valid else None}
            by[f"{w}h/{t}"]=dict(arr)
    out["stations"][name]={"sources":sources,"expected_slots":N,"absent_rows":absent,
                           "missing_values":gap[-1]-absent,"station_first_unresolved":example,
                           "by_query":by}
out["totals"]["queries"]=sum(out["totals"].values())
out["totals"]["missing_as_no_false_clears"]=out["totals"]["unresolved"]
print(json.dumps(out,indent=2,sort_keys=True))
