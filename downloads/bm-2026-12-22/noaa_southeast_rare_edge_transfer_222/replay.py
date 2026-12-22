import sys,json,hashlib,datetime,decimal,urllib.request
from collections import defaultdict
from pathlib import Path
URL="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-CO_Boulder_14_W.txt"
def run(raw):
 days=defaultdict(dict)
 for line in raw.decode("ascii").splitlines():
  a=line.split()
  if not a or not a[1].startswith("2024"): continue
  day=a[1]; h=int(a[2])
  assert h%100==0 and 0<=h<2400 and h not in days[day]
  v=decimal.Decimal(a[29])*1000
  assert v==int(v)
  days[day][h]=int(v)
 cohorts=defaultdict(list); excluded=[]
 for j in range(366):
  d=(datetime.date(2024,1,1)+datetime.timedelta(days=j)).strftime("%Y%m%d")
  w=days.get(d,{})
  if len(w)!=24 or min(w.values(),default=-1)<0: excluded.append(d);continue
  cohorts[d[:6]].append((d,[w[i*100] for i in range(24)]))
 rows=[]
 for month,ds in sorted(cohorts.items()):
  D=len(ds)
  for threshold in [80,150]:
   words=[[int(v<threshold) for v in w] for d,w in ds]
   tables=[[sum(2*w[i]+w[i+1]==j for w in words) for j in range(4)] for i in range(23)]
   weights=[q[3] for q in tables];marks=[i for i,v in enumerate(weights) if 0<v<=D//10];ms=set(marks)
   for k in [4,8]:
    L=[i for i in range(25-k) if any(j in ms for j in range(i,i+k-1))]
    nxt=[sum(i<=p for i in L) for p in range(23)]
    dp=[0]*(len(L)+1)
    for i in range(len(L)-1,-1,-1):
     dp[i]=min(weights[p]+dp[nxt[p]] for p in range(L[i],L[i]+k-1))
    opt=[0]*(len(L)+1);picks={};queue=[]
    p=L[-1]+k-2 if L else -1
    for i in range(len(L)-1,-1,-1):
     right=L[i]+k-2
     while p>=L[i]:
      cost=weights[p]+opt[i+1]
      while queue and queue[-1][1]>=cost: queue.pop()
      queue.append((p,cost,i+1));p-=1
     while queue and queue[0][0]>right: queue.pop(0)
     picks[i]=queue[0];opt[i]=queue[0][1]
    assert opt==dp
    cover=[];i=0
    while i<len(L):
     p,_,i=picks[i];cover.append(p)
    assert sum(weights[p] for p in cover)==opt[0] and all(any(l<=p<l+k-1 for p in cover) for l in L)
    alert=[];safe=[]
    for (d,_),w in zip(ds,words):
     wins=[i for i in range(25-k) if all(w[i:i+k])]
     if wins: alert.append(d)
     if any(i not in L for i in wins):safe.append(d)
    lost=sorted(set(alert)-set(safe));bound=min(D,opt[0]);union=min(D,sum(weights[i] for i in marks))
    assert len(lost)<=bound<=union
    rows.append(dict(month=month,D=D,threshold=threshold,k=k,tables=tables,marks=marks,cover=cover,bound=bound,union=union,alert=alert,safe=safe,lost=lost))
 return dict(source=URL,sha256=hashlib.sha256(raw).hexdigest(),valid_days=sum(map(len,cohorts.values())),excluded=excluded,
             cases=len(rows),nonempty_marks=sum(bool(r["marks"]) for r in rows),strict=sum(r["bound"]<r["union"] for r in rows),
             lost=sum(len(r["lost"]) for r in rows),bound=sum(r["bound"] for r in rows),union=sum(r["union"] for r in rows),rows=rows)
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
if __name__=="__main__":
 from concurrent.futures import ThreadPoolExecutor
 args=[a for a in sys.argv[1:] if a!="--full"]
 full="--full" in sys.argv[1:]
 def fetch(station):
  u=BASE+station+".txt"
  raw=(Path(args[0])/(station+".txt")).read_bytes() if args else urllib.request.urlopen(u,timeout=40).read()
  assert hashlib.sha256(raw).hexdigest()==PINS[station]
  t=run(raw)
  t["source"]=u
  t["source_lines"]=len(raw.splitlines())
  if not full:
   t["excluded"]=len(t["excluded"])
   for row in t["rows"]:
    for k in ["alert","safe","lost"]: row[k]=len(row[k])
  return t
 with ThreadPoolExecutor(max_workers=3) as pool:
  records=list(pool.map(fetch,PINS))
 summary={k:sum(v[k] for v in records) for k in ("valid_days","cases","nonempty_marks","strict","lost","bound","union")}
 summary["eligible_alert_cases"]=sum((bool(r["alert"]) and bool(r["marks"])) for t in records for r in t["rows"])
 if not full:
  for t in records:
   keys=list(t["rows"][0]);t["row_fields"]=keys
   t["rows"]=[[([v for q in row[k] for v in q] if k=="tables" else row[k]) for k in keys] for row in t["rows"]]
 print(json.dumps(dict(summary=summary,stations=records),separators=(",",":")))
