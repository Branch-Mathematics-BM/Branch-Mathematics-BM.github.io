# Run 600 — All-order exterior aperture moment receiver: exact recursive admission, sharp response and certified convergence

Date 2026-12-29 UTC. Mathematical proof, exact rational replay. Staged; conventional conditional spherical model only, not a native SHGD writer or physical result.

## Why and source
Runs 584, 588, 591, 594 and 597 independently derive the first five exterior moment constraints in a spherical Abel/Jeans receiver. Instead of continually adding special-case equations, derive one implementable law valid at every finite order, including exact rejection, degenerate boundaries and certified response convergence. The ordinary mathematics is classical Hausdorff moments and Gaussian-type quadrature; NIST DLMF §3.5 https://dlmf.nist.gov/3.5 and Cappellari 2015 https://arxiv.org/abs/1504.05533 are the established comparators from prior runs. No novelty claim.

## 1. Physical interface and normalized moment contract
Use exactly the conventional stationary nonrotating spherical isotropic tracer contract of Run 597, p_rad=νσ_r², ν>0 at inner r. Projected stress P(R)=2∫_R^∞ p_rad(u)u/√(u²−R²)du; aperture known through A, P_A>0, nonincreasing exterior with finite outer endpoint B>A. Exterior relaxed pressure drop probability law μ of S∈[a,b], a=A²,b=B²; P(R)=P_A Pr(S>R²) outside A (jumps allowed). h=r²<a. The exterior terms at r are
p_tail=P_A/π E(S−h)^−1/2, p'_tail=P_A r/π E(S−h)^−3/2.
Normalize X=(S−a)/(b−a)∈[0,1], m_0=1 and
m_k=J_k/[P_A(b−a)^k], J_k=∫_A^B 2k R(R²−a)^{k−1}P(R)dR.
The moment task uses only this supplied pressure contract. Arbitrary physical models, distribution-function positivity and native equations are separate.

For given real numbers m_0,...,m_N define L_N on polynomials of degree≤N by L_N(X^k)=m_k. Call the moment functional strict if L_N(p)>0 for every nonzero polynomial p of degree≤N nonnegative on [0,1]. This is stronger than mere positive definite unweighted moment Gram, and is exactly the condition used below. We prove feasibility recursively rather than assume a representing measure. If m_0≠1 reject.

## 2. Construct two principal rules from a strict functional
Write n≥0 for polynomial degree and w(X) for a fixed nonnegative weight. To find monic P_n(X)=X^n+Σ_{i=0}^{n−1}c_i X^i orthogonal against 1,X,...,X^{n−1} under L_N(w··), use M_ij=L_N(w X^{i+j}), b_i=L_N(w X^{i+n}), c=−M⁻¹b (i,j=0,...,n−1). If n=0 take P_0=1, no linear system. Each indicated system has deg(w)+2n−1≤N. Gram positive definite since zᵀMz=L_N(w q²)>0 for every nonzero degree<n polynomial q, by strictness. Thus the solve is unique.

All n roots of P_n for n≥1 are simple and in (0,1). Suppose fewer sign-changing roots there. Multiply P_n by the product of their distinct linear factors q. Then P_n q has constant sign in (0,1), and w P_n q (or its negative) is nonnegative, nonzero on [0,1], degree≤deg w+2n−1≤N. Strict positivity contradicts orthogonality since deg q<n. The whole degree n must therefore consist of simple interior sign-changing roots.

Rules for odd N=2m−1 (m≥1):
- Lower for the next moment: Gaussian, monic G=P_m with w=1, support its m roots, annihilator A_G=G.
- Upper: Lobatto, monic B=P_{m−1} with w=X(1−X), support endpoints plus its m−1 roots, annihilator A_B=X(X−1)B.
Rules for even N=2m (m≥0):
- Left Radau: L=P_m with w=X, support 0 and m roots, A_L=XL.
- Right Radau: R=P_m with w=1−X, support m roots and 1, A_R=(X−1)R.
For m=0 these last rules are simply δ_0 and δ_1. This also handles N=0.

For each support z_1,...,z_k use Lagrange polynomials ℓ_i of degree k−1 and weights ω_i=L_N(ℓ_i). For any p of degree≤N divide by the respective node annihilator A, writing p=Aq+r. Remainder r evaluated exactly by interpolation; Aq vanishes on nodes, and L_N(Aq)=0 by weighted orthogonality, because deg q≤m−1 in Gaussian, ≤m−2 in Lobatto, ≤m−1 in Radau (if quotient range empty, q=0). Hence rule exact through N.

Weights are strictly positive. Gaussian uses ℓ_i², degree 2m−2≤N, with expectation equal to ω_i. Lobatto interior z uses X(1−X)[B(X)/(X−z)]² of degree 2m−2, nonnegative, zero at other nodes and positive at z; at 0 use (1−X)B², at 1 use XB², degree 2m−1. Radau interior z uses X[L/(X−z)]² or (1−X)[R/(X−z)]² of degree 2m−1, endpoint uses L² or R² of degree 2m. Each nonnegative nonzero polynomial is admissible under strictness and the quadrature sum isolates one weight positively. Sum of weights is one by constant exactness. In particular strictness itself furnishes explicit finite representing probability measures, without assuming hidden feasibility.

## 3. Exact next moment interval and complete finite-order admission
Both rules match m_0..m_N. Define monic signed node products C_−, C_+ of degree N+1:
odd: C_−=G²≥0, C_+=X(X−1)B²≤0;
even: C_−=X L²≥0, C_+=(X−1)R²≤0.
Let c_±(X)=C_±(X)−X^{N+1} (degree≤N). For any completion, its next moment t=m_{N+1} must obey
t_min=−L_N(c_−) ≤ t ≤ −L_N(c_+)=t_max.
The respective principal laws attain equality exactly. Lower and upper differ: upper law has positive endpoint 1 where C_− is strictly positive, so t_max−t_min=E_upper C_−>0. Any t in interval is realized by the mixture of the endpoint laws with fraction θ=(t−t_min)/(t_max−t_min). At equality, sign-definite polynomial integral is zero and support is confined to its zero set. All weights uniquely determined by moments up to k−1 on these distinct k nodes (Vandermonde). No further freedom remains.

Interior extension remains strict: for any nonzero p≥0 of degree≤N+1, its evaluated expectation as a function of t is affine, and nonnegative at both endpoints since those are actual laws. If zero at any interior t, this affine function must be identically zero. Its coefficient on t is p's degree N+1 coefficient, hence zero. Then p has degree≤N and strict L_N(p)>0, contradiction. Conversely the endpoints are not strict, because nonzero C_− or −C_+ vanishes in expectation. Start at m_0=1 (strict on constants) and repeat. This proves necessary-and-sufficient finite Hausdorff admission recursively: outside interval reject, inside strict continue, at first boundary use unique law and reject any later incompatible moments. No numerical fit or arbitrary tolerance.

Boundary extension does not require finding roots numerically. If A(X)=X^k+Σ_{i=0}^{k−1}a_iX^i is the corresponding square-free support annihilator from section 2, for all j≥k,
m_j=−Σ_{i=0}^{k−1}a_i m_{j−k+i}.
Because the representing law is unique, this recurrence is both necessary and sufficient for every later supplied moment after the first boundary; moments up to that boundary were already checked. For rational input, the interval computation and recurrence are exact rational operations even if the nodes themselves are irrational. One can recover the actual probability law via algebraic roots/weights when needed to evaluate a response. A strict degree-N vector can still have a finite representing measure, so strictness does not mean a smooth density.

## 4. Exact sharp response and simultaneous inverse powers
Take K∈C^{N+1}([0,1]). Use degree≤N Hermite interpolation at each principal node: value and derivative at every interior node, value only at included endpoints; condition count is N+1 in all four rules. Uniqueness follows because any difference of polynomials satisfying homogeneous conditions is divisible by the corresponding signed product C_± of degree N+1. The standard repeated-node remainder is
K(x)−H_±(x)=K^{(N+1)}(ξ_x) C_±(x)/(N+1)!,
zero at nodes. If K^{(N+1)}>0, H_−≤K≤H_+; integrate any completing law and use polynomial exactness to obtain Q_−K≤E K≤Q_+K. If derivative strictly negative, reverse both inequalities. If derivative sign nonstrict, inequalities still hold; uniqueness may fail. Strict sign forces equality only on relevant support and then the matching moments fix the weights. The bounds are individually and simultaneously attained for any kernel family with that same derivative sign by the same two rules. For inverse powers K_s=(a−h+(b−a)X)^−s,s>0,
K_s^{(j)}=(-1)^j (s)_j (b−a)^j (S−h)^−(s+j).
Thus at odd N Gaussian is the lower and Lobatto upper for every inverse power; at even N right Radau is lower and left upper. In particular both p_tail and p'_tail have joint componentwise extrema at the same rules. With known aperture part, Jeans force is g=−p'_rad/ν, so force bounds reverse. No sign conclusion when interval crosses zero. At boundary the unique law directly fixes every kernel expectation.

## 5. Explicit error bound as more moments are acquired
Let z=(b−S)/(b−h), 0≤z≤q=(b−a)/(b−h)<1, and B_h=b−h. Expand
B_h^s K_s= (1−z)^−s = Σ_{j≥0} a_j z^j, a_0=1, a_{j+1}=a_j(s+j)/(j+1)>0.
For T_N=Σ_{j=0}^N a_j E z^j, each E z^j is known from normalized moments since z=q(1−X). The series tail is nonnegative. For j≥N+1 the ratio of successive scalar terms at z=q is ≤ρ=q max(1,(s+N+1)/(N+2)); if ρ<1, the whole neglected series at every allowed z is bounded by a_{N+1}q^{N+1}/(1−ρ). Hence
B_h^−s T_N ≤ E K_s ≤ B_h^−s [T_N+a_{N+1}q^{N+1}/(1−ρ)].
This also directly bounds the width of the sharp principal interval, not twice the tail. For fixed s,q<1, ρ→q and a_{N+1}q^{N+1}→0 by ratio test, giving convergence. No uniform fast rate as a approaches h, and no finite-moment automatic force sign. If a given finite measured interval crosses its threshold, additional independently measured moments or assumptions are needed. Exact error bounds apply to exact moments; uncertain moments require a different joint admissibility/optimization contract.

## 6. Worked and adversarial examples
- m_0=1 gives m_1∈[0,1]. Strict m_1=p yields m_2∈[p²,p]; Gaussian δ_p and endpoint mixture. For p=1/2 the interval is [1/4,1/2]. If m_2=1/4, annihilator X−1/2 forces all later moments m_j=(1/2)m_{j−1}; an incompatible third moment is rejected. Uniform moments m_j=1/(j+1) remain strict at every finite order because Lebesgue density is positive.
- Run 597 exact fixture, a=2,b=50,h=1, S=(2,5,10,17,26,37,50). Gaussian weights at 5,17,37 are 143/256,13/32,9/256. Lobatto weights at 2,10,26,50 are 429/2048,1287/2048,325/2048,7/2048. Their common normalized moments m_0..m_5=(1,3/16,31/512,643/24576,1019/73728,7483/884736). The order-five recurrence gives exact sixth interval [15389861/2717908992,15689/2654208]; both laws attain opposite endpoints. Their E(S−h)^−3/2 are 469/6144 and 88069/376320. The existing matched aperture force contrast survives through five exact exterior moments. This is an explicit synthetic conditional ambiguity, not real galaxy data.
- The relaxed probability-law receiver allows atoms at exterior radii; arbitrary order strict moments do not themselves prove the existence of a nonnegative physical distribution function or smooth stress. Earlier finite smooth bump examples have separate assumptions. Do not convert these quadrature extrema into actual halo densities or claim SHGD/GR physical discrimination. No holdout data opened, no native field writer or compact-to-galactic transfer established.

## Replay evidence
Exact BigInt fractions and Gaussian elimination. For each N=0..12, both principal sides and five different rational node/weight fixtures, build moments independently, recover node annihilator exactly, verify endpoint interval, orthogonality, unique boundary recurrence; inject out-of-interval and post-boundary corruptions. Sixteen 15-node positive fixtures and uniform moments establish replayed strict admission through selected finite orders; every intermediate midpoint and both endpoints recursively checked. Reproduce 597 common moments, sixth endpoints and inverse force kernel. For s=1/2,1,3/2,2,3, exact square-offset kernel values check positive binomial tails and quantitative ratio bounds over twenty weighted completions, N through40. Universal results above are proved; finite replay is verification, not induction or observational evidence.

## Original runnable program (Node.js)
```js
"use strict";
const groups=[];let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");let g=gcd(a,b);if(b<0n)g=-g;this.a=a/g;this.b=b/g;}add(y){return new Q(this.a*y.b+y.a*this.b,this.b*y.b)}neg(){return new Q(-this.a,this.b)}sub(y){return this.add(y.neg())}mul(y){return new Q(this.a*y.a,this.b*y.b)}div(y){return new Q(this.a*y.b,this.b*y.a)}cmp(y){let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}pow(k){return new Q(this.a**BigInt(k),this.b**BigInt(k))}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
const q=(a,b)=>new Q(a,b), Z=q(0),O=q(1),sum=(v)=>v.reduce((s,x)=>s.add(x),Z),vec=n=>Array(n).fill(Z);
const X=[Z,O],XM=[q(-1),O],XX=[Z,q(-1),O],wB=[Z,O,q(-1)],wR=[O,q(-1)];
function mul(a,b){let z=vec(a.length+b.length-1);a.forEach((v,i)=>b.forEach((w,j)=>z[i+j]=z[i+j].add(v.mul(w))));return z;}
function prod(nodes){return nodes.reduce((p,x)=>mul(p,[x.neg(),O]),[O]);}
const val=(p,x)=>p.reduceRight((a,v)=>a.mul(x).add(v),Z);
const ev=(p,m)=>sum(p.map((v,i)=>v.mul(m[i])));
const moments=(nodes,weights,k)=>Array.from({length:k+1},(_,i)=>sum(nodes.map((x,j)=>weights[j].mul(x.pow(i)))));
function solve(A,b){let n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let i=M.findIndex((r,k)=>k>=j&&r[j].a);if(i<0)throw Error("singular moment system");[M[j],M[i]]=[M[i],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let k=0;k<n;k++)if(k!==j){let t=M[k][j];M[k]=M[k].map((x,l)=>x.sub(t.mul(M[j][l])));}}return M.map(r=>r[n]);}
function orth(m,w,k){let wm=i=>sum(w.map((v,j)=>v.mul(m[i+j])));let A=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>wm(i+j))),b=Array.from({length:k},(_,i)=>wm(i+k).neg());let P=[...solve(A,b),O];for(let i=0;i<k;i++)ck(ev([...vec(i),...mul(w,P)],m).cmp(Z)===0,"orthogonality");return P;}
function interval(m){let N=m.length-1,lo,hi,loNode,hiNode,PL,PR;if(N===0){PL=PR=[O];loNode=lo=X;hiNode=hi=XM;}else if(N%2){let k=(N+1)/2;PL=orth(m,[O],k);PR=orth(m,wB,k-1);lo=mul(PL,PL);hi=mul(XX,mul(PR,PR));loNode=PL;hiNode=mul(XX,PR);}else{let k=N/2;PL=orth(m,X,k);PR=orth(m,wR,k);lo=mul(X,mul(PL,PL));hi=mul(XM,mul(PR,PR));loNode=mul(X,PL);hiNode=mul(XM,PR);}
ck(lo.length===N+2&&hi.length===N+2&&lo.at(-1).cmp(O)===0&&hi.at(-1).cmp(O)===0,"monic degree");let L=ev(lo.slice(0,-1),m).neg(),U=ev(hi.slice(0,-1),m).neg();ck(L.cmp(U)<0,"strict width");return {L,U,PL,PR,lo,hi,loNode,hiNode};}
const equal=(a,b)=>a.length===b.length&&a.every((v,i)=>v.cmp(b[i])===0);
function recurse(m){let trace=[];for(let n=0;n<m.length-1;n++){let I=interval(m.slice(0,n+1));let v=m[n+1];if(v.cmp(I.L)<0||v.cmp(I.U)>0)return {status:"rejected",at:n+1,trace};trace.push(I);if(v.cmp(I.L)===0||v.cmp(I.U)===0){let P=v.cmp(I.L)===0?I.loNode:I.hiNode,k=P.length-1;for(let j=n+2;j<m.length;j++){let forced=sum(P.slice(0,-1).map((c,i)=>c.mul(m[j-k+i]))).neg();if(forced.cmp(m[j])!==0)return {status:"rejected-boundary",at:j,trace,P,forced};}return {status:"boundary",at:n+1,trace,P};}}return {status:"strict",trace};}
function wts(n,seed){let a=Array.from({length:n},(_,i)=>q(1+((i*7+seed*11+i*i*seed)%19))),s=sum(a);return a.map(x=>x.div(s));}
let principal=0,boundaries=0,rejections=0,strict=0,tailChecks=0;
for(let N=0;N<=12;N++)for(let side of ["lo","hi"])for(let seed=1;seed<=5;seed++){
let m=Math.floor((N+1)/2),count=N%2?(side==="lo"?m:m-1):Math.floor(N/2);let interior=Array.from({length:count},(_,i)=>q((i+1)*3+seed,3*(count+1)+seed+4));let nodes=N%2?(side==="lo"?interior:[Z,...interior,O]):side==="lo"?[Z,...interior]:[...interior,O];let weights=wts(nodes.length,seed),M=moments(nodes,weights,N+5),I=interval(M.slice(0,N+1)),bound=side==="lo"?I.L:I.U,P=side==="lo"?I.loNode:I.hiNode;ck(bound.cmp(M[N+1])===0,"principal next moment");ck(equal(P,prod(nodes)),"node polynomial");ck(nodes.every(x=>val(P,x).cmp(Z)===0),"nodes");ck(ev(side==="lo"?I.lo:I.hi,M).cmp(Z)===0,"node square");let T=recurse(M);ck(T.status==="boundary"&&T.at===N+1&&equal(T.P,P),"boundary detection");boundaries++;let bad=M.slice();bad[N+2]=bad[N+2].add(q(1,100000));let B=recurse(bad);ck(B.status==="rejected-boundary"&&B.at===N+2,"boundary corruption");rejections++;let earlier=M.slice(0,N+2);earlier[N+1]=side==="lo"?bound.sub(q(1,100000)):bound.add(q(1,100000));let E=recurse(earlier);ck(E.status==="rejected"&&E.at===N+1,"outside interval");rejections++;groups.push({type:"principal",N,side,seed,nodes,weights,M,I,boundaryAt:T.at,badAt:B.at,outsideAt:E.at});principal++;
}
for(let seed=1;seed<=16;seed++){let nodes=Array.from({length:15},(_,i)=>q(i+1,17)),weights=wts(nodes.length,seed),M=moments(nodes,weights,13),T=recurse(M);ck(T.status==="strict","strict support");for(let n=0;n<=12;n++){let I=T.trace[n],v=M[n+1];ck(I.L.cmp(v)<0&&v.cmp(I.U)<0,"strict moment");let midpoint=I.L.add(I.U).div(q(2));let mid=recurse([...M.slice(0,n+1),midpoint]);ck(mid.status==="strict","interior admission");let a=[...M.slice(0,n+1),I.L],b=[...M.slice(0,n+1),I.U];ck(recurse(a).status==="boundary"&&recurse(b).status==="boundary","endpoint admission");}strict++;groups.push({type:"strict",seed,nodes,weights,M,trace:T.trace});}
let uniform=Array.from({length:14},(_,i)=>q(1,i+1)),U=recurse(uniform);ck(U.status==="strict","uniform");ck(U.trace[0].L.cmp(Z)===0&&U.trace[0].U.cmp(O)===0,"mean limits");ck(U.trace[1].L.cmp(q(1,4))===0&&U.trace[1].U.cmp(q(1,2))===0,"second limits");groups.push({type:"uniform",moments:uniform,trace:U.trace});
const S=[2,5,10,17,26,37,50],a=2,b=50,h=1,sq=[1,2,3,4,5,6,7],nodes=S.map(z=>q(z-a,b-a)),G=[Z,q(143,256),Z,q(13,32),Z,q(9,256),Z],L=[q(429,2048),Z,q(1287,2048),Z,q(325,2048),Z,q(7,2048)],MG=moments(nodes,G,6),ML=moments(nodes,L,6);ck(equal(MG.slice(0,6),ML.slice(0,6)),"597 shared moments");let I5=interval(MG.slice(0,6));ck(I5.L.cmp(MG[6])===0&&I5.U.cmp(ML[6])===0,"597 exact next moment");let EG=sum(G.map((w,i)=>w.div(q(sq[i]**3)))),EL=sum(L.map((w,i)=>w.div(q(sq[i]**3))));ck(EG.cmp(q(469,6144))===0&&EL.cmp(q(88069,376320))===0,"597 exact force kernel");groups.push({type:"run597",nodes,G,L,MG,ML,I5,EG,EL});
for(let seed=0;seed<20;seed++){let weights=seed===0?G:seed===1?L:wts(nodes.length,seed),z=S.map(v=>q(b-v,b-h)),M=moments(z,weights,41);for(let twice of [1,2,3,4,6]){let s=q(twice,2),actual=sum(weights.map((w,i)=>w.mul(q(7,sq[i]).pow(twice)))),Qmax=q(b-a,b-h),coef=O,partial=O,records=[];for(let N=0;N<=40;N++){if(N){coef=coef.mul(s.add(q(N-1))).div(q(N));partial=partial.add(coef.mul(M[N]));}let next=coef.mul(s.add(q(N))).div(q(N+1)),ratio=s.add(q(N+1)).div(q(N+2));if(ratio.cmp(O)<0)ratio=O;let r=Qmax.mul(ratio);ck(partial.cmp(actual)<=0,"positive kernel tail");if(r.cmp(O)<0){let bound=next.mul(Qmax.pow(N+1)).div(O.sub(r));ck(actual.sub(partial).cmp(bound)<=0,"uniform tail");records.push({N,partial,bound,r,actual});tailChecks++;}}groups.push({type:"kernel-tail",seed,twice,weights,z,actual,records});}}
const compact={run:600,assertions,groups:groups.length,principal,boundaries,rejections,strict,tailChecks,scope:"all-order strict Hausdorff moment admission, boundary recurrence and inverse-power aperture error; conventional conditional model only"};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,raw:groups}:compact));
```

## Original compact result
```json
{"run":600,"assertions":53059,"groups":248,"principal":130,"boundaries":130,"rejections":260,"strict":16,"tailChecks":2000,"scope":"all-order strict Hausdorff moment admission, boundary recurrence and inverse-power aperture error; conventional conditional model only"}
```
Full mode emits 248 groups and 962504 ASCII bytes including final newline.
