import sys,json,hashlib,decimal,urllib.request,itertools
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
H=[0,6,12,18]; LO=F(-1); HI=F(1)
def enc(x):return [x.numerator,x.denominator]
def encode_intervals(xs):return [[enc(a),enc(b)] for a,b in xs]
def union(xs):
 out=[]
 for a,b in sorted(xs):
  if not out or a>out[-1][1]:out.append([a,b])
  else:out[-1][1]=max(out[-1][1],b)
 return out
def interval(y,e,mask):
 lo,hi=LO,HI
 for i,j in itertools.combinations([i for i in range(4) if mask>>i&1],2):
  lo=max(lo,F(y[j]-y[i]-2*e,H[j]-H[i]));hi=min(hi,F(y[j]-y[i]+2*e,H[j]-H[i]))
 return (lo,hi) if lo<=hi else None
def group_windows(y,e,w,b):
 z=[v*b.denominator-h*b.numerator for v,h in zip(y,H)]
 masks=set()
 for left in z:
  masks.add(sum(1<<i for i,x in enumerate(z) if left<=x<=left+2*e*b.denominator))
 score=lambda m:sum(w[i] for i in range(4) if m>>i&1)
 best=max(map(score,masks));return best,sorted(m for m in masks if score(m)==best)
def solve(ys,e,w):
 total=3*sum(w);weights=[sum(w[i] for i in range(4) if m>>i&1) for m in range(16)]
 table=[[interval(y,e,m) for m in range(16)] for y in ys]
 points={LO,HI}
 for y in ys:
  for i,j in itertools.combinations(range(4),2):
   for s in [-1,1]:
    q=F(y[j]-y[i]+s*2*e,H[j]-H[i])
    if LO<=q<=HI:points.add(q)
 pts=sorted(points);records=[]
 for i,p in enumerate(pts):
  records.append((p,p,p))
  if i+1<len(pts):records.append((p,pts[i+1],(p+pts[i+1])/2))
 best=-1;family=set();ranges=[];per=[0,0,0];zero=None
 for a,b,q in records:
  opt=[group_windows(y,e,w,q) for y in ys]
  v=sum(x[0] for x in opt)
  for i,x in enumerate(opt):per[i]=max(per[i],x[0])
  fam={x|(y<<4)|(z<<8) for x,y,z in itertools.product(*(r[1] for r in opt))}
  if v>best:best=v;family=fam;ranges=[(a,b)]
  elif v==best:family|=fam;ranges.append((a,b))
 zero=sum(group_windows(y,e,w,F(0))[0] for y in ys)
 # Independent exhaustive mask solver using pair interval projection.
 truth=-1;truthfam=set();truthranges=[]
 for mask in range(4096):
  m=[mask&15,(mask>>4)&15,(mask>>8)&15]
  iv=[table[i][m[i]] for i in range(3)]
  if any(x is None for x in iv):continue
  lo=max(x[0] for x in iv);hi=min(x[1] for x in iv)
  if lo>hi:continue
  value=sum(weights[x] for x in m)
  if value>truth:truth=value;truthfam={mask};truthranges=[(lo,hi)]
  elif value==truth:truthfam.add(mask);truthranges.append((lo,hi))
 assert truth==best and truthfam==family and union(truthranges)==union(ranges)
 assert sum(per)==sum(max(weights[m] for m in range(16) if table[i][m] is not None) for i in range(3))
 assert zero==sum(max(weights[m] for m in range(16) if table[i][m] is not None and table[i][m][0]<=0<=table[i][m][1]) for i in range(3))
 possible=0;forced=4095
 for m in family:possible|=m;forced&=m
 return dict(epsilon=e,weights=w,shared_cost=total-best,separate_cost=total-sum(per),zero_cost=total-zero,optimal_masks=sorted(family),possible_keep_mask=possible,forced_keep_mask=forced,always_withheld=12-possible.bit_count(),ambiguous=(possible^forced).bit_count(),optimal_beta=encode_intervals(union(ranges)),point_cell_checks=len(records),subset_checks=4096)
def analyze(station,raw):
 days=defaultdict(dict)
 for line in raw.decode("ascii").splitlines():
  a=line.split()
  if not a or not a[1].startswith("2024"):continue
  date=a[1];h=int(a[2])
  assert h%100==0 and 0<=h<2400 and h not in days[date]
  v=decimal.Decimal(a[29])*1000;assert v==int(v);days[date][h]=int(v)
 rows=[];excluded=[]
 for month in range(1,13):
  ds=[f"2024{month:02d}{d:02d}" for d in [1,2,3]]
  invalid=[d for d in ds if len(days[d])!=24 or min(days[d].values(),default=-1)<0]
  if invalid:excluded.append(dict(month=month,invalid_dates=invalid));continue
  ys=[[days[d][h*100] for h in H] for d in ds]
  cs=[solve(ys,e,w) for e in [1,3] for w in [[1,1,1,1],[2,1,1,2]]]
  rows.append(dict(month=month,dates=ds,readings=ys,contracts=cs))
 return dict(station=station,source=BASE+station+".txt",sha256=hashlib.sha256(raw).hexdigest(),source_lines=len(raw.splitlines()),excluded=excluded,rows=rows)
def summarize(stations):
 s=dict(eligible_cohorts=0,excluded_cohorts=0,contracts=0,independent_undercount=0,zero_overcount=0,ambiguous_contracts=0,always_withheld_contracts=0,disconnected_optimal_slope=0,weight_profile_changed_family=0,point_cell_checks=0,subset_checks=0,first_independent=None,first_weight_change=None)
 for station in stations:
  s["eligible_cohorts"]+=len(station["rows"]);s["excluded_cohorts"]+=len(station["excluded"])
  for row in station["rows"]:
   for c in row["contracts"]:
    s["contracts"]+=1;s["independent_undercount"]+=c["separate_cost"]<c["shared_cost"];s["zero_overcount"]+=c["zero_cost"]>c["shared_cost"]
    s["ambiguous_contracts"]+=c["ambiguous"]>0;s["always_withheld_contracts"]+=c["always_withheld"]>0
    s["disconnected_optimal_slope"]+=len(c["optimal_beta"])>1
    s["point_cell_checks"]+=c["point_cell_checks"];s["subset_checks"]+=c["subset_checks"]
    if c["separate_cost"]<c["shared_cost"] and s["first_independent"] is None:
     s["first_independent"]=dict(station=station["station"],dates=row["dates"],readings=row["readings"],contract=c)
   for a,b in [(row["contracts"][0],row["contracts"][1]),(row["contracts"][2],row["contracts"][3])]:
    if a["optimal_masks"]!=b["optimal_masks"]:
     s["weight_profile_changed_family"]+=1
     if s["first_weight_change"] is None:s["first_weight_change"]=dict(station=station["station"],dates=row["dates"],readings=row["readings"],uniform=a,endpoint_priority=b)
 return s
def dump(x):return json.dumps(x,separators=(",",":"),ensure_ascii=True)
if __name__=="__main__":
 args=[a for a in sys.argv[1:] if a!="--full"]
 def fetch(s):
  raw=(Path(args[0])/(s+".txt")).read_bytes() if args else urllib.request.urlopen(BASE+s+".txt",timeout=90).read()
  assert hashlib.sha256(raw).hexdigest()==PINS[s]
  return analyze(s,raw)
 with ThreadPoolExecutor(max_workers=3) as pool:stations=list(pool.map(fetch,PINS))
 full=dict(hours=H,stations=stations);payload=(dump(full)+"\n").encode()
 result=dict(summary=summarize(stations),full_bytes=len(payload),full_sha256=hashlib.sha256(payload).hexdigest(),stations=[dict(station=s["station"],source=s["source"],sha256=s["sha256"],eligible=len(s["rows"]),excluded=s["excluded"]) for s in stations])
 print(dump(full) if "--full" in sys.argv else dump(result))
