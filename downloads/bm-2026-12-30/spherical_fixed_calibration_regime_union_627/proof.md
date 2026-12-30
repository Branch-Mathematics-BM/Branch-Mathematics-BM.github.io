# Run 627 — Fixed calibration-regime union, disconnected targets and quantifier boundaries
December 30, 2026, 10:00 UTC scheduled research. Staged, unpublished. Extends Run 621 full-dimensional joint tolerance and Run 624 zero-noise exact directions. Classical convex separation and finite unions; no measured physical calibration, covariance, DF, native physical writer, compact-to-galactic transfer or held-out velocity test.

## Why this boundary
A receiver may have multiple mutually exclusive calibration modes: e.g. one setup permits error mainly in one combination of channels, another in a different combination. Treating each measured coordinate independently, or averaging the mode error sets into a single convex uncertainty, may invent a combination that no real mode allows. We derive what follows from the one-mode contract before comparing exact finite fixtures. All examples are synthetic, not fitted observations.

## 1. Contract and exact modewise tolerance
Let I be a nonempty compact interval, F:I→R^d a continuous reading vector, H:I→R a continuous scalar target, and μ one probability law shared by all its channels. K=conv F(I) and M=conv{(F(s),H(s)):s∈I} are compact; as Runs 621/624 proved, they are exactly the sets of joint expectations. Fix y in R^d, λ≥0, and a finite nonempty list U_1,...,U_m of symmetric compact convex uncertainty sets, each containing a relative neighborhood of zero in its span L_j (allow {0}). A single mode j applies to the entire reading vector; we may not choose a separate mode for each coordinate or randomly redraw mode across atoms of μ. Unknown fixed mode means an existential choice, not a probability distribution over modes. The actual error region is E(λ)=⋃_j λU_j, a finite closed union, possibly nonconvex.

For each j, the exact reading admission is y∈K+λU_j. At λ these sets combine by
    y admissible iff y∈⋃_j(K+λU_j).
Proof: a law feasible in a mode has expectation in K and residual in that mode; conversely any such expectation belongs to some shared law by the convex hull argument. Thus no coordinatewise rule can replace the joint mode decision.

Let λ_j* be the threshold of Run 624: if P_j projects onto L_j-perpendicular and P_j y∉P_j K, set λ_j*=∞; otherwise minimize the relative gauge γ_Uj(y−x) over exact-projection fibre. The threshold is attained if finite. Thus
    λ_exists = min_j λ_j*.
For every finite λ≥0, existence iff λ≥λ_exists when finite; if all λ_j*=∞ no finite λ suffices. All quantities are conditional on the declared mode sets. Mode support h_Uj and its exact null directions remain separate.

Within each mode, support separation holds:
    y∈K+λU_j iff ∀a: a·y≤h_K(a)+λh_Uj(a).
Therefore rejection of the unknown fixed-mode model means that for every mode j there exists a direction a_j with strict violation. A finite list of such mode-specific certificates suffices; it need not be one common direction. This distinction matters when y lies in the convex hull of the union.

## 2. Exact target set, not merely its extreme endpoints
At fixed λ, for each feasible j let
    T_j={t:(y,t)∈M+(λU_j×{0})}.
This is a nonempty compact interval because the vertical slice of the compact convex joint set is convex. Its endpoints l_j,h_j are the sharp dual bounds from Run 621/624, in particular
    h_j=inf_a[max_s(H(s)−a·F(s))+a·y+λh_Uj(a)],
and l_j via negated target. The mode may have no finite dual optimizer on the boundary, but the value is exact. An infeasible mode has no target set; do not assign a numeric zero.

The fixed-mode target set is exactly
    T_union=⋃_{j feasible}[l_j,h_j].
The union has at most m connected components; sorting by lower endpoint and merging only overlapping or touching intervals yields its exact closed interval representation. Extremal global values are min_j l_j and max_j h_j, but any gap between components is impossible, even if it lies between those extrema. Interpolation between two different mode-specific laws can require an unpermitted mode mixture. Under one known mode, interpolation of laws is legitimate and yields every intermediate target within that mode. If all modes reject, no target exists. A target membership check is existential over modes and target intervals, or directly a joint (y,t) support test per mode.

## 3. Convexification is only a relaxation
Let C=conv(⋃_j U_j). The hull is compact, symmetric and convex. Its support is h_C(a)=max_j h_Uj(a) because a linear functional maximized on a hull achieves the maximum over the original compact union. As K convex,
    K+λC = conv(⋃_j (K+λU_j)).
Proof: any convex combination of elements x_j+λu_j has average x∈K and u∈C. Conversely if x∈K,u=Σ θ_j u_j in C, x+λu=Σ θ_j(x+λu_j) with the same x in every component. Repeated mode indices harmless. Same identity holds for M and uncertainty with zero target coordinate.

Consequently the single support test with max_j h_Uj exactly tests the convexified reading model, not the fixed-mode union. Its threshold λ_conv≤λ_exists. The relaxed target vertical slice includes the true union (and when reading feasible it includes the interval between all admitted target values), may add targets outside even those extrema. If y is in the convexified set but not the union, no single direction a can strictly separate y from every K+λU_j simultaneously: that separator would also separate their convex hull. Per-mode separation is needed. Convexification would be appropriate only if the revised contract actually permits convex blends of errors; a guessed prior over modes does not authorize this deterministic permission.

### Degenerate unbounded tolerance example
Take K={0}, y=(1,1), U_1=[−1,1]×{0} and U_2={0}×[−1,1]. Every actual mode fixes one nonzero coordinate of y to zero; λ_exists=∞. The convex hull is the unit diamond |x|+|y|≤1, so λ_conv=2. At λ=2 no mode accepts, but y=(2,0)/2+(0,2)/2 lies in their convex hull. Mode 1 is rejected by a=(0,1), mode 2 by a=(1,0); a common strict separator is impossible.

### Full-dimensional arbitrarily large finite gap
For 0<ε≤1 choose U_1=[−1,1]×[−ε,ε] and swapped U_2, still K={0}, y=(1,1). Each actual mode needs λ≥max(1,1/ε)=1/ε. In C, (1,ε) and (ε,1) give midpoint ((1+ε)/2,(1+ε)/2), so λ=2/(1+ε) suffices. The direction a=(1,1) has support max_j h_Uj=1+ε and requires λ≥2/(1+ε); equality follows. Hence
    λ_exists / λ_conv = (1+ε)/(2ε),
unbounded as ε→0+. Both original uncertainty sets are full-dimensional for ε>0; failure is not an artifact of zero eigenvalues. At ε=1 regimes coincide and the ratio is one.

### Full-dimensional disconnected target
I=[0,1], F(s)=(2s,2(1−s)), H=s, y=(0,0), λ=1, U_1 widths (2,1/4) and U_2 swapped. Every shared law has reading (2m,2(1−m)), target m=E s∈[0,1]. Conversely δ_m realizes each m. In mode 1, 2(1−m)≤1/4, so m≥7/8 (first coordinate automatically ≤2). In mode 2, 2m≤1/4, m≤1/8. Thus exact target set [0,1/8]∪[7/8,1], despite global extrema 0 and 1. The relaxed hull accepts both endpoint readings, hence the whole line by convexity; target interval becomes [0,1]. At m=1/2 the impossible residual (−1,−1) is a convex mixture, not actual uncertainty.

## 4. Mode quantifiers: any-mode, all-mode, common-law
A second boundary arises if the user asks for robustness to every mode instead of existence of one fixed mode. The following three obligations are different:
    (E) ∃j ∃μ feasible under j,
    (A) ∀j ∃μ_j feasible under j (law may depend on mode),
    (C) ∃μ ∀j feasible under j (same law).
Thresholds are λ_exists=min_j λ_j*, λ_all=max_j λ_j*, and
    λ_common=min_{x∈K} max_j γ_Uj(y−x),
with extended gauges infinite outside L_j. The common-law constraint is exactly y∈K+λU_common where U_common=⋂ U_j. Indeed for λ>0 the intersection of λU_j equals λ times the intersection, and for λ=0 all equal {0}. The pointwise gauge of the intersection equals max gauges because membership at a scale holds iff all hold. Extended value minimum attained if finite by the compactness and lower semicontinuity of the gauge, or via Run 624 fibre. Thus
    λ_exists≤λ_all≤λ_common.
The second inequality is also the elementary max_j min_x ≤ min_x max_j. The intersection uncertainty is again symmetric compact convex containing relative ball in L_common=⋂ L_j: choose a positive minimum of relative ball radii in the finitely many L_j, restrict the Euclidean ball to their intersection. Conversely every point in U_common lies in every L_j, so span precisely L_common. Therefore the exact projection gate of Run 624 applies to the common-law obligation using this span, not a convexified union span.

The preceding line-segment example has λ_1*=λ_2*=8/9: mode 1 minimizes max(m,8(1−m)) at m=8/9, mode 2 at m=1/9. Hence λ_all=λ_exists=8/9. Common law uses intersection widths(1/4,1/4), requires min max(8m,8(1−m))=4 at m=1/2. At λ=1 every mode by itself admits a law but no common law. If asking for a fixed target value under all modes with a law allowed to change, one may intersect the target intervals. If asking for the same underlying law under all modes, intersect uncertainty at reading level instead: target interval intersection can be misleading even when nonempty (take H identically zero in the same example; all separately feasible modes admit target zero, yet no common law exists at λ1). No one quantifier order is presumed physically correct; it must follow the specified receiver contract.

## 5. Certified modewise meshes preserve the actual union
Use meshes G_n and moduli ω_F,n,ω_H,n tending to zero as in Run 624, with common pushforward π_n and unit norm ball B. For each mode separately form outer grid feasible law condition
    y−Eν F∈λU_j+ω_F,n B.
For every native feasible mode law, grid pushforward is admissible there and target change ≤ω_H,n. Thus if every outer mode is empty, actual model rejects. If a target is feasible, it lies within ω_H,n of some outer target in the corresponding mode. In particular one can certify gaps by taking the union of expanded per-mode grid intervals; this is an outer set, not a fitted physical covariance. The inner exact grid union, when not empty, is an actual subset of T_union; no guarantee of nonemptiness if exact directions exclude the mesh.

For fixed λ, if a mode is actually infeasible, its outer grid eventually rejects by compactness argument in Run 624. If a mode feasible, the extrema of its outer interval converge to its true endpoints. Finiteness lets these statements hold simultaneously across modes (take maximum of finitely many cutoff indices), so the union of outer intervals and the expanded union converge in Hausdorff distance to actual nonempty union. More directly, any sequence of outer target values has a subsequence in the same mode with convergent joint expectation in compact M; residual limit in λU_j proves it is actual. Every actual target is approached by the pushed law. If all modes infeasible, all outer modes eventually reject. No promise of detecting an exactly touching gap at finite mesh: approximations may join components at a finite resolution, but a positive actual gap is eventually visible to the interval union outer bound.

Outer minimum scales λ_{j,n} converge modewise to λ_j* including ∞ (infinite-mode projection rejection eventually when allowing scale variable); finite actual minimizers push to outer grids, any lower limiting subsequence contradicts minimality. The min across finitely many convergent extended values therefore converges to λ_exists. All comparisons preserve fixed regime choice; replacing the union by one convex hull or a common min/max interval loses precisely the boundaries that were proved here. For robust common-law uncertainty the same Run 624 mesh proof applies to U_common. Under the alternative all-mode different-law contract, take modewise maxima for the tolerance instead. No calibration prior, sampling probabilities, or observational support inferred.

## 6. Replay methodology
For exact rational tests use F(s)=f_0+s(f_1−f_0), H=s on [0,1], so shared-law expectations are exactly the same affine line with s replaced by E s. Each two-dimensional regime is a rectangle with nonnegative rational widths, including zero. Residual v+s d=y−F(s). For a fixed λ, intersect [0,1] with each inequality ±(v_i+s d_i)≤λ w_i; zero-width directions are exact equations. The result is exactly a closed interval or empty. For threshold, first intersect exact zero-width constraints; if nonempty, minimize the maximum of the remaining affine signed residual/width rows and zero over the interval. The minimum is at an interval endpoint or a break where two rows meet (piecewise affine); evaluate all candidates exactly. For all-mode common law use componentwise min widths, equivalent to intersection of rectangles.

Independently construct each rectangle's vertices, convex hull (monotone chain exact cross-product orientation), and test line intersection using polygon halfspaces, with explicit point/segment handling. This verifies the interval from signed coordinate inequalities. Also construct the Minkowski polygon using sums of both F endpoints with rectangle corners and test the fixed y for membership, independently of interval endpoint derivation. For convexified union, build hull of all scaled corners, intersect residual line with hull halfspaces. Its minimum scale is separately derived from hull facet gauges; each full-dimensional centered hull has positive facet support. Degenerate centered segment or point uses exact direction and one-dimensional gauge. Compare convex threshold at every fixed λ tested, and compare each per-mode threshold, check all actual intervals contained in convex relaxation and merge only overlapping/touching intervals. Verify common-law interval equals intersection of all modewise intervals because in these line fixtures parameter s itself determines complete reading/target, not because target interval intersections are universally sufficient. Different law vs common law distinction is tested on fixtures. Scale trials include zero, one, two, each finite threshold, both convex/common thresholds, all-mode threshold, below existence threshold and above it. Repeated trials and polygon vertices count as evaluated trials, not distinct physical datasets. Keep all inputs and intervals, per-mode Minkowski polygons/memberships, merged union, convex/common thresholds and results in raw --full output.

Results: 40685 exact assertions, 253 line/rectangle fixtures, 849 mode definitions, 2508 tested scales including repeats, 8652 mode polygon comparisons, 63 trials where convex relaxation accepted but all actual modes rejected, 312 accepted trials where convex target exceeded true union, 128 disconnected actual-target trials, 105 trials all modes separately feasible but no common law, 1951 merged interval records, 2508 common-law comparisons, 13 explicit degenerate/full dimensional/target-gap controls. Full 1591676 ASCII bytes including LF. All exact rational internally, no observed dataset. A finite enumeration does not establish the general result; preceding separation and compactness proofs do. The physical validation gate remains closed: no DF/native writer/compact transfer/holdout.

## Runnable verification
```js
// Run 627: exact rational line-segment shared-law and finite rectangular regime tests.
const full=process.argv.includes("--full"),records=[],counts={assertions:0,fixtures:0,modes:0,thresholdTrials:0,modePolygonChecks:0,convexFalseAccepts:0,convexGapTrials:0,targetGapTrials:0,robustCommonRejects:0,unionIntervals:0,intersectionChecks:0,analytic:0};
function ok(t,m){counts.assertions++;if(!t)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("division by zero");if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(o){o=q(o);return new Q(this.a*o.b+o.a*this.b,this.b*o.b)}neg(){return new Q(-this.a,this.b)}sub(o){return this.add(q(o).neg())}mul(o){o=q(o);return new Q(this.a*o.a,this.b*o.b)}div(o){o=q(o);return new Q(this.a*o.b,this.b*o.a)}cmp(o){o=q(o);let z=this.a*o.b-o.a*this.b;return z<0n?-1:z>0n?1:0}abs(){return this.cmp(0)<0?this.neg():this}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
function q(x){return x instanceof Q?x:new Q(x)}
const min=v=>v.reduce((a,b)=>a.cmp(b)<=0?a:b),max=v=>v.reduce((a,b)=>a.cmp(b)>=0?a:b);
const plus=(a,b)=>a.map((x,i)=>x.add(b[i])),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),cross=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0]));
function bound(I,a,b){if(!I)return null;a=q(a);b=q(b);if(!b.cmp(0))return a.cmp(0)<=0?I:null;let s=a.neg().div(b),l=I[0],u=I[1];if(b.cmp(0)>0)u=min([u,s]);else l=max([l,s]);return l.cmp(u)<=0?[l,u]:null}
function eqBound(I,a,b){return bound(bound(I,a,b),q(a).neg(),q(b).neg())}
function boxInterval(v,d,w,L){let I=[q(0),q(1)];for(let i=0;i<2;i++){let e=w[i].mul(L);I=bound(I,v[i].sub(e),d[i]);I=bound(I,v[i].neg().sub(e),d[i].neg())}return I}
function minLambda(v,d,w){let I=[q(0),q(1)],lines=[[q(0),q(0)]];for(let i=0;i<2;i++){if(w[i].cmp(0)===0){I=eqBound(I,v[i],d[i]);if(!I)return null}else{let a=v[i].div(w[i]),b=d[i].div(w[i]);lines.push([a,b],[a.neg(),b.neg()])}}
 let S=I.slice();for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let [a,b]=lines[i],[c,e]=lines[j];if(b.cmp(e)!==0){let s=c.sub(a).div(b.sub(e));if(s.cmp(I[0])>=0&&s.cmp(I[1])<=0)S.push(s)}}return min(S.map(s=>max(lines.map(([a,b])=>a.add(b.mul(s))))))}
function hull(points){let p=points.slice().sort((a,b)=>a[0].cmp(b[0])||a[1].cmp(b[1])).filter((a,i,ar)=>!i||a[0].cmp(ar[i-1][0])!==0||a[1].cmp(ar[i-1][1])!==0);if(p.length<=1)return p;function half(P){let h=[];for(let x of P){while(h.length>=2&&cross(sub(h[h.length-1],h[h.length-2]),sub(x,h[h.length-2])).cmp(0)<=0)h.pop();h.push(x)}return h}return [...half(p).slice(0,-1),...half(p.slice().reverse()).slice(0,-1)]}
function corners(w,L){let e=w.map(x=>x.mul(L));return [[e[0],e[1]],[e[0],e[1].neg()],[e[0].neg(),e[1]],[e[0].neg(),e[1].neg()]]}
function polyInterval(v,d,P){let I=[q(0),q(1)];if(P.length===1){for(let i=0;i<2;i++)I=eqBound(I,v[i].sub(P[0][i]),d[i]);return I}
 if(P.length===2){let e=sub(P[1],P[0]);I=eqBound(I,cross(e,sub(v,P[0])),cross(e,d));let j=e[0].cmp(0)!==0?0:1,l=min(P.map(p=>p[j])),u=max(P.map(p=>p[j]));return bound(bound(I,v[j].sub(u),d[j]),l.sub(v[j]),d[j].neg())}
 for(let j=0;j<P.length;j++){let p=P[j],e=sub(P[(j+1)%P.length],p);I=bound(I,cross(e,sub(v,p)).neg(),cross(e,d).neg())}return I}
function eqI(a,b){return (!a&&!b)||(a&&b&&a[0].cmp(b[0])===0&&a[1].cmp(b[1])===0)}
function merge(I){let m=I.filter(Boolean).sort((a,b)=>a[0].cmp(b[0])||a[1].cmp(b[1])),out=[];for(let v of m){if(out.length&&v[0].cmp(out[out.length-1][1])<=0)out[out.length-1]=[out[out.length-1][0],max([out[out.length-1][1],v[1]])];else out.push(v)}return out}
function minConv(v,d,P){if(P.length<=2){ // degenerate centered segment or point: exact normal, gauge along nonzero coordinate
 if(P.length===1)return minLambda(v,d,[q(0),q(0)]);let e=sub(P[1],P[0]),I=eqBound([q(0),q(1)],cross(e,v),cross(e,d));if(!I)return null;let j=e[0].cmp(0)!==0?0:1,w=max(P.map(p=>p[j].abs())),a=v[j].div(w),b=d[j].div(w),S=I.slice();if(b.cmp(0)!==0){let z=a.neg().div(b);if(z.cmp(I[0])>=0&&z.cmp(I[1])<=0)S.push(z)}return min(S.map(s=>a.add(b.mul(s)).abs()))}
 let lines=[[q(0),q(0)]];for(let j=0;j<P.length;j++){let p=P[j],e=sub(P[(j+1)%P.length],p),h=cross(e,p).neg();ok(h.cmp(0)>0,"origin interior");lines.push([cross(e,v).neg().div(h),cross(e,d).neg().div(h)])}
 let S=[q(0),q(1)];for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let [a,b]=lines[i],[c,e]=lines[j];if(b.cmp(e)!==0){let s=c.sub(a).div(b.sub(e));if(s.cmp(0)>=0&&s.cmp(1)<=0)S.push(s)}}return min(S.map(s=>max(lines.map(([a,b])=>a.add(b.mul(s))))))}
let seed=627;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let fixtures=[];
for(let t=0;t<240;t++){let f0=[q(rnd(9)-4),q(rnd(9)-4)],f1=[q(rnd(9)-4),q(rnd(9)-4)],y=[new Q(rnd(15)-7,2),new Q(rnd(15)-7,2)],W=Array.from({length:2+rnd(4)},()=>[new Q(rnd(7),2),new Q(rnd(7),2)]);fixtures.push({f0,f1,y,W})}
// analytic false acceptance and target-gap controls
fixtures.push({f0:[q(0),q(0)],f1:[q(0),q(0)],y:[q(1),q(1)],W:[[q(1),q(0)],[q(0),q(1)]]});
for(let i=2;i<=12;i++)fixtures.push({f0:[q(0),q(0)],f1:[q(0),q(0)],y:[q(1),q(1)],W:[[q(1),new Q(1,i)],[new Q(1,i),q(1)]]});
fixtures.push({f0:[q(0),q(2)],f1:[q(2),q(0)],y:[q(0),q(0)],W:[[q(2),new Q(1,4)],[new Q(1,4),q(2)]]});
for(let t=0;t<fixtures.length;t++){
 let {f0,f1,y,W}=fixtures[t],v=sub(y,f0),d=sub(f0,f1),lam=W.map(w=>minLambda(v,d,w)),finite=lam.filter(x=>x!==null),trueMin=finite.length?min(finite):null,allMin=finite.length===W.length?max(finite):null,commonW=[0,1].map(i=>min(W.map(w=>w[i]))),commonMin=minLambda(v,d,commonW),C=hull(W.flatMap(w=>corners(w,q(1)))),convMin=minConv(v,d,C);
 counts.fixtures++;counts.modes+=W.length;ok(trueMin===null||convMin!==null&&convMin.cmp(trueMin)<=0,"convex threshold lower");ok(commonMin===null||allMin!==null&&commonMin.cmp(allMin)>=0,"common threshold upper");
 let tests=[q(0),q(1),q(2),...finite,...[convMin,commonMin,allMin].filter(z=>z!==null)];if(trueMin!==null&&trueMin.cmp(0)>0)tests.push(trueMin.div(2));if(trueMin!==null)tests.push(trueMin.add(new Q(1,3)));
 for(let L of tests){let I=W.map(w=>boxInterval(v,d,w,L)),J=W.map(w=>polyInterval(v,d,hull(corners(w,L))));
 // Independent reading membership from Minkowski polygon K + λU, not residual interval logic.
 let kp=W.map(w=>hull(corners(w,L).flatMap(c=>[plus(f0,c),plus(f1,c)]))),members=kp.map(P=>polyInterval(y,[q(0),q(0)],P)!==null);
 for(let j=0;j<W.length;j++){ok(eqI(I[j],J[j]),"mode interval via edge polygon");ok((I[j]!==null)===members[j],"Minkowski membership");ok((I[j]!==null)===(lam[j]!==null&&L.cmp(lam[j])>=0),"threshold equivalence");counts.modePolygonChecks++}
 let union=merge(I),conv=polyInterval(v,d,hull(W.flatMap(w=>corners(w,L)))),common=boxInterval(v,d,commonW,L),inter=[q(0),q(1)];for(let i of I){if(!i){inter=null;break}if(inter){let l=max([inter[0],i[0]]),u=min([inter[1],i[1]]);inter=l.cmp(u)<=0?[l,u]:null}}
 ok(eqI(common,inter),"common law intersection");counts.intersectionChecks++;
 ok((conv!==null)===(convMin!==null&&L.cmp(convMin)>=0),"convex threshold consistency");ok((common!==null)===(commonMin!==null&&L.cmp(commonMin)>=0),"common threshold consistency");ok(I.every(i=>!i||conv&&conv[0].cmp(i[0])<=0&&conv[1].cmp(i[1])>=0),"convex contains union");
 ok(union.length<=W.length,"component count");for(let j=1;j<union.length;j++)ok(union[j-1][1].cmp(union[j][0])<0,"merged strict gaps");counts.unionIntervals+=union.length;
 if(conv&&!union.length)counts.convexFalseAccepts++;if(union.length>1)counts.targetGapTrials++;if(conv&&union.length&&(!eqI(conv,[union[0][0],union[union.length-1][1]])||union.length>1))counts.convexGapTrials++;if(I.every(Boolean)&&!common)counts.robustCommonRejects++;counts.thresholdTrials++;
 if(full)records.push({kind:"fixture",t,f0,f1,y,W,L,lam,trueMin,allMin,commonMin,convMin,I,J,kp,members,union,conv,common});
 }
 if(t===240){ok(trueMin===null&&convMin.cmp(2)===0,"degenerate infinite gap");counts.analytic++}
 if(t>=241&&t<=251){let n=t-239;ok(trueMin.cmp(n)===0&&convMin.cmp(new Q(2*n,n+1))===0,"unbounded ratio example");counts.analytic++}
 if(t===252){let I=W.map(w=>boxInterval(v,d,w,q(1))),U=merge(I);ok(eqI(U[0],[q(0),new Q(1,8)])&&eqI(U[1],[new Q(7,8),q(1)]),"target gap");ok(eqI(polyInterval(v,d,hull(W.flatMap(w=>corners(w,q(1))))),[q(0),q(1)]),"convex fills gap");ok(allMin.cmp(new Q(8,9))===0&&commonMin.cmp(4)===0,"all-mode versus common-law thresholds");counts.analytic++}
}
console.log(JSON.stringify(full?{run:627,counts,records}:{run:627,counts}));
```

## Original compact output
```json
{"run":627,"counts":{"assertions":40685,"fixtures":253,"modes":849,"thresholdTrials":2508,"modePolygonChecks":8652,"convexFalseAccepts":63,"convexGapTrials":312,"targetGapTrials":128,"robustCommonRejects":105,"unionIntervals":1951,"intersectionChecks":2508,"analytic":13}}
```

## Handbook linkage
Edition 12.0 adds seven equations (six structural, one standard optimization), 1,172 cumulative (778 structural, 394 standard), retaining all 1,165 prior cards and registry prefix. Markers @@R627_PROOF@@, @@R627_PROGRAM@@, @@R627_RESULT@@, @@R627_FULL@@, @@EDITION119@@. Public cutoff 602 until daily read-first additive release.
