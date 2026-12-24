# Run 314: NOAA observed order versus exact exchangeable count-conditioned null.
import sys, json, hashlib, datetime, decimal, math, urllib.request
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={
 "FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2",
 "GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd",
 "SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
N=24; TH=(50,80,150,250); DUR=(2,6,12)
def dump(x):return json.dumps(x,ensure_ascii=True,separators=(",",":"))
def enc(x):return [x.numerator,x.denominator]
def ftable():
 out={}
 for k in DUR:
  for t in range(N+1):
   g=N-t+1
   d=[0]*(t+1);d[0]=1
   for _ in range(g):
    d=[sum(d[s-a] for a in range(min(k-1,s)+1)) for s in range(t+1)]
   ie=sum((-1)**j*math.comb(g,j)*math.comb(t-j*k+g-1,g-1) for j in range(min(g,t//k)+1))
   assert d[t]==ie
   out[k,t]=F(math.comb(N,t)-ie,math.comb(N,t))
   assert 0<=out[k,t]<=1
 return out
def load(raw,station,table):
 assert hashlib.sha256(raw).hexdigest()==PINS[station]
 days=defaultdict(dict);bad=set()
 for line in raw.decode("ascii").splitlines():
  a=line.split()
  if not a or not a[1].startswith("2024"):continue
  date=a[1];hour=int(a[2]);v=decimal.Decimal(a[29])*1000
  assert v==int(v)
  if hour%100 or not 0<=hour<2400 or hour in days[date]:bad.add(date)
  days[date][hour]=int(v)
 rows=[];excluded=[]
 for step in range(366):
  date=(datetime.date(2024,1,1)+datetime.timedelta(days=step)).strftime("%Y%m%d")
  h=days.get(date,{})
  if date in bad or set(h)!=set(range(0,2400,100)) or min(h.values(),default=-1)<0:
   excluded.append(date);continue
  y=[h[i] for i in range(0,2400,100)]
  a=[]
  for th in TH:
   bits=[v<=th for v in y];t=sum(bits);longest=run=0
   for b in bits:
    run=run+1 if b else 0;longest=max(longest,run)
   # independent run assertion by every sliding window
   for k in DUR:
    event=longest>=k
    assert event==any(all(bits[i:i+k]) for i in range(N-k+1))
    p=table[k,t]
    assert (p>0 or not event) and (p<1 or event)
   a.append(dict(threshold=th,count=t,longest=longest,exchangeable_probabilities=[enc(table[k,t]) for k in DUR]))
  rows.append(dict(date=date,readings=y,thresholds=a))
 return dict(station=station,source=BASE+station+".txt",sha256=PINS[station],source_lines=len(raw.splitlines()),excluded=excluded,rows=rows)
def summary(stations,table):
 groups=[]
 for s in stations+[dict(station="ALL",rows=[r for s in stations for r in s["rows"]])]:
  groupset=[]
  for ti,th in enumerate(TH):
   for k in DUR:
    a=[r["thresholds"][ti] for r in s["rows"]]
    p=[table[k,x["count"]] for x in a];o=[int(x["longest"]>=k) for x in a]
    mixed=[i for i,v in enumerate(p) if 0<v<1]
    ex=sum(p,F(0));obs=sum(o);mixex=sum((p[i] for i in mixed),F(0));mixobs=sum(o[i] for i in mixed)
    groupset.append(dict(threshold=th,duration=k,days=len(a),observed=obs,expected=enc(ex),delta=enc(obs-ex),nontrivial_days=len(mixed),nontrivial_observed=mixobs,nontrivial_expected=enc(mixex)))
  groups.append(dict(station=s["station"],contracts=groupset))
 return groups
def main():
 args=[x for x in sys.argv[1:] if x!="--full"]
 table=ftable();stations=[]
 for s in PINS:
  raw=(Path(args[0])/(s+".txt")).read_bytes() if args else urllib.request.urlopen(BASE+s+".txt",timeout=60).read()
  stations.append(load(raw,s,table))
 first=None
 for s in stations:
  for row in s["rows"]:
   for a in row["thresholds"]:
    for k in DUR:
     p=table[k,a["count"]]
     if a["longest"]>=k and 0<p<=F(1,10) and first is None:
      first=dict(station=s["station"],date=row["date"],threshold=a["threshold"],duration=k,count=a["count"],longest=a["longest"],probability=enc(p),readings=row["readings"])
 groups=summary(stations,table)
 full=dict(utc_hours=list(range(24)),thresholds=TH,durations=DUR,stations=stations)
 fb=(dump(full)+"\n").encode()
 result=dict(eligible=sum(len(s["rows"]) for s in stations),excluded=sum(len(s["excluded"]) for s in stations),contract_queries=sum(len(s["rows"]) for s in stations)*len(TH)*len(DUR),count_formula_checks=len(table),source_summary=[dict(station=s["station"],sha256=s["sha256"],source_lines=s["source_lines"],eligible=len(s["rows"]),excluded=len(s["excluded"])) for s in stations],groups=groups,first_small_probability_observed_alert=first,full_bytes=len(fb),full_sha256=hashlib.sha256(fb).hexdigest())
 print(dump(full) if "--full" in sys.argv else dump(result))
if __name__=="__main__":main()
