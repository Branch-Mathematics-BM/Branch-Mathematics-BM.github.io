import argparse,hashlib,itertools,json,re,statistics,urllib.request
from fractions import Fraction as F
from pathlib import Path
from collections import Counter
BASE="https://arxiv.org/src/2409.20168v1/anc/"
HASHES={
  "Ex_NP_d1.0fm_scaling_normfact.agr": "4ea9e639c070ecdd35837d7a3b41aaec2953c3a67f9cf71612fa7f8768f7d925",
  "Ex_NP_d0.9fm_scaling_normfact.agr": "68e4e9e879910ad339c73c4f4ce2e97af3786f1f7fb2820a055d28a5202e539e",
  "Ex_FULL_d1.0fm_scaling_normfact.agr": "7c461cd4bb1ebc3b5469fb7cac0c915a13029007ebc409c522b935e08cd20a12",
  "Ex_FULL_d0.9fm_scaling_normfact.agr": "90faabfc5a243e840d7e3349488f0c814ed225b9c3aa9cb965bfd28457223d6a",
  "Ex_FULL_d0.7fm_scaling_normfact.agr": "997e3c63070197443aaf12bd2644f6cf6a843fce1e3820a736aae080928f33c3",
  "Ex_NP_d0.7fm_scaling_normfact.agr": "d7ffd083231ae764c50357833e2082b828ed91aaae3a51de090b0176b301fe20"
}
TARGET=re.compile(r"@target G0\.S(\d+)")
LEGEND=re.compile(r'@\s+s(\d+) legend\s+"(\d+)\\S4\\N.*?=(\d+\.\d+).*?d=(\d+)a=(\d+\.\d+) fm"')
def parse(text):
    labels={}
    first={}
    k=None
    for line in text.splitlines():
        z=LEGEND.fullmatch(line)
        if z:
            i,n,b,d,f=z.groups(); labels[int(i)]=(int(n),b,int(d),F(f))
        t=TARGET.fullmatch(line)
        if t: k=int(t.group(1)); assert k not in first; first[k]=[]
        elif line=="&": k=None
        elif k is not None and line.strip() and not line.startswith("@"):
            row=tuple(map(F,line.split())); assert len(row)==3 and row[2]>=0; first[k].append(row)
    second={}
    for t in re.finditer(r"(?m)^@target G0\.S(\d+)\n@type xydy\n(.*?)^&\s*$",text,re.S):
        second[int(t[1])]=[tuple(map(F,row.split())) for row in t[2].splitlines() if row.strip()]
    assert first==second and labels.keys()==first.keys()
    return {labels[i]:sorted(rows) for i,rows in first.items()}
def interp(r, x):
    for i,(q,_,_) in enumerate(r):
        if q==x:return {i:F(1)}
        if i>0 and r[i-1][0]<x<q:
            p=r[i-1][0];return {i-1:(q-x)/(q-p),i:(x-p)/(q-p)}
    raise ValueError("outside grid")
def contrast(r):
    assert len({x for x,_,_ in r})==len(r)
    coeff={}
    for x,w in [(F(0),F(1)),(F(-1,4),F(-1,2)),(F(1,4),F(-1,2))]:
        for i,a in interp(r,x).items():coeff[i]=coeff.get(i,0)+w*a
    y=sum(c*r[i][1] for i,c in coeff.items())
    rad=sum(abs(c)*r[i][2] for i,c in coeff.items())
    a=[sum(c*(r[i][1]+sgn*r[i][2]) for (i,c),sgn in zip(coeff.items(),q)) for q in itertools.product([-1,1],repeat=len(coeff))]
    assert min(a)==y-rad and max(a)==y+rad
    return y,y-rad,y+rad,len(a)
def key(k):return [k[0],k[1],k[2],float(k[3])]
def show(a):return round(float(a),12)
def main():
    cli=argparse.ArgumentParser();cli.add_argument("--input-dir");args=cli.parse_args()
    data={}
    for name,h in HASHES.items():
        b=(Path(args.input_dir)/name).read_bytes() if args.input_dir else urllib.request.urlopen(BASE+name,timeout=45).read()
        assert hashlib.sha256(b).hexdigest()==h,name
        t,g=re.fullmatch(r"Ex_(FULL|NP)_d(0\.7|0\.9|1\.0)fm_scaling_normfact\.agr",name).groups()
        data[g,t]=parse(b.decode("latin-1"))
    report=[];summary={};matching={}
    for g in ("0.7","0.9","1.0"):
        full,np=data[g,"FULL"],data[g,"NP"]
        common=sorted(full.keys()&np.keys());matching[g]={"paired":len(common),"full_only":list(map(key,sorted(full.keys()-np.keys()))),"np_only":list(map(key,sorted(np.keys()-full.keys())))}
        for k in common: assert [v[0] for v in full[k]]==[v[0] for v in np[k]]
        for f in ("FULL","NP"):
            group=data[g,f]; c={k:contrast(group[k]) for k in group}
            for k in sorted(group):
                y,lo,hi,n=c[k]
                status="positive" if lo>0 else "negative" if hi<0 else "unresolved"
                r=dict(bucket=g,field=f,setup=key(k),points=len(group[k]),contrast=show(y),box=[show(lo),show(hi)],decision=status,corners=n)
                if k in common:
                    train=[h for h in common if h!=k]
                    s=[c[h][0] for h in train]
                    w=[1/(1+abs(h[3]-k[3])/F(1,10)+abs(h[3]/h[2]-k[3]/k[2])/F(1,20)) for h in train]
                    preds=[sum(s)/len(s),statistics.median(s),sum(x*z for x,z in zip(w,s))/sum(w)]
                    r["predicted"]=list(map(show,preds));r["absolute_error"]=list(map(show,[abs(z-y) for z in preds]))
                    entry=summary.setdefault(f,[[],[],[]])
                    for L,v in zip(entry,preds):L.append(abs(v-y))
                report.append(r)
    out=dict(order=["mean","median","metadata_weighted"],matching=matching,source_sha256=HASHES,
             points=sum(r["points"] for r in report),corners=sum(r["corners"] for r in report),fields=summary.keys() and {f:{"mae":[show(sum(x)/len(x)) for x in es],"paired_decisions":dict(Counter(r["decision"] for r in report if r["field"]==f and "predicted" in r))} for f,es in summary.items()},rows=report)
    print(json.dumps(out,separators=(",",":")))
if __name__=="__main__":main()
