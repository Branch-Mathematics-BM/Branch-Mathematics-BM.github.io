# Run 320: block and seam conditional NOAA replay.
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
from functools import lru_cache
def info(w):
 K=sum(w);T=sum(x!=y for x,y in zip(w,w[1:]));r=L=0
 for x in w:r=r+1 if x else 0;L=max(L,r)
 return K,T,L,r
def bounded(K,caps):
 if K<0 or any(c<1 for c in caps):return 0
 dp=[1]+[0]*K
 for cap in caps:
  nxt=[0]*(K+1);z=0
  for j in range(1,K+1):
   z+=dp[j-1]
   if j-cap-1>=0:z-=dp[j-cap-1]
   nxt[j]=z
  dp=nxt
 return dp[K]
@lru_cache(None)
def loc(K,T,s,e,j,k,r):
 if (s^e)!=T%2:return 0
 R=(T+s+e)//2;H=T+1-R
 if R==0:return int(K==0 and s==e==T==r==0)
 if H==0:return int(K==6 and s==e==1 and T==0 and j+6<k and r==j+6)
 if (not e and r!=0) or (e and not 0<r<k):return 0
 caps=[k-1]*R
 if s:caps[0]=k-1-j
 if e:
  if r>caps.pop():return 0
  K-=r
 return comp(6-(K+r if e else K),H)*bounded(K,caps)
@lru_cache(None)
def all_local(K,T,s,e):
 if (s^e)!=T%2:return 0
 R=(T+s+e)//2;H=T+1-R
 return comp(K,R)*comp(6-K,H)
words=defaultdict(list)
for x in range(64):
 w=tuple((x>>i)&1 for i in range(6));K,T,L,j=info(w);words[K,T].append(w)
@lru_cache(None)
def reference_local(K,T,last,j,k):
 # j=k marks an already reached alert, last bit remains distinct.
 result=defaultdict(int)
 for w in words[K,T]:
  r=j
  for b in w:r=k if r==k else min(k,r+1) if b else 0
  result[w[-1],r,int(last>=0 and last!=w[0])]+=1
 return tuple(result.items())
@lru_cache(None)
def solve(blocks,k):
 A={(-1,0):1};B={(-1,0):1};C={(-1,0,0):1}
 for K,T in blocks:
  U=defaultdict(int);V=defaultdict(int);W=defaultdict(int)
  for (prev,z),ct in A.items():
   for s in (0,1):
    for e in (0,1):
     v=all_local(K,T,s,e)
     if v:U[e,z+int(prev>=0 and prev!=s)]+=ct*v
  for (j,z),ct in B.items():
   for s in (0,1):
    for e in (0,1):
     zz=z+int(j>=0 and (j>0)!=s)
     for r in range(k):
      v=loc(K,T,s,e,max(0,j),k,r)
      if v:V[r,zz]+=ct*v
  for (prev,j,z),ct in C.items():
   for (e,r,d),v in reference_local(K,T,prev,j,k):
    W[e,r,z+d]+=ct*v
  A,B,C=U,V,W
 out=[]
 for seam in range(4):
  total=sum(v for (e,z),v in A.items() if z==seam)
  safe=sum(v for (j,z),v in B.items() if z==seam)
  ref=sum(v for (e,j,z),v in C.items() if z==seam)
  ref_yes=sum(v for (e,j,z),v in C.items() if z==seam and j==k)
  assert total==ref and total-safe==ref_yes
  out.append((total,total-safe))
 return tuple(out)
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
   bits=tuple(int(v<=th) for v in y);K,T,L,_=info(bits);s,e=bits[0],bits[-1]
   blocks=tuple(info(bits[i:i+6])[:2] for i in range(0,24,6))
   S=sum(bits[i-1]!=bits[i] for i in (6,12,18));assert T==S+sum(t for _,t in blocks)
   probs=[]
   for k in DUR:
    old=P[k,K,T,s,e];cells=solve(blocks,k)
    total=sum(z[0] for z in cells);yes=sum(z[1] for z in cells)
    n,v=cells[S];assert n>0 and total>=n
    p=(old[1],old[2],F(yes,total),F(v,n));event=L>=k
    assert event==any(all(bits[i:i+k]) for i in range(N-k+1))
    assert all((x>0 or not event) and (x<1 or event) for x in p)
    assert p[2] not in (0,1) or p[2]==p[3]
    probs.append([pair(x) for x in p])
   a.append(dict(threshold=th,K=K,T=T,s=s,e=e,L=L,blocks=blocks,seam=S,p=probs))
  rows.append(dict(date=d,readings=y,thresholds=a))
 return dict(station=station,source=BASE+station+".txt",sha256=PINS[station],source_lines=len(raw.splitlines()),excluded=excluded,rows=rows)
def agg(items):
 return dict(cases=len(items),observed=sum(y for y,_ in items),expected=[pair(sum((p[j] for _,p in items),F(0))) for j in range(4)],brier_sum=[pair(sum(((p[j]-y)**2 for y,p in items),F(0))) for j in range(4)],nontrivial=[sum(0<p[j]<1 for _,p in items) for j in range(4)])
def group(items):
 return dict(all=agg(items),pooled_nontrivial=agg([(y,p) for y,p in items if 0<p[0]<1]),block_nontrivial=agg([(y,p) for y,p in items if 0<p[2]<1]))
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
 full=dict(utc_hours=list(range(N)),thresholds=TH,durations=DUR,probability_order=["daily_KT","daily_KT_endpoints","block_KT","block_KT_seam"],stations=stations)
 fb=(dump(full)+"\n").encode()
 unique=solve.cache_info().misses
 result=dict(eligible=len(allrows),excluded=sum(len(s["excluded"]) for s in stations),contract_queries=len(pooled),daily_dp_endpoint_checks=checks,unique_block_duration_contracts=unique,block_seam_cell_checks=4*unique,source_summary=[dict(station=s["station"],sha256=s["sha256"],eligible=len(s["rows"]),excluded=len(s["excluded"])) for s in stations],pooled=group(pooled),groups=groups,full_bytes=len(fb),full_sha256=hashlib.sha256(fb).hexdigest())
 print(dump(full) if "--full" in sys.argv else dump(result))
if __name__=="__main__":main()
