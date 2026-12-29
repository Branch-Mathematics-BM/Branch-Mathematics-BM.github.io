# Run 556 — Signed cyclic nonlinear dissipation and forced Tree dimension
Date: 2026-12-28, 22:30 UTC scheduled research. Status: derived, exact rational replay verified; staged for next daily publication. Why: Run 555 solves two interacting states; determine what additional dimensions force when a Tree has a cyclic feedback obligation. Do not infer stability from individual Branch or pair certificates.

## Source and scope
Frozen BM V1 (https://branch-mathematics-bm.github.io/branch-mathematics.html, git blob 595ef7739f513d3dc944f733aca4e80327222636), §§2–6,9,22: typed Branch operations, Tree integration and receiver-law Root. This is an explicitly declared ODE receiver, not a law forced on all BM Trees. The mathematical comparison is Arcak and Sontag, "Diagonal stability of a class of cyclic systems and its connection with the secant criterion," Automatica 42 (2006) 1531–1537, https://doi.org/10.1016/j.automatica.2006.04.009; author copy https://www.sontaglab.org/FTPDIR/arcak_sontag_automatica06.pdf. The signed cyclic criterion is established ordinary mathematics; this is a derivation and implementation of its BM construction interface, not a novelty claim. No GURF/SHGD physical parameters or holdout readings are used.

## Declared native laws
n≥3, indices mod n, a_i>0, k_i real, h_i(x_i)>0, continuous f_i(x_i) with x_i f_i(x_i)>0 for x_i≠0 and f_i(0)=0, on intervals containing 0 in their interior. Update Branch i: x_i'=(-a_i f_i(x_i)+k_i f_{i-1}(x_{i-1}))/h_i(x_i). A receiving Tree demands a separable strictly decreasing positive storage V(x)=Σ_i w_i∫_0^{x_i}h_i(t)f_i(t)dt, positive w_i. The integral is positive for nonzero x_i, including negative x_i. By differentiation:
V'=-Σ_i w_i a_i f_i²+Σ_i w_i k_i f_i f_{i-1}.

Normalize u_i=√(w_i a_i) f_i. Define t_i=|k_i|√(w_i/w_{i-1})/√(a_i a_{i-1}), σ_i=sign(k_i). Then V'=-u^T Q u, Q=I-(S+S^T)/2, S_{i,i-1}=σ_i t_i, otherwise zero. For n≥3 each directed edge gives one distinct symmetric edge. Strict negative away from origin iff Q≻0: sufficiency immediate; necessity because independent continuous sign-preserving f_i attain a full neighborhood of zero, so scale any nonpositive quadratic direction into that neighborhood. n=2 has two contributions to one off-diagonal; Run 555, not this ring formula.

## Exact existence of diagonal weights
Assume k_i≠0. Product telescopes: Π t_i = G=Π |k_i|/a_i. Signs also have invariant Πσ_i=s. Write g=G^(1/n). The exact strict certificate exists iff
* positive sign product s=+1: G<1;
* negative sign product s=-1: G<sec(π/n)^n.

Necessity: let θ=0 for s=+1 and θ=π/n for s=-1; choose a complex vector z with |z_i|=1 and z_i/z_{i-1}=σ_i exp(iθ). Consistency holds since Πσ_i exp(inθ)=1. The Hermitian form is z*Qz=n−cos(θ)Σ t_i, real. A real symmetric PD matrix is also PD on nonzero complex vectors (split real and imaginary parts). AM–GM gives Σt_i≥ng, hence PD implies g cosθ<1. This argument is independent of the weights.

Sufficiency: force t_i=g by w_i/w_{i-1}=g² a_i a_{i-1}/k_i²; the product of these ratios is exactly 1, so choose one positive weight and recurse, obtaining all positives and cycle closure. Now S/g is the signed orthogonal cyclic shift P, with P^n=sI and eigenvalues exp(i(2πj+φ)/n), φ=0 if s=+1 or π if s=-1. P^T=P^{-1}, so Q eigenvalues are 1−g cos((2πj+φ)/n), j=0..n−1. Minimum is 1−g cosθ. This constructs a strict certificate under the same gate. It also gives the optimal normalized minimum eigenvalue among all weights: the complex unit-magnitude test yields λ_min(Q)≤[n−cosθ Σt_i]/n≤1−g cosθ, and balanced weights attain it. For a zero k_i, delete the edge; the remaining directed graph is disjoint directed chains. Choose positive weights recursively along each chain to make every nonzero t_i≤ε<1. Every row has off-diagonal absolute sum ≤ε, so Q≻0 (or use 2|u_i u_j|≤u_i²+u_j²); no cyclic constraint remains.

## Interpretation and limits
With balanced weights λ=1−g cosθ>0, V'≤−λΣ w_i a_i f_i². If the declared flow is well-posed and forward sublevel sets of V are compact inside the domain, trajectories remain in those sublevels, and LaSalle's invariance principle (or the uniform positive bound away from zero on each compact annulus) gives convergence to the origin. No time-rate estimate without a comparison between storage and f². Equality fails strict certification but does not settle actual stability; e.g. negative loop a_i=1,k=(-2,2,2), linear responses gives eigenvalues with zero real part, whereas unequal damping can change flow stability. The strict gate is over this separable storage class only. No arbitrary multi-cycle graph conclusion. Positive feedback n=3 with all a_i=1,k_i=3/2 and unit weights passes each 2×2 principal block (diagonal1; offdiag−3/4), yet the all-ones eigenvector has eigenvalue −1/2. Negative feedback with n=3,a_i=1,k=(-3/2,3/2,3/2) yields G=27/8<8, balanced weights 1, min eigenvalue 1/4. For n=4 negative feedback, G<4; for n=6, G<64/27. Individual threshold tests cannot turn all admitted systems into common-weight switching systems. Example t=(3/2,3/2,3/2) with negative sign product has valid balanced certificate; for a fixed unbalanced choice t=(6,3/4,3/4), same product 27/8, an edge violates the 2×2 minor. The gate asserts existence, not safety of arbitrary weights.

## Implementation and verification
Synthetic finite exact rational replay: construct integer symmetric 2dQ for t_i signed numerator/d. Compute leading principal determinants by exact pivoted fraction-free Bareiss elimination, use Sylvester strict PD; compare to product inequality using integer arithmetic for n=3,4,6. For each sign mask in balanced tests check equivalence, including exact boundaries. For unequal choices check necessary gate and gauge-invariant minors, count positive certificates and gate-only cases. Zero-edge chains use small gains, verify positive definiteness; nonlinear algebra checks integer response values in independent direct and expanded expressions. This is a finite test, not the proof. Deterministic pseudorandom fixture; no data from the physical world, no timing claim.

```js
"use strict";
// Run 556: exact rational cyclic dissipation; no external inputs.
const rows=[], checks={balanced:0,unequal:0,zero:0,energy:0,assertions:0,unequalPD:0,unequalGateOnly:0,balancedEquality:0};
function ok(a){checks.assertions++;if(!a)throw Error("assertion "+checks.assertions);}
function prod(a){return a.reduce((x,y)=>x*BigInt(y),1n);}
function det(A){A=A.map(r=>r.map(BigInt));let p=1n,sg=1n;for(let j=0;j<A.length-1;j++){if(A[j][j]===0n){let i=j+1;while(i<A.length&&A[i][j]===0n)i++;if(i===A.length)return 0n;[A[i],A[j]]=[A[j],A[i]];sg=-sg;}let v=A[j][j];for(let i=j+1;i<A.length;i++)for(let k=j+1;k<A.length;k++){let z=A[i][k]*v-A[i][j]*A[j][k];if(z%p!==0n)throw Error("nonexact Bareiss");A[i][k]=z/p;}for(let i=j+1;i<A.length;i++)A[i][j]=0n;p=v;}return sg*A.at(-1).at(-1);}
function mat(t,d){let n=t.length,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2*d:0));for(let i=0;i<n;i++){let j=(i+n-1)%n;A[i][j]=A[j][i]=-t[i];}return A;}
function pd(t,d){let A=mat(t,d),m=A.map((_,i)=>det(A.slice(0,i+1).map(r=>r.slice(0,i+1))));return {pass:m.every(x=>x>0),minors:m.map(String)};}
function gate(t,d){let p=prod(t),n=t.length,D=BigInt(d)**BigInt(n);if(p>=0n)return p<D?1:p===D?0:-1;p=-p;let [U,V]=n===3?[8n,1n]:n===4?[4n,1n]:[64n,27n];return p*V<D*U?1:p*V===D*U?0:-1;}
function gauged(t){return t.map((x,i)=>i?Math.abs(x):Math.abs(x)*(prod(t)<0n?-1:1));}
function test(t,d,kind){let P=pd(t,d),G=gate(t,d),Q=pd(gauged(t),d);ok(JSON.stringify(P)===JSON.stringify(Q));ok(!P.pass||G===1);if(kind==="balanced"){ok(P.pass===(G===1));if(G===0){checks.balancedEquality++;ok(P.minors.at(-1)==="0");}}if(kind==="unequal"){if(P.pass)checks.unequalPD++;else if(G===1)checks.unequalGateOnly++;}checks[kind]++;rows.push({kind,t,d,gate:G,pd:P.pass,minors:P.minors});}
for(const n of [3,4,6])for(let mask=0;mask<2**n;mask++)for(let k=1;k<=24;k++)test(Array.from({length:n},(_,i)=>((mask>>i)&1?-1:1)*k),8,"balanced");
let seed=556;function random(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m;}
for(const n of [3,4,6])for(let j=0;j<1000;j++){let t=Array.from({length:n},()=> (random(2)?-1:1)*(1+random(22))); // use high bits for sign variation
t=t.map(x=>(random(65536)>32767?-1:1)*Math.abs(x));test(t,8,"unequal");}
for(const n of [3,4,6])for(let k=0;k<n;k++)for(let mask=0;mask<2**n;mask++){let t=Array.from({length:n},(_,i)=>i===k?0:((mask>>i)&1?-1:1));test(t,2,"zero");ok(pd(t,2).pass);}
// Exact nonlinear chain-rule identity on integer response values, arbitrary positive a,w and signed k.
for(const n of [3,4,6])for(let j=0;j<400;j++){let a=Array.from({length:n},()=>1+random(7)),w=Array.from({length:n},()=>1+random(9)),k=Array.from({length:n},()=>random(13)-6),f=Array.from({length:n},()=>random(19)-9);let direct=0,expanded=0;for(let i=0;i<n;i++){let prev=(i+n-1)%n;direct+=w[i]*f[i]*(-a[i]*f[i]+k[i]*f[prev]);expanded-=w[i]*a[i]*f[i]**2;expanded+=w[i]*k[i]*f[i]*f[prev];}ok(direct===expanded);checks.energy++;rows.push({kind:"energy",a,w,k,f,direct,expanded});}
const bad=pd([3,3,3],2);ok(!bad.pass);ok(bad.minors[0]==="4"&&bad.minors[1]==="7");let equal=pd([-2,2,2],1);ok(!equal.pass&&equal.minors.at(-1)==="0");
const summary={run:556,checks,rows:rows.length,counterexamples:{pairwisePassGlobalFail:{t:[3,3,3],d:2,...bad},negativeBoundary:{t:[-2,2,2],d:1,...equal}},scope:"Exact integer replay of rational normalized matrices; proof covers arbitrary real gains. No physical inference."};
console.log(JSON.stringify(process.argv.includes("--full")?{summary,rows}:summary));
```

## Original compact output
```json
{"run":556,"checks":{"balanced":2112,"unequal":3000,"zero":472,"energy":1200,"assertions":15003,"unequalPD":386,"unequalGateOnly":1344,"balancedEquality":48},"rows":6784,"counterexamples":{"pairwisePassGlobalFail":{"t":[3,3,3],"d":2,"pass":false,"minors":["4","7","-98"]},"negativeBoundary":{"t":[-2,2,2],"d":1,"pass":false,"minors":["2","0","0"]}},"scope":"Exact integer replay of rational normalized matrices; proof covers arbitrary real gains. No physical inference."}
```
Full output: --full; 758260 ASCII bytes including newline, 6,784 rows. Original compact output and full deterministic replay must be preserved by publisher. 15,003 assertions. 1,344 unequal matrices pass the existence gate but fail the particular-weight Sylvester test, demonstrating why construction matters. No general diagonal stability novelty or physical validation claimed.
