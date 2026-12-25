import sys,json,hashlib,datetime,decimal,itertools,math
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict,Counter
from functools import lru_cache
BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
PINS={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
HOURS=tuple(range(0,24,3));EPS=(1,3,10);COUNTS=(2,4,6);CUTS=(F(1,10),F(1,4),F(1,2),F(3,4))
LO,HI=F(1,16),F(16);MID=F(1)
MASKS={k:list(itertools.combinations(range(8),k)) for k in COUNTS}
def dump(a):return json.dumps(a,ensure_ascii=True,separators=(",",":"))
def sg(x):return int(x>0)-int(x<0)
def trim(a):
    a=list(a)
    while a and a[-1]==0:a.pop()
    return tuple(a)
def ev(a,x):
    y=F(0)
    for v in reversed(a):y=y*x+v
    return y
def der(a):return trim([i*a[i] for i in range(1,len(a))])
def divmodp(a,b):
    assert b
    a=list(map(F,a));b=tuple(map(F,b));q=[F(0)]*max(0,len(a)-len(b)+1)
    while a and len(a)>=len(b):
        k=len(a)-len(b);z=a[-1]/b[-1];q[k]=z
        for i,c in enumerate(b):a[i+k]-=z*c
        a=list(trim(a))
    return trim(q),tuple(a)
def quotient(a,b):
    q,r=divmodp(a,b);assert not r
    return q
def monic(a):return tuple(F(x)/a[-1] for x in a) if a else ()
def gcd(a,b):
    while b:a,b=b,divmodp(a,b)[1]
    return monic(a)
def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,v in enumerate(a):
        for j,w in enumerate(b):c[i+j]+=v*w
    return trim(c)
def variation(a):
    a=[x for x in a if x]
    return sum(x!=y for x,y in zip(a,a[1:]))
def root_count(p):
    if len(p)<=1:return 0
    assert ev(p,LO) and ev(p,HI)
    seq=[p,der(p)]
    while True:
        r=divmodp(seq[-2],seq[-1])[1]
        if not r:break
        seq.append(tuple(-x for x in r))
    return variation([sg(ev(s,LO)) for s in seq])-variation([sg(ev(s,HI)) for s in seq])
@lru_cache(None)
def classify(c):
    p=trim(tuple(map(F,c)))
    if not p:return ((0,),None,None,0,0)
    left,right=sg(ev(p,LO)),sg(ev(p,HI));a=b=0
    while not ev(p,LO):p=quotient(p,(-LO,F(1)));a+=1
    while not ev(p,HI):p=quotient(p,(-HI,F(1)));b+=1
    near=sg(ev(p,LO))*(-1 if b%2 else 1)
    g=gcd(p,der(p));w=quotient(p,g)
    total=root_count(w)
    odd=(F(1),);i=1
    while len(w)>1:
        y=gcd(w,g);f=quotient(w,y)
        if i%2:odd=mul(odd,f)
        w=y;g=quotient(g,y);i+=1
    crossings=root_count(odd)
    z={near,left,right}
    if total:z.add(0)
    if crossings:z.update((-1,1))
    assert 0<=crossings<=total
    return tuple(sorted(z)),total,crossings,a,b
def validation():
    roots=[F(-1),LO,F(1,2),F(2),HI,F(32)]
    checks=0
    for m in itertools.product(range(3),repeat=len(roots)):
        for s in (-1,1):
            p=(F(s),)
            for a,r in zip(m,roots):
                for _ in range(a):p=mul(p,(-r,F(1)))
            if sum(m)%2:p=mul(p,(F(1),F(0),F(1)))
            boundaries=sorted(set([LO,HI]+[r for a,r in zip(m,roots) if a and LO<r<HI]))
            test=boundaries+[(a+b)/2 for a,b in zip(boundaries,boundaries[1:])]
            expected=tuple(sorted({sg(ev(p,x)) for x in test}))
            got=classify(p)
            internal=sum(a>0 for a,r in zip(m,roots) if LO<r<HI)
            odd=sum(a%2 for a,r in zip(m,roots) if LO<r<HI)
            assert got==(expected,internal,odd,m[1],m[4]),(m,s,got,expected)
            checks+=1
    assert classify((0,))==((0,),None,None,0,0)
    return checks+1
def daily(raw,station):
    assert hashlib.sha256(raw).hexdigest()==PINS[station]
    days=defaultdict(dict);bad=set()
    for line in raw.decode("ascii").splitlines():
        r=line.split()
        if not r or not r[1].startswith("2024"):continue
        d=r[1];h=int(r[2]);v=decimal.Decimal(r[29])*1000;assert v==int(v)
        if h%100 or not 0<=h<2400 or h in days[d]:bad.add(d)
        days[d][h]=int(v)
    good=[];excluded=[]
    for i in range(366):
        d=(datetime.date(2024,1,1)+datetime.timedelta(days=i)).strftime("%Y%m%d")
        r=days[d]
        if d not in bad and set(r)==set(range(0,2400,100)) and all(0<=v<=1000 for v in r.values()):good.append((d,[r[100*h] for h in HOURS]))
        else:excluded.append(d)
    return good,excluded
def choose(n,k):return math.comb(n,k) if 0<=k<=n else 0
def sweep(y,e,k):
    I=[(v-e,v+e) for v in y];G=[0,0];A=[0]*(k+1)
    lower=sorted(range(8),key=lambda i:(I[i][0],i));upper=sorted(range(8),key=lambda i:(I[i][1],i));cursor=0
    for i in upper:
        while cursor<8 and I[lower[cursor]][0]<=I[i][1]:
            G[int(lower[cursor]<4)]+=1;cursor+=1
        g=int(i<4);G[g]-=1
        for j in range(k+1):A[j]+=choose(G[1],j-g)*choose(G[0],k-1-j+g)
    assert G==[0,0]
    B=[choose(4,j)*choose(4,k-j) for j in range(k+1)]
    return A,B
def brute(y,e,k):
    A=[0]*(k+1);B=A.copy()
    for S in MASKS[k]:
        j=sum(i<4 for i in S);B[j]+=1
        if max(y[i] for i in S)-min(y[i] for i in S)<=2*e:A[j]+=1
    return A,B
def label(signs):return ",".join(map(str,signs))
def zero():
    return {"contracts":0,"sign_sets":{},"interior_roots":0,"interior_odd_roots":0,"endpoint_root_contracts":0,"zero_polynomials":0,"endpoint_sign_mismatch":0,"three_point_sign_mismatch":0,"endpoint_missing_strict_sign":0,"three_point_missing_strict_sign":0,"endpoint_false_robust":0,"three_point_false_robust":0}
def tally(z,signs,roots,odd,a,b,end,three):
    z["contracts"]+=1;key=label(signs);z["sign_sets"][key]=z["sign_sets"].get(key,0)+1
    z["interior_roots"]+=roots or 0;z["interior_odd_roots"]+=odd or 0
    z["endpoint_root_contracts"]+=bool(a or b);z["zero_polynomials"]+=roots is None
    for tag,ss in (("endpoint",end),("three_point",three)):
        z[tag+"_sign_mismatch"]+=set(ss)!=set(signs)
        z[tag+"_missing_strict_sign"]+=bool((set(signs)-set(ss))&{-1,1})
        z[tag+"_false_robust"]+=(min(ss)>=0 and -1 in signs) or (max(ss)<0 and any(v>=0 for v in signs))
def main():
    root=Path(sys.argv[1]);full="--full" in sys.argv
    tests=validation();stats=zero();stations={};examples={};ledger=[];counts=Counter()
    panel=[]
    for station in PINS:
        src=root/(station+".txt")
        if not src.exists():src=root/("CRNH0203-2024-"+station+".txt")
        days,excluded=daily(src.read_bytes(),station)
        stations[station]={"days":len(days),"excluded":excluded,**zero()}
        panel.extend((d,station,y) for d,y in days)
    for date,station,y in sorted(panel):
        counts["selected_values"]+=8;contracts=[]
        for e in EPS:
            for k in COUNTS:
                A,B=sweep(y,e,k);assert (A,B)==brute(y,e,k);counts["base_contracts"]+=1
                counts["subset_masks"]+=len(MASKS[k]);counts["coefficient_checks"]+=2*(k+1)
                outcomes=[]
                for h in CUTS:
                    c=tuple(h.denominator*a-h.numerator*b for a,b in zip(A,B))
                    signs,nr,no,lm,rm=classify(c)
                    end=tuple(sorted(set(sg(ev(c,x)) for x in (LO,HI))))
                    three=tuple(sorted(set(end)|{sg(ev(c,MID))}))
                    assert set(three)<=set(signs)
                    for z in (stats,stations[station]):tally(z,signs,nr,no,lm,rm,end,three)
                    outcome={"h":str(h),"signs":signs,"interior_roots":nr,"odd_roots":no,"endpoint_multiplicities":[lm,rm],"end":end,"three":three}
                    for tag,ss in (("endpoint",end),("three_point",three)):
                        if set(ss)!=set(signs) and tag+"_mismatch" not in examples:examples[tag+"_mismatch"]=[date,station,y,e,k,A,B,outcome]
                        if (min(ss)>=0 and -1 in signs or max(ss)<0 and any(v>=0 for v in signs)) and tag+"_false_robust" not in examples:examples[tag+"_false_robust"]=[date,station,y,e,k,A,B,outcome]
                        if (set(signs)-set(ss))&{-1,1} and tag+"_missing_strict" not in examples:examples[tag+"_missing_strict"]=[date,station,y,e,k,A,B,outcome]
                    if nr is not None and nr>no and "even_root" not in examples:examples["even_root"]=[date,station,y,e,k,A,B,outcome]
                    outcomes.append(outcome)
                if full:contracts.append({"e":e,"k":k,"A":A,"B":B,"thresholds":outcomes})
        if full:ledger.append({"day":date,"station":station,"y":y,"contracts":contracts})
    result={"scope":"Observed NOAA values; hypothetical odds, tolerance and retention only","source":BASE,"sha256":PINS,"validation_polynomials":tests,"checks":dict(counts),"stats":stats,"stations":stations,"examples":examples}
    if full:result["ledger"]=ledger
    print(dump(result))
if __name__=="__main__":main()
