# Run 624 — Shared-law aperture receiver with exact and noisy directions
December 30, 2026, 08:30 UTC scheduled research. Staged, not published. Extends Run 621's full-dimensional tolerance contract, not a new gravitational law. Reuses compact convex separation, gauge duality and finite moment geometry.

## Why this boundary
Run 621 treated joint error U as full-dimensional and proved sharp tolerance and target bounds for one shared radial law. In an actual receiver some combinations of channels might be specified exactly, while others have correlated errors. Merely inserting a singular covariance or a zero tolerance weight into the earlier norm formula is not enough. We derive the exact zero-noise gate, the correct residual tolerance, the possible failure of full-space multiplier attainment, and what finite grids can certify. We use no measured error covariance, no observed radial or velocity readings and no assumed physical field writer. Prior native SHGD/compact transfer gate remains closed.

## Contract
Let I be a nonempty compact interval of permitted states and μ a probability measure on I. F:I→R^d and H:I→R are continuous declared channels and target. Define K=conv F(I) and M=conv{(F(s),H(s)):s∈I}; finite-dimensional convex hulls of compact sets are compact. All barycentric pairs from μ are exactly M, by separation and finite convex combinations. Write y for the measured vector, U for a nonempty symmetric compact convex unit uncertainty set with linear span L and 0 in its relative interior in L, possibly L={0}. No errors in L-perpendicular directions are admitted. Let P be orthogonal projection onto L⊥, Q=Id−P. λ≥0 is a tolerance scale; a candidate law is feasible iff y−Eμ F∈λU. Symmetry permits either difference sign. Use support h_C(a)=max_{x∈C} a·x. The relative gauge γ_U(v)=inf{t≥0:v∈tU} is finite and continuous on L (and 0 at the origin), infinite outside L. For L={0}, only v=0 is allowed.

## 1. Exact projection and relative fibre
A necessary condition for every finite λ is Py∈PK, because P U={0}. Conversely if Py∈PK, the fibre K_z={x∈K:Px=z=Py} is nonempty and compact. Every difference y−x in this fibre is in L, so when L nonzero the relative gauge is finite. Compactness yields an attained minimum
    λ*=min_{x∈K_z} γ_U(y−x).
Every λ≥λ* is feasible, none below; if Py∉PK define λ*=∞. If L={0}, exactly y∈K gives λ*=0; otherwise ∞. This separates a failure of the noiseless quotient from a finite tolerance shortfall.

Within L apply ordinary compact support separation to QK_z+λU. Thus
    λ*=max_{a∈L, h_U(a)≤1} [a·y−h_{K_z}(a)]
for nonempty fibre. The feasible set of directions is compact because U contains a relative ball about 0; h_U grows at least linearly in ||a|| on L. For L={0}, sole direction 0 makes the maximum 0 when feasible. For any λ below λ*, separation yields a direction in L with positive violation and positive h_U (unless L={0}, there is no positive threshold), and scaling to h_U=1 gives a dual value greater than λ. Every feasible x bounds all dual values above by λ*, and a=0 gives lower bound zero. Hence equality.

## 2. Full support test and possibly unbounded polar
For every finite λ,
    y∈K+λU iff a·y≤h_K(a)+λh_U(a) for every a∈R^d.
This is closed convex separation; h_{K+λU}=h_K+λh_U. All directions with h_U=0 are exactly L⊥ (or all directions when U={0}). If Py∉PK there is some such separating direction with a·y−h_K(a)>0; scale it arbitrarily, so the full dual is ∞. Otherwise any separating direction at λ<λ* must have h_U>0 and can be normalized. It follows in all cases that
    λ*=sup_{a:h_U(a)≤1} [a·y−h_K(a)]
with extended value ∞ when exact projection violates. If λ*=0, a=0 attains the supremum. Unlike the reduced dual, the full polar is generally unbounded and a finite positive optimum need not have an optimizer.

Explicit continuous counterexample: I=[0,1], F(s)=(s,s²), U=[−1,1]×{0}, y=(1,0). Exact E s²=0 forces δ_0, hence λ*=1. The reduced fibre is {(0,0)} and a=(1,0) in the reduced support problem attains 1. In the full problem a=(a_x,b), |a_x|≤1, the objective is a_x−max_{0≤s≤1}(a_x s+b s²). Since s=0 allowed, the maximum is nonnegative. To reach 1 would require a_x=1 and support zero. For every finite b, sufficiently small s>0 makes s+b s²>0, contradiction. For b=−n, a_x=1 and integer n≥1, maximum 1/(4n) at s=1/(2n), giving 1−1/(4n)→1. This is a proof of nonattainment, not a finite optimization failure.

## 3. When a full multiplier exists
For a∈L and z∈PK let φ_a(z)=max{a·x:x∈K,Px=z}. It is finite and concave because the graph's upper boundary is that of the linear image of the compact convex K. It is upper semicontinuous by compactness. Suppose p in the affine-direction space of PK is a finite supergradient at z=Py:
    φ_a(z')≤φ_a(z)+p·(z'−z) for all z'∈PK.
Then b=−p∈L⊥ gives h_K(a+b)=φ_a(z)+b·z, so
    (a+b)·y−h_K(a+b)=a·y−φ_a(z).
Since h_U(a+b)=h_U(a), any reduced dual maximizing a with such supergradient supplies a full optimizer. Conversely equality requires that same support inequality: decompose a_full=a+b, Q a_full=a, P a_full=b. The full objective is at most a·y−φ_a(z), which is at most λ*. If full attains λ*, both inequalities are equalities, so a is a reduced maximizer and −b is a supergradient. (A component of b normal to aff PK is immaterial.) Thus full attainment iff at least one reduced maximizer has a finite supergradient in this exact quotient. For z in relative interior of PK this exists for every such finite concave φ_a: a supporting hyperplane to the closed hypograph, relative to the affine hull and vertical direction, must have a positive vertical support coefficient at interior z (otherwise it supports the projected domain at an interior point); normalize to obtain the supergradient. On a boundary it may or may not exist; the parabola above has φ_1(z)=√z at z=0, no finite supergradient. No bound on the size or numerical conditioning of multipliers follows.

## 4. Sharp target even with degenerate noise
Fix λ finite and feasible. The possible target extrema are attained because
    D=M+(λU×{0})
is compact convex and the fibre at y is nonempty. Let H_max=max{t:(y,t)∈D}. For each a the expression
    B(a)=max_s[H(s)−a·F(s)]+a·y+λh_U(a)
bounds all feasible E H above. Conversely for any ε>0 strongly separate (y,H_max+ε) from D by a functional (r,c). Comparing with (y,H_max)∈D forces c>0, because the only difference is vertical. Divide by c and put a=−r/c; get B(a)<H_max+ε. This proves
    H_max=inf_a B(a).
H_min=−max for target −H. If infeasible, no target is defined. An equivalent reduced target problem uses only the fibre M_z={(x,t)∈M:Px=Py}, and adds λU within L before applying the same proof with a∈L. In particular, if y in relative interior of the projected reduced feasible measurement set (within its affine hull), the finite concave upper target boundary has a supergradient and the reduced dual attains its value. The full dual has attainment at relative interior of the full projected set for the same reason, but that condition can fail. This proof does not assume strict feasibility or positive definite covariance.

Target nonattainment example: F=(s,s²), H=s, y=(0,0), U horizontal unit interval, λ=1. Exact second moment forces s=0, H_max=0. The bound B(a)=max_s[(1−a_x)s−a_z s²]+|a_x| is positive for every finite a: if a_x≠0 the first term is ≥0 and |a_x|>0, if a_x=0 sufficiently small s makes the first term positive. Taking a=(0,n) gives 1/(4n)→0. In contrast the exact-fibre reduced bound is attained at a=0. The examples are synthetic and do not describe a physical aperture.

## 5. Certified outer grid, with exact-direction caution
For finite meshes G_j⊂I with covering radius δ_j→0, let π_j send a state to a nearest grid node, with deterministic tie convention. Let B be the closed unit ball in any fixed norm. Let ω_F,j bound ||F(s)−F(π_j(s))|| uniformly, and ω_H,j bound |H(s)−H(π_j(s))|. Continuity on compact I gives both→0. Pushing any true law onto the grid changes its reading by at most ω_F,j (convexity of norm) and target by at most ω_H,j.

Define outer grid feasible set by
    y−Eν F ∈ λU+ω_F,j B,    ν a probability on G_j.
This widening is a certificate for discretization error, not a revision to the measurement contract. Any feasible native law becomes outer-grid feasible; if no outer-grid law exists, native feasibility is impossible. If a native law exists,
    max_native H ≤ max_outer_grid H+ω_H,j,
    min_native H ≥ min_outer_grid H−ω_H,j.
If the exact unrelaxed grid is feasible, its extrema provide inner bounds in the reverse direction, since grid laws are native laws. There is no guarantee of such inner law.

Convergence for fixed λ: any sequence of outer-grid laws has reading/target pairs in compact M. On a convergent subsequence, residuals in λU+ω_F,j B converge to λU, which is closed. Limits are feasible native pairs. If native infeasible then infinitely many outer feasible grids would contradict this; all sufficiently fine outer grids reject. If native feasible, pushforward of extrema yields the opposite limit bounds, hence outer maxima and minima converge to exact extrema (no nested-grid requirement). Thus certified bounds converge even at a noiseless boundary.

For minimum tolerance on the outer grid allow varying λ with the same additive ω_F,j B; denote optimal λ_j or ∞ if no solution. When λ* finite, the pushed optimum implies λ_j≤λ*, so any subsequence attaining a smaller limiting value yields a convergent reading x∈K and residual in limiting λU, contradicting minimality. Hence λ_j→λ*, even without monotonicity. Attainment on each nonempty finite optimum follows compactness with a bounded λ minimizing sequence. If Py∉PK, a fixed separating gap in the exact projection cannot be repaired by a shrinking full ball for any λ, so sufficiently fine outer grids are infeasible even when λ free. The statement also covers U={0}. It does not say exact grid minima converge.

## 6. Exact grid failure and explicit variance gap
Take s∈[0,1], F=(s,s²,s³), U={(0,0,t):|t|≤1}, y=(1/3,1/9,0), λ=1. Exact first two moments imply Var(s)=0, hence μ=δ_{1/3}; third reading 1/27 within tolerance. No finite dyadic grid contains 1/3, so unrelaxed feasibility fails on every such grid.

More generally, for any finite grid with adjacent nodes l<m<u, the polynomial (s−l)(s−u) is nonnegative at every grid node. With exact grid mean m,
    E s² ≥ (l+u)m−lu = m²+(m−l)(u−m).
The adjacent two-node distribution with masses (u−m)/(u−l) and (m−l)/(u−l) attains the bound. If m is itself a grid node, δ_m gives minimum m². Thus the grid creates a precise strictly positive variance gap absent in the continuum; it shrinks with mesh size. For dyadic grids and m=1/3, the exact adjacent mixture restores the mean but requires the stated extra second-moment allowance. For H=s⁴ its target error is at most 4/N on spacing 1/N by the derivative bound. This example deliberately uses exact projected constraints; a noisy second moment with a sufficient allowance changes the contract.

For the earlier spherical aperture kernels F_i(S)=(S−h)^(−s_i), S∈[A,B], h<A and s_i>0, coordinate moduli satisfy ω_i≤s_i(A−h)^(−s_i−1)δ. A joint norm modulus can be obtained by taking the selected norm of these nonnegative component bounds for an absolute monotone norm (e.g. Euclidean or weighted max), or by summing ω_i||e_i|| for any norm. This is an approximation certificate only. It does not establish the native physical relation, covariance, baryonic mass, compact-to-galactic transfer, or a held-out prediction. No holdout opened.

## 7. Exact replay and independent comparator
Synthetic finite-support fixtures have F=(x,z), H=h, with only the horizontal reading noisy and z exact. The exact slice of the probability simplex at E z=z_y has extreme laws with at most two support points: if more than the rank of (1,z) are positive, a nonzero kernel perturbation allows both signs without leaving the constraint. Enumerating its singletons and two-node laws gives min/max x. Relative tolerance equals distance from y_x to the resulting interval divided by horizontal radius w. This is compared to full support dual optimization in the (a_x,a_z) plane with |a_x|≤1/w. For finite support, the full dual objective is piecewise affine over lines where two support pieces tie. Add axes and polar boundaries; on each closed cell the objective is linear and the cell lies in a quadrant (no lineality). A finite optimum of a linear objective on such a nonempty polyhedron is attained at a vertex (standard finite linear programming). Thus intersections of all tie lines with each other and the axes/bounds suffice; duplicates allowed. The full finite-support optimum is bounded when exact fibre is nonempty. This vertex procedure is not a certificate of finite attainment for the continuous example.

For target extrema the finite feasible probability polyhedron also has horizontal bounds. When neither bound active an extreme law has at most two support points; when active at most three. Enumerate exact slice laws within the interval and all three-point solutions at either x-bound, deleting inadmissible negative masses. The fixtures have at least z=0 and z=4; a two-atom boundary law with both z equal and distinct x can also appear in an independent three-column set with one zero weight. If both x,z equal, a singleton with extremal h suffices. Thus the enumeration represents the extrema for these fixtures. Separately minimize the dual bound with h or −h by all tie-line/axis intersections; standard polyhedral linear programming gives an attained finite optimum for feasible finite-support problems. Both paths use exact rational arithmetic but distinct feasible spaces. Explicit invalid exact readings get zero-noise separating directions; below-threshold trials are recorded rather than forcibly fitted. The analytic continuous sequence and adjacent-grid gap are checked exactly; the proofs, not finite numerical evidence, establish the limiting conclusions.

Results: 2693 assertions, 72 rational fixtures, 16 exact-projection rejections, 56 tolerance primal-dual agreements, 364 slice vertices including duplicates, 141 tolerance contracts (112 feasible target contracts), 224 target primal-dual agreements, 815 admissible primal vertices with duplicates, 22449 dual candidate evaluations, 8 dyadic fixtures, 20 limiting sequence points. Full 133472 ASCII bytes including LF. All synthetic; no observed covariance or physical validation.

## Runnable verification
```js
// Run 624, Node.js. Exact rational finite support primal/dual replay.
const full=process.argv.includes("--full"),records=[],counts={assertions:0,fixtures:0,exactProjectionRejects:0,toleranceDual:0,sliceAtoms:0,toleranceContracts:0,targetContracts:0,targetDual:0,primalVertices:0,dualCandidates:0,gridFixtures:0,analyticPoints:0};
function ok(c,msg){counts.assertions++;if(!c)throw Error(msg)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero divisor");if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(o){o=q(o);return new Q(this.a*o.b+o.a*this.b,this.b*o.b)}neg(){return new Q(-this.a,this.b)}sub(o){return this.add(q(o).neg())}mul(o){o=q(o);return new Q(this.a*o.a,this.b*o.b)}div(o){o=q(o);return new Q(this.a*o.b,this.b*o.a)}cmp(o){o=q(o);let z=this.a*o.b-o.a*this.b;return z<0n?-1:z>0n?1:0}abs(){return this.cmp(0)<0?this.neg():this}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
function q(x){return x instanceof Q?x:new Q(x)}
const sum=v=>v.reduce((a,b)=>a.add(b),q(0)),min=v=>v.reduce((a,b)=>a.cmp(b)<=0?a:b),max=v=>v.reduce((a,b)=>a.cmp(b)>=0?a:b);
function cmb(n,k){let out=[];function rec(s,v){if(v.length===k){out.push(v);return}for(let i=s;i<=n-k+v.length;i++)rec(i+1,[...v,i])}rec(0,[]);return out}
function sol(M,b){let n=b.length,A=M.map((r,i)=>[...r.map(q),q(b[i])]);for(let j=0;j<n;j++){let k=A.findIndex((r,i)=>i>=j&&r[j].cmp(0)!==0);if(k<0)return null;[A[j],A[k]]=[A[k],A[j]];let s=A[j][j];A[j]=A[j].map(x=>x.div(s));for(let i=0;i<n;i++)if(i!==j){let s=A[i][j];A[i]=A[i].map((x,l)=>x.sub(s.mul(A[j][l])))}}return A.map(r=>r[n])}
function evalw(P,ij,p,k){return sum(ij.map((j,i)=>p[i].mul(P[j][k])))}
function slice(P,z){let out=[];for(let i=0;i<P.length;i++)if(P[i][1].cmp(z)===0)out.push({ids:[i],p:[q(1)],x:P[i][0],h:P[i][2]});
for(let ij of cmb(P.length,2)){let a=P[ij[0]][1],b=P[ij[1]][1];if(a.cmp(b)===0)continue;let p=[b.sub(z).div(b.sub(a)),z.sub(a).div(b.sub(a))];if(p.some(w=>w.cmp(0)<0))continue;out.push({ids:ij,p,x:evalw(P,ij,p,0),h:evalw(P,ij,p,2)})}return out}
function targetPrimal(P,z,lo,hi,S){let out=S.filter(v=>v.x.cmp(lo)>=0&&v.x.cmp(hi)<=0);
for(let x of [lo,hi])for(let ij of cmb(P.length,3)){let p=sol([ij.map(()=>1),ij.map(i=>P[i][1]),ij.map(i=>P[i][0])],[1,z,x]);if(!p||p.some(w=>w.cmp(0)<0))continue;out.push({ids:ij,p,x,h:evalw(P,ij,p,2)})}return out}
function lines(P,sgn){return cmb(P.length,2).map(([i,j])=>[P[i][0].sub(P[j][0]),P[i][1].sub(P[j][1]),P[i][2].sub(P[j][2]).mul(sgn)]).filter(([a,b])=>a.cmp(0)!==0||b.cmp(0)!==0)}
function intersections(L){let out=[];for(let [i,j] of cmb(L.length,2)){let a=L[i],b=L[j],p=sol([a.slice(0,2),b.slice(0,2)],[a[2],b[2]]);if(p)out.push(p)}return out}
function dualTol(P,y,z,w){let b=q(1).div(w),pts=intersections([...lines(P,0),[1,0,b],[1,0,b.neg()],[0,1,0],[1,0,0]]);
let cand=pts.filter(([a])=>a.abs().cmp(b)<=0).map(([a,c])=>({a,c,v:a.mul(y).add(c.mul(z)).sub(max(P.map(([x,s])=>a.mul(x).add(c.mul(s)))))}));counts.dualCandidates+=cand.length;return cand.reduce((v,t)=>t.v.cmp(v.v)>0?t:v)}
function dualTarget(P,y,z,e,sign){let pts=intersections([...lines(P,sign),[1,0,0],[0,1,0]]);let cand=pts.map(([a,c])=>({a,c,v:max(P.map(([x,s,h])=>h.mul(sign).sub(a.mul(x)).sub(c.mul(s)))).add(a.mul(y)).add(c.mul(z)).add(a.abs().mul(e))}));counts.dualCandidates+=cand.length;return cand.reduce((v,t)=>t.v.cmp(v.v)<0?t:v)}
let seed=624;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let t=0;t<72;t++){
 let n=4+rnd(3),P=Array.from({length:n},(_,i)=>[q(rnd(15)-7),q(i===0?0:i===1?4:rnd(5)),q(rnd(19)-9)]),w=new Q(1+rnd(5),1+rnd(3)),z=t%9===0?q(5):t%8===0?q(-1):new Q(rnd(9),2),y=new Q(rnd(25)-12,2);
 let S=slice(P,z);counts.fixtures++;counts.sliceAtoms+=S.length;
 if(!S.length){ok(z.cmp(0)<0||z.cmp(4)>0,"exact projection rejection");let a=z.cmp(0)<0?q(-1):q(1),v=a.mul(z).sub(max(P.map(p=>a.mul(p[1]))));ok(v.cmp(0)>0,"zero-noise separator");counts.exactProjectionRejects++;if(full)records.push({kind:"projection_reject",t,P,y,z,w,zeroNoiseSeparator:a,gap:v});continue}
 let l=min(S.map(v=>v.x)),u=max(S.map(v=>v.x)),lam=max([q(0),l.sub(y),y.sub(u)]).div(w),dt=dualTol(P,y,z,w);ok(dt.v.cmp(lam)===0,"slice and full tolerance dual");counts.toleranceDual++;
 for(let L of [lam,lam.add(new Q(1,2)),lam.sub(new Q(1,2))].filter(x=>x.cmp(0)>=0)){
 let e=L.mul(w),lo=y.sub(e),hi=y.add(e),pr=targetPrimal(P,z,lo,hi,S);let feasible=L.cmp(lam)>=0;ok((pr.length>0)===feasible,"target vertices and slice feasibility");counts.toleranceContracts++;
 if(!feasible){if(full)records.push({kind:"below_threshold",t,P,y,z,w,l,u,lam,L,dt});continue}
 let low=min(pr.map(v=>v.h)),high=max(pr.map(v=>v.h)),dl=dualTarget(P,y,z,e,-1),du=dualTarget(P,y,z,e,1);ok(dl.v.neg().cmp(low)===0,"min primal dual");ok(du.v.cmp(high)===0,"max primal dual");counts.targetDual+=2;counts.targetContracts++;counts.primalVertices+=pr.length;
 for(let v of pr){ok(sum(v.p).cmp(1)===0&&evalw(P,v.ids,v.p,1).cmp(z)===0,"vertex exact");ok(v.x.cmp(lo)>=0&&v.x.cmp(hi)<=0&&v.p.every(p=>p.cmp(0)>=0),"vertex admissible")}
 if(full)records.push({kind:"target",t,P,y,z,w,slice:S,l,u,lam,L,dt,pr,low,high,dl,du});
 }
}
// Continuous boundary nonattainment, explicit finite dual sequence.
for(let n=1;n<=20;n++){let s=new Q(1,2*n),h=s.sub(s.mul(s).mul(n));ok(h.cmp(new Q(1,4*n))===0,"critical max");ok(h.cmp(0)>0,"positive support");let v=q(1).sub(h);ok(v.cmp(1)<0,"tolerance dual approach");if(full)records.push({kind:"continuous_dual_sequence",n,s,h,toleranceDual:v,targetDual:h});counts.analyticPoints++}
// Dyadic grid: exact mean m=1/3, minimum second moment via adjacent nodes.
for(let j=1;j<=8;j++){let N=2**j,m=new Q(1,3),l=new Q(Math.floor(N/3),N),u=l.add(new Q(1,N)),a=u.sub(m).div(u.sub(l)),b=m.sub(l).div(u.sub(l)),second=a.mul(l.mul(l)).add(b.mul(u.mul(u))),gap=m.sub(l).mul(u.sub(m));ok(a.add(b).cmp(1)===0&&a.mul(l).add(b.mul(u)).cmp(m)===0,"exact mean");ok(gap.cmp(0)>0&&second.sub(m.mul(m)).cmp(gap)===0,"gap");
 for(let i=0;i<=N;i++){let s=new Q(i,N);ok(s.sub(l).mul(s.sub(u)).cmp(0)>=0,"adjacent atom inequality")}
 let third=a.mul(l.mul(l).mul(l)).add(b.mul(u.mul(u).mul(u))),fourth=a.mul(l.mul(l).mul(l).mul(l)).add(b.mul(u.mul(u).mul(u).mul(u)));
 ok(third.sub(new Q(1,27)).abs().cmp(1)<=0,"third tolerated");ok(fourth.sub(new Q(1,81)).abs().cmp(new Q(4,N))<=0,"target relaxation bound");counts.gridFixtures++;
 if(full)records.push({kind:"dyadic_grid",N,m,l,u,a,b,second,gap,third,fourth,exactFeasible:false,relaxedFeasible:true});
}
console.log(JSON.stringify(full?{run:624,counts,records}:{run:624,counts}));
```

## Original compact output
```json
{"run":624,"counts":{"assertions":2693,"fixtures":72,"exactProjectionRejects":16,"toleranceDual":56,"sliceAtoms":364,"toleranceContracts":141,"targetContracts":112,"targetDual":224,"primalVertices":815,"dualCandidates":22449,"gridFixtures":8,"analyticPoints":20}}
```

## Handbook linkage
Edition 11.7 adds seven equations (five structural, two standard), 1,150 cumulative (759 structural, 391 standard), retains all 1,143 earlier cards and registry prefix. Markers @@R624_PROOF@@, @@R624_PROGRAM@@, @@R624_RESULT@@, @@R624_FULL@@, @@EDITION116@@. Public cutoff 602 until daily read-first additive release.
