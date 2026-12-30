# Run 630 — Shared-law calibration regime intersection and unbounded minimal conflicts

## Purpose and source boundary

Runs 621 and 624 derived joint uncertainty receivers for a single compact symmetric convex tolerance body, including degenerate cases. Run 627 treated one finite union of possible internally fixed calibration regimes for a shared law. Here several reading batches share exactly one underlying law, and each batch has a separately selected internally fixed mode from its finite allowed set. The question is whether a small certificate of infeasibility remains guaranteed when each individual mode is convex. We derive the exact law and target sets, an assignment-specific convex conflict bound, and a counterexample to any uniform batch-conflict bound. The counterexample is constructed from genuine full-dimensional symmetric rectangular calibration bodies and a single scalar shared mean; it is not just an arbitrary nonconvex set example. These are conditional mathematical receiver results using ordinary convexity, disjunction and intervals. They do not assert a new gravity law, supply a measured calibration, or validate SHGD.

## 1. One law and independently allowed batch modes

Let I be a compact physical or abstract carrier, F:I→R^n continuous, H:I→R continuous when a target is required. Allow all probability measures μ on I, with joint moment x=∫F dμ. Set K=conv F(I). In finite dimensions this is compact and equals the set of attainable moments: every finite convex combination is an atomic law, and every integral belongs to the compact convex hull (e.g. by approximation or a separating linear functional). This is not authorization to admit arbitrary laws if the actual application imposes further nonconvex, distributional or dynamical restrictions; those would change K or the model.

For each batch g=1,...,m there is a declared linear projection P_g (or linear reading map), observed vector y_g, tolerance scale λ_g≥0, finite nonempty mode list J_g, and symmetric compact convex error body U_{g,j} for each allowed mode. Each batch uses exactly one of those modes for its entire reading vector. Different batches may use different mode labels with no shared constraint on those choices, but all must use the same x, hence the same μ. The modes are existential alternatives, not new independent random draws per coordinate, not probabilistic mixtures, and not evidence about actual mode frequencies. Define

    C_{g,j} = {x∈K : y_g−P_g x ∈ λ_g U_{g,j}}.
    C_g = union_{j∈J_g} C_{g,j}.
    C = intersection_g C_g.

Each C_{g,j} is compact convex (possibly empty or singular) by closed preimage, intersection with compact K and convexity. The exact feasible shared-law moment set is

    C = union_{j(1)∈J_1,...,j(m)∈J_m} intersection_g C_{g,j(g)}.

Proof: if x satisfies every batch union, select one witnessing mode for each batch at that same x, obtaining one assignment. Conversely if x satisfies all constraints of an assignment then it lies in every batch union. The original law model realizes each feasible x. This simple distribution of finite conjunction and disjunction must not be replaced by allowing different laws in different batches. It also differs from requiring a common mode label across batches. If such a shared mode label is declared (same J and corresponding meaning), the feasible set is union_{j∈J} intersection_g C_{g,j}; this is contained in C, and the inclusion can be strict. If other couplings are declared, take the union over admissible assignments only.

Explicit example for a shared scalar mean t∈[0,1]: two batches have allowable means [0,1/3] and [2/3,1] as the two modes, but the labels in the second batch are swapped. Independent assignment permits both outer intervals. If labels must match, both possible assignments are infeasible. This illustrates a mathematical effect of a declared label coupling, not evidence that calibration labels can be relabeled in an actual physical instrument.

## 2. Sharp shared-law target

Take the augmented moment body K̃=conv{(F(s),H(s)):s∈I}. For each assignment α define

    D_α = {(x,h)∈K̃ : y_g−P_g x∈λ_g U_{g,α_g} for every g}.

This is compact convex, possibly empty. Projection on h is compact convex in R, hence a closed interval [l_α,u_α] for every nonempty D_α; minima and maxima are attained there. The exact target set is the union of those intervals over all feasible assignments. Every permitted target in that union has one shared realizing law, since it belongs to the projection of the augmented moment body under the simultaneous reading constraints. In general it is not the interval between the smallest lower and largest upper bound. Even if each batch's target projection contains a value, intersecting projections separately can lose the requirement of one common law. Empty assignments contribute no interval. Touching or overlapping closed intervals may be merged; disjoint intervals retain gaps. This is a finite exact construction (though potentially expensive) and makes no claim that arbitrary continuous augmented moment bodies have a finite explicit numerical representation.

## 3. Convex conflict certificates for one fixed mode assignment

Let d=affine dimension of K. For a fixed assignment α, if intersection_g C_{g,α_g}=∅, there exists a subfamily of at most d+1 assigned-mode constraints with empty intersection. This is finite-dimensional Helly's theorem for convex sets in aff K. Here is a direct proof in this setting. If any one set is empty, the assertion is immediate. Otherwise choose an inclusion-minimal infeasible subfamily of m′ sets. For each member i, pick x_i in the intersection of all other sets (possible by minimality); x_i lies in aff K. If m′>d+1, choose d+2 of these points. Because they lie in a d-dimensional affine space, some nonzero scalars b_i satisfy Σ b_i=0 and Σ b_i x_i=0. The positive and negative parts are nonempty and have equal positive total. After normalizing, their convex combinations equal a point x_* in both convex hulls. For any set j in the minimal subfamily, at least one of these two disjoint index parts excludes j; every x_i in that part belongs to set j. By convexity x_* belongs to set j. This holds also for j not among the chosen d+2. Thus x_* belongs to every set, a contradiction. It follows that m′≤d+1. The argument includes d=0.

The overall union receiver rejects exactly when every allowed assignment rejects. Consequently one certificate may list a small fixed-assignment convex conflict for every admissible assignment; the per-assignment bound does not bound the number of assignments, nor the size of a single infeasible subset of original batches. A fixed-assignment conflict certifies failure under that assignment only. An implementation can sometimes reuse the same conflict on many assignments, but no uniform small batch conflict follows.

## 4. Arbitrarily large minimal batch conflicts even in dimension one

For every integer m≥3 we give m batches that are jointly infeasible but become feasible if any one batch is removed. Each batch uses at most two possible full-dimensional rectangular error bodies, and the shared-law space has affine dimension 1.

Take I=[0,1], F(s)=(s,1−s), any law, t=∫s dμ. Then K={(t,1−t):0≤t≤1}; every t is realized by δ_t. Each batch has P_g equal to the identity, y_g=(0,0), λ_g=1. A rectangular symmetric body U(u,v)=[−u,u]×[−v,v] with u,v>0 admits t iff t≤u and 1−t≤v. Thus the low interval [0,a] is realized by U(a,1) for a>0, and the high interval [b,1] by U(1,1−b) for b<1. The rectangles are full dimensional; when a=0 or b=1 they would be degenerate, but the construction avoids those boundaries.

Let c_i=i/(m−1) for i=0,...,m−1 and r=3/[4(m−1)]. Define allowed scalar sets:

    C_0=[r,1],
    C_{m−1}=[0,1−r],
    C_i=[0,c_i−r] ∪ [c_i+r,1] for 0<i<m−1.

Each middle interval has c_i−r>0 and c_i+r<1 because adjacent centers are spaced 1/(m−1)>r. Endpoint batches use one full-dimensional mode each; every middle batch uses two such modes. These are realized by the preceding rectangles with positive widths.

Every t∈[0,1] is within 1/[2(m−1)] of at least one c_i. This is strictly less than r, so the corresponding batch excludes t (for an endpoint the relative gap is [0,r) or (1−r,1], with the proper closed allowed interval). Hence the joint set is empty. On the other hand c_i is excluded by its own batch, and its distance from any other center is ≥1/(m−1)>r, so it satisfies every other batch. Removing batch i leaves the actual law δ_{c_i} as a witness; removing any nonempty set of batches also leaves such a witness for one removed index. Thus all proper subfamilies are feasible. This proves there is no finite bound on minimal conflict size depending only on affine dimension and maximum number of convex modes per batch (already d=1, at most 2 modes). It does not contradict the convex Helly theorem, which applies only after fixing modes or to convex batches. It does not mean every computational instance requires exhaustive assignment enumeration.

Convexifying each middle batch's feasible set fills [0,1], since it contains 0 and 1. The remaining first/last intervals overlap, [r,1−r] is nonempty as r≤3/8. In particular t=1/2 satisfies the intersection of individual convex hulls despite true joint infeasibility. If instead each batch's tolerance body union is convexified before intersection with K, that relaxation contains the convex hull of its true feasible set: the linear residual of a convex mixture of feasible points lies in the convexified error union. So t=1/2 is admitted by that relaxation too. We do not assert the two relaxations are generally equal. Their false admissions must not be treated as physical or mathematical proof of joint feasibility.

## 5. Exact scalar interval implementation

For an affine shared-law segment X=[L,U] with each mode constraint reducing to an interval (possibly empty), a mode interval is computed by intersecting the scalar inequalities. For the explicit F=(t,1−t) with box widths u,v and calibrated vector y=(a,b),

    lower=max(0,a−u,1−b−v);
    upper=min(1,a+u,1−b+v).

The mode is feasible iff lower≤upper; equality is a genuine singleton. For integer replay we scale t and all quantities by a common positive Q; replace 1 by Q and use exact integers. Compute a group's union by sorting by left endpoint and merging when the next left endpoint is ≤ the current right endpoint. Intersect two such sorted disjoint closed-interval lists with two pointers: for intervals [l,h],[L,H] output their overlap [max(l,L),min(h,H)] if nonempty; advance the list whose current right endpoint is smaller (either one on equal endpoints). The exhausted interval cannot intersect any future interval of the other list except possibly a previously recorded endpoint, because the lists are strictly separated within each group. Merge the output again. Repeating across all batches produces exactly C, preserving gaps and singleton endpoints without enumerating all assignments.

For a fixed scalar assignment, all interval constraints intersect iff max of lower endpoints ≤ min of upper endpoints. If a mode is individually empty it is a one-constraint certificate; otherwise if max lower>min upper, the constraints achieving those extrema yield a two-constraint certificate. The two cannot be the same nonempty interval. This agrees with d=1 Helly. Independently, a sweep over all endpoints of the scalar inequalities tests each endpoint and one interior point between consecutive endpoints; membership of every interval is constant on each open cell, and closedness preserves endpoint membership adjacent to an accepted open cell. Both constructions can validate interval-list output. For affine target h=A+Bt with B≠0, apply the affine map to each interval and reorder endpoints for B<0; if B=0 and any feasible t exists, target is exactly the singleton {A}. This is exact on the affine target contract, not a replacement for the augmented moment receiver for a genuinely independent target.

With normalized sorted lists of lengths p,q, two-list intersection scans at most p+q current pairs (one pointer advances each time), plus output normalization if needed. The scalar method avoids explicit Cartesian assignments, while the general multidimensional union-of-convex-sets problem need not enjoy this representation. No general polynomial-time solver, or novelty relative to standard interval arithmetic and convex disjunctive feasibility, is claimed.

## 6. Reproduction and limits

The program uses integer scaled means with Q=60 for 223 synthetic fixtures and Q=4(m−1) for the 62 minimal-conflict constructions m=3,...,64. It computes the interval union/intersection, exhaustively enumerates mode assignments for the small cases (and minimal families through m=10), and independently sweeps all original inequality endpoints and midpoints using native box membership. It checks all assignment rejection certificates (one empty mode or two conflicting spans), closed endpoints and singletons, independent versus same-label mode coupling, nonempty-vs-empty hull relaxations, negative affine target images, and every one-batch removal in the large controls. Both the vertex/endpoint checks and the native membership tests use integers; no grid-only inference of continuous interval feasibility is made. The convex hull reported in random fixtures is the hull of each true batch feasible set, not necessarily the exact preimage of a convexified tolerance body. The minimal-conflict proof establishes false admission for both relaxations, independently of these finite tests.

There are no observational velocities, measured calibration states, fitted coefficients, physical distribution functions, or new physical writers in this output. A compact-to-galactic transfer remains unverified. This is a scoped general response/receiver result applicable if the problem's native physical assumptions establish the corresponding shared-law body and calibrated regimes. No external validation or novelty claim follows from the synthetic replay.

Save the program below as run630.js, execute with Node.js; --full emits original mode widths, all small assignment certificates, sweep cells, exact interval sets, target projections and removal witnesses for the large families. The compact JSON is the original summary.


```js
// Run 630: exact integer-coordinate intervals and rational midpoint sweep.
let seed=6302026,checks=0,assignments=0,sweepCells=0,nativeTests=0,removals=0,pairChecks=0,targetChecks=0,strictHull=0,hullFalse=0,disconnected=0,singletons=0,independentOnly=0,oneModeReject=0,largeGroups=0,largeAssignments=0,assignmentRejects=0,assignmentSingles=0,assignmentPairs=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(c,m){checks++;if(!c)throw Error(m)}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function merge(xs){let a=xs.filter(x=>x&&x[0]<=x[1]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]),r=[];for(let [l,h] of a){if(!r.length||l>r[r.length-1][1])r.push([l,h]);else r[r.length-1][1]=Math.max(r[r.length-1][1],h)}return r}
function intersect(a,b){let i=0,j=0,r=[];while(i<a.length&&j<b.length){let l=Math.max(a[i][0],b[j][0]),h=Math.min(a[i][1],b[j][1]);if(l<=h)r.push([l,h]);if(a[i][1]<b[j][1])i++;else j++}return merge(r)}
function mode(g,m,Q){let [a,b]=g.y,[u,v]=m,l=Math.max(0,a-u,Q-b-v),h=Math.min(Q,a+u,Q-b+v);return l<=h?[l,h]:null}
function group(g,Q){return merge(g.m.map(m=>mode(g,m,Q)))}
function joint(G,Q){return G.reduce((a,g)=>intersect(a,group(g,Q)),[[0,Q]])}
function inside(U,x2){return U.some(([a,b])=>2*a<=x2&&x2<=2*b)}
function nativeMode(g,m,Q,x2){nativeTests++;return x2>=0&&x2<=2*Q&&Math.abs(2*g.y[0]-x2)<=2*m[0]&&Math.abs(2*g.y[1]-(2*Q-x2))<=2*m[1]}
function native(G,Q,x2){return G.every(g=>g.m.some(m=>nativeMode(g,m,Q,x2)))}
function assignmentUnion(G,Q){let intervals=[],certs=[];function visit(i,l,h,w){if(i===G.length){assignments++;if(l<=h)intervals.push([l,h]);let witness=null;if(l>h){assignmentRejects++;let sets=G.map((g,k)=>mode(g,g.m[w[k]],Q));let a=sets.findIndex(x=>x===null);if(a>=0){witness=[a];assignmentSingles++;}else {let il=0,ih=0;for(let z=1;z<sets.length;z++){if(sets[z][0]>sets[il][0])il=z;if(sets[z][1]<sets[ih][1])ih=z}ok(sets[il][0]>sets[ih][1]&&il!==ih,'assignment conflict pair');witness=[il,ih];assignmentPairs++;}let W=witness.map(k=>({y:G[k].y,m:[G[k].m[w[k]]]}));ok(!joint(W,Q).length,'assignment witness replay');}certs.push([w.join(','),l,h,witness]);return}let g=G[i];for(let j=0;j<g.m.length;j++){let [u,v]=g.m[j],a=g.y[0],b=g.y[1];visit(i+1,Math.max(l,a-u,Q-b-v),Math.min(h,a+u,Q-b+v),[...w,j])}}visit(0,0,Q,[]);return {union:merge(intervals),certs}}
function sweep(G,Q){let cuts=[0,Q];for(let g of G)for(let [u,v] of g.m)cuts.push(g.y[0]-u,g.y[0]+u,Q-g.y[1]-v,Q-g.y[1]+v);cuts=[...new Set(cuts.filter(z=>0<=z&&z<=Q))].sort((a,b)=>a-b);let cells=[],raw=[];for(let i=0;i<cuts.length;i++){let a=cuts[i];let yes=native(G,Q,2*a);sweepCells++;cells.push([2*a,yes]);if(yes)raw.push([a,a]);if(i+1<cuts.length){let b=cuts[i+1],mid=native(G,Q,a+b);sweepCells++;cells.push([a+b,mid]);if(mid){ok(yes&&native(G,Q,2*b),'closed endpoints');raw.push([a,b])}}}return {union:merge(raw),cells}}
function relaxation(G,Q){return G.reduce((A,g)=>{let U=group(g,Q);return intersect(A,U.length?[[U[0][0],U[U.length-1][1]]]:[])},[[0,Q]])}
function commonLabel(G,Q){let raw=[];for(let j=0;j<Math.min(...G.map(g=>g.m.length));j++){let a=[[0,Q]];for(let g of G){let v=mode(g,g.m[j],Q);a=intersect(a,v?[v]:[])}raw.push(...a)}return merge(raw)}
function fromIntervals(Q,L){return {y:[0,0],m:L.map(([a,b])=>[b,Q-a])}}
function target(U,Q){return merge(U.map(([a,b])=>[3*Q-2*b,3*Q-2*a]))}
let Q=60,fixtures=[
{G:[fromIntervals(Q,[[0,20],[40,60]]),fromIntervals(Q,[[10,50]])],name:'disconnected sharp target'},
{G:[fromIntervals(Q,[[0,30]]),fromIntervals(Q,[[30,60]])],name:'singleton endpoint'},
{G:[fromIntervals(Q,[[0,20],[40,60]]),fromIntervals(Q,[[40,60],[0,20]])],name:'independent mode vs same mode'},
{G:[fromIntervals(Q,[[0,12]]),fromIntervals(Q,[[40,60]])],name:'one mode pair conflict'},
{G:[fromIntervals(Q,[[0,20],[40,60]]),fromIntervals(Q,[[25,35]])],name:'convex hull false admission'},
{G:[{y:[100,100],m:[[1,1]]}],name:'empty mode'},
{G:[{y:[0,60],m:[[0,0]]}],name:'degenerate singleton'}];
for(let i=0;i<216;i++){let G=[];for(let j=0;j<1+rnd(6);j++){let g={y:i%3===0?[0,0]:[rnd(81)-10,rnd(81)-10],m:[]};let m=1+rnd(3);for(let a=0;a<m;a++)g.m.push([1+rnd(70),1+rnd(70)]);G.push(g)}if(i%9===0)G=G.map(g=>({...g,m:[g.m[0]]}));fixtures.push({G,name:'generated '+i})}
let full=[];
for(let f of fixtures){let {G}=f,U=joint(G,Q),A=assignmentUnion(G,Q),S=sweep(G,Q),R=relaxation(G,Q),C=commonLabel(G,Q),T=target(U,Q);
ok(eq(U,A.union)&&eq(U,S.union),'three-way intersection');
for(let x2=0;x2<=2*Q;x2++){let yes=native(G,Q,x2);ok(inside(U,x2)===yes,'direct membership');ok(!yes||inside(R,x2),'valid outer hull');ok(!inside(C,x2)||yes,'common label subset');
let h2=6*Q-2*x2;ok(inside(T,h2)===yes,'negative affine target');targetChecks++;}
if(!eq(R,U))strictHull++;if(!U.length&&R.length)hullFalse++;if(U.length>1)disconnected++;if(U.some(([l,h])=>l===h))singletons++;if(U.length&&!C.length)independentOnly++;
if(G.every(g=>g.m.length===1)&&!U.length){oneModeReject++;let witness=false;for(let i=0;i<G.length;i++)for(let j=i;j<G.length;j++){let Z=joint([G[i],G[j]],Q);pairChecks++;if(!Z.length)witness=true}ok(witness,'line Helly pairs including singleton')}
full.push({...f,U,A,S,R,C,T});
}
ok(eq(full[0].U,[[10,20],[40,50]])&&eq(full[0].T,[[80,100],[140,160]]),'target control');
ok(eq(full[1].U,[[30,30]]),'singleton control');ok(full[2].U.length===2&&!full[2].C.length,'coupling control');ok(!full[4].U.length&&full[4].R.length,'relaxation control');
// Minimal infeasible families: all calibration boxes strictly positive widths.
let large=[];
for(let m=3;m<=64;m++){let q=4*(m-1),G=[];for(let i=0;i<m;i++){let c=4*i,L=i===0?[[3,q]]:i===m-1?[[0,q-3]]:[[0,c-3],[c+3,q]];G.push(fromIntervals(q,L))}
largeGroups+=m;ok(G.every(g=>g.m.every(v=>v.every(w=>w>0))),'full-dimensional boxes');let U=joint(G,q),S=sweep(G,q),R=relaxation(G,q);ok(!U.length&&!S.union.length,'empty joint');ok(inside(R,q),'midpoint relaxed');let witnesses=[];
for(let i=0;i<m;i++){let c=4*i,remaining=G.filter((_,j)=>j!==i);ok(!native([G[i]],q,2*c)&&native(remaining,q,2*c),'center exact witness');let F=joint(remaining,q);ok(inside(F,2*c),'minimality interval');removals++;witnesses.push({i,c,remaining:F});}
if(m<=10){let A=assignmentUnion(G,q);largeAssignments+=A.certs.length;ok(!A.union.length,'small exhaustive mode assignments')}
large.push({m,q,G,U,S,R,witnesses});
}
let compact={run:630,seed:6302026,fixtures:fixtures.length,largeFamilies:large.length,largeGroups,checks,assignments,sweepCells,nativeTests,removals,pairChecks,targetChecks,strictHull,hullFalse,disconnected,singletons,independentOnly,oneModeReject,largeAssignments,assignmentRejects,assignmentSingles,assignmentPairs,maxMinimalConflict:64,controls:full.slice(0,7).map(f=>({name:f.name,U:f.U,R:f.R,C:f.C,T:f.T}))};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full,large}:compact));

```

## Original compact result

```json
{"run":630,"seed":6302026,"fixtures":223,"largeFamilies":62,"largeGroups":2077,"checks":115670,"assignments":2218,"sweepCells":12187,"nativeTests":565406,"removals":2077,"pairChecks":140,"targetChecks":26983,"strictHull":17,"hullFalse":2,"disconnected":11,"singletons":3,"independentOnly":36,"oneModeReject":23,"largeAssignments":510,"assignmentRejects":1744,"assignmentSingles":737,"assignmentPairs":1007,"maxMinimalConflict":64,"controls":[{"name":"disconnected sharp target","U":[[10,20],[40,50]],"R":[[10,50]],"C":[[10,20]],"T":[[80,100],[140,160]]},{"name":"singleton endpoint","U":[[30,30]],"R":[[30,30]],"C":[[30,30]],"T":[[120,120]]},{"name":"independent mode vs same mode","U":[[0,20],[40,60]],"R":[[0,60]],"C":[],"T":[[60,100],[140,180]]},{"name":"one mode pair conflict","U":[],"R":[],"C":[],"T":[]},{"name":"convex hull false admission","U":[],"R":[[25,35]],"C":[],"T":[]},{"name":"empty mode","U":[],"R":[],"C":[],"T":[]},{"name":"degenerate singleton","U":[[0,0]],"R":[[0,0]],"C":[[0,0]],"T":[[180,180]]}]}
```
