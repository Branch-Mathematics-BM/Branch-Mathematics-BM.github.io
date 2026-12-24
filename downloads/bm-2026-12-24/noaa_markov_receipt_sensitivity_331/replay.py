# Run 331: NOAA local receipt sensitivity to hypothetical stationary Markov persistence.
import sys,json,hashlib,datetime,decimal,urllib.request
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
from functools import lru_cache
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
BS=(12,6);TH=(50,80,150,250);DUR=(2,6,12)
LAWS=[]
for p in (F(1,4),F(1,2),F(3,4)):
 lo=max(F(0),(2*p-1)/p)
 for t in (F(1,4),F(1,2),F(3,4)):
  a=lo+(1-lo)*t;b=p*(1-a)/(1-p);assert 0<a<1 and 0<b<1
  LAWS.append((p,a,b))
CHECKS=defaultdict(int)
def dump(x):return json.dumps(x,ensure_ascii=True,separators=(",",":"))
def pair(x):return [x.numerator,x.denominator]
def info(w):
 r=L=0
 for b in w:r=r+1 if b else 0;L=max(L,r)
 return sum(w),sum(a!=b for a,b in zip(w,w[1:])),L
@lru_cache(None)
def words(bs):
 groups=defaultdict(list)
 for mask in range(1<<bs):
  w=tuple((mask>>j)&1 for j in range(bs));K,T,L=info(w);groups[K,T].append(w)
 return groups
@lru_cache(None)
def local(bs,K,T,last,r,k):
 H=defaultdict(int)
 for w in words(bs)[K,T]:
  z=r
  for b in w:z=k if z==k else min(k,z+1) if b else 0
  H[w[0],w[-1],z,int(last>=0 and last!=w[0])]+=1
 return tuple(H.items())
def hist(dp,k):
 H=defaultdict(lambda:[0,0])
 for (s,e,T,r),ct in dp.items():H[s,e,T][0]+=ct;H[s,e,T][1]+=ct*(r==k)
 return dict(H)
def reference(bs,blocks,k):
 # Independent single-bit transfer, retaining within-block count and changes.
 A={(-1,-1,0,0):1}
 for K,T in blocks:
  D={(s,e,t,r,0,0):v for (s,e,t,r),v in A.items()}
  for pos in range(bs):
   B=defaultdict(int)
   for (s,e,t,r,kk,tt),v in D.items():
    for b in (0,1):
     nn=kk+b;dd=tt+int(pos>0 and e!=b)
     if not nn<=K<=nn+bs-1-pos or not dd<=T<=dd+bs-1-pos:continue
     rr=k if r==k else min(k,r+1) if b else 0
     B[b if s<0 else s,b,t+int(e>=0 and e!=b),rr,nn,dd]+=v
   D=B
  A={(s,e,t,r):v for (s,e,t,r,kk,tt),v in D.items() if kk==K and tt==T}
 return hist(A,k)
@lru_cache(None)
def weight(K,T,s,e,law):
 p,a,b=LAWS[law];n01=(T+e-s)//2;n10=(T+s-e)//2;n11=K-s-n01;n00=24-K-(1-s)-n10
 assert T%2==(s!=e) and min(n01,n10,n11,n00)>=0
 return (p if s else 1-p)*a**n11*(1-a)**n10*b**n01*(1-b)**n00
@lru_cache(None)
def solve(bs,blocks,k):
 A={(-1,-1,0,0):1}
 for K,T in blocks:
  D=defaultdict(int)
  for (s,e,t,r),v in A.items():
   for (f,l,z,seam),ct in local(bs,K,T,e,r,k):
    D[f if s<0 else s,l,t+T+seam,z]+=v*ct
  A=D
 H=hist(A,k);R=reference(bs,blocks,k);assert H==R
 CHECKS["unique_"+str(bs)]+=1;CHECKS["histogram_cells_"+str(bs)]+=len(H)
 K=sum(x for x,_ in blocks);tot=sum(v[0] for v in H.values());yes=sum(v[1] for v in H.values());p=[F(yes,tot)]
 for j in range(len(LAWS)):
  N=D=F(0)
  for (s,e,T),(ct,cy) in H.items():
   w=weight(K,T,s,e,j);N+=w*cy;D+=w*ct
  assert D>0
  p.append(N/D)
 return tuple(p),H
def analyze(raw,station):
 assert hashlib.sha256(raw).hexdigest()==PINS[station]
 days=defaultdict(dict);bad=set()
 for line in raw.decode("ascii").splitlines():
  a=line.split()
  if not a or not a[1].startswith("2024"):continue
  d=a[1];h=int(a[2]);v=decimal.Decimal(a[29])*1000;assert v==int(v)
  if h%100 or not 0<=h<2400 or h in days[d]:bad.add(d)
  days[d][h]=int(v)
 rows=[];excluded=[];items={bs:[] for bs in BS}
 for j in range(366):
  d=(datetime.date(2024,1,1)+datetime.timedelta(days=j)).strftime("%Y%m%d");w=days.get(d,{})
  if d in bad or set(w)!=set(range(0,2400,100)) or min(w.values(),default=-1)<0:excluded.append(d);continue
  y=[w[h] for h in range(0,2400,100)];throws=[]
  for th in TH:
   bits=tuple(int(v<=th) for v in y);K,T,L=info(bits);parts=[]
   for bs in BS:
    blocks=tuple(info(bits[i:i+bs])[:2] for i in range(0,24,bs));probs=[]
    for k in DUR:
     p,H=solve(bs,blocks,k);event=L>=k
     assert event==any(all(bits[i:i+k]) for i in range(24-k+1))
     ct,cy=H[bits[0],bits[-1],T];assert (cy if event else ct-cy)>0
     assert all((v>0 or not event) and (v<1 or event) for v in p)
     assert all((v==0 or v==1)==(p[0]==0 or p[0]==1) for v in p)
     assert p[0]==p[5] # p=1/2,a=1/2 is iid
     probs.append([pair(v) for v in p])
     items[bs].append((station,d,th,k,L,blocks,event,p))
    parts.append(dict(block_hours=bs,blocks=blocks,probabilities=probs))
   throws.append(dict(threshold=th,K=K,T=T,s=bits[0],e=bits[-1],L=L,partitions=parts))
  rows.append(dict(date=d,readings=y,thresholds=throws))
 return dict(station=station,source=BASE+station+".txt",sha256=PINS[station],source_lines=len(raw.splitlines()),excluded=excluded,rows=rows),items
def agg(items):
 allp=[v[-1] for v in items];events=[v[-2] for v in items];non=[v for v in items if v[-1][0] not in (0,1)]
 expected=[sum((p[j] for p in allp),F(0)) for j in range(10)]
 brier=[sum(((p[j]-int(y))**2 for p,y in zip(allp,events)),F(0)) for j in range(10)]
 varying=sum(min(p[1:])!=max(p[1:]) for p in allp)
 flip=sum(min(p[1:])<F(1,2)<=max(p[1:]) for p in allp)
 widths=[max(p[1:])-min(p[1:]) for p in allp]
 return dict(cases=len(items),actual=sum(events),uniform_nontrivial=len(non),nontrivial_actual=sum(v[-2] for v in non),varying=varying,half_cutoff_flip=flip,largest_grid_width=pair(max(widths,default=F(0))),expected=[pair(v) for v in expected],brier=[pair(v) for v in brier],expected_grid_range=[pair(min(expected[1:])),pair(max(expected[1:]))],brier_grid_range=[pair(min(brier[1:])),pair(max(brier[1:]))],nontrivial=[dict(station=v[0],date=v[1],threshold=v[2],duration=v[3],L=v[4],blocks=v[5],actual=v[6],p=[pair(q) for q in v[7]]) for v in non])
args=[x for x in sys.argv[1:] if x!="--full"];root=Path(args[0]) if args else None
allrows=[];combined={bs:[] for bs in BS}
for station in PINS:
 raw=(root/("CRNH0203-2024-"+station+".txt")).read_bytes() if root else urllib.request.urlopen(BASE+station+".txt",timeout=90).read()
 rows,items=analyze(raw,station);allrows.append(rows)
 for bs in BS:combined[bs]+=items[bs]
result=dict(laws=[[pair(x) for x in law] for law in LAWS],stations=[dict(station=r["station"],complete_days=len(r["rows"]),excluded_days=len(r["excluded"]),sha256=r["sha256"]) for r in allrows],checks=dict(CHECKS),partitions={str(bs):agg(combined[bs]) for bs in BS})
if "--full" in sys.argv:result["rows"]=allrows
print(dump(result))
