# Run 603 — Joint aperture inverse-power responses: sharp principal-vertex slope bounds

Date 2026-12-29 UTC. Conditional mathematical proof and exact rational replay. Staged; not yet published. Conventional spherical model only, no native SHGD field writer or physical validation.

## Why
Run 600 consolidated all finite exterior moment constraints and showed the same principal laws attain each inverse-power response extreme. A pressure/force receiver cannot treat both scalar ranges as an independently fillable rectangle. Derive the sharp limiting joint slopes near the two principal laws and the resulting inexpensive rejection boundaries. This uses ordinary positive measures, Hermite interpolation, quadrature and the implicit function theorem, not a new gravity law. Comparators pinned in Runs 597 and 600: NIST DLMF §3.5 https://dlmf.nist.gov/3.5 and Cappellari 2015 https://arxiv.org/abs/1504.05533. BM structural contribution here is the declared joint receiver, not a claim to have invented those methods.

## 1. Contract
As Run 600: stationary nonrotating spherical isotropic known tracer ν at inner r, finite exterior projected-stress drop distribution μ on S∈[a,b], a=A²,b=B², h=r²<a, with common exact moments through degree N (equivalent to normalized X=(S−a)/(b−a)). m₀=1; strict moment functional positive on every nonzero degree≤N polynomial nonnegative on the interval. In a boundary case Run600 gives unique law, then no joint ambiguity. No smoothness/DF or observational fit required or inferred.

For s>0,t>s, K_s(S)=(S−h)^−s, K_t(S)=(S−h)^−t; x=Eμ K_s, y=Eμ K_t. For s=1/2,t=3/2 these become p_tail=P_A x/π and p'_tail=P_A r y/π in the conditional Abel/Jeans interface; force = −p'_rad/ν. Factors matter for dimensionful slopes. Use S coordinate directly rather than normalized X for clarity; moment information equivalent.

By Run600, each strict degree-N functional has two positive principal laws Q that share its moments. For odd N, Gaussian gives lower value of both inverse powers, Lobatto upper; for even N, right Radau lower and left Radau upper. Denote their joint vertices L=(x_L,y_L), U=(x_U,y_U). Both widths strictly positive. Equality in either scalar bound forces that unique corresponding principal law because strict kernel derivative sign and support uniqueness. Thus the two opposite off-diagonal corners (x_L,y_U) and (x_U,y_L) are infeasible even though all four marginal endpoints are feasible. A Cartesian box of individual intervals is not an exact joint receiver.

## 2. Residual quotient and slope bounds
At a principal law Q with support nodes S_i, form degree≤N Hermite interpolants H_s,H_t matching kernel values at every node, first derivatives at every interior node, and values only at included endpoints. This is the same interpolation as Run600; condition count N+1. Let R_s=K_s−H_s, R_t=K_t−H_t. The signed product C_Q(S) has double interior zeros and single included endpoint zeros; degree N+1 and sign fixed on [a,b]. For m=N+1, kernel derivatives
K_s^(m)=(-1)^m (s)_m (S−h)^−(s+m)
have constant nonzero sign. By Hermite remainder, R_s,R_t have same strict constant sign outside Q nodes: positive for lower principal Q and negative for upper. The only zeros are those nodes. Every completing μ matches the integrals of H_s,H_t, so
x−x_Q=Eμ R_s, y−y_Q=Eμ R_t.
For μ≠Q, x−x_Q nonzero by strict uniqueness. Then
(y−y_Q)/(x−x_Q) = [∫ |R_s| (R_t/R_s) dμ]/[∫ |R_s| dμ],
where integrands at nodes are zero by convention (do not need a ratio there). Define
ℓ_Q=inf_{S∈[a,b]\supp Q} R_t(S)/R_s(S),
u_Q=sup_{S∈[a,b]\supp Q} R_t(S)/R_s(S).
The ratio is positive and bounded (section 3). Every nonprincipal response slope from Q lies in [ℓ_Q,u_Q]; no independence assumption. In particular if x_L≤x≤x_U, intersection of both vertex wedges requires
max(y_L+ℓ_L(x−x_L), y_U−u_U(x_U−x)) ≤ y ≤ min(y_L+u_L(x−x_L), y_U−ℓ_U(x_U−x)).
The vertices themselves are included by continuity. This is a necessary joint envelope; not asserted sufficient for the complete convex joint image. Slopes relative to each vertex are proved optimal as limiting directions in section 4. Optimizing one-dimensional residual quotient exactly is separate from using a safe closed-form slope interval.

## 3. Simple computable safe derivative wedge
For m=N+1,
D(S)=K_t^(m)(S)/K_s^(m)(S)=(t)_m/(s)_m · (S−h)^−(t−s).
Strictly decreasing on interval, so
d_min=(t)_m/(s)_m (b−h)^−(t−s),
d_max=(t)_m/(s)_m (a−h)^−(t−s).
Use the linear combination F=K_t−d_min K_s. Its m-th derivative has the same (possibly zero at endpoint) sign as K_s^(m). Hermite interpolation is linear, so F−H_F=R_t−d_min R_s has same weak sign as R_s. Divide accordingly to obtain R_t/R_s≥d_min. For F=K_t−d_max K_s derivative has opposite weak sign, yielding R_t/R_s≤d_max. Thus d_min≤ℓ_Q≤u_Q≤d_max for each Q. This argument avoids invalidly assuming the unspecified points ξ in two Hermite remainder formulas are the same. It gives a quick genuine rejection envelope, usually not sharp; do not equate derivative endpoints with optimal slopes. For s=1/2,t=3/2, (t)_m/(s)_m=2m+1, so slopes lie in [(2N+3)/(b−h),(2N+3)/(a−h)]. Units are inverse squared length in this case. Measured moment uncertainties and tracer uncertainties require a new joint admissibility contract.

## 4. Sharpness of residual-quotient slopes
Fix a principal law Q and point S* outside its support. Construct nearby completing laws whose departure slopes approach R_t(S*)/R_s(S*). Add mass ε>0 at S*. Adjust principal weights and its interior node positions to preserve m₀..m_N exactly, keeping all included endpoints fixed. There are exactly N+1 real variables:
- Gaussian N=2m−1: m weights and m interior nodes;
- Lobatto N=2m−1: m+1 weights and m−1 interior nodes;
- Radau N=2m: m+1 weights and m interior nodes (including N=0 endpoint-only case).
Define moment equations ∑_i w_i S_i^k+ε(S*)^k=m_k for k=0,...,N. At ε=0, original positive weights and distinct simple interior nodes solve. The square Jacobian columns for weights are (S_i^k)_k; for interior positions are w_i(k S_i^{k−1})_k. If a row linear combination c_k annihilates this matrix, polynomial P(S)=∑ c_k S^k vanishes at every node and P′ vanishes at every interior node (weights strictly positive). Thus P divisible by degree N+1 node product; deg P≤N implies P=0. Jacobian invertible.

By real implicit function theorem, for sufficiently small ε the old weights and interior positions have differentiable solutions differing by O(ε). Positivity, distinctness and interior placement persist; fixed endpoints remain admissible. Hence adjusted law μ_ε is a true matching probability law with ε mass at S*. The residuals at each adjusted interior node are O(ε²) because both value and derivative originally vanish; included fixed endpoints contribute zero. Weights stay bounded. Thus
E_{μ_ε}R_s=ε R_s(S*)+O(ε²), E_{μ_ε}R_t=ε R_t(S*)+O(ε²).
The denominator coefficient R_s(S*) is nonzero. Dividing and taking ε→0 gives exactly R_t(S*)/R_s(S*). This proves each residual quotient is an attainable limiting departure direction. Taking points approaching infimum or supremum proves no narrower universal constant slope interval can hold at that principal vertex. This is a statement about limiting slopes, not exact attained nonzero-distance boundary curves. A derivative-bound wedge may be weaker than this optimal quotient wedge. Also the full intersection of vertex wedges need not be achievable as an arbitrary joint response; other support-function directions can impose extra constraints.

## 5. Exact low-order perturbation construction
N=1 Gaussian Q=δ_z, matching mean z. Choose S*≠z and z′ near z on opposite side. Set ε=(z−z′)/(S*−z′), μ=(1−ε)δ_{z′}+εδ_{S*}; fixed mean exact. As z′→z, departure slope tends to residual quotient. N=1 Lobatto Q endpoint mixture for same mean. Add εδ_{S*}, subtract ε(1−θ) at a and εθ at b, θ=(S*−a)/(b−a). Small ε positive weights; residuals at endpoints remain zero, so slope equals quotient exactly for every such ε. N=2 Radau Q supported on endpoint E and interior z, with first two moments measured about E: M₁=E_Q(S−E), M₂=E_Q(S−E)². Set x*=S*−E and z′=S′−E. Then
ε=(M₂−z′M₁)/(x*²−z′x*), w′=(M₁−ε x*)/z′, w_E=1−ε−w′
matches both moments exactly; take S′ near z on permitted side with weights positive. Examples below use rational square offsets so kernel values and derivatives are rational. General IFT proof does not require explicit rational perturbations for every N.

## 6. Worked fifth-moment aperture example
Run597/600 fixture a=2,b=50,h=1. Gaussian nodes S=5,17,37 weights143/256,13/32,9/256; Lobatto nodes S=2,10,26,50 weights429/2048,1287/2048,325/2048,7/2048. Exact common moments through5. With s=1/2,t=3/2,
L=(99/256,469/6144), U=(231/512,88069/376320).
Thus U−L=(33/512,237371/1505280), chord slope 237371/97020. The safe wedge is [13/49,13] at both vertices; for example x=x_U with y=y_L violates lower slope since y−y_L=0 but x−x_L>0. Marginal extrema are individually attained yet cross pairing impossible. The tighter residual-quotient bounds derive from the exact Hermite coefficients (program emits them); this run does not solve their optimizers globally. In pressure/force terms these are scaled conventional receiver bounds under identical exterior moments, not actual observational galaxy constraints. Native SHGD writer, compact-to-galactic transfer, distribution-function positivity, smooth exterior realization beyond earlier finite examples, and holdout remain open.

## Replay
All checks use exact rational arithmetic, square offsets S−h=r² with rational r, independent Hermite linear solves and Jacobian solves for every order 0–10, both principal sides, three positive weight/node families. Verify residual signs and derivative slope bounds at exact rational grid points, invertibility of moment Jacobian through explicit unit-vector solves, the matched fifth-moment pair and joint departure. Verify exact moment-preserving perturbations at N=1 Gaussian and Lobatto, N=2 left/right Radau for several distinct added points; exact residual-ratio comparison toward limiting directions. The universal optimal slope proof uses IFT; finite replays audit arithmetic rather than infer the theorem. No numeric optimizer or external physical data used.

## Original runnable program (Node.js)
```js
"use strict";let assertions=0,groups=[],ratioChecks=0,jacobianChecks=0,perturbChecks=0;function ck(v,m){assertions++;if(!v)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");let g=gcd(a,b);if(b<0n)g=-g;this.a=a/g;this.b=b/g;}add(y){return new Q(this.a*y.b+y.a*this.b,this.b*y.b)}neg(){return new Q(-this.a,this.b)}sub(y){return this.add(y.neg())}mul(y){return new Q(this.a*y.a,this.b*y.b)}div(y){return new Q(this.a*y.b,this.b*y.a)}cmp(y){let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}pow(k){return new Q(this.a**BigInt(k),this.b**BigInt(k))}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
const q=(a,b)=>new Q(a,b),Z=q(0),O=q(1),a=q(2),b=q(50),h=q(1),S=r=>O.add(r.pow(2)),sum=a=>a.reduce((s,x)=>s.add(x),Z),val=(p,x)=>p.reduceRight((s,c)=>s.mul(x).add(c),Z),der=(p,x)=>val(p.slice(1).map((c,i)=>c.mul(q(i+1))),x),kernel=(r,k)=>O.div(r.pow(k));
function solve(A,b){let n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let i=M.findIndex((r,k)=>k>=j&&r[j].a);if(i<0)throw Error("singular");[M[j],M[i]]=[M[i],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let k=0;k<n;k++)if(k!==j){let t=M[k][j];M[k]=M[k].map((x,l)=>x.sub(t.mul(M[j][l])));}}return M.map(r=>r[n]);}
function powers(x,N){return Array.from({length:N+1},(_,i)=>x.pow(i));}
function drow(x,N){return Array.from({length:N+1},(_,i)=>i?x.pow(i-1).mul(q(i)):Z);}
const moment=(rs,w,N)=>Array.from({length:N+1},(_,j)=>sum(rs.map((r,i)=>w[i].mul(S(r).pow(j))))),meanK=(rs,w,k)=>sum(rs.map((r,i)=>w[i].mul(kernel(r,k)))),equal=(a,b)=>a.length===b.length&&a.every((x,i)=>x.cmp(b[i])===0);
function interp(rs,N,k){let A=[],Y=[];for(let r of rs){let x=S(r);A.push(powers(x,N));Y.push(kernel(r,k));if(r.cmp(O)>0&&r.cmp(q(7))<0){A.push(drow(x,N));Y.push(q(-k,2).mul(kernel(r,k+2)));}}
ck(A.length===N+1,"conditions");let p=solve(A,Y);for(let i=0;i<A.length;i++)ck(sum(A[i].map((x,j)=>x.mul(p[j]))).cmp(Y[i])===0,"Hermite");return {p,A};}
function run(N,side,rs,w,tag){let P=interp(rs,N,1),Q=interp(rs,N,3),slopeLo=q(2*N+3,49),slopeHi=q(2*N+3),sgn=side==="lo"?1:-1; // side labels are scalar lower/upper, not next moment.
let col=[];for(let i=0;i<rs.length;i++){let r=rs[i];col.push(powers(S(r),N));if(r.cmp(O)>0&&r.cmp(q(7))<0)col.push(drow(S(r),N).map(x=>x.mul(w[i])));}
let J=Array.from({length:N+1},(_,i)=>col.map(c=>c[i]));for(let i=0;i<=N;i++){let target=Array.from({length:N+1},(_,j)=>i===j?O:Z),z=solve(J,target);for(let j=0;j<=N;j++)ck(sum(J[j].map((x,k)=>x.mul(z[k]))).cmp(target[j])===0,"Jacobian");jacobianChecks++;}
let samples=[];for(let t=0;t<=48;t++){let r=q(8+t,8);if(rs.some(x=>x.cmp(r)===0))continue;let R=kernel(r,1).sub(val(P.p,S(r))),T=kernel(r,3).sub(val(Q.p,S(r)));ck(R.cmp(Z)===sgn&&T.cmp(Z)===sgn,"residual sign");let ratio=T.div(R);ck(ratio.cmp(slopeLo)>=0&&ratio.cmp(slopeHi)<=0,"derivative wedge");samples.push({r,R,T,ratio});ratioChecks++;}
let result={N,side,rs,w,tag,P:P.p,Q:Q.p,J,moments:moment(rs,w,N),lower:slopeLo,upper:slopeHi,mean:[meanK(rs,w,1),meanK(rs,w,3)],samples};groups.push(result);return result;}
function wt(n,seed){let a=Array.from({length:n},(_,i)=>q(1+(i*7+i*i+seed*3)%11)),s=sum(a);return a.map(x=>x.div(s));}
for(let N=0;N<=10;N++)for(let side of ["lo","hi"])for(let seed=0;seed<3;seed++){let k=N%2?(N+1)/2:N/2;let kind=N%2?(side==="lo"?"G":"B"):(side==="lo"?"R":"L"),n=kind==="B"?k-1:k;let rs=Array.from({length:n},(_,i)=>q(4*(i+1)+n+2+seed, n+2));if(kind==="B"||kind==="L")rs.unshift(O);if(kind==="B"||kind==="R")rs.push(q(7));ck(rs.every((r,i)=>r.cmp(O)>=0&&r.cmp(q(7))<=0&&(!i||r.cmp(rs[i-1])>0)),"ordered");run(N,side,rs,wt(rs.length,seed),"principal");}
const G=run(5,"lo",[q(2),q(4),q(6)],[q(143,256),q(13,32),q(9,256)],"597-G"),L=run(5,"hi",[O,q(3),q(5),q(7)],[q(429,2048),q(1287,2048),q(325,2048),q(7,2048)],"597-L");ck(equal(G.moments,L.moments),"597 common");
let dx=L.mean[0].sub(G.mean[0]),dy=L.mean[1].sub(G.mean[1]);ck(dx.cmp(Z)>0&&dy.cmp(Z)>0,"strict simultaneous vertex");let chord=dy.div(dx);ck(chord.cmp(G.lower)>=0&&chord.cmp(G.upper)<=0,"597 chord");groups.push({tag:"597-joint",dx,dy,chord,lower:G.mean,upper:L.mean,offCornerRejected:dx.cmp(Z)>0&&G.lower.mul(dx).cmp(Z)>0});
function verifyPerturb(g,rs,w,x,eps){ck(w.every(z=>z.cmp(Z)>0)&&sum(w).cmp(O)===0,"positive weights");ck(equal(moment(rs,w,g.N),g.moments),"matched moments");let ds=meanK(rs,w,1).sub(g.mean[0]),dt=meanK(rs,w,3).sub(g.mean[1]),ratio=dt.div(ds),target=kernel(x,3).sub(val(g.Q,S(x))).div(kernel(x,1).sub(val(g.P,S(x))));ck(ds.cmp(Z)===(g.side==="lo"?1:-1),"departure");ck(ratio.cmp(g.lower)>=0&&ratio.cmp(g.upper)<=0,"slope bound");perturbChecks++;return{rs,w,eps,ds,dt,ratio,target,error:ratio.sub(target)};}
let ga=run(1,"lo",[q(4)],[O],"mean-G"),la=run(1,"hi",[O,q(7)],[q(11,16),q(5,16)],"mean-L"); // matching mean S=17.
ck(equal(ga.moments,la.moments),"mean match");for(let x of [q(2),q(6)]){let rec=[];for(let k of [10,100,1000,10000]){let r=q(4*k+(x.cmp(q(4))<0?1:-1),k),eps=S(q(4)).sub(S(r)).div(S(x).sub(S(r)));rec.push(verifyPerturb(ga,[r,x],[O.sub(eps),eps],x,eps));}let err=rec.map(z=>z.error.cmp(Z)<0?z.error.neg():z.error);ck(err.at(-1).cmp(err[0])<0,"limit approach");groups.push({tag:"Gaussian-mean-perturb",x,rec});}
for(let x of [q(2),q(4),q(6)]){let rec=[];for(let k of [10,100,1000,10000]){let eps=q(1,k),theta=S(x).sub(a).div(b.sub(a)),w0=la.w[0].sub(eps.mul(O.sub(theta))),w1=la.w[1].sub(eps.mul(theta));let z=verifyPerturb(la,[O,x,q(7)],[w0,eps,w1],x,eps);ck(z.error.cmp(Z)===0,"exact endpoint slope");rec.push(z);}groups.push({tag:"Lobatto-mean-perturb",x,rec});}
for(let side of ["lo","hi"]){let ep=side==="lo"?q(7):O,principal=q(4),g=run(2,side,side==="lo"?[principal,ep]:[ep,principal],[q(1,2),q(1,2)],"Radau-perturb"),E=S(ep),z=S(principal).sub(E),m1=z.div(q(2)),m2=z.pow(2).div(q(2));for(let x of [q(2),q(6)]){let X=S(x).sub(E),records=[];for(let k of [10,100,1000,10000]){let candidates=[q(4*k-1,k),q(4*k+1,k)],found=false;for(let r of candidates){let zz=S(r).sub(E),eps=m2.sub(zz.mul(m1)).div(X.pow(2).sub(zz.mul(X))),w=m1.sub(eps.mul(X)).div(zz),we=O.sub(w).sub(eps);if(eps.cmp(Z)>0&&w.cmp(Z)>0&&we.cmp(Z)>0){records.push(verifyPerturb(g,[ep,r,x],[we,w,eps],x,eps));found=true;break;}}ck(found,"positive Radau perturb");}let abs=x=>x.cmp(Z)<0?x.neg():x;ck(abs(records.at(-1).error).cmp(abs(records[0].error))<0,"Radau limit approach");groups.push({tag:"Radau-perturb",side,x,records});}}
const compact={run:603,assertions,groups:groups.length,ratioChecks,jacobianChecks,perturbChecks,scope:"joint inverse-power moment receiver, sharp limiting vertex slopes by Hermite residual ratio; conditional conventional sphere only"};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,raw:groups}:compact));
```

## Original compact result
```json
{"run":603,"assertions":11142,"groups":82,"ratioChecks":3390,"jacobianChecks":418,"perturbChecks":36,"scope":"joint inverse-power moment receiver, sharp limiting vertex slopes by Hermite residual ratio; conditional conventional sphere only"}
```
Full mode emits 82 groups and 653078 ASCII bytes including final newline.
