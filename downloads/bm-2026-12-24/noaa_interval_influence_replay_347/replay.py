import sys,json,hashlib,datetime,decimal,itertools
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
T=tuple(range(0,24,3));EPS=(1,3,10);COUNTS=(4,6)
SCHEMES={"uniform":[1]*8,"early":[2]*4+[1]*4,"late":[1]*4+[2]*4}
MASKS={r:list(itertools.combinations(range(8),r)) for r in COUNTS}
def dump(x):return json.dumps(x,ensure_ascii=True,separators=(",",":"))
def rat(x):return [x.numerator,x.denominator]
def sign(x):return (x>0)-(x<0)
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
def mul(c,w):
    for j in range(len(c)-1,0,-1):c[j]+=w*c[j-1]
def div(c,w):
    for j in range(1,len(c)):c[j]-=w*c[j-1]
def sweep(I,v,r,all=False):
    n=len(I);c=[1]+[0]*(r-1);tape=[];W=0;active=set();cursor=0
    lower=sorted(range(n),key=lambda i:(I[i][0],i));upper=sorted(range(n),key=lambda i:(I[i][1],i))
    for i in lower:
        while not all and cursor<n and I[upper[cursor]][1]<I[i][0]:
            j=upper[cursor];cursor+=1
            assert j in active
            div(c,v[j]);active.remove(j);tape.append((0,j))
        W+=v[i]*c[r-1];tape.append((1,i))
        mul(c,v[i]);active.add(i);tape.append((2,i))
    lam=[0]*r;G=[0]*n
    for op,i in reversed(tape):
        w=v[i]
        if op==1:G[i]+=c[r-1];lam[r-1]+=w
        elif op==2:
            div(c,w)
            for j in range(1,r):G[i]+=lam[j]*c[j-1]
            for j in range(r-1):lam[j]+=w*lam[j+1]
        else:
            for j in range(r-1,0,-1):G[i]-=lam[j]*c[j-1];lam[j-1]-=w*lam[j]
            mul(c,w)
    assert c==[1]+[0]*(r-1)
    assert sum(w*g for w,g in zip(v,G))==r*W
    return W,G,len(tape)
def direct(y,e,v,r):
    W=Z=0;G=[0]*8;H=[0]*8
    for S in MASKS[r]:
        z=1
        for i in S:z*=v[i]
        Z+=z
        yes=max(y[i] for i in S)-min(y[i] for i in S)<=2*e
        if yes:W+=z
        for i in S:
            H[i]+=z//v[i]
            if yes:G[i]+=z//v[i]
    return W,Z,G,H
def blank():
    return {"contracts":0,"zero":0,"one":0,"nontrivial":0,"gradient_negative":0,"gradient_positive":0,"gradient_zero":0,"vs_uniform_higher":0,"vs_uniform_lower":0,"vs_uniform_equal":0,"sum_probability":F(0),"max_abs_vs_uniform":F(0)}
stats={};ledger=[];examples={};checks={"contracts":0,"subset_masks":0,"gradient_entries":0,"homogeneity":0,"marginals":0,"sweep_events":0,"reading_sign_reversal":0,"sign_vector_contracts":0,"day_contract_any_reversal":0}
def example(key,station,date,y,e,r,records,extra):
    old=examples.get(key)
    if old is None or (date,station,e,r)<(old["date"],old["station"],old["epsilon"],old["r"]):
        examples[key]={"station":station,"date":date,"values":y,"epsilon":e,"r":r,"records":records,**extra}
for station,pin in PINS.items():
    days,excluded=daily((Path(sys.argv[1])/("CRNH0203-2024-"+station+".txt")).read_bytes(),station)
    G={f"{e}/{r}/{s}":blank() for e in EPS for r in COUNTS for s in SCHEMES};D=[]
    for date,y in days:
        contracts=[]
        for e in EPS:
            I=[(a-e,a+e) for a in y]
            for r in COUNTS:
                records={};probs={};signs={}
                for s,v in SCHEMES.items():
                    W,A,m=sweep(I,v,r);Z,B,n=sweep(I,v,r,True)
                    assert (W,Z,A,B)==direct(y,e,v,r)
                    p=F(W,Z);sg=[sign(a*Z-W*b) for a,b in zip(A,B)]
                    marg=[w*a for w,a in zip(v,A)];uncond=[w*b for w,b in zip(v,B)]
                    assert all(0<=a<=b<=Z and a<=W and b-a<=Z-W for a,b in zip(marg,uncond))
                    rec={"W":W,"Z":Z,"dW":A,"dZ":B,"signs":sg};records[s]=rec;probs[s]=p;signs[s]=sg
                    Q=G[f"{e}/{r}/{s}"];Q["contracts"]+=1;Q["zero"]+=p==0;Q["one"]+=p==1;Q["nontrivial"]+=0<p<1
                    Q["gradient_negative"]+=sg.count(-1);Q["gradient_positive"]+=sg.count(1);Q["gradient_zero"]+=sg.count(0)
                    diff=p-probs["uniform"];Q["vs_uniform_higher"]+=diff>0;Q["vs_uniform_lower"]+=diff<0;Q["vs_uniform_equal"]+=diff==0
                    Q["sum_probability"]+=p;Q["max_abs_vs_uniform"]=max(Q["max_abs_vs_uniform"],abs(diff))
                    checks["contracts"]+=1;checks["subset_masks"]+=len(MASKS[r]);checks["gradient_entries"]+=16;checks["homogeneity"]+=2;checks["marginals"]+=8;checks["sweep_events"]+=m+n
                for s in ("early","late"):
                    d=probs[s]-probs["uniform"]
                    if d:
                        example(s+("_increase" if d>0 else "_decrease"),station,date,y,e,r,records,{"difference":rat(d)})
                rev=[i for i in range(8) if {-1,1}<=set(signs[s][i] for s in SCHEMES)]
                checks["sign_vector_contracts"]+=1;checks["reading_sign_reversal"]+=len(rev);checks["day_contract_any_reversal"]+=bool(rev)
                if rev:example("sign_reversal",station,date,y,e,r,records,{"reading_ids":rev})
                contracts.append([e,r,records])
        D.append({"date":date,"values":y,"contracts":contracts})
    for q in G.values():
        q["mean_probability"]=rat(q["sum_probability"]/q["contracts"]);q["sum_probability"]=rat(q["sum_probability"]);q["max_abs_vs_uniform"]=rat(q["max_abs_vs_uniform"])
    stats[station]={"complete_days":len(days),"excluded_dates":excluded,"contracts":G}
    ledger.append({"station":station,"sha256":pin,"days":D})
result={"source":BASE,"hours":T,"epsilon":EPS,"retained_counts":COUNTS,"survival_odds":SCHEMES,"checks":checks,"stations":stats,"examples":examples}
if "--full" in sys.argv:result["ledger"]=ledger
print(dump(result))
