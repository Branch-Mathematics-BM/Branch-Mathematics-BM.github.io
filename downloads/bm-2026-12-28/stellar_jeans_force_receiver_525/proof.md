# Run 525 — When projected stellar velocities determine a gravitational force
Date: 2026-12-28 07:00 UTC. Priority 01A, 04, 05, 06 and 08. Public-safe synthetic mathematical derivation and runnable replay; not a fit, observational discovery, or endorsement of a particular gravity law.

## Why this boundary matters
A line-of-sight velocity dispersion is not an independent measurement of radial acceleration without a dynamical model. A receiver can mistake changed velocity anisotropy for changed gravity, even with exact data, unless the measured combinations preserve the required force output. We derive a precisely solvable ordinary stellar-dynamics example from its native laws, prove that distinct admissible worlds exist as steady nonnegative distribution functions, and determine which additional measurements remove ambiguity. This is an independent force receiver, not an SHGD writer or a claim of evidence for a halo response. No target kinematics, holdout velocities, named survey targets, or fitted source arrays were accessed.

## Sources and scope
Frozen Branch Mathematics V1, https://branch-mathematics-bm.github.io/branch-mathematics.html (canonical foundation SHA-1 595ef7739f513d3dc944f733aca4e80327222636), supplies the receiver/export requirement: same receipt must imply same required output. The standard dynamical baseline is the steady spherical Jeans equation and projection kernels, in Michele Cappellari (2015), https://arxiv.org/html/1504.05533v3 section 2. Compare Wolf et al. (2010), https://arxiv.org/abs/0908.2995v6, DOI 10.1111/j.1365-2966.2010.16753.x, for the related anisotropy-insensitive mass estimator around the deprojected half-light radius. Our special scale-free result is not the general half-light estimator and not a novelty claim against standard Jeans methods. GURF response fibres and Passport admissibility can organize the derived task. No SHGD input is necessary for the kinematic inversion; no physical completion of SHGD is assumed.

Assume a steady collisionless, nonrotating, spherically symmetric tracer in a prescribed logarithmic potential Φ(r)=C ln(r/r0), C=v_c²>0. Tracer density ν(r)=ν0(r/r0)^(-γ), γ>1; r>0; ν0,r0>0. The tracer need not source its own potential. Define s=σ_r², t=σ_θ²=σ_φ², β=1−t/s, constant β<1. Require γ>2β and the outer boundary r^(2β)νs→0 as r→∞. All second moments here are velocity squared in physical units, proper motions converted using a known distance. R>0 projected radius. No streaming, rotation, triaxiality, external tide, velocity-dependent force, population-dependent selection, uncertain distance, or measurement noise is built into the model. The ideal tracer has infinite extent and cannot have a finite total number over (0,∞): inner and outer integrability would require γ<3 and γ>3 respectively. It is an exact local idealization, not a complete galaxy.

## 1. Native dynamical proof
The steady collisionless velocity-moment equation gives

    (νs)' + 2β νs/r = −ν C/r.

Multiply by r^(2β) and integrate from r to infinity. Because γ>2β, the integral converges, and the imposed boundary removes the homogeneous term. Then

    νs r^(2β) = ∫_r^∞ ν(u) C u^(2β−1) du,
    s=C/(γ−2β), t=(1−β)s.

The solution is unique for the declared outer condition. Without it, the homogeneous term adds an arbitrary multiple of r^(γ−2β) to s. We do not use unphysical negative second moments or β=1 (a singular radial-orbit limit).

Positive phase-space realizability, not merely Jeans consistency: specific energy E=(v_r²+v_t²)/2+Φ(r) and angular momentum magnitude J=r v_t are integrals along trajectories in this time-independent central potential. The nonnegative local equilibrium
    f(E,J)=A J^(−2β) exp[−(γ−2β)E/C], A>0,
is a stationary collisionless distribution (almost everywhere; possible integrable singularity at J=0). Substitution yields r^(−γ) times v_t^(−2β) exp[−(v_r²+v_t²)/(2s)]. In velocity coordinates dv_r v_t dv_t dφ, the tangential integral is finite exactly when β<1, and the Gaussian factor needs s>0. The radial marginal is Gaussian with variance s. Set y=v_t²/(2s); its density is proportional to y^(−β)e^(−y). Integration by parts yields E[y]=1−β. Uniform tangential angle gives each tangential variance t=(1−β)s. Scaling A matches any ν0>0. Thus each interior point of the parameter domain is realized by an actual nonnegative phase-space density with finite local second moments; no global finite mass or stability claim.

Newtonian spherical interpretation only: C/r is inward acceleration and M(<r)=Cr/G_N. Its associated total gravitating density C/(4πG_N r²)>0 if interpreting Φ through Newtonian Poisson. The model is not globally finite-mass and its singular centre excluded. In alternative gravity, inferred acceleration still does not identify the source mass without an additional field law.

## 2. Exact projected moments
At projected radius R, write r²=R²+z². Spherical covariance has variance s in radial direction and t in each orthogonal direction. At fixed z, the LOS variance is s(1−R²/r²)+tR²/r²; sky-radial variance sR²/r²+t(1−R²/r²); sky-tangential variance t. Cross-terms do not enter these variances; LOS/sky-radial covariance is odd in z and integrates out under symmetric weighting.

Let ⟨⋅⟩ denote the ν-weighted average over z∈ℝ. With z=R tan θ, line integrals are proportional to cos^(γ−2)θ dθ on (−π/2,π/2). The ratio ⟨R²/r²⟩=I_γ/I_(γ−2), where I_k=∫_0^(π/2)cos^k θ dθ. Integration by parts using cos^(γ−1)θ sinθ, whose boundary vanishes for γ>1, gives I_γ=(γ−1)I_(γ−2)/γ. Therefore, denoting projected LOS by L, sky radial by P and sky tangential by Q,

    L=s−(γ−1)b/γ,
    P=s−b/γ,
    Q=s−b,
    b=βs,  C=γs−2b.

All are independent of R in this exact scale-free model. The linear native cone in (s,b) is s>0, s−b>0, γs−2b>0. It is open and nonempty. This strict cone is precisely the physically admissible set for the stipulated local equilibrium. It is not enough for positive L,P,Q individually.

## 3. One-channel force range, exact and sharp
For fixed L>0,
    C/L = F(β)=(γ−2β)/(1−(γ−1)β/γ),
    β∈(−∞, B), B=min(1,γ/2).
The denominator is positive: it is a convex combination of 1 and 1−β with positive weights. Differentiation gives F'(β)=(γ−3)/(1−(γ−1)β/γ)². Consequently γ=3 gives C=3L exactly and all other γ have a strict continuum of possible C. Every value in the range has an explicit positive DF from §1 with s=L/[1−(γ−1)β/γ], so the ambiguity is physical within the idealization, not only algebraic.

Endpoint limits:
    A=lim_(β→−∞) F(β)=2γ/(γ−1),
    Z=lim_(β↑B) F(β)=0 for 1<γ≤2, γ(γ−2) for γ≥2.
Thus for γ≠3, C/L lies strictly between min(A,Z) and max(A,Z); neither endpoint is attained. For γ=3 singleton 3 attained for every allowed β. Fixed γ>1 gives a finite upper bound, but the lower can approach zero when γ≤2. Do not treat the endpoint as an allowed DF. If a separately justified closed anisotropy interval [βlo,βhi] is wholly inside the domain, use the min/max of its endpoint images; continuity/strict monotonicity ensures the bound is attained and sharp. If endpoints are open, carry their endpoint flags (constant γ=3 is still attained on any nonempty permitted interval).

Single-channel exact force identification can alternatively be seen by asking whether the target row (γ,−2) is proportional to a measurement row. Since the cone is open, any nonzero invisible increment can be made small enough to stay admissible. LOS alone suffices iff γ=3; tangential sky Q alone suffices iff γ=2 (C=2Q); sky radial P alone never suffices for γ>1. This proof is a direct receiver criterion, not a new dynamical law. The Wolf estimator has related slope-three reasoning around a finite galaxy's special radius, not the infinite model globally.

## 4. Two- and three-channel construction
Rows are (1,−k_i), k=( (γ−1)/γ, 1/γ, 1). Two channels u_i,u_j with k_i≠k_j give b=(u_i−u_j)/(k_j−k_i), s=u_i+k_i b. Therefore L+Q and P+Q always invert (γ>1). L+P fails exactly at γ=2: L=P for all laws; unequal readings are inconsistent and equal positive readings leave a continuum. No claim of exact recovery where determinant is small in noisy data.

Special explicit formulas:
    from L,Q: s=γ L−(γ−1)Q,
               b=γ(L−Q), C=γ[(γ−2)L+(3−γ)Q].
    from P,Q: s=(γP−Q)/(γ−1),
               b=γ(P−Q)/(γ−1), C=γ[(γ−2)P+Q]/(γ−1).
    from L,P when γ≠2: b=γ(P−L)/(γ−2), s=P+b/γ,
                         C=γP−b.
The reconstructed b/s is β only when s>0. Admission requires s>0,Q=s−b>0,C>0, all strict, equivalently the cone from §2. In particular, for L,Q>0, writing q=Q/L, s>0 gives q<γ/(γ−1). C>0 becomes (γ−2)+(3−γ)q>0. If 1<γ<2 this adds q>(2−γ)/(3−γ). If 2≤γ≤3 it is automatic for q>0. For γ>3 the C bound q<(γ−2)/(γ−3) is weaker than q<γ/(γ−1). Hence the exact sharp positive-pair gate is
    max(0,(2−γ)/(3−γ)) < q < γ/(γ−1) for 1<γ<2,
    0 < q < γ/(γ−1) for γ≥2.
The first lower bound equals (2−γ)/(3−γ). These intervals are sufficient by the positive DF construction and necessary by the cone inequalities.

Three channels must satisfy
    P−(γ−1)L+(γ−2)Q=0
and the same strict L,Q admission gate. Necessity is direct linear elimination; sufficiency follows by constructing (s,b) from L,Q, checking P and the admissible DF. Precision-aware applications need propagated uncertainties and a joint error model rather than exact equality. Total trace provides a useful independent algebraic check:
    L+P+Q=(3−2β)s, C=L+P+Q+(γ−3)s.
For γ=3, all three sum to C, and the redundancy equation forces L=C/3.

## 5. Worked human example and negative tests
Take γ=4, L=100 (km/s)^2. For β=0, s=100, Q=100 and C=400. For β=1/2, s=160, Q=80 and C=480. The two positive equilibrium DFs give exactly the same full projected LOS dispersion profile at every R, but different acceleration C/r. The 20% force difference is not a data-fit result. The allowed open interval C/L=(8/3,8) contains both. Adding a known-distance measured Q=80 selects C=480, β=1/2; it predicts P=3L−2Q=140. Positive Q=150 instead fails q<4/3 and cannot be a lawful completion. Even the positive triple L=100,P=140,Q=90 fails the joint equation, despite two valid L,Q readings. With γ=2,L=P, no repeated LOS or sky-radial measurement can remove the anisotropy ambiguity in this exact idealization; Q gives C=2Q. With γ=3, L alone gives C independently of β, but β remains unobserved unless another channel is supplied.

## 6. Implementation and verification
The replay uses reduced exact rational arithmetic (BigInt) for 28 slopes γ=5/4,...,8, allowed β on eighth increments in [-4,7/8], and five positive radial second moments. It independently solves channel pairs generically and compares explicit inverses, all rank exceptions, strict cone admission, endpoint monotonicity and exact endpoint convergence. An independent grid of positive L,P,Q values checks the triple constraint against forward reconstruction from the other pair P,Q, including compatible but physically inadmissible cases. The numeric oracle integrates directly along z/R=exp(u) with density weight, using local rotated covariance rather than reusing the projected kernel formula. A separate velocity-moment quadrature integrates the Gaussian radial distribution and tangential density in log y, including high radial anisotropy. These finite tests corroborate the derivations; they do not prove a universal theorem by enumeration. Full ledger contains each model, each positive pair/triple, quadrature and endpoint witness. Built-in Node.js only, no data fetch, no third-party dependencies. Commands: node replay.js; node replay.js --full. Compact and full output deterministic in the tested runtime. Results are synthetic; no astrophysical target scoring.

## 7. What survives for the unified framework
Use standard stellar dynamics first. BM organizes independent measurements as Branches, a joint Tree as the positive equilibrium cone, and the requested force as receiver. A Root that exports only L is lawful for exact force on this family only at γ=3, or with an external constraint fixing β. Q, P and L are distinct measurements, not arbitrary bit widths. GURF response fibres give exact possible force ranges; Passport checks common geometry, units, positivity and equation compatibility before graft. SHGD is not evidenced by this receiver; any later claimed additional halo response needs separately pinned physical writer, source profile, nuisance calibration, independent observational data and a frozen prediction compared to ordinary baselines. Broadening to arbitrary radial profiles or anisotropy, uncertain distance, finite non-scale-free galaxies, time dependence, or modified kinetic laws requires a new derivation. No target holdout gate is opened. A discovery theorem about practical survey data is not claimed.

Verification: 6,365,753 bytes full replay, two byte-identical executions; raw rows {"models":5570,"triples":48384,"pairs":4032,"quadrature":191,"moments":9,"endpoints":140}.

## Runnable program
```js
"use strict";
const full=process.argv.includes("--full");
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
class F{constructor(n,d=1){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g}add(b){b=f(b);return new F(this.n*b.d+b.n*this.d,this.d*b.d)}sub(b){b=f(b);return this.add(new F(-b.n,b.d))}mul(b){b=f(b);return new F(this.n*b.n,this.d*b.d)}div(b){b=f(b);return new F(this.n*b.d,this.d*b.n)}eq(b){return this.sub(b).n===0n}lt(b){return this.sub(b).n<0n}num(){return Number(this.n)/Number(this.d)}toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const f=(n,d)=>n instanceof F?n:new F(n,d), one=f(1),zero=f(0);
function ck(v,msg){if(!v)throw Error(msg)}
const stats={models:0,pairReconstruction:0,singularLP:0,forceIdentities:0,rangeChecks:0,monotonicChecks:0,endpointApproach:0,positiveTriples:0,validTriples:0,incompatibleTriples:0,positivityFailures:0,positivePairs:0,invalidPairs:0,ratioChecks:0,quadratures:0,velocityMomentChecks:0};
const raw={models:[],triples:[],pairs:[],quadrature:[],moments:[],endpoints:[]};
const rows=g=>[g.sub(1).div(g),one.div(g),one]; // channel = s - k*b
function project(g,s,b){return rows(g).map(k=>s.sub(k.mul(b)))}
function admissible(g,s,b){return zero.lt(s)&&b.lt(s)&&zero.lt(g.mul(s).sub(b.mul(2)))}
function invert(g,i,j,u,v){let k=rows(g);if(k[i].eq(k[j]))return u.eq(v)?{status:"family"}:{status:"inconsistent"};let b=u.sub(v).div(k[j].sub(k[i])),s=u.add(k[i].mul(b));return {s,b,C:g.mul(s).sub(b.mul(2)),status:admissible(g,s,b)?"unique":"invalid"}}
function analytic(g,L,Q){return {s:g.mul(L).sub(g.sub(1).mul(Q)),b:g.mul(L.sub(Q)),C:g.mul(g.sub(2).mul(L).add(f(3).sub(g).mul(Q)))}}
function ratio(g,beta){return g.sub(beta.mul(2)).div(one.sub(g.sub(1).div(g).mul(beta)))}
const gammas=[];for(let i=5;i<=32;i++)gammas.push(f(i,4));
for(const g of gammas){
 let upper=g.lt(2)?g.div(2):one, a=g.mul(2).div(g.sub(1)),z=g.lt(2)?zero:g.mul(g.sub(2)),lo=a.lt(z)?a:z,hi=a.lt(z)?z:a,prev=null;
 const bs=[];for(let j=-32;j<8;j++){let b=f(j,8);if(b.lt(upper))bs.push(b)}
 for(const beta of bs){
  let r=ratio(g,beta);
  ck(g.eq(3)?r.eq(3):lo.lt(r)&&r.lt(hi),"open ratio");stats.rangeChecks++;
  if(prev){ck(g.lt(3)?r.lt(prev):g.eq(3)?r.eq(prev):prev.lt(r),"ratio monotonic");stats.monotonicChecks++}prev=r;
  for(const s of [f(1,3),f(1),f(5,2),f(8),f(100)]){
   let b=s.mul(beta),[L,P,Q]=project(g,s,b),C=g.mul(s).sub(b.mul(2));
   ck(admissible(g,s,b)&&[L,P,Q].every(x=>zero.lt(x)),"positive model");
   let h=analytic(g,L,Q);ck(h.s.eq(s)&&h.b.eq(b)&&h.C.eq(C),"LQ inverse");
   ck(P.eq(g.sub(1).mul(L).sub(g.sub(2).mul(Q))),"closure");
   ck(L.add(P).add(Q).add(g.sub(3).mul(s)).eq(C),"trace force");
   if(g.eq(3))ck(C.eq(L.mul(3)),"gamma3");
   if(g.eq(2))ck(C.eq(Q.mul(2)),"gamma2");
   stats.forceIdentities+=5;let inv=[];
   for(const [i,j] of [[0,1],[0,2],[1,2]]){let o=invert(g,i,j,[L,P,Q][i],[L,P,Q][j]);if(i===0&&j===1&&g.eq(2)){ck(o.status==="family","LP rank");stats.singularLP++}else{ck(o.status==="unique"&&o.s.eq(s)&&o.b.eq(b)&&o.C.eq(C),"pair inverse");stats.pairReconstruction++}inv.push(o)}
   stats.models++;if(full)raw.models.push({g,beta,s,b,L,P,Q,C,inv});
  }
 }
 // Independent approaching endpoint witnesses, no floating comparisons.
 let leftGap=null,rightGap=null;
 for(const n of [10,100,1000,10000,100000]){
  let l=ratio(g,f(-n)),r=ratio(g,upper.sub(f(1,n))),gapL=l.sub(a),gapR=r.sub(z);
  if(g.lt(3)){gapL=a.sub(l);gapR=r.sub(z)}else if(!g.eq(3)){gapL=l.sub(a);gapR=z.sub(r)}
  ck(g.eq(3)?gapL.eq(0)&&gapR.eq(0):zero.lt(gapL)&&zero.lt(gapR),"endpoint sign");
  if(leftGap!==null)ck(g.eq(3)?gapL.eq(0)&&gapR.eq(0):gapL.lt(leftGap)&&gapR.lt(rightGap),"endpoint convergence");leftGap=gapL;rightGap=gapR;stats.endpointApproach+=2;if(full)raw.endpoints.push({g,n,l,r,a,z,gapL,gapR});
 }
 // Independent observed-grid pairs and triples, including invalid positives.
 const qgrid=[];for(let i=1;i<=12;i++)qgrid.push(f(i,4));
 for(const L of qgrid)for(const Q of qgrid){
   const h=analytic(g,L,Q),o=invert(g,0,2,L,Q);
   const q=Q.div(L),lower=g.lt(2)?f(2).sub(g).div(f(3).sub(g)):zero,upperQ=g.div(g.sub(1));
   let expected=lower.lt(q)&&q.lt(upperQ);
   ck(expected===(o.status==="unique"),"sharp Q/L admissibility");stats.ratioChecks++;
   ck(h.s.eq(o.s)&&h.b.eq(o.b)&&h.C.eq(o.C),"independent inverse");
   if(expected)stats.positivePairs++;else stats.invalidPairs++;
   if(full)raw.pairs.push({g,L,Q,q,lower,upperQ,expected,h});
   for(const P of qgrid){
    const compatible=P.eq(g.sub(1).mul(L).sub(g.sub(2).mul(Q)));
    // Simultaneously check all viable distinct channel inversions and forward values.
    const x=invert(g,1,2,P,Q),vals=project(g,x.s,x.b);
    let oracle=x.status==="unique"&&vals[0].eq(L);
    ck(oracle===(expected&&compatible),"triple gate");
    stats.positiveTriples++;if(oracle)stats.validTriples++;else if(!compatible)stats.incompatibleTriples++;else stats.positivityFailures++;
    if(full)raw.triples.push({g,L,P,Q,compatible,expected,oracle})
   }
 }
}
// Independently integrate along z/R=exp(u): weight du = exp(u)*(1+exp(2u))^(-g/2).
function simpson(fn,a,b,n=8192){let h=(b-a)/n,total=fn(a)+fn(b);for(let i=1;i<n;i++)total+=(i%2?4:2)*fn(a+i*h);return total*h/3}
function near(a,b,t=1e-8){ck(Math.abs(a-b)<t*Math.max(1,Math.abs(b)),"quadrature "+a+" != "+b)}
let maxProjectionError=0,maxMomentError=0;
for(const gf of gammas){let g=gf.num(),a=-40,z=40/(g-1),w=u=>{let q=2*u;let log1=q>30?q:Math.log1p(Math.exp(q));return Math.exp(u-g*log1/2)};
 let den=simpson(w,a,z),q2=simpson(u=>w(u)/(1+Math.exp(2*u)),a,z)/den;
 near(q2,(g-1)/g);stats.quadratures++;
 for(const beta of [-3,-1,0,0.25,0.5,0.75,0.875])if(beta<Math.min(1,g/2)){
  const C=7,s=C/(g-2*beta),t=s*(1-beta);
  const L=simpson(u=>{let q=1/(1+Math.exp(2*u));return w(u)*(s*(1-q)+t*q)},a,z)/den;
  const P=simpson(u=>{let q=1/(1+Math.exp(2*u));return w(u)*(s*q+t*(1-q))},a,z)/den;
  const Q=simpson(u=>w(u)*t,a,z)/den;
  const expected=[s*(1-beta*(g-1)/g),s*(1-beta/g),t];
  [L,P,Q].forEach((x,i)=>{near(x,expected[i]);maxProjectionError=Math.max(maxProjectionError,Math.abs(x-expected[i]))});stats.quadratures+=3;if(full)raw.quadrature.push({g,beta,C,s,t,den,q2,L,P,Q,expected});
 }
}
// Tangential distribution: y=v_t^2/(2s) follows shape 1-beta. Integrate density in log y, independently Gaussian radial.
for(const beta of [-8,-3,-1,0,0.25,0.5,0.75,0.875,0.9375]){
 let shape=1-beta,a=-40/shape,z=6,h=u=>Math.exp(shape*u-Math.exp(u)),den=simpson(h,a,z,32768);
 let y=simpson(u=>h(u)*Math.exp(u),a,z,32768)/den;
 let normal=x=>Math.exp(-x*x/2),rad=simpson(x=>x*x*normal(x),-12,12)/simpson(normal,-12,12);
 near(y,shape);near(rad,1);stats.velocityMomentChecks+=2;maxMomentError=Math.max(maxMomentError,Math.abs(y-shape),Math.abs(rad-1));
 if(full)raw.moments.push({beta,shape,den,y,rad});
}
const summary={run:525,scope:"steady spherical scale-free collisionless tracer; synthetic only; no data fit",stats,maxProjectionError,maxMomentError,example:{g:4,L:100,models:[{beta:0,s:100,Q:100,C:400},{beta:0.5,s:160,Q:80,C:480}],positiveButInvalidQ:150},full};
console.log(JSON.stringify(full?{...summary,raw}:summary));
```

## Original compact output
```json
{"run":525,"scope":"steady spherical scale-free collisionless tracer; synthetic only; no data fit","stats":{"models":5570,"pairReconstruction":16510,"singularLP":200,"forceIdentities":27850,"rangeChecks":1114,"monotonicChecks":1086,"endpointApproach":280,"positiveTriples":48384,"validTriples":706,"incompatibleTriples":47540,"positivityFailures":138,"positivePairs":2559,"invalidPairs":1473,"ratioChecks":4032,"quadratures":601,"velocityMomentChecks":18},"maxProjectionError":2.0250467969162855e-13,"maxMomentError":3.730349362740526e-14,"example":{"g":4,"L":100,"models":[{"beta":0,"s":100,"Q":100,"C":400},{"beta":0.5,"s":160,"Q":80,"C":480}],"positiveButInvalidQ":150},"full":false}
```
