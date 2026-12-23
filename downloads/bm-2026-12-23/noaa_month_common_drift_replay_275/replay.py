import sys,json,hashlib,itertools
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
PIN="3623ea87c17e02880da983511906c978fced5461703a564c8fe2bc5653112c52"
LO=F(-1);HI=F(1);T=list(range(0,24,3));N=len(T);INF=N+1
def enc(x):return [x.numerator,x.denominator]
def pack(k):return (1,0) if k==INF else (0,k)
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def total(a):return a[1] if a[0]==0 else None
def union(intervals):
 out=[]
 for lo,hi in sorted(intervals):
  if not out or lo>out[-1][1]:out.append([lo,hi])
  else:out[-1][1]=max(out[-1][1],hi)
 return out
def fixed(y,e,L,b):
 z=[v*b.denominator-t*b.numerator for v,t in zip(y,T)];tol=2*e*b.denominator
 dp=[0]+[INF]*N
 for j in range(1,N+1):
  lo=hi=z[j-1]
  for i in range(j-1,-1,-1):
   lo=min(lo,z[i]);hi=max(hi,z[i])
   if hi-lo>tol:break
   if j-i>=L:dp[j]=min(dp[j],dp[i]+1)
 return dp[N]
def daily(row,e,L):
 y=row["readings"];ends={LO,HI}
 for a,b in itertools.combinations(range(N),2):
  for q in [F(y[b]-y[a]-2*e,T[b]-T[a]),F(y[b]-y[a]+2*e,T[b]-T[a])]:
   if LO<=q<=HI:ends.add(q)
 p=sorted(ends);point=[fixed(y,e,L,b) for b in p];openv=[fixed(y,e,L,(a+b)/2) for a,b in zip(p,p[1:])]
 k=min(point+openv);opts=union([(v,v) for v,c in zip(p,point) if c==k]+[(a,b) for a,b,c in zip(p,p[1:],openv) if c==k]) if k<INF else []
 ref=row["contracts"][2*[1,3].index(e)+[1,2].index(L)]
 assert ref["shared"]==(k if k<INF else None) and ref["optimal_beta"]==[[enc(a),enc(b)] for a,b in opts]
 assert ref["zero"]==(lambda x:x if x<INF else None)(fixed(y,e,L,F(0)))
 return p,point,openv,k
def cohort(rows,e,L):
 events=defaultdict(lambda:[(0,0),(0,0)])
 independent=(0,0);zero=(0,0);daily_samples=0
 for row in rows:
  p,point,openv,k=daily(row,e,L)
  daily_samples+=len(point)+len(openv);independent=add(independent,pack(k));zero=add(zero,pack(fixed(row["readings"],e,L,F(0))))
  for i,v in enumerate(p):
   before=pack(openv[i-1]) if i else (0,0)
   at=pack(point[i]);after=pack(openv[i]) if i+1<len(p) else (0,0)
   events[v][0]=add(events[v][0],sub(at,before));events[v][1]=add(events[v][1],sub(after,at))
 points=sorted(events);assert points[0]==LO and points[-1]==HI
 def direct(b):
  out=(0,0)
  for row in rows:out=add(out,pack(fixed(row["readings"],e,L,b)))
  return out
 state=(0,0);records=[];cells=[];best=None
 for i,v in enumerate(points):
  p=add(state,events[v][0]);state=add(p,events[v][1])
  assert p==direct(v) and p[0]>=0 and p[1]>=0
  a=total(p)
  if a is not None:best=a if best is None else min(best,a)
  records.append((v,v,a))
  if i+1<len(points):
   w=points[i+1];assert state==direct((v+w)/2) and state[0]>=0 and state[1]>=0
   b=total(state)
   if b is not None:best=b if best is None else min(best,b)
   records.append((v,w,b));cells.append([enc(v),list(p),list(state)])
  else:cells.append([enc(v),list(p),None])
 assert state==(0,0)
 opts=union([(a,b) for a,b,k in records if best is not None and k==best])
 ind=total(independent);z=total(zero)
 assert (ind is not None or best is None) and (z is None or (best is not None and best<=z)) and (best is None or ind<=best)
 return dict(days=len(rows),dates=[x["date"] for x in rows],epsilon=e,min_length=L,independent=ind,independent_infeasible_days=independent[0],shared=best,zero=z,zero_infeasible_days=zero[0],finite_penalty=(best-ind if best is not None else None),zero_finite_penalty=(z-best if z is not None else None),optimal_beta=[[enc(a),enc(b)] for a,b in opts],daily_point_cell_queries=daily_samples,global_point_cell_queries=len(records),direct_daily_evaluations=len(records)*len(rows),cost_cells=cells)
def summarize(results):
 return dict(cases=len(results),days=sum(x["days"] for x in results),independent_feasible=sum(x["independent"] is not None for x in results),shared_feasible=sum(x["shared"] is not None for x in results),zero_feasible=sum(x["zero"] is not None for x in results),shared_new_infeasible=sum(x["independent"] is not None and x["shared"] is None for x in results),shared_finite_penalty_cases=sum((x["finite_penalty"] or 0)>0 for x in results),shared_finite_penalty_sum=sum(x["finite_penalty"] or 0 for x in results),zero_new_infeasible=sum(x["shared"] is not None and x["zero"] is None for x in results),zero_finite_penalty_cases=sum((x["zero_finite_penalty"] or 0)>0 for x in results),zero_finite_penalty_sum=sum(x["zero_finite_penalty"] or 0 for x in results),disconnected=sum(len(x["optimal_beta"])>1 for x in results),daily_point_cell_queries=sum(x["daily_point_cell_queries"] for x in results),global_point_cell_queries=sum(x["global_point_cell_queries"] for x in results),direct_daily_evaluations=sum(x["direct_daily_evaluations"] for x in results))
def dump(x):return json.dumps(x,separators=(",",":"),ensure_ascii=True)
if __name__=="__main__":
 args=[a for a in sys.argv[1:] if a!="--full"];path=Path(args[0] if args else "full274.json");raw=path.read_bytes()
 assert hashlib.sha256(raw).hexdigest()==PIN
 data=json.loads(raw);assert data["hours"]==T
 results=[]
 for station in data["stations"]:
  cohorts=defaultdict(list)
  for row in station["rows"]:cohorts[row["date"][:6]].append(row)
  assert sorted(cohorts)==[f"2024{i:02}" for i in range(1,13)]
  for month,rows in sorted(cohorts.items()):
   for e,L in itertools.product([1,3],[1,2]):
    r=cohort(rows,e,L);r["station"]=station["station"];r["month"]=month;results.append(r)
 full=dict(parent_sha256=PIN,hours=T,cost_cell_fields=["point_beta","point_pair_infeasible_and_finite_sum","following_open_cell_pair_or_null"],cases=results)
 rawfull=(dump(full)+"\n").encode()
 compact=dict(parent_sha256=PIN,summary=summarize(results),by_contract=[dict(epsilon=e,min_length=L,**summarize([x for x in results if x["epsilon"]==e and x["min_length"]==L])) for e,L in itertools.product([1,3],[1,2])],full_sha256=hashlib.sha256(rawfull).hexdigest(),full_bytes=len(rawfull))
 print(dump(full) if "--full" in sys.argv else dump(compact))
