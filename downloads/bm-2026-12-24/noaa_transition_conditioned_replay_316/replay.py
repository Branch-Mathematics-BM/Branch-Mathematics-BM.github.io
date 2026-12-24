# Run 316: count / transition / endpoint-conditioned NOAA replay.
import sys,json,hashlib,datetime,decimal,math,urllib.request
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
N=24;TH=(50,80,150,250);DUR=(2,6,12)
def dump(x):return json.dumps(x,ensure_ascii=True,separators=(",",":"))
def pair(x):return [x.numerator,x.denominator]
def c(n,k):return math.comb(n,k) if 0<=k<=n else 0
def comp(t,r):return int(t==0) if r==0 else c(t-1,r-1) if t>=r>0 else 0
def low_no(t,r,k):
 if r==0:return int(t==0)
 if t<r:return 0
 return sum((-1)**j*c(r,j)*c(t-j*(k-1)-1,r-1) for j in range(min(r,(t-r)//(k-1))+1))
def endpoint(K,T,s,e,k):
 if (s^e)!=T%2:return (0,0)
 R=(T+s+e)//2;H=T+1-R
 h=comp(N-K,H);total=comp(K,R)*h
 return (total,total-low_no(K,R,k)*h) if total else (0,0)
def tables():
 P={};checks=states=0
 for k in DUR:
  # independent path-count automaton, storing last bit even after alert saturation
  dp={(0,0,0,0,0):1,(1,0,1,1,min(k,1)):1}
  for _ in range(1,N):
   nxt=defaultdict(int)
   for (K,T,s,e,r),w in dp.items():
    for b in (0,1):
     rr=k if r==k else min(k,r+1) if b else 0
     nxt[K+b,T+(b!=e),s,b,rr]+=w
   dp=nxt;states+=len(dp)
  hist=defaultdict(lambda:[0,0])
  for (K,T,s,e,r),w in dp.items():
   a=hist[K,T,s,e];a[0]+=w;a[1]+=w*(r==k)
  B={};M=defaultdict(lambda:[0,0]);G=defaultdict(lambda:[0,0])
  for K in range(N+1):
   for T in range(N):
    for s in (0,1):
     for e in (0,1):
      a,b=endpoint(K,T,s,e,k);assert [a,b]==hist[K,T,s,e];checks+=1
      if a:B[K,T,s,e]=F(b,a)
      M[K,T][0]+=a;M[K,T][1]+=b;G[K][0]+=a;G[K][1]+=b
  for K in range(N+1):
   total,yes=G[K];g=N-K+1
   ie=sum((-1)**j*c(g,j)*c(K-j*k+g-1,g-1) for j in range(min(g,K//k)+1))
   assert total==c(N,K) and yes==total-ie
   for T in range(N):
    a,b=M[K,T]
    if a:
     for s,e in ((0,0),(0,1),(1,0),(1,1)):
      if (K,T,s,e) in B:P[k,K,T,s,e]=(F(yes,total),F(b,a),B[K,T,s,e])
 return P,checks,states
def analyze(raw,station,P):
 assert hashlib.sha256(raw).hexdigest()==PINS[station]
 days=defaultdict(dict);bad=set()
 for line in raw.decode("ascii").splitlines():
  a=line.split()
  if not a or not a[1].startswith("2024"):continue
  d=a[1];h=int(a[2]);v=decimal.Decimal(a[29])*1000;assert v==int(v)
  if h%100 or not 0<=h<2400 or h in days[d]:bad.add(d)
  days[d][h]=int(v)
 rows=[];excluded=[]
 for j in range(366):
  d=(datetime.date(2024,1,1)+datetime.timedelta(days=j)).strftime("%Y%m%d");w=days.get(d,{})
  if d in bad or set(w)!=set(range(0,2400,100)) or min(w.values(),default=-1)<0:excluded.append(d);continue
  y=[w[h] for h in range(0,2400,100)];a=[]
  for th in TH:
   bits=[int(v<=th) for v in y];K=sum(bits);T=sum(x!=z for x,z in zip(bits,bits[1:]));s,e=bits[0],bits[-1];R=(T+s+e)//2
   L=r=0
   for x in bits:r=r+1 if x else 0;L=max(L,r)
   mn=(K+R-1)//R if R else 0;mx=K-R+1 if R else 0;assert mn<=L<=mx
   probs=[]
   for k in DUR:
    p=P[k,K,T,s,e];event=L>=k
    assert event==any(all(bits[i:i+k]) for i in range(N-k+1))
    assert all((x>0 or not event) and (x<1 or event) for x in p)
    assert (p[2]==1)==(mn>=k) and (p[2]==0)==(mx<k)
    probs.append([pair(x) for x in p])
   a.append(dict(threshold=th,K=K,T=T,s=s,e=e,R=R,L=L,min_longest=mn,max_longest=mx,p=probs))
  rows.append(dict(date=d,readings=y,thresholds=a))
 return dict(station=station,source=BASE+station+".txt",sha256=PINS[station],source_lines=len(raw.splitlines()),excluded=excluded,rows=rows)
def agg(items):
 # items=(observed, three exact probability values)
 return dict(cases=len(items),observed=sum(y for y,_ in items),expected=[pair(sum((p[j] for _,p in items),F(0))) for j in range(3)],brier_sum=[pair(sum(((p[j]-y)**2 for y,p in items),F(0))) for j in range(3)],nontrivial=[sum(0<p[j]<1 for _,p in items) for j in range(3)])
def group(items):
 return dict(all=agg(items),count_nontrivial=agg([(y,p) for y,p in items if 0<p[0]<1]),endpoint_nontrivial=agg([(y,p) for y,p in items if 0<p[2]<1]))
def extract(rows,ti,ki):
 k=DUR[ki];return [(int(a["L"]>=k),tuple(F(*x) for x in a["p"][ki])) for row in rows for a in [row["thresholds"][ti]]]
def main():
 args=[x for x in sys.argv[1:] if x!="--full"]
 P,checks,states=tables();stations=[]
 for s in PINS:
  raw=(Path(args[0])/(s+".txt")).read_bytes() if args else urllib.request.urlopen(BASE+s+".txt",timeout=60).read()
  stations.append(analyze(raw,s,P))
 allrows=[r for s in stations for r in s["rows"]];groups=[]
 for s in stations+[dict(station="ALL",rows=allrows)]:
  rows=s["rows"];contracts=[]
  for ti,th in enumerate(TH):
   for ki,k in enumerate(DUR):
    contracts.append(dict(threshold=th,duration=k,**group(extract(rows,ti,ki))))
  groups.append(dict(station=s["station"],contracts=contracts))
 pooled=[z for ti in range(len(TH)) for ki in range(len(DUR)) for z in extract(allrows,ti,ki)]
 full=dict(utc_hours=list(range(N)),thresholds=TH,durations=DUR,probability_order=["count","count_transitions","count_transitions_endpoints"],stations=stations)
 fb=(dump(full)+"\n").encode()
 result=dict(eligible=len(allrows),excluded=sum(len(s["excluded"]) for s in stations),contract_queries=len(pooled),dp_endpoint_cell_checks=checks,dp_state_count_sum=states,source_summary=[dict(station=s["station"],sha256=s["sha256"],eligible=len(s["rows"]),excluded=len(s["excluded"])) for s in stations],pooled=group(pooled),groups=groups,full_bytes=len(fb),full_sha256=hashlib.sha256(fb).hexdigest())
 print(dump(full) if "--full" in sys.argv else dump(result))
if __name__=="__main__":main()
