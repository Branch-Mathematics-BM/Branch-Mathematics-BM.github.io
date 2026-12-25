import datetime as dt, decimal, hashlib, itertools, json, pathlib, sys
from collections import Counter, defaultdict
from fractions import Fraction as F
PINS={
"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2",
"GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd",
"SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
HOURS=tuple(range(0,2400,300)); DEGREES=(1,2,3,8); TARGETS=(1,4,8); THRESHOLDS=(50,80,150,250)
N=9
def frs(a):return [str(x) for x in a]
def day_read(raw,station):
    assert hashlib.sha256(raw).hexdigest()==PINS[station]
    records={}
    for line in raw.decode("ascii").splitlines():
        r=line.split()
        if not r or not r[1].startswith("2024"):continue
        d,h=r[1],int(r[2])
        if h not in HOURS:continue
        key=(d,h);assert key not in records,key
        v=decimal.Decimal(r[29])*1000;assert v==int(v)
        assert v<=1000
        records[key]=int(v)
    good=[];excluded=[]
    for day in range(366):
        d=(dt.date(2024,1,1)+dt.timedelta(days=day)).strftime("%Y%m%d")
        a=[records.get((d,h)) for h in HOURS]
        if all(v is not None and v>=0 for v in a):good.append([d,a])
        else:excluded.append([d,a])
    return good,excluded
# Precompute exact Vandermonde inverse rows using Lagrange basis on each support.
def poly_mul(p,q):
    z=[F(0)]*(len(p)+len(q)-1)
    for i,a in enumerate(p):
        for j,b in enumerate(q):z[i+j]+=a*b
    return z
def basis_data(t):
    for I in itertools.combinations(range(N),t+1):
        L=[]
        for i in I:
            p=[F(1)]
            for j in I:
                if j!=i:p=poly_mul(p,[F(-j,i-j),F(1,i-j)])
            L.append(p)
        yield I,L
BASIS={t:list(basis_data(t)) for t in DEGREES}
POWERS=[[i**j for i in range(N)] for j in range(N)]
def moments(p,t):return [sum(a*b for a,b in zip(p,POWERS[j])) for j in range(t+1)]
def target(p,k):return sum(p[k:])
def exact_choices(p,t,counters):
    m=moments(p,t);best={k:[None,None] for k in TARGETS}
    for I,L in BASIS[t]:
        counters["basis_solves"]+=1
        a=[sum(b*c for b,c in zip(co,m)) for co in L]
        if min(a)<0:continue
        w=[F(0)]*N
        for i,x in zip(I,a):w[i]=x
        assert moments(w,t)==m;counters["feasible_bases"]+=1
        for k in TARGETS:
            z=target(w,k);lower,upper=best[k]
            if lower is None or z<lower[0]:best[k][0]=(z,w)
            if upper is None or z>upper[0]:best[k][1]=(z,w)
    for k,(l,h) in best.items():assert l[0]<=target(p,k)<=h[0]
    return m,best
def select(p,prob,g,counters):
    r=sum(a*b for a,b in zip(p,prob))
    s=[a*b/r for a,b in zip(p,prob)]
    u=[a*(1-b)/(1-r) for a,b in zip(p,prob)]
    assert sum(s)==sum(u)==1 and [r*a+(1-r)*b for a,b in zip(s,u)]==p
    for i in range(N):
        for j in range(N):
            assert u[i]*s[j]<=g*u[j]*s[i]
            counters["actual_pair_checks"]+=1
    return r,s
def tilt(q,g,upper):
    a=g if upper else 1/g
    return a*q/(1-q+a*q)
def stage(q,r,g,upper):
    return r*q+(1-r)*tilt(q,g,upper)
def exact_bound(q,stages,upper):
    for r,g in reversed(stages):q=stage(q,r,g,upper)
    return q
def lift(w,k,r,g,upper,counters):
    a=g if upper else 1/g
    raw=[x*(a if i>=k else 1) for i,x in enumerate(w)];z=sum(raw)
    u=[x/z for x in raw];out=[r*x+(1-r)*y for x,y in zip(w,u)]
    assert sum(out)==1 and target(out,k)==stage(target(w,k),r,g,upper)
    # Endpoint construction is a two-factor reweighting; check its ratios directly on support.
    vals=[u[i]/w[i] for i in range(N) if w[i]]
    assert max(vals)<=g*min(vals) and all(u[i]==0 for i in range(N) if w[i]==0)
    counters["lift_checks"]+=1
    return out
def counters_template():
    return dict(cohorts=0,empty_cohorts=0,histograms=0,basis_solves=0,feasible_bases=0,actual_pair_checks=0,lift_checks=0,contracts=0,pooled_strict=0,selected_excludes=0,order_pairs=0,order_changed=0)
def stat():
    return dict(contracts=0,pooled_strict=0,selected_excludes=0)
def main(path,full):
    ct=Counter(counters_template()); stations={}; all_days={}; ledger=[]; summaries={}; order_summary={};examples={}
    for station,pin in PINS.items():
        fn=path/(station+".txt")
        if not fn.exists():fn=path/("CRNH0203-2024-"+station+".txt")
        good,excluded=day_read(fn.read_bytes(),station)
        all_days[station]={"complete":good,"excluded":excluded}
        monthgood=Counter(d[4:6] for d,_ in good)
        monthexcluded=Counter(d[4:6] for d,_ in excluded)
        stations[station]={"sha256":pin,"complete":len(good),"excluded":len(excluded),"month_complete":[monthgood[f"{m:02}"] for m in range(1,13)],"month_excluded":[monthexcluded[f"{m:02}"] for m in range(1,13)]}
        for cohort in [f"{m:02}" for m in range(1,13)]+["year"]:
            rows=[a for d,a in good if cohort=="year" or d[4:6]==cohort]
            if not rows:ct["empty_cohorts"]+=1;continue
            ct["cohorts"]+=1
            for threshold in THRESHOLDS:
                hist=[0]*N
                for row in rows:hist[sum(v<threshold for v in row)]+=1
                p=[F(h,len(rows)) for h in hist];ct["histograms"]+=1
                for direction in ("favor_high","favor_low"):
                    A=[F(4,5) if ((i>=4)==(direction=="favor_high")) else F(2,3) for i in range(N)]
                    B=[F(3,4) if i%2==0 else F(1,2) for i in range(N)]
                    orders={}
                    for order,probs,gs in (("AB",(A,B),(F(2),F(3))),("BA",(B,A),(F(3),F(2)))):
                        r1,s1=select(p,probs[0],gs[0],ct)
                        r2,s2=select(s1,probs[1],gs[1],ct)
                        orders[order]=([(r1,gs[0]),(r2,gs[1])],s2)
                    assert orders["AB"][1]==orders["BA"][1]
                    s=orders["AB"][1]
                    assert orders["AB"][0][0][0]*orders["AB"][0][1][0]==orders["BA"][0][0][0]*orders["BA"][0][1][0]
                    head={"station":station,"cohort":cohort,"threshold":threshold,"direction":direction,"histogram":hist,"selected_law":frs(s)}
                    contracts=[]
                    for t in DEGREES:
                        m,best=exact_choices(s,t,ct)
                        by_order={}
                        for order,(stages,_) in orders.items():
                            R=stages[0][0]*stages[1][0];G=stages[0][1]*stages[1][1]
                            by_order[order]={}
                            for k,(l,h) in best.items():
                                L=exact_bound(l[0],stages,False);H=exact_bound(h[0],stages,True)
                                cl=stage(l[0],R,G,False);ch=stage(h[0],R,G,True)
                                value=target(p,k)
                                assert cl<=L<=value<=H<=ch
                                for w,bound,upper in ((l[1],L,False),(h[1],H,True)):
                                    assert moments(w,t)==m
                                    for r,g in reversed(stages):w=lift(w,k,r,g,upper,ct)
                                    assert target(w,k)==bound
                                if t==8:assert l[1]==h[1]==s
                                pooled=(cl<L or H<ch);excluded=not l[0]<=value<=h[0]
                                row={"degree":t,"target_ge":k,"order":order,"moment":frs(m),"rates":frs([r for r,g in stages]),"gamma":frs([g for r,g in stages]),"true":str(value),"selected_bounds":frs([l[0],h[0]]),"selected_witnesses":[frs(l[1]),frs(h[1])],"sharp":frs([L,H]),"pooled":frs([cl,ch])}
                                ct["contracts"]+=1;ct["pooled_strict"]+=pooled;ct["selected_excludes"]+=excluded
                                ss=summaries.setdefault(f"t{t}_k{k}_{order}",stat());ss["contracts"]+=1;ss["pooled_strict"]+=pooled;ss["selected_excludes"]+=excluded
                                if pooled and "pooled" not in examples:examples["pooled"]={**head,**row}
                                if excluded and "selected_excludes" not in examples:examples["selected_excludes"]={**head,**row}
                                contracts.append(row);by_order[order][k]=row
                        for k in TARGETS:
                            ab,ba=by_order["AB"][k],by_order["BA"][k];different=ab["sharp"]!=ba["sharp"]
                            ct["order_pairs"]+=1;ct["order_changed"]+=different
                            oo=order_summary.setdefault(f"t{t}_k{k}",{"pairs":0,"changed":0});oo["pairs"]+=1;oo["changed"]+=different
                            if different and "order_changed" not in examples:examples["order_changed"]={**head,"AB":ab,"BA":ba}
                    if full:ledger.append({**head,"contracts":contracts})
    out={"scope":"Observed complete-day histograms; hypothetical fractional selection; not actual NOAA missingness or field validation.","sources":stations,"counts":dict(ct),"summaries":summaries,"order_summary":order_summary,"examples":examples}
    if full:out["daily_records"]=all_days;out["ledger"]=ledger
    print(json.dumps(out,indent=2,sort_keys=True))
if __name__=="__main__":main(pathlib.Path(sys.argv[1]),"--full" in sys.argv[2:])
