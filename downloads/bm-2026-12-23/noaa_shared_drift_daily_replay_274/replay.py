import sys,json,hashlib,datetime,decimal,urllib.request,itertools
from pathlib import Path
from collections import defaultdict
from fractions import Fraction as F
from concurrent.futures import ThreadPoolExecutor
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
T=list(range(0,24,3));N=len(T);LO=F(-1);HI=F(1);INF=N+1
def encode(q):return [q.numerator,q.denominator]
def union(intervals):
 out=[]
 for lo,hi in sorted(intervals):
  if not out or lo>out[-1][1]:out.append([lo,hi])
  else:out[-1][1]=max(out[-1][1],hi)
 return out
def fixed(y,e,L,b):
 z=[v*b.denominator-t*b.numerator for v,t in zip(y,T)];tol=2*e*b.denominator
 dp=[0]+[INF]*N;pred=[-1]*(N+1)
 for j in range(1,N+1):
  for i in range(j-L,-1,-1):
   q=z[i:j]
   if max(q)-min(q)<=tol and dp[i]+1<dp[j]:dp[j]=dp[i]+1;pred[j]=i
 path=[]
 if dp[N]<INF:
  j=N
  while j:
   i=pred[j];assert i>=0 and j-i>=L and max(z[i:j])-min(z[i:j])<=tol
   path.append([i,j]);j=i
  path.reverse()
 return dp[N],path
def greedy(y,e,L,b):
 z=[v*b.denominator-t*b.numerator for v,t in zip(y,T)];tol=2*e*b.denominator;i=k=0
 while i<N:
  j=i+1
  while j<N and max(z[i:j+1])-min(z[i:j+1])<=tol:j+=1
  if j-i<L:return INF
  k+=1;i=j
 return k
def ranges(y,e):
 out={}
 for i in range(N):
  for j in range(i+1,N+1):
   lo,hi=LO,HI
   for a in range(i,j):
    for b in range(a+1,j):
     lo=max(lo,F(y[b]-y[a]-2*e,T[b]-T[a]));hi=min(hi,F(y[b]-y[a]+2*e,T[b]-T[a]))
   out[i,j]=(lo,hi) if lo<=hi else None
 return out
def test(y,e,L):
 ends={LO,HI}
 for a,b in itertools.combinations(range(N),2):
  for q in [F(y[b]-y[a]-2*e,T[b]-T[a]),F(y[b]-y[a]+2*e,T[b]-T[a])]:
   if LO<=q<=HI:ends.add(q)
 pts=sorted(ends);records=[]
 for i,b in enumerate(pts):
  k,path=fixed(y,e,L,b);records.append((k,b,b,b,path))
  if i+1<len(pts):
   mid=(b+pts[i+1])/2;k,path=fixed(y,e,L,mid);records.append((k,b,pts[i+1],mid,path))
 K=min(x[0] for x in records);opt=union((a,b) for k,a,b,_,_ in records if k==K) if K<INF else []
 I=ranges(y,e);best=ind=INF;allopt=[];zero=INF
 for mask in range(1<<(N-1)):
  starts=[0]+[i+1 for i in range(N-1) if mask&(1<<i)]+[N]
  blocks=list(zip(starts,starts[1:]));c=len(blocks)
  if any(b-a<L or I[a,b] is None for a,b in blocks):continue
  ind=min(ind,c);lo=max(I[a,b][0] for a,b in blocks);hi=min(I[a,b][1] for a,b in blocks)
  if lo>hi:continue
  if lo<=0<=hi:zero=min(zero,c)
  if c<best:best=c;allopt=[(lo,hi)]
  elif c==best:allopt.append((lo,hi))
 assert best==K and union(allopt)==opt and zero==fixed(y,e,L,F(0))[0]
 assert ind<=K<=zero
 wit=next(((b,path) for k,_,_,b,path in records if k==K),None) if K<INF else None
 if wit:
  b,path=wit
  assert len(path)==K
  for i,j in path:
   assert I[i,j] is not None and I[i,j][0]<=b<=I[i,j][1]
 cv=lambda k:k if k<INF else None
 return dict(epsilon=e,min_length=L,shared=cv(K),independent=cv(ind),zero=cv(zero),optimal_beta=[[encode(a),encode(b)] for a,b in opt],witness=dict(beta=encode(wit[0]),segments=wit[1]) if wit else None,greedy_failed=bool(wit and greedy(y,e,L,wit[0])==INF),queries=len(records))
def analyze(raw,station):
 days=defaultdict(dict)
 for line in raw.decode("ascii").splitlines():
  a=line.split()
  if not a or not a[1].startswith("2024"):continue
  h=int(a[2]);day=a[1]
  assert h%100==0 and 0<=h<2400 and h not in days[day]
  v=decimal.Decimal(a[29])*1000;assert v==int(v)
  days[day][h]=int(v)
 excluded=[];rows=[]
 for j in range(366):
  d=(datetime.date(2024,1,1)+datetime.timedelta(days=j)).strftime("%Y%m%d")
  w=days.get(d,{})
  if len(w)!=24 or min(w.values(),default=-1)<0:excluded.append(d);continue
  y=[w[h*100] for h in T]
  rows.append(dict(date=d,readings=y,contracts=[test(y,e,L) for e in [1,3] for L in [1,2]]))
 return dict(station=station,source=BASE+station+".txt",sha256=hashlib.sha256(raw).hexdigest(),source_lines=len(raw.splitlines()),excluded=excluded,rows=rows)
def summarize(s):
 out=[]
 def num(x):return x if x is not None else INF
 for e,L in itertools.product([1,3],[1,2]):
  a=[r["contracts"][2*[1,3].index(e)+[1,2].index(L)] for r in s["rows"]]
  out.append(dict(epsilon=e,min_length=L,cases=len(a),feasible=sum(x["shared"] is not None for x in a),zero_feasible=sum(x["zero"] is not None for x in a),independent_feasible=sum(x["independent"] is not None for x in a),independent_undercount=sum(num(x["independent"])<num(x["shared"]) for x in a),zero_overcount=sum(num(x["zero"])>num(x["shared"]) for x in a),disconnected=sum(len(x["optimal_beta"])>1 for x in a),greedy_failed=sum(x["greedy_failed"] for x in a),candidate_queries=sum(x["queries"] for x in a),partition_queries=len(a)*(1<<(N-1))))
 return dict(station=s["station"],source=s["source"],sha256=s["sha256"],source_lines=s["source_lines"],valid_days=len(s["rows"]),excluded_days=len(s["excluded"]),contracts=out)
def dump(x):return json.dumps(x,separators=(",",":"),ensure_ascii=True)
if __name__=="__main__":
 args=[a for a in sys.argv[1:] if a!="--full"]
 def fetch(s):
  raw=(Path(args[0])/(s+".txt")).read_bytes() if args else urllib.request.urlopen(BASE+s+".txt",timeout=50).read()
  assert hashlib.sha256(raw).hexdigest()==PINS[s]
  return analyze(raw,s)
 with ThreadPoolExecutor(max_workers=3) as pool:stations=list(pool.map(fetch,PINS))
 full=dict(hours=T,stations=stations);full_bytes=(dump(full)+"\n").encode()
 summaries=list(map(summarize,stations))
 counts={k:sum(c[k] for s in summaries for c in s["contracts"]) for k in ["cases","feasible","zero_feasible","independent_feasible","independent_undercount","zero_overcount","disconnected","greedy_failed","candidate_queries","partition_queries"]}
 result=dict(summary=counts,valid_days=sum(s["valid_days"] for s in summaries),excluded_days=sum(s["excluded_days"] for s in summaries),full_sha256=hashlib.sha256(full_bytes).hexdigest(),full_bytes=len(full_bytes),stations=summaries)
 print(dump(full) if "--full" in sys.argv else dump(result))
