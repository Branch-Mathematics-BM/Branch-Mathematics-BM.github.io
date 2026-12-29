# Run 590 — Polynomial translation receiver, forced linear rank and sharp action horizon

Date: 2026-12-29 UTC. Status: proved exact over real polynomials and fixed translation laws; integer fixtures independently replayed. No physical inference.

## Why and native contract
The owner's construction problem asks what equations force a receipt dimension and what adding dimensions changes. Runs 585 and 586 proved general polynomial future-equivalence closure and finite control-probe rules, but a general finite stopping procedure neither gives a simple structural rank nor says when a nonlinear representation can beat a linear one. This run derives both for a specific, useful class of systems: additive displacement with polynomial readings. Use the fixed BM task/interaction/Seed contract, not an assertion that Branch Mathematics replaces polynomial algebra.

State x∈R^n; current vector reading H∈R[x_1,...,x_n]^p. Fixed subspace W=im B where B has q independent columns. Allowed actions either (A) arbitrary x→x+Ba, a∈R^q, or (B) only +b_i for each column b_i. Choice independent at each action; no state-dependent availability, no hidden input, all x admitted, exact values, no noise. Query H at any time. All finite actions under mode B produce nonnegative integer coefficient vectors. Zero-length query is included. Same receipt must reproduce every finite future reading and admit a deterministic update for each permitted action.

## Theorem 1: exact restricted translation quotient
Write F_x(u)=H(x+Bu). Every sequence of displacements adds, so future output after a word is F_x(total displacement coordinates). For arbitrary continuous displacements, sameness of all future outputs iff F_x=F_y as polynomials. For positive basis steps, same outputs on all N_0^q implies polynomial identity: a univariate polynomial vanishing on nonnegative integers vanishes identically; induct over q, treating coefficients in remaining variables. q=0 means current output only. Thus the two modes induce the same future equivalence, though not the same distinguishing action counts.

Let c_alpha(x) be the vector coefficient of u^alpha. Coefficient equality is equivalent to polynomial identity and hence the tuple C(x) is an exact receiver of the future classes. Update under a is F_{x+Ba}(u)=F_x(u+a); multivariate binomial expansion gives
c'_beta=Σ_{alpha>=beta} binom(alpha,beta)c_alpha a^{alpha-beta}.
Current output is c_0. This is a deterministic closed update on the image of C, no state reconstruction. Any coefficient constant across all x can be reconstructed from the model, so omit it without loss. For total degree d, top degree d coefficients depend only on H's degree-d homogeneous part at Bu; all are constant across x. At most p·binom(q+d−1,q) real coordinates are sufficient when d>=1 (including any lower constant or dependent entries). This count is not generally minimal and is not a bit count. If d=0, zero coordinates suffice. A repeated or dependent input basis can be reduced to a basis only when the declared action mode law affords the required movements; the positive-step result assumes the actual columns are available.

## Theorem 2: global translation symmetry and forced rank
Define T={v∈R^n : H(z+v)=H(z) for every z∈R^n}. If v is a period, each component of t↦H(z+tv) is a polynomial equal to itself after t→t+1. Subtracting the shift of a nonconstant polynomial of degree l leaves a term of degree l−1 with nonzero coefficient l times its leading coefficient, contradiction over R. Hence it is constant in t, so D_vH(z)=0 for every z. Conversely D_vH≡0 implies t derivative zero along every line, giving the period identity. Stack the coefficient rows of all component gradients; for each component j, monomial alpha, row M_{j,alpha,i}=coeff_alpha(∂_i H_j). Then D_vH≡0 iff Mv=0, hence T=ker M is a linear subspace and dim T=n−rank M.

For W=R^n, F_x≡F_y iff H(z)=H(z+(y−x)) for all z; equivalence iff y−x∈T. Every class is a coset of one fixed linear subspace, even when the current output is nonlinear, has disconnected level sets, or is noninjective. For positive steps along a full basis the same conclusion follows from the polynomial identity in Theorem 1.

For ANY W (including W={0}), a linear receipt Ax is exact iff ker A⊆T. Necessity: for v∈ker A, all z and z+v have same receipt, and current H is required; hence v∈T. Sufficiency: equal Ax implies difference in T, which preserves all translated H. Also A(x+w)=Ax+Aw provides closed update. Therefore r_min^linear=rank M, independent of the subspace W for the all-real source domain, attained by choosing rows of A as any basis of row(M). Construct decoder by choosing right inverse L of the full-row-rank A: AL=I, x−LAx∈ker A⊆T so H(x)=H(LAx). Future readout H(L(Ax+Aw)). For r=0 H is constant and the trivial receiver suffices. This is an exact algebraic rank rule; it is not a lower bound on arbitrary nonlinear coordinates, nor on a restricted source domain. It does not assert a new general observability theorem.

Worked example: H(x,y)=(x+y)^2, T=span(1,−1), rank M=1. Store s=x+y rather than x,y. Add displacement (a,b) by s′=s+a+b; return s′². Current squared value alone does not retain sign under full translations: s=1 and s=−1 agree now but shift +1 yields 4 and 0.

## Theorem 3: nonlinear restricted receiver can be strictly smaller
Take H(x,y,z)=xz+y and W=span(e_x). Translate x only: F_x(u)=(xz+y)+uz. Exact coefficient receipt (s,z)=(xz+y,z); action a updates (s+az,z), current reading s. Two states (1,0,2) and (0,2,2) have same s=2,z=2, hence agree forever. Their difference is not a global period of H: shifting both in z by 1 yields outputs 3 vs 2. The coefficient rows of ∇H=(z,1,x) span all three coordinate directions; T=0. All exact linear receipts, even for restricted W, require rank 3 by theorem 2. Thus two real nonlinear coordinates versus three linear coordinates, with exact construction.

Optional smooth-coordinate lower bound, scoped: if a C^1 receiver R and C^1 decoder express both c0=xz+y and c1=z, then rank D(c0,c1)=2 everywhere (minor in y,z equals 1); chain rule forces output dimension of R >=2. Because the two coefficients are the current reading and difference between +1 reading and current, this applies to a smooth receiver with smooth readout and update. The example attains that smooth lower bound. No claim about arbitrary set-theoretic injections, discontinuous real encodings or finite-precision data. No bound claimed for general nonlinear polynomial realization dimension. In general W-restricted fibre geometry can be nonlinear (s fixed, z fixed here gives affine lines whose direction varies with z); these lines need not be translates of one fixed subspace.

## Theorem 4: sharp universal positive-basis action depth
Let degree H≤d≥1. Difference Q(u)=H(x+Bu)−H(y+Bu) has degree at most d−1 since all u-degree-d terms are independent of x,y. For a q-variable polynomial of degree≤D, the multivariate Newton polynomials N_alpha(u)=Π_i binom(u_i,alpha_i), |alpha|≤D, form a basis by triangular leading terms, and evaluation at the simplex S_D={k∈N_0^q: |k|≤D} is unit triangular in increasing total degree (N_alpha(k)=0 unless alpha≤k, and N_alpha(alpha)=1). This proves vanishing on S_D implies identity, including q=0. Consequently exact future-equivalence for either full or restricted W is decided by H(x+Bk)=H(y+Bk) on S_{d−1}. Under positive basis actions, every k uses exactly |k| actions, so every distinguishable pair can be separated in at most d−1 action steps; universal bound sharp. Number of probes is binom(q+d−1,q); not a minimum probe count for a particular H. In mode A one arbitrary displacement is enough for distinguishable pairs that do not already disagree. No bound by d−1 for arbitrary polynomial dynamics or guarded actions.

Sharp witness one variable, +1 only, H=P_d(t)=t(t−1)...(t−d+1). For initial t=0 and t=1, at each step k=0,...,d−2 both values zero, at k=d−1 the outputs are 0 and d!, unequal. For d=1 this is immediate. Higher dimensions with an unused subspace preserve the witness. Negative steps would change the shortest separation, and arbitrary jumps may distinguish in one step. For constant H, no distinct future classes and no actions needed. The degree drop and this exact delay refine the general polynomial closure result for a commuting translation special case; interpolation itself is standard.

## Infinite alphabet boundary and practical interpretation
If H is nonconstant on all R^n, some polynomial component has at least two different values; its restriction along the segment between those states is continuous, so its image contains an interval. Since current output included, infinitely many exact receiver classes exist, regardless of finite horizon or rank. No finite fixed alphabet suffices. A finite state grid, quantized channel, or specified approximation tolerance is a different contract; choose a real precision model and prove the resulting obligations before quoting bits. The rank here is the number of real linear coordinates, not a memory-size claim.

## External comparison and verification
Classical nonlinear polynomial systems already have finite observability and algebraic realization theory: E. D. Sontag and Y. Rouchaleau, 1976, [On discrete-time polynomial systems](https://sontaglab.org/FTPDIR/polynomialsystems76.pdf). Theorems above are directly derived specializations using polynomial identity, ordinary linear algebra, multivariate Newton interpolation and chain rule. No novelty or general runtime superiority claim. Compare general finite closure Run585 and continuous probe sufficiency Run586. Here exact commuting structure eliminates need to iterate ideals and gives sharp d−1 depth, explicit coefficient transformation, coset structure when full translations are allowed, and an exact linear-vs-nonlinear construction. No physics or new observation.

Replay: 145 integer polynomial systems (88 generated, 56 known-rank sums of squared independent linear forms, one restricted witness), dimensions 1–4, up to degree 5; all source grid points {-1,0,1}^n. Exact BigInt sparse expansion vs direct substitution/evaluation, polynomial shift composition, fraction-free rank with independently evaluated gradient samples, all pair comparisons on each grid, full-translation coefficient-kernel matching and restricted sufficient-kernel test. 504,087 assertions (427,488 pair checks, 202 rank checks, 69,477 direct probe checks, 6,171 updates, additional restricted and sharp witnesses); 63 restricted pairs agree even though they are not global periods. 20 degree-sharp direct-product witnesses. Full output records every generated polynomial, translation columns, coefficient rows, source grid, coefficients and direct probe values, plus sharp witnesses. Finite replay is verification, not the universal proof. No latency comparisons or physical inference. Run node run590.js or node run590.js --full.

## Original program
```js
// Run 590: exact integer replay; node run590.js [--full]
"use strict";
let assertions=0;const check=(x,m)=>{assertions++;if(!x)throw Error(m||"assertion "+assertions)};
const key=a=>a.join(","),zero=n=>Array(n).fill(0),sum=a=>a.reduce((s,x)=>s+x,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
const vec=(n,k)=>{const a=zero(n);a[k]=1;return a};
let seed=590;const rand=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)%n;
function terms(p){return [...p].map(([a,c])=>[a===""?[]:a.split(",").map(Number),c])}
function add(p,a,c){const k=key(a);const v=(p.get(k)||0n)+c;if(v)p.set(k,v);else p.delete(k)}
const poly=rows=>{let p=new Map();for(let [a,c] of rows)add(p,a,BigInt(c));return p};
function mul(p,q){let r=new Map();for(let [a,c] of terms(p))for(let [b,d] of terms(q))add(r,a.map((v,j)=>v+b[j]),c*d);return r}
function sub(P,x,B){const m=B.length;let out=new Map();for(let [a,c] of terms(P)){
 let t=poly([[zero(m),c]]);
 for(let i=0;i<a.length;i++){let L=poly([[zero(m),x[i]],...B.map((b,j)=>[vec(m,j),b[i]])]);for(let q=0;q<a[i];q++)t=mul(t,L)}
 for(let [b,e] of terms(t))add(out,b,e)
 }return out}
function ev(P,x){let y=0n;for(let [a,c] of terms(P)){let t=c;for(let i=0;i<a.length;i++)t*=BigInt(x[i])**BigInt(a[i]);y+=t}return y}
function derivative(P,i){let p=new Map();for(let [a,c] of terms(P))if(a[i]){let b=[...a];b[i]--;add(p,b,c*BigInt(a[i]))}return p}
function simplex(n,d){if(n===0)return [[]];let a=[];for(let i=0;i<=d;i++)for(let b of simplex(n-1,d-i))a.push([i,...b]);return a}
function grid(n){return n===0?[[]]:[-1,0,1].flatMap(x=>grid(n-1).map(a=>[x,...a]))}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rank(M,n){let A=M.map(r=>r.map(BigInt)),r=0;for(let c=0;c<n;c++){let k=A.findIndex((v,i)=>i>=r&&v[c]!==0n);if(k<0)continue;[A[k],A[r]]=[A[r],A[k]];for(let i=r+1;i<A.length;i++)if(A[i][c]){let a=A[r][c],b=A[i][c];A[i]=A[i].map((v,j)=>a*v-b*A[r][j]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(v=>v/g)}r++}return r}
function coeffRows(H,n){let rows=[];for(let P of H){let D=Array.from({length:n},(_,i)=>derivative(P,i));let K=new Set(D.flatMap(p=>[...p.keys()]));for(let k of K)rows.push(D.map(p=>p.get(k)||0n))}return rows}
function sig(P){return JSON.stringify([...P].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([a,c])=>[a,String(c)]))}
function observation(H,x){return H.map(P=>String(ev(P,x)))}
function move(x,B,u){return x.map((v,i)=>v+sum(B.map((b,j)=>b[i]*u[j])))}
const records=[];let pairChecks=0,rankChecks=0,updateChecks=0,probeChecks=0,nonlinearExtraPairs=0;
function test(H,n,B,label,knownRank){
 const d=Math.max(0,...H.flatMap(p=>terms(p).map(([a])=>sum(a)))),k=Math.max(0,d-1),M=coeffRows(H,n),r=rank(M,n);
 // Independent derivative evaluation by explicit differentiated monomials, not coefficient-row generation.
 const grad=(P,x,i)=>terms(P).reduce((v,[a,c])=>{if(!a[i])return v;let t=c*BigInt(a[i]);for(let j=0;j<n;j++)t*=BigInt(x[j])**BigInt(a[j]-(i===j?1:0));return v+t},0n);
 let samples=simplex(n,k).flatMap(x=>H.map(P=>Array.from({length:n},(_,i)=>grad(P,x,i))));
 check(rank(samples,n)===r,"gradient rank");rankChecks++;if(knownRank!==undefined){check(knownRank===r);rankChecks++}
 const points=grid(n),S=simplex(B.length,k);
 const fullRank=B.length===n&&rank(B,n)===n;
 const translate=points.map(x=>H.map(P=>sub(P,x,B)));
 const sigs=translate.map(v=>v.map(sig).join("|"));
 const values=points.map(x=>JSON.stringify(S.map(u=>observation(H,move(x,B,u)))));
 for(let i=0;i<points.length;i++){
  for(let u of S){for(let j=0;j<H.length;j++){check(ev(translate[i][j],u)===ev(H[j],move(points[i],B,u)));probeChecks++}}
  // Polynomial coefficient update uses substitution, independent of source update and evaluation.
  let a=B.map((_,j)=>j%2?0:1),L=Array.from({length:B.length},(_,j)=>vec(B.length,j));
  for(let j=0;j<H.length;j++){check(sig(sub(translate[i][j],a,L))===sig(sub(H[j],move(points[i],B,a),B)));updateChecks++}
  for(let j=0;j<i;j++){
   let eq=sigs[i]===sigs[j];check(eq===(values[i]===values[j]),"short probe equivalence");pairChecks++;
   const delta=points[i].map((x,t)=>BigInt(x-points[j][t])),ker=M.every(row=>row.reduce((s,v,t)=>s+v*delta[t],0n)===0n);
   check(!ker||eq,"linear global receipt always sufficient");pairChecks++;
   if(fullRank){check(eq===ker,"translation kernel");pairChecks++}else if(eq&&!ker)nonlinearExtraPairs++;
  }
 }
 records.push({label,n,d,k,rank:r,columns:B,H:H.map(p=>terms(p).map(([a,c])=>[a,String(c)])),coefficientRows:M.map(row=>row.map(String)),states:points.length,probes:S.length,classes:new Set(sigs).size,fullRank,fixtureStates:points.map((x,i)=>({x,coefficients:translate[i].map(p=>terms(p).map(([a,c])=>[a,String(c)])),probeValues:JSON.parse(values[i])})),probeInputs:S});
}
function mkRandom(n,d){const S=simplex(n,d);let rows=[];for(let i=0;i<8;i++)rows.push([S[rand(S.length)],rand(7)-3]);return poly(rows)}
for(let n=1;n<=4;n++)for(let k=0;k<22;k++){
 let d=1+k%5,H=Array.from({length:1+k%2},()=>mkRandom(n,d));
 let I=Array.from({length:n},(_,j)=>vec(n,j));let B=k%3===0?I:k%3===1?I.slice(0,Math.max(0,n-1)):I.map((b,j)=>b.map((v,i)=>v+(j===i+1?1:0)));
 test(H,n,B,"random-"+n+"-"+k)
}
// A fixed known rank family: squared independent linear forms with upper triangular pivot block.
for(let n=1;n<=4;n++)for(let r=0;r<=n;r++)for(let k=0;k<4;k++){
 let C=Array.from({length:r},(_,i)=>Array.from({length:n},(_,j)=>j===i?1:j>i?rand(5)-2:0));
 let P=new Map();for(let row of C){let L=poly(row.map((v,j)=>[vec(n,j),v]));for(let [a,c] of terms(mul(L,L)))add(P,a,c)}
 test([P],n,Array.from({length:n},(_,j)=>vec(n,j)),"known-"+n+"-"+r+"-"+k,r)
}
const h=poly([[[1,0,1],1],[[0,1,0],1]]);test([h],3,[[1,0,0]],"restricted-xz-plus-y",3);
const nonlinear=[];
for(const x of grid(3))for(const y of grid(3)){
 let c=x=>[x[0]*x[2]+x[1],x[2]];
 let eq=key(c(x))===key(c(y));check(eq===[-3,0,2,7].every(u=>ev(h,[x[0]+u,x[1],x[2]])===ev(h,[y[0]+u,y[1],y[2]])));
 if(eq&&key(x)!==key(y)&&nonlinear.length<12)nonlinear.push({x,y,signature:c(x)});
}
// Sharp horizon for positive unit steps; P_d(t)=(t)_d. Direct product only, independent of expansion.
let sharp=[];
for(let d=1;d<=20;d++){let P=x=>{let y=1n;for(let i=0;i<d;i++)y*=BigInt(x-i);return y};let first=-1,rows=[];
 for(let t=0;t<=d+1;t++){let a=P(t),b=P(t+1);if(a!==b&&first<0)first=t;rows.push([t,String(a),String(b)])}
 check(first===d-1);sharp.push({d,first,rows})
}
const compact={run:590,assertions,systems:records.length,pairChecks,rankChecks,probeChecks,updateChecks,nonlinearExtraPairs,nonlinear,sharp:sharp.map(x=>({d:x.d,first:x.first})),scope:"fixed real polynomial outputs under translations; exact integer fixtures, no floating precision or general nonlinear coordinate minimum",fullGroups:records.length+1};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,raw:[...records,{sharp}]}:compact));
```

## Original compact result
```json
{"run":590,"assertions":504087,"systems":145,"pairChecks":427488,"rankChecks":202,"probeChecks":69477,"updateChecks":6171,"nonlinearExtraPairs":63,"nonlinear":[{"x":[-1,-1,-1],"y":[0,0,-1],"signature":[0,-1]},{"x":[-1,-1,-1],"y":[1,1,-1],"signature":[0,-1]},{"x":[-1,-1,0],"y":[0,-1,0],"signature":[-1,0]},{"x":[-1,-1,0],"y":[1,-1,0],"signature":[-1,0]},{"x":[-1,0,-1],"y":[0,1,-1],"signature":[1,-1]},{"x":[-1,0,0],"y":[0,0,0],"signature":[0,0]},{"x":[-1,0,0],"y":[1,0,0],"signature":[0,0]},{"x":[-1,0,1],"y":[0,-1,1],"signature":[-1,1]},{"x":[-1,1,0],"y":[0,1,0],"signature":[1,0]},{"x":[-1,1,0],"y":[1,1,0],"signature":[1,0]},{"x":[-1,1,1],"y":[0,0,1],"signature":[0,1]},{"x":[-1,1,1],"y":[1,-1,1],"signature":[0,1]}],"sharp":[{"d":1,"first":0},{"d":2,"first":1},{"d":3,"first":2},{"d":4,"first":3},{"d":5,"first":4},{"d":6,"first":5},{"d":7,"first":6},{"d":8,"first":7},{"d":9,"first":8},{"d":10,"first":9},{"d":11,"first":10},{"d":12,"first":11},{"d":13,"first":12},{"d":14,"first":13},{"d":15,"first":14},{"d":16,"first":15},{"d":17,"first":16},{"d":18,"first":17},{"d":19,"first":18},{"d":20,"first":19}],"scope":"fixed real polynomial outputs under translations; exact integer fixtures, no floating precision or general nonlinear coordinate minimum","fullGroups":146}
```
