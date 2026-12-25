import datetime as dt, decimal, hashlib, itertools, json, pathlib, sys
from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
HOURS=(0,600,1200,1800); X=(-3,-1,1,3); B=(F(-2),F(2))
dates=[(dt.date(2024,1,1)+dt.timedelta(days=i)).strftime("%Y%m%d") for i in range(366)]
def read_station(root,station):
    p=root/("CRNH0203-2024-"+station+".txt")
    if not p.exists():p=root/(station+".txt")
    raw=p.read_bytes();assert hashlib.sha256(raw).hexdigest()==PINS[station]
    rec={}
    for line in raw.decode("ascii").splitlines():
        r=line.split()
        if not r or not r[1].startswith("2024"):continue
        d,h=r[1],int(r[2])
        if h not in HOURS:continue
        key=d,h;assert key not in rec
        v=decimal.Decimal(r[29])*1000;assert v==int(v) and v<=1000
        rec[key]=int(v)
    return {d:tuple(rec.get((d,h)) for h in HOURS) for d in dates}
def complete(a):return all(x is not None and x>=0 for x in a)
def feasible(a,L,e):
    lo,hi=B
    for i,j in itertools.product(range(4),repeat=2):
        k=X[j]-X[i]; r=a[j]-a[i]+2*e+L*abs(k)
        if k>0:hi=min(hi,F(r,k))
        elif k<0:lo=max(lo,F(r,k))
        elif r<0:return None
    return (lo,hi) if lo<=hi else None
def overlap(a,b):
    if a is None or b is None:return None
    lo,hi=max(a[0],b[0]),min(a[1],b[1])
    return (lo,hi) if lo<=hi else None
# For an affine line m*t + a + b*beta, each gap contains two slope groups.
def value(l,t,b):return l[0]*t+l[1]+l[2]*b
def inter(l,b):return l[1]+l[2]*b
def trap(l,x,y,b):return (y-x)*(value(l,x,b)+value(l,y,b))/2
@lru_cache(None)
def groups(a,L,e,sgn):
    out=[]
    for x,y in zip(X,X[1:]):
        left=[];right=[]
        for r,v in zip(X,a):
            m=-L if r<=x else L
            l=(m,sgn*v-e-m*r,-sgn*r)
            (left if m<0 else right).append(l)
        out.append((x,y,tuple(left),tuple(right)))
    return tuple(out)
def root(l,r,t):
    den=l[2]-r[2]
    return F(r[1]-l[1]+(r[0]-l[0])*t,den) if den else None
@lru_cache(None)
def knots(g):
    out=set(B)
    def add(r):
        if r is not None and B[0]<r<B[1]:out.add(r)
    for x,y,ls,rs in g:
        for ss in (ls,rs):
            for l,r in itertools.combinations(ss,2):add(root(l,r,0))
        for l,r in itertools.product(ls,rs):
            add(root(l,r,x));add(root(l,r,y))
    return tuple(sorted(out))
@lru_cache(maxsize=100000)
def integral(g,b):
    total=F(0)
    for x,y,ls,rs in g:
        l=max(ls,key=lambda z:inter(z,b));r=max(rs,key=lambda z:inter(z,b))
        t=max(F(x),min(F(y),(inter(l,b)-inter(r,b))/(r[0]-l[0])))
        total+=trap(l,F(x),t,b)+trap(r,t,F(y),b)
    return total
def oracle(g,b):
    total=F(0)
    for x,y,ls,rs in g:
        lines=ls+rs;pts={F(x),F(y)}
        for l,r in itertools.combinations(lines,2):
            if l[0]!=r[0]:
                t=(inter(r,b)-inter(l,b))/(l[0]-r[0])
                if x<t<y:pts.add(t)
        pp=sorted(pts)
        for u,v in zip(pp,pp[1:]):
            total+=(v-u)*(max(value(l,u,b) for l in lines)+max(value(l,v,b) for l in lines))/2
    return total
def solve(gs,feas,cnt,extra=False,verify=True):
    a,b=feas;ks=sorted({a,b}|{t for g in gs for t in knots(g) if a<t<b})
    def f(t):return sum(integral(g,t) for g in gs)
    def o(t):return sum(oracle(g,t) for g in gs)
    values=[f(t) for t in ks];best,at=min(zip(values,ks));ep=min(values[0],values[-1])
    for l,r,u,w in zip(ks,ks[1:],values,values[1:]):
        cnt["quadratic_cells"]+=1
        v=f((l+r)/2);P=2*(u-2*v+w);Q=w-u-P;assert P>=0
        if P>0:
            t=-Q/(2*P)
            if 0<t<1:
                cnt["interior_stationary"]+=1;beta=l+t*(r-l);ans=u+t*(Q+t*P)
                if (ans,beta)<(best,at):best,at=ans,beta
        if extra:
            for t in (F(1,4),F(3,4)):
                assert u+t*(Q+t*P)==o(l+t*(r-l));cnt["quarter_oracle_checks"]+=1
    if verify:
        assert best==o(at);cnt["optimum_oracle_checks"]+=1
    if extra:
        for k in range(25):
            t=a+(b-a)*F(k,24);assert best<=o(t);cnt["grid_oracle_checks"]+=1
    return best,at,ep,len(ks)
def fs(xs):return [str(x) for x in xs]
def run(root):
    read={s:read_station(root,s) for s in PINS};pairs=list(itertools.combinations(PINS,2));cnt=Counter();ledger=[];by={};examples={};ordinal=0
    station_summary={s:{"complete":sum(complete(a) for a in rec.values()),"excluded":sum(not complete(a) for a in rec.values())} for s,rec in read.items()}
    for date in dates:
        for sa,sb in pairs:
            a,b=read[sa][date],read[sb][date]
            pk=sa+"__"+sb
            if not complete(a) or not complete(b):cnt["excluded_pair_days"]+=1;continue
            cnt["complete_pair_days"]+=1
            for L,e in itertools.product((8,24),(1,3)):
                k=pk+"__L"+str(L)+"_e"+str(e);c=by.setdefault(k,Counter());c["contracts"]+=1;cnt["contracts"]+=1
                audit=(ordinal%32==0);ordinal+=1
                fa,fb=feasible(a,L,e),feasible(b,L,e);feas=overlap(fa,fb)
                rec={"date":date,"pair":[sa,sb],"L":L,"e":e,"reads":[a,b],"local_beta":[None if z is None else fs(z) for z in (fa,fb)]}
                if feas is None:
                    cnt["infeasible"]+=1;c["infeasible"]+=1
                    if fa is not None and fb is not None:cnt["disjoint_local_feasibility"]+=1;c["disjoint_local_feasibility"]+=1;examples.setdefault("disjoint_local_feasibility",rec.copy())
                    ledger.append(rec);continue
                cnt["feasible"]+=1;c["feasible"]+=1
                if feas[0]==feas[1]:cnt["singleton_beta"]+=1;c["singleton_beta"]+=1
                gl=(groups(a,L,e,1),groups(b,L,e,-1));gu=(groups(a,L,e,-1),groups(b,L,e,1))
                lo=solve(gl,feas,cnt,audit);hi=solve(gu,feas,cnt,audit)
                il=sum(solve((g,),feas,cnt)[0] for g in gl);ih=-sum(solve((g,),feas,cnt)[0] for g in gu)
                low,high=lo[0],-hi[0];el,eh=lo[2],-hi[2]
                assert il<=low<=el<=eh<=high<=ih
                cnt["interval_order_checks"]+=1
                rec.update({"joint_beta":fs(feas),"shared":fs((low,high)),"shared_beta_witness":fs((lo[1],hi[1])),"independent":fs((il,ih)),"endpoints":fs((el,eh)),"knots":[lo[3],hi[3]],"extra_audit":audit})
                flags={"endpoint_lower_miss":low<el,"endpoint_upper_miss":eh<high,"independent_strict":il<low or high<ih,"endpoint_sign_overclaim":(el>0 and low<=0) or (eh<0 and high>=0),"independent_loses_sign":(low>0 and il<=0) or (high<0 and ih>=0)}
                for flag,bv in flags.items():
                    if bv:cnt[flag]+=1;c[flag]+=1;examples.setdefault(flag,rec.copy())
                ledger.append(rec)
    out={"pinned_sha256":PINS,"selected_hours":HOURS,"station_summary":station_summary,"counts":dict(cnt),"by_contract":{k:dict(v) for k,v in by.items()},"first_examples":examples}
    if "--full" in sys.argv:out.update({"daily_records":read,"ledger":ledger})
    return out
print(json.dumps(run(pathlib.Path(sys.argv[1])),indent=2,sort_keys=True))
