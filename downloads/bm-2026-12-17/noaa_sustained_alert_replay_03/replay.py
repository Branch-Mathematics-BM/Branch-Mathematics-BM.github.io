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

PIN={"FL_Everglades_City_5_NE":["59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","cc8aa749e3d319479f31f3551bce1542af595e901c9d97fd9969a39cd94865c3"],"GA_Brunswick_23_S":["08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","b0d1a7b36be097037acdb7239e9af74107d29984a90e8ceb9df513968ded325d"],"SC_McClellanville_7_NE":["17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279","04d9f791ae92e0022cfdf75a09bb67dfc40da31414b9ff76c9a4f7ccf1e8c6f8"]}
K=(3,12,24)

def merge(a,b):
    na,pa,sa,ma=a; nb,pb,sb,mb=b
    return na+nb, (na+pb if pa==na else pa), (nb+sa if sb==nb else sb), max(ma,mb,sa+pb)

def tree(xs,t):
    p=1<<(len(xs)-1).bit_length()
    empty=(0,0,0,0)
    a=[(empty,empty)]*(2*p)
    def combine(u,v): return merge(u[0],v[0]),merge(u[1],v[1])
    for i,x in enumerate(xs,p):
        lo=int(x is not None and x<t); hi=int(x is None or x<t)
        a[i]=((1,lo,lo,lo),(1,hi,hi,hi))
    for i in range(p-1,0,-1): a[i]=combine(a[2*i],a[2*i+1])
    def query(l,r):
        l+=p; r+=p; u=v=(empty,empty)
        while l<r:
            if l%2: u=combine(u,a[l]); l+=1
            if r%2: r-=1; v=combine(a[r],v)
            l//=2; r//=2
        return combine(u,v)
    return query

def prefix_runs(xs,t,k,possible):
    a=[0]; streak=0
    for x in xs:
        hit=(possible if x is None else x<t)
        streak=streak+1 if hit else 0
        a.append(a[-1]+(streak>=k))
    return a

def oracle(xs,t):
    lo=hi=skip=L=U=S=0
    for x in xs:
        if x is None: lo=0; hi+=1
        elif x<t: lo+=1; hi+=1; skip+=1
        else: lo=hi=skip=0
        L=max(L,lo); U=max(U,hi); S=max(S,skip)
    return L,U,S

def classify(lo,hi): return "yes" if lo else "unresolved" if hi else "no"

totals=collections.Counter()
out={"year":YEAR,"windows_hours":W,"thresholds_thousandths":TH,"durations_hours":K,"stride_hours":6,
     "stations":{},"totals":totals,"witnesses":{}}
def detail(name,end,w,t,k,L,U,S):
    return dict(station=name,end_local=str(ORIGIN+end*H),width=w,threshold=t,required=k,
                forced=L,possible=U,after_deleting_missing=S)
for name in STATIONS:
    xs,sources,absent=data(name)
    if [x["sha256"] for x in sources]!=PIN[name]: raise ValueError(("source mismatch",name))
    groups={}
    for t in TH:
        query=tree(xs,t)
        sums={k:(prefix_runs(xs,t,k,False),prefix_runs(xs,t,k,True)) for k in K}
        for w in W:
            bins={k:collections.Counter() for k in K}
            for end in range(0,N,6):
                r=end+1; l=r-w
                if l<0: continue
                m,n=query(l,r)
                L,U,S=oracle(xs[l:r],t)
                if (L,U)!=(m[3],n[3]): raise AssertionError((name,t,l,r,L,U,m,n))
                for k in K:
                    left,right=sums[k]; pos=l+k-1
                    ref=classify(left[r]>left[pos],right[r]>right[pos])
                    got=classify(L>=k,U>=k)
                    if ref!=got: raise AssertionError((name,t,l,r,k,ref,got))
                    arr=bins[k]; arr[got]+=1
                    if S>=k and got!="yes":
                        miss="compress_called_yes_from_"+got
                        arr[miss]+=1
                        if miss not in out["witnesses"]: out["witnesses"][miss]=detail(name,end,w,t,k,L,U,S)
            for k,v in bins.items():
                groups[f"{w}h/{t}/{k}h"]=dict(v); totals.update(v)
    out["stations"][name]={"sources":sources,"absent_rows":absent,"by_query":groups}
totals["queries"]=sum(totals[x] for x in ("yes","no","unresolved"))
totals["missing_as_not_low_false_clears"]=totals["unresolved"]
print(json.dumps(out,indent=2,sort_keys=True))
