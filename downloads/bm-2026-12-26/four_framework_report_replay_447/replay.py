"""Independent replay: original bands, exact projected target polygon plus radial fits.
Provide the original evidence archive directory, not an observation holdout."""
import argparse,csv,io,json,zipfile,hashlib,itertools,math
from fractions import Fraction as F
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument("--source-dir",type=Path,default=Path(__file__).resolve().parent)
p.add_argument("--full",action="store_true")
a=p.parse_args()
name="BM_GURF_PM_SHGD_2026-12-26_Evidence.zip"
path=a.source_dir/name
raw=path.read_bytes()
assert hashlib.sha256(raw).hexdigest()=="51bb318b35bb64f012d5bb220c16eae25acb6b55cf2ca094c0d56e357f21c449"
z=zipfile.ZipFile(io.BytesIO(raw))
prefix="BM_GURF_PM_SHGD/"
def read(n):return z.read(prefix+n)
def tab(n):return list(csv.DictReader(io.StringIO(read(n).decode())))
for entry in read("SHA256SUMS.txt").decode().splitlines():
    digest,n=entry.split(maxsplit=1)
    assert hashlib.sha256(read(n)).hexdigest()==digest
rows=[(r["galaxy"],r["method"],*map(F,(r["x"],r["dx"],r["y"],r["dy"]))) for r in tab("data/central.csv")]
# Eliminate non-target intercepts by imposing constraints individually in slope.
def slope_interval(rows,k,one_group=False):
    lo=F(0);hi=None
    for i,j in itertools.product(rows,repeat=2):
        if i[1]!=j[1] and not one_group:continue
        _,_,x,dx,y,dy=i;_,_,X,dX,Y,dY=j
        u=x+k*dx-X+k*dX
        w=y-k*dy-Y-k*dY
        if u>0:lo=max(lo,w/u)
        elif u<0:hi=w/u if hi is None else min(hi,w/u)
        elif w>0:return None
    return (lo,hi) if hi is None or lo<=hi else None
def polygon(rows,k,target,at):
    lim=slope_interval([r for r in rows if r[1]!=target],k)
    if lim is None:return None
    # Variables (s,zstar); original target rows form lower/upper lines.
    lo,hi=lim
    cs=[(-1,0,-lo)]
    if hi is not None:cs.append((1,0,hi))
    for _,g,x,dx,y,dy in rows:
        if g!=target:continue
        cs.extend([(at-x-k*dx,-1,-y+k*dy),(-(at-x+k*dx),1,y+k*dy)])
    feasible=[]
    for (c,d,e),(f,g,h) in itertools.combinations(cs,2):
        det=c*g-d*f
        if not det:continue
        s=(e*g-d*h)/det;v=(c*h-e*f)/det
        if all(q*s+r*v<=t for q,r,t in cs):feasible.append((s,v))
    assert feasible
    return min(v for _,v in feasible),max(v for _,v in feasible)
assert slope_interval(rows,F(1)) is None
assert slope_interval(rows,F(2),True) is None
assert slope_interval(rows,F(2))==(F(29,57),F(63,115))
# Independent exact bisection in k from original coordinate bands.
lo,hi=F(1),F(2)
for _ in range(50):
    m=(lo+hi)/2
    if slope_interval(rows,m) is None:lo=m
    else:hi=m
assert F("1.96422376756619")<lo<hi<F("1.96422376756620")
archive={r["omit"]:r for r in tab("results/precision_deletions.csv")}
def enc(pair):return [str(v) for v in pair]
details=[]
for who in ["none"]+[r[0] for r in rows]:
    kept=[r for r in rows if r[0]!=who]
    outer=polygon(kept,F(2),"GCs",F(10))
    assert outer==(F(archive[who]["L"]),F(archive[who]["U"]))
    inner=polygon(kept,F(2),"GCs",F(8))
    details.append(dict(omit=who,outer=enc(outer),interior=enc(inner)))
outer=details[0]["outer"];inner=details[0]["interior"]
os=[d["omit"] for d in details[1:] if d["outer"]!=outer]
ins=[d["omit"] for d in details[1:] if d["interior"]!=inner]
assert len(os)==6
assert polygon([r for r in rows if r[0] in os],F(2),"GCs",F(10))==tuple(map(F,outer))
# New interior-target certificate: check all intersections of the two target
# envelopes with full slope interval endpoints directly, independent of polygon.
def envelope(rows,at):
    l,u=slope_interval(rows,F(2))
    lines=[(y-2*dy,at-x-2*dx) for _,g,x,dx,y,dy in rows if g=="GCs"]
    highs=[(y+2*dy,at-x+2*dx) for _,g,x,dx,y,dy in rows if g=="GCs"]
    def candidates(c):
        return [l,u]+[s for (a,b),(c,d) in itertools.combinations(c,2) if b!=d and l<=(s:=(c-a)/(b-d))<=u]
    return min(max(a+b*s for a,b in lines) for s in candidates(lines)),max(min(a+b*s for a,b in highs) for s in candidates(highs))
target_checks=[]
for at in [F(i,4) for i in range(24,45)]:
    exact=polygon(rows,F(2),"GCs",at)
    assert exact==envelope(rows,at)
    target_checks.append([str(at),*enc(exact)])
# Separate radial check: direct weighted pairwise Chebyshev crossing.
by={}
for r in tab("data/sparc.csv"):
    x=float(r["r_kpc"])
    y=(10**float(r["log10_gobs"])-10**float(r["log10_gbar"]))*x*3.085677581491367e13
    by.setdefault(r["galaxy"],[]).append((x,y))
rad=[]
for f,expected in zip((.4,.5,.6),tab("results/radial_summary.csv")):
    points=[]
    for g,rr in sorted(by.items()):
        rr=sorted(rr)
        reference=rr[0][0]+f*(rr[-1][0]-rr[0][0])
        x,y=min(rr,key=lambda r:(round(abs(r[0]-reference),7),r[0]))
        X,Y=rr[-1]
        d=math.log2(X/x);t=math.log2(Y/y)
        points.append((g,d,t))
    # Enumerate pairwise intersections of V-shaped losses.
    choices=[t/d for _,d,t in points]
    choices.extend((t+T)/(d+D) for (_,d,t),(_,D,T) in itertools.combinations(points,2))
    cost=lambda s:max(abs(t-d*s)/2 for _,d,t in points)
    s=min(choices,key=cost);err=cost(s);zero=cost(0)
    assert abs(s-float(expected["best_s"]))<1e-12 and abs(err-float(expected["least_halfwidth"]))<1e-12
    assert abs(zero-float(expected["fixed_zero_halfwidth"]))<1e-12
    rad.append(dict(fraction=f,positive=sum(t>0 for _,d,t in points),s=round(s,12),halfwidth=round(err,12),zero=round(zero,12)))
result=dict(scope="conditional shared-slope models; catalog estimates are model dependent, SPARC reused, no external target",archive_sha256=hashlib.sha256(raw).hexdigest(),original_checksum_entries=len(read("SHA256SUMS.txt").decode().splitlines()),central_rows=len(rows),sparc_rows=len(tab("data/sparc.csv")),k_root_bracket=[str(lo),str(hi)],slope_k2=["29/57","63/115"],outer_target="10",outer_range=outer,outer_essential=os,interior_target="8",interior_range=inner,interior_essential=ins,outer_deletion_checks=len(details),additional_target_checks=len(target_checks),radial=rad)
if a.full:result.update(deletion_details=details,target_checks=target_checks)
print(json.dumps(result,separators=(",",":")))
