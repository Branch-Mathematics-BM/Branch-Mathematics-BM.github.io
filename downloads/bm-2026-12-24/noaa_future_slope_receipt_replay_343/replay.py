import sys,json,hashlib,datetime,decimal,itertools
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
T=tuple(range(0,24,3)); EPS=(1,3,10); J=((-4,4),(-4,-1),(-1,1),(1,4),(0,0)); ALL=255
def dump(x):return json.dumps(x,ensure_ascii=True,separators=(",",":"))
def rat(x):return None if x is None else [x.numerator,x.denominator]
def interval(x):return None if x is None else list(map(rat,x))
def rows(y,e):
    L=[(0,0,0)]+[(1<<i,t,v-e) for i,(t,v) in enumerate(zip(T,y))]
    U=[(0,0,1000)]+[(1<<i,t,v+e) for i,(t,v) in enumerate(zip(T,y))]
    return L,U
def edges(L,U):
    lo=[(F(-4),0)];hi=[(F(4),0)];bad=[]
    for m,t,l in L:
        for n,s,u in U:
            a=s-t;b=u-l
            if a>0:hi.append((F(b,a),m|n))
            elif a<0:lo.append((F(b,a),m|n))
            elif b<0:bad.append(m|n)
    return lo,hi,bad
def projection(E,mask):
    lo,hi,bad=E
    for m in bad:
        if m&mask==m:return None,m
    l,m=max((v,m) for v,m in lo if m&mask==m)
    h,n=min((v,m) for v,m in hi if m&mask==m)
    return ((l,h) if l<=h else None),m|n
def upper(U,b,mask):
    return min((u-t*b,m) for m,t,u in U if m&mask==m)
def profile(U,d):
    points={F(-4),F(4)}
    for (m,t,u),(n,s,v) in itertools.combinations(U,2):
        if t!=s:
            b=F(u-v,t-s)
            if -4<=b<=4:points.add(b)
    p=sorted(points)
    p+= [(x+y)/2 for x,y in zip(p,p[1:])]
    K=0
    for b in p:
        rank=sorted((u-t*b,m) for m,t,u in U)
        k=0
        for _,m in rank:
            if m==0:break
            K|=m;k+=1
            if k>d:break
    return K,len(p)
def query(U,I,mask,J):
    if I is None:return None
    l=max(I[0],F(J[0]));h=min(I[1],F(J[1]))
    if l>h:return None
    # Each observation hour is nonnegative, so the upper profile is nonincreasing.
    return upper(U,l,mask)[0]
def lp(y,e,mask,J):
    A=[(1,0,1000),(-1,0,0),(0,1,J[1]),(0,-1,-J[0])]
    for i,(t,v) in enumerate(zip(T,y)):
        if mask>>i&1:A.extend([(1,t,v+e),(-1,-t,e-v)])
    out=None
    for (a,b,c),(d,f,g) in itertools.combinations(A,2):
        z=a*f-b*d
        if not z:continue
        x=c*f-b*g;w=a*g-c*d
        if z<0:x,w,z=-x,-w,-z
        if all(i*x+j*w<=k*z for i,j,k in A):
            q=F(x,z);out=q if out is None else max(out,q)
    return out
def daily(raw,station):
    assert hashlib.sha256(raw).hexdigest()==PINS[station]
    days=defaultdict(dict);bad=set()
    for line in raw.decode("ascii").splitlines():
        a=line.split()
        if not a or not a[1].startswith("2024"):continue
        d=a[1];h=int(a[2]);v=decimal.Decimal(a[29])*1000;assert v==int(v)
        if h%100 or not 0<=h<2400 or h in days[d]:bad.add(d)
        days[d][h]=int(v)
    good=[];excluded=[]
    for j in range(366):
        date=(datetime.date(2024,1,1)+datetime.timedelta(days=j)).strftime("%Y%m%d")
        R=days[date];valid=date not in bad and set(R)==set(range(0,2400,100)) and all(0<=v<=1000 for v in R.values())
        if valid:good.append((date,[R[100*t] for t in T]))
        else:excluded.append(date)
    return good,excluded
stats={};ledger=[];direct=0;examples={}
for station,pin in PINS.items():
    raw=(Path(sys.argv[1])/("CRNH0203-2024-"+station+".txt")).read_bytes()
    days,excluded=daily(raw,station);G={}
    D=[]
    for e in EPS:
        for d in (0,1):
            G[(e,d)]={"days":0,"reads":0,"profile_receipt":0,"projection_only":0,"fixed_direction_receipt":0,"strict_reductions":0,"withdrawals":0,"profile_probes":0,"queries":0,"feasible":0,"empty":0,"baseline_overestimates":0,"baseline_false_feasible":0,"max_overestimate":[0,1]}
    for index,(date,y) in enumerate(days):
        records=[]
        for e in EPS:
            L,U=rows(y,e);E=edges(L,U)
            for d in (0,1):
                delete=[0]+([1<<i for i in range(8)] if d else [])
                K=0;B=0;P={}
                for m in delete:
                    I,w=projection(E,ALL^m);K|=w;P[m]=I
                    if I is not None:B|=upper(U,I[0],ALL^m)[1]
                H,p=profile(U,d);R=K|H;B|=K
                stat=G[(e,d)]
                for key,val in [("days",1),("reads",8),("profile_receipt",R.bit_count()),("projection_only",K.bit_count()),("fixed_direction_receipt",B.bit_count()),("strict_reductions",int(R!=ALL)),("withdrawals",len(delete)),("profile_probes",p)]:stat[key]+=val
                cases=[]
                for m in delete:
                    I=P[m];Ir,_=projection(E,R&~m);Ib,_=projection(E,B&~m)
                    assert I==Ir==Ib
                    q=[]
                    for J0 in J:
                        x=query(U,I,ALL^m,J0);z=query(U,Ir,R&~m,J0);b=query(U,Ib,B&~m,J0)
                        assert x==z
                        if index<3:
                            assert x==lp(y,e,ALL^m,J0);direct+=1
                        stat["queries"]+=1;stat["feasible" if x is not None else "empty"]+=1
                        if x is None:
                            if b is not None:stat["baseline_false_feasible"]+=1
                        elif b!=x:
                            assert b is not None and b>x
                            stat["baseline_overestimates"]+=1
                            old=F(*stat["max_overestimate"])
                            if b-x>old:stat["max_overestimate"]=rat(b-x)
                            key=str(e)+"/"+str(d)
                            if key not in examples:examples[key]={"station":station,"date":date,"hours":T,"values":y,"epsilon":e,"budget":d,"deleted":m,"future_strip":J0,"slope_interval":interval(I),"exact":rat(x),"fixed_direction":rat(b),"receipt_mask":R,"fixed_direction_mask":B}
                        q.append([rat(x),rat(z),rat(b)])
                    cases.append([m,interval(I),q])
                records.append({"epsilon":e,"budget":d,"projection_mask":K,"profile_mask":H,"receipt_mask":R,"fixed_direction_mask":B,"cases":cases})
        D.append({"date":date,"values":y,"contracts":records})
    stats[station]={"complete_days":len(days),"excluded_dates":excluded,"contracts":{str(e)+"/"+str(d):G[(e,d)] for e in EPS for d in (0,1)}}
    ledger.append({"station":station,"sha256":pin,"excluded_dates":excluded,"days":D})
total={}
for e in EPS:
    for d in (0,1):
        key=str(e)+"/"+str(d);rows0=[s["contracts"][key] for s in stats.values()]
        total[key]={k:sum(r[k] for r in rows0) for k in rows0[0] if k!="max_overestimate"}
        total[key]["max_overestimate"]=rat(max(F(*r["max_overestimate"]) for r in rows0))
summary={"source_prefix":BASE,"pins":PINS,"hours":T,"epsilons":EPS,"strips":J,"direct_lp_checks":direct,"stations":stats,"total":total,"examples":examples}
full={"summary":summary,"ledger":ledger}
b=dump(full).encode("ascii")
if "--full" in sys.argv:sys.stdout.buffer.write(b)
else:
    summary["full_bytes"]=len(b);summary["full_sha256"]=hashlib.sha256(b).hexdigest()
    print(dump(summary))
