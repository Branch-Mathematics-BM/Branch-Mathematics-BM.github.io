import sys,json,hashlib,urllib.request,decimal,itertools,datetime
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
SOURCE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-FL_Everglades_City_5_NE.txt"
PIN="59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2"
T=list(range(0,24,3));N=len(T);LO=F(-1);HI=F(1);E=3;L=2
def enc(x):return [x.numerator,x.denominator]
def encode(a):return [[enc(x),enc(y)] for x,y in a]
def union(a):
 out=[]
 for lo,hi in sorted(a):
  if not out or lo>out[-1][1]:out.append([lo,hi])
  else:out[-1][1]=max(hi,out[-1][1])
 return out
def intersect(a,b):
 return union((max(x,u),min(y,v)) for x,y in a for u,v in b if max(x,u)<=min(y,v))
def intersection(sets):
 out=[[LO,HI]]
 for a in sets:
  out=intersect(out,a)
  if not out:break
 return out
def range_for(y,i,j):
 lo,hi=LO,HI
 for a,b in itertools.combinations(range(i,j),2):
  lo=max(lo,F(y[b]-y[a]-2*E,T[b]-T[a]));hi=min(hi,F(y[b]-y[a]+2*E,T[b]-T[a]))
 return [lo,hi] if lo<=hi else None
def partitions(y):
 seg={(i,j):range_for(y,i,j) for i in range(N) for j in range(i+L,N+1)}
 fs=[];k=N+1
 for mask in range(1<<(N-1)):
  cuts=[0]+[i+1 for i in range(N-1) if mask&(1<<i)]+[N]
  parts=list(zip(cuts,cuts[1:]));a=[[LO,HI]]
  if any(seg.get(p) is None for p in parts):continue
  for p in parts:a=intersect(a,[seg[p]])
  if a:fs.extend(a);k=min(k,len(parts))
 return union(fs),k
def fixed(y,b):
 z=[v*b.denominator-b.numerator*t for v,t in zip(y,T)];dp=[0]+[N+1]*N
 for j in range(1,N+1):
  for i in range(j-L,-1,-1):
   v=z[i:j]
   if max(v)-min(v)<=2*E*b.denominator:dp[j]=min(dp[j],1+dp[i])
 return dp[N]
def run(raw):
 assert hashlib.sha256(raw).hexdigest()==PIN
 days=defaultdict(dict)
 for line in raw.decode("ascii").splitlines():
  a=line.split()
  if not a or not a[1].startswith("202401"):continue
  h=int(a[2]);assert h%100==0 and 0<=h<2400 and h not in days[a[1]]
  v=decimal.Decimal(a[29])*1000;assert v==int(v);days[a[1]][h]=int(v)
 rows=[];excluded=[];sets=[];pts={LO,HI}
 for j in range(1,32):
  d=f"202401{j:02}";w=days.get(d,{})
  if len(w)!=24 or min(w.values(),default=-1)<0:excluded.append(d);continue
  y=[w[h*100] for h in T];a,k=partitions(y);assert a
  sets.append(a);rows.append(dict(date=d,readings=y,allowed_beta=encode(a),own_min_segments=k))
  for i,v in enumerate(y):
   for b in range(i+1,N):
    for s in [-1,1]:
     z=F(y[b]-v+s*2*E,T[b]-T[i])
     if LO<=z<=HI:pts.add(z)
 assert len(rows)==20 and not intersection(sets)
 assert sum(x["own_min_segments"] for x in rows)==24
 p=sorted(pts);cells=[]
 for i,v in enumerate(p):
  cells.append((v,v,v))
  if i+1<len(p):cells.append((v,p[i+1],(v+p[i+1])/2))
 masks=[];cell_bad=[]
 for a,y in zip(sets,[r["readings"] for r in rows]):
  m=0
  for j,(lo,hi,b) in enumerate(cells):
   fit=fixed(y,b)<=N;contained=any(x<=b<=z for x,z in a)
   assert fit==contained
   if fit:m|=1<<j
  masks.append(m)
 n=len(rows);allmask=(1<<len(cells))-1
 def cover(indices):
  m=allmask
  for i in indices:m&=masks[i]
  return m
 def names(indices):return [rows[i]["date"] for i in indices]
 conflicts=[];tests=0
 for k in range(1,n+1):
  for C in itertools.combinations(range(n),k):
   tests+=1;a=intersection([sets[i] for i in C]);m=cover(C)
   assert bool(a)==bool(m)
   if not m:conflicts.append(C)
  if conflicts:break
 assert conflicts and all(cover(tuple(j for j in C if j!=i)) for C in conflicts for i in C)
 cof=[dict(dates=names(C),proper_omissions=[dict(omit=rows[i]["date"],remaining_allowed_beta=encode(intersection([sets[j] for j in C if j!=i]))) for i in C]) for C in conflicts]
 # Minimum withdrawals via masks of the failing daily contracts on each geometric cell.
 for j in range(len(cells)):
  bad=tuple(i for i,m in enumerate(masks) if not ((m>>j)&1));cell_bad.append(bad)
 minw=min(map(len,cell_bad));event_withdrawals=sorted(set(b for b in cell_bad if len(b)==minw))
 withdrawals=[];wtests=0
 for k in range(n+1):
  for C in itertools.combinations(range(n),k):
   wtests+=1;keep=[i for i in range(n) if i not in C]
   a=intersection([sets[i] for i in keep]);m=cover(keep);assert bool(a)==bool(m)
   if m:withdrawals.append(C)
  if withdrawals:break
 assert minw==len(withdrawals[0]) and withdrawals==event_withdrawals
 wout=[dict(dates=names(C),restored_beta=encode(intersection([sets[i] for i in range(n) if i not in C]))) for C in withdrawals]
 return dict(source=SOURCE,sha256=PIN,hours=T,epsilon=E,min_length=L,eligible_days=n,excluded=excluded,local_partitions=n*(1<<(N-1)),global_cells=len(cells),fixed_DP_checks=n*len(cells),minimum_conflict_size=len(conflicts[0]),conflict_subsets_tested=tests,conflicts=cof,minimum_withdrawals=minw,withdrawal_subsets_tested=wtests,withdrawals=wout,rows=rows)
if __name__=="__main__":
 raw=(Path(sys.argv[1])/"FL_Everglades_City_5_NE.txt").read_bytes() if len(sys.argv)>1 else urllib.request.urlopen(SOURCE,timeout=45).read()
 print(json.dumps(run(raw),separators=(",",":")))
