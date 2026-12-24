# Run 337: NOAA observed daily interval receipts with hypothetical constraints.
import sys,json,hashlib,datetime,decimal,urllib.request,itertools
from pathlib import Path
from collections import defaultdict
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
SLOPES=(-1,0,1); EPS=(1,3,10); MODES={"unit":(1,)*24,"weighted":(1,)*12+(2,)*12}
ALL=(1<<24)-1
def dump(x):return json.dumps(x,ensure_ascii=True,separators=(",",":"))
def mask(ids):return sum(1<<i for i in ids)
def receipt(Y,C,B):
 kept=set()
 for y in Y:
  for sign in (-1,1):
   spend=0
   for i in sorted(range(24),key=lambda i:(sign*y[i],-C[i],i)):
    kept.add(i);spend+=C[i]
    if spend>B:break
 return mask(kept)
def compare_scan(Y,active):
 # Full scan; no reliance on sorted order or retained extrema.
 ids=[i for i in range(24) if active>>i&1]
 return tuple((min(y[i] for i in ids),max(y[i] for i in ids)) for y in Y) if ids else tuple((None,None) for _ in Y)
def decisions(ranges):
 return tuple(any(lo is None or hi-lo<=2*e for lo,hi in ranges) for e in EPS)
def withdrawals(C,B):
 return [mask(ids) for k in range(B+1) for ids in itertools.combinations(range(24),k) if sum(C[i] for i in ids)<=B]
DM={(mode,b):withdrawals(c,b) for mode,c in MODES.items() for b in range(3)}
def accum(A,R):
 for key in ("days","withdrawal_queries","extreme_checks","feasibility_checks","retained_hours","unit_count_hours","strict_reduction_days","strict_weight_savings_days","no_backup_extreme_errors"):
  A[key]+=R[key]
 for key in ("no_backup_false_feasible","full_feasible","withdrawal_restored"):
  if key not in A:A[key]=[0,0,0]
  A[key]=[a+b for a,b in zip(A[key],R[key])]
 A["max_retained"]=max(A["max_retained"],R["max_retained"])
 A["min_retained"]=min(A.get("min_retained",24),R["min_retained"])
 if "first_no_backup_false_feasible" in R and "first_no_backup_false_feasible" not in A:A["first_no_backup_false_feasible"]=R["first_no_backup_false_feasible"]
def scan_day(station,date,y):
 Y=tuple(tuple(v-s*t for t,v in enumerate(y)) for s in SLOPES)
 base=compare_scan(Y,ALL);base_dec=decisions(base)
 summaries=[]
 for mode,C in MODES.items():
  naive=receipt(Y,C,0)
  for B in range(3):
   R=receipt(Y,C,B);U=receipt(Y,MODES["unit"],B)
   n=R.bit_count();u=U.bit_count()
   a=dict(days=1,withdrawal_queries=0,extreme_checks=0,feasibility_checks=0,retained_hours=n,unit_count_hours=u,strict_reduction_days=int(n<24),strict_weight_savings_days=int(n<u),no_backup_extreme_errors=0,no_backup_false_feasible=[0,0,0],full_feasible=[0,0,0],withdrawal_restored=[0,0,0],max_retained=n,min_retained=n)
   for d in DM[mode,B]:
    orig=compare_scan(Y,ALL^d);got=compare_scan(Y,R&~d);unit=compare_scan(Y,U&~d);bad=compare_scan(Y,naive&~d)
    assert orig==got==unit
    actual=decisions(orig);check=decisions(got);blind=decisions(bad)
    assert actual==check and all(not x or z for x,z in zip(actual,blind))
    a["withdrawal_queries"]+=1;a["extreme_checks"]+=len(SLOPES)*2;a["feasibility_checks"]+=len(EPS)
    a["no_backup_extreme_errors"]+=int(orig!=bad)
    for j,(x,z) in enumerate(zip(actual,blind)):
     a["full_feasible"][j]+=int(x)
     a["withdrawal_restored"][j]+=int(x and not base_dec[j])
     if z and not x:
      a["no_backup_false_feasible"][j]+=1
      if "first_no_backup_false_feasible" not in a:a["first_no_backup_false_feasible"]=dict(station=station,date=date,readings=y,budget=B,policy=mode,deleted=[i for i in range(24) if d>>i&1],epsilon=EPS[j],raw_ranges=orig,naive_ranges=bad,receipt_hours=[i for i in range(24) if R>>i&1],naive_hours=[i for i in range(24) if naive>>i&1])
   summaries.append(dict(policy=mode,budget=B,receipt_mask=R,unit_count_mask=U,naive_mask=naive,stats=a))
 return dict(date=date,readings=y,baseline_ranges=base,baseline_decisions=base_dec,summaries=summaries)
def analyze(raw,station):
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
  rows.append(scan_day(station,d,[w[h] for h in range(0,2400,100)]))
 return dict(station=station,source=BASE+station+".txt",sha256=PINS[station],source_lines=len(raw.splitlines()),excluded=excluded,rows=rows)
args=[x for x in sys.argv[1:] if x!="--full"];root=Path(args[0]) if args else None
allrows=[];agg=defaultdict(lambda:defaultdict(int));perstation={}
for station in PINS:
 raw=(root/("CRNH0203-2024-"+station+".txt")).read_bytes() if root else urllib.request.urlopen(BASE+station+".txt",timeout=90).read()
 panel=analyze(raw,station);allrows.append(panel);S=defaultdict(lambda:defaultdict(int))
 for day in panel["rows"]:
  for row in day["summaries"]:
   key=row["policy"]+"_"+str(row["budget"]);accum(agg[key],row["stats"]);accum(S[key],row["stats"])
 perstation[station]=S
res=dict(slopes=SLOPES,tolerances=EPS,cost_policies=MODES,withdrawal_counts={mode+"_"+str(b):len(v) for (mode,b),v in DM.items()},stations=[dict(station=r["station"],complete_days=len(r["rows"]),excluded_days=len(r["excluded"]),sha256=r["sha256"]) for r in allrows],combined=agg,per_station=perstation)
if "--full" in sys.argv:res["rows"]=allrows
print(dump(res))
