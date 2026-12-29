# Run 593 — Minimal affine-execution polynomial continuation receiver

Date: 2026-12-29 UTC. Status: exact structural mathematics for globally defined affine action maps and polynomial outputs; independently replayed. Staged, not yet live. No physical predictions or new fundamental law.

## Why
Run 585 gives finite semantic observability for arbitrary polynomial transition maps via stabilization of a polynomial pair ideal. Run 590 gives exact polynomial probes for translations. Here we deliberately restrict the action maps to affine ones, but allow arbitrary polynomial present output and arbitrary finite switching. This restriction forces a finite-dimensional linear space of future observables, so one can derive an exact minimum number of receiver coordinates if both readout and update must themselves be affine. It addresses the owner's question about what mathematical structure forces a Tree or Seed architecture instead of choosing a size. This is an exact specialization of ordinary polynomial lifting and observability, not an invented alternative to algebra.

## Contract and notation
State x∈R^n, n≥1. Every action a in a fixed finite alphabet (at least one) is total, deterministic f_a(x)=A_a x+b_a with real coefficients. No guards, hidden modes, changing parameters or process noise. Observable vector H(x)=(H₁(x),…,H_q(x)) has real polynomial components of total degree at most d≥0. Include empty action word. A receiver T(x) with k real-valued coordinates is exact for affine execution if there exist fixed affine maps, for every x and action:

  H(x)=D T(x)+e,
  T(f_a(x))=F_a T(x)+g_a.

Future output equivalence means H(f_w(x))=H(f_w(y)) for every finite word w, including empty. The decoder is affine because the contract demands affine execution and readout, not because all possible applications should use it. No requirement of finite-precision bit storage. Frozen BM V1 §§2–6, 9 define structural receiver context; the affine-action contract here is explicitly declared.

## Finite polynomial pullback space
Let P_d be real polynomials in n variables of total degree ≤d. Monomials x^α with |α|≤d form a basis. Stars and bars gives dim P_d=binom(n+d,d). Constants do not distinguish two source states, so define V_d=P_d/R, dimension D₀=binom(n+d,d)−1 (use D₀ rather than D, decoder matrix above). Pullback L_a[p]=[p∘f_a] is well defined and linear: affine substitution cannot increase total degree and constants remain constants. Choosing zero constant representative realizes each class as its vector of nonconstant monomial coefficients; the constant discarded in the update is saved separately.

Let W₀=span{[H_i]}, r₀=dim W₀. Define

  W_{k+1}=W_k+Σ_a L_a W_k.

Inductively W_k is exactly the span of classes of output polynomials after words of length at most k. Order of composition: prepend a to a word means compose its output polynomial on the right with f_a. All finite words are generated in this way. W_k⊆W_{k+1}. At equality W_k=W_{k+1}, all L_a W_k⊆W_k, so every later space is identical. If r₀>0, each strict step increases dimension by at least one, and the first stable depth K satisfies K≤D₀−r₀. If r₀=0, all outputs are constant, W=0 and K=0 regardless of transition. Let W=W_K and r=dim W.

## Exact future equivalence on original source states
Choose basis p₁,…,p_r of W with zero constant terms. Define T*(x)=(p₁(x),…,p_r(x)). Then

  x ≡future y  iff  T*(x)=T*(y)
               iff  H(f_w(x))=H(f_w(y)) for every |w|≤K.

Proof: class equality means an affine linear combination (constant remainder) of representative polynomials. Each future output class lies in W, so equality of T* forces every output equality. Conversely each basis class is a linear combination of finitely many actual word outputs of length ≤K; equality of these implies equality of T*, with constants canceling. This is exact on actual x,y, not fabricated independent values of lifted monomials. A finite sufficient horizon is found by rank growth, but K need not be the first semantic separation horizon on R^n. For example H=x³ is already injective, while translation x→x+1 produces independent classes x³,x²,x and K=2; no extra word is needed to distinguish real x,y, even though the affine-readout and affine-update contract still needs 3 coordinates.

## Receiver implementation and minimality (main result)
For each action a expand in the basis:

  p_i(f_a(x))=Σ_j F_{a,ij} p_j(x)+g_{a,i}
  H_i(x)=Σ_j D_{ij} p_j(x)+e_i.

Existence follows from invariance and inclusion; coefficients are unique because the basis classes are linearly independent modulo constants. Since p_j(0)=0, g_{a,i}=p_i(b_a) and e_i=H_i(0). Thus T* exactly meets the declared contract. Ordinary polynomial coefficient algebra provides a constructive finite algorithm: generate action pullback matrices, row-reduce modulo constants until stable, and solve the above linear identities. For rational input coefficients, exact rational arithmetic suffices; no approximate rank cutoff is needed.

Lower bound is stronger than restricting the candidate receiver to polynomial coordinates. Let any T=(t₁,…,t_k) of real-valued functions on all R^n satisfy both affine identities, without assuming its coordinates are polynomial or continuous. In the real vector space of all real-valued functions modulo constants, U=span{[t_j]} has dim U≤k. Affine output readout says [H_i]∈U, and affine updates say L_a U⊆U, where L_a acts by composition. Therefore W⊆U by induction over words. Distinct polynomial classes remain independent as real-valued functions modulo constants on all R^n, because a polynomial identically zero on R^n is the zero polynomial. Consequently k≥dim W=r. The polynomial T* attains it. In this exact affine-execution contract, minimal real coordinate count is r, even allowing more general encoders. This does NOT imply that arbitrary nonlinear readout or nonlinear update needs r, nor that r is the source dimension or that r bits suffice. In the constant-output case k=0 and no state storage needed for these outputs.

## Worked structures
1. H=x² with f(x)=x+1. H∘f=x²+2x+1, so constant-free future span is {x,x²}. T=(x,s=x²), update (x+1,s+2x+1), readout s. The extra coordinate is forced by the affine readout/update contract (r=2), while nonlinear readout x↦x² permits one coordinate. FOIL is ordinary algebra and generates the cross term 2x. H=x² with f(x)=−x instead requires only s, unchanged; equal current outputs are future-equivalent. Merely degree two does not imply two coordinates.

2. H=x²+y² with f(x,y)=(-y,x): one scalar s remains unchanged, although ambient polynomial class dimension D₀=5. This retains radial magnitude squared, not orientation or full original state. Adding translations could destroy that invariant subspace.

3. For a degree-one shift with coordinates (x₁,…,x_n) and f=(x₂,…,x_n,0), H=x₁, future classes are x₁,…,x_n and K=n−1. States 0 and e_n have equal outputs through n−2 actions, different at n−1. Thus the bound D₀−r₀ is sharp for real source states in this family, including n=1 with immediate separation. In one dimension with f=x+1 and H(x)=x(x−1)…(x−d+1), degree d≥1, successive finite differences lower degree by exactly one until constant, and classes span ranks 1 through d. States 0 and 1 agree for k=0,…,d−2 and differ at d−1; this recovers the Run 590 sharp example, not a second novelty claim.

4. Full polynomial row dimension can be forced with diagonal scaling: let f(x)=diag(λ₁,…,λ_n)x with distinct prime λ_i. Pick H=sum of all nonconstant monomials of degree≤d. On monomial x^α the pullback eigenvalue is λ^α, distinct by unique prime factorization. The D₀ rows at powers k=0,…,D₀−1 have a Vandermonde determinant ∏_{i<j}(μ_j−μ_i)≠0 for distinct eigenvalues μ. Hence r=D₀ and K=D₀−1. This proves maximal linear row growth in the contract, but not that these diagonal cases require K actions for distinguishing *actual* original states. Verified ranks up to n=3,d=3,D₀=19.

## Independent comparison and limits
The classical operator is the Koopman pullback. Brunton, Brunton, Proctor and Kutz, *Koopman invariant subspaces and finite linear representations of nonlinear dynamical systems for control* (https://arxiv.org/abs/1510.03007), study finite invariant observable subspaces; Sontag and Rouchaleau, *On discrete-time polynomial systems* (https://sontaglab.org/FTPDIR/polynomialsystems76.pdf), study finite procedures for external behavior in a broader algebraic setting. This result is an elementary affine-action specialization with constants removed and a precisely scoped affine execution minimum; neither a novelty claim nor a general nonlinear linearization. In particular, we do not require the original state itself to be present or claim global state reconstruction. A full monomial lift with D₀ coordinates is a valid conventional baseline; r≤D₀ achieves the smallest possible coordinate count within the contract. No runtime benchmark or universal advantage beyond reduction in this exact count over the full lift; optimized linear observability reduction is the baseline, not an inferior competitor.

When f is genuinely nonlinear, composition may increase degree, so this finite fixed-degree closure fails (e.g. f=x²,H=x gives x,x²,x⁴,… independent modulo constants). The Run 585 polynomial ideal method has a different guarantee; it does not imply finite affine execution. Restricted source domains can impose polynomial identities, requiring quotient by functions vanishing on that source domain rather than all R^n. Changing action laws or hidden context invalidates the contract. For nonconstant H, its image on connected R^n contains infinitely many output values, so no finite exact binary alphabet can supply every output without additional side information; real coordinate count is not fixed bit width. No robustness/finite numerical precision claim.

## Reproducible exact replay
The program below builds coefficient pullbacks by multiplying elementary affine polynomials, generates primitive integer basis rows using exact fraction-free elimination, and solves affine relations with integer numerator coefficients and denominators. It validates relation identities coefficient by coefficient, independently evaluates every action and monomial at original source points, tests decoded outputs and updates against direct state trajectories, and compares the rank at each length with independent explicit word enumeration and simplex-node evaluations. The latter is unisolvent modulo constants: the triangular multivariate Newton basis ∏_i binom(x_i,α_i) at integer nodes β with |β|≤d has zero entries unless β≥α coordinatewise, unit diagonal in total-degree order. Differences against zero remove constant, giving equivalently exact class rank. Both representations use exact integer elimination; independent data generation (not a second rank algorithm). On every fixture the enumerated horizon covers the actual stable rank depth; all tested source pairs therefore compare the complete finite sufficient word signature vs receipt equality. Some enumerate one extra level. Exact finite replay, mathematical proof general.

136 systems: seven exact shift families, eight falling-factorial families, radial rotation/reflection/translation/constant examples, nine diagonal Vandermonde families, 108 signed affine random fixtures (seed 593, n=1..3,d=1..3; one to three actions, one or two output components, including constant cases). 157671 exact assertions; 33891 original-state pair comparisons, 86073 direct scalar action/readout checks, 542 independent word-rank checks, 1509 coefficient relation constructions. All 136 word enumeration depths cover the corresponding plateau. Full 136 groups, 3161620 ASCII bytes inclusive final newline; records contain all coefficients, action matrices, pullbacks, basis, affine update/decoder coefficients, actual probe inputs/readings and receipts, rank schedule and witnesses. Node.js default compact, --full complete. BigInts serialized as decimal strings, not floating approximations. Replay no statistical or physical evidence.

```js
"use strict";
const full=process.argv.includes("--full"), groups=[];
let checks=0, systems=0, pairChecks=0, scalarChecks=0, wordRankChecks=0, relationChecks=0, horizonHist={}, dimHist={}, special={};
function ck(v,msg){checks++;if(!v)throw Error(msg);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function primitive(v){let g=0n;for(const x of v)g=gcd(g,x);if(!g)return v;if(v.find(x=>x)<0n)g=-g;return v.map(x=>x/g);}
function add(B,row){let v=row.slice();for(const {p,r} of B)if(v[p]){const a=r[p],b=v[p];v=primitive(v.map((x,j)=>a*x-b*r[j]));}let p=v.findIndex(x=>x!==0n);if(p<0)return false;B.push({p,r:primitive(v)});B.sort((x,y)=>x.p-y.p);return true;}
function rank(rows){const B=[];for(const row of rows)add(B,row);return B.length;}
function allExp(n,d){let out=[];function rec(v,left){if(v.length===n){if(left===0)out.push(v);return;}for(let i=0;i<=left;i++)rec([...v,i],left-i);}for(let k=0;k<=d;k++)rec([],k);return out;}
function range(n,values){let arr=[[]];for(let i=0;i<n;i++)arr=arr.flatMap(v=>values.map(x=>[...v,x]));return arr;}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n);}
function same(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i]);}
let seed=593;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const rand=()=>BigInt((rng()>>>16)%5-2);
function run(n,d,label,maps,H,expected=null,witness=null){
 systems++;const E=allExp(n,d), N=E.length,D=N-1,I=new Map(E.map((x,i)=>[x.join(","),i]));
 const zero=()=>Array(N).fill(0n), mon=(v)=>{let p=zero();p[I.get(v.join(","))]=1n;return p;};
 function mul(p,q){let s=zero();for(let i=0;i<N;i++)if(p[i])for(let j=0;j<N;j++)if(q[j]){const e=E[i].map((a,k)=>a+E[j][k]),k=I.get(e.join(","));if(k===undefined)throw Error("unexpected degree");s[k]+=p[i]*q[j];}return s;}
 function evaluate(p,x){return p.reduce((s,c,i)=>c?s+c*E[i].reduce((v,k,j)=>v*x[j]**BigInt(k),1n):s,0n);}
 function apply(f,x){return f.A.map((r,i)=>dot(r,x)+f.b[i]);}
 // Build each monomial pullback by exact product of affine polynomials.
 const pull=maps.map(f=>{const inpol=f.A.map((r,i)=>{let p=zero();p[0]=f.b[i];for(let j=0;j<n;j++){const e=Array(n).fill(0);e[j]=1;p[I.get(e.join(","))]=r[j];}return p;});return E.map(e=>{let p=mon(E[0]);for(let j=0;j<n;j++)for(let k=0;k<e[j];k++)p=mul(p,inpol[j]);return p;});});
 function compose(p,a){const out=zero();for(let i=0;i<N;i++)if(p[i])for(let j=0;j<N;j++)out[j]+=p[i]*pull[a][i][j];return out;}
 // Work modulo constants. Basis rows primitive integer, representing exact rational span.
 let B=[];for(const h of H)add(B,h.slice(1));const r0=B.length, ranks=[r0];let K=0;
 for(;;){const snap=B.map(x=>x.r.slice()),prev=B.length;for(let a=0;a<maps.length;a++)for(const r of snap)add(B,compose([0n,...r],a).slice(1));if(B.length===prev)break;K++;ranks.push(B.length);}
 const basis=B.map(x=>[0n,...x.r]),r=B.length;
 ck(K<=(r0?D-r0:0),"depth bound");if(expected){ck(r===expected.r,"known rank");if(expected.K!==undefined)ck(K===expected.K,"known horizon");}
 // Solve exact affine relation via triangular integer elimination.
 function relation(p){let v=p.slice(1),den=1n,c=Array(r).fill(0n);
  for(let i=0;i<r;i++){const piv=B[i].p,a=B[i].r[piv],b=v[piv];if(!b)continue;
   den*=a;c=c.map(t=>t*a);c[i]+=b;v=v.map((t,j)=>a*t-b*B[i].r[j]);
   let g=den;for(const t of c)g=gcd(g,t);for(const t of v)g=gcd(g,t);if(g>1n){den/=g;c=c.map(t=>t/g);v=v.map(t=>t/g);}
  }
  ck(v.every(x=>x===0n),"span");const c0=den*p[0];let rebuilt=zero();rebuilt[0]=c0;for(let i=0;i<r;i++)for(let j=0;j<N;j++)rebuilt[j]+=c[i]*basis[i][j];
  ck(same(rebuilt,p.map(t=>t*den)),"coefficient relation");relationChecks++;
  return {den,c0,c};
 }
 const decoder=H.map(relation),update=maps.map((_,a)=>basis.map(p=>relation(compose(p,a))));
 // Independently evaluate actual trajectories at simplex nodes; differencing
 // against zero gives an injective evaluation of polynomial classes.
 const nodes=E.map(e=>e.map(BigInt));const probe=n<=3?range(n,[-1n,0n,1n]):[];probe.push(...nodes);
 for(let k=0;k<8;k++)probe.push(Array.from({length:n},rand));
 const pts=[...new Map(probe.map(x=>[x.join(","),x])).values()];
 function receipt(x){return basis.map(p=>evaluate(p,x));}
 function eqRel(rel,z,actual){ck(rel.den*actual===dot(rel.c,z)+rel.c0,"exact direct affine readout");scalarChecks++;}
 for(const x of pts){const z=receipt(x);for(let i=0;i<H.length;i++)eqRel(decoder[i],z,evaluate(H[i],x));
  for(let a=0;a<maps.length;a++){const nx=apply(maps[a],x),nz=receipt(nx);for(let i=0;i<r;i++)eqRel(update[a][i],z,nz[i]);
   for(let i=0;i<N;i++){const val=nx.reduce((v,t,j)=>v*t**BigInt(E[i][j]),1n);ck(evaluate(pull[a][i],x)===val,"monomial pullback direct");scalarChecks++;}
  }
 }
 const cap=maps.length<=1?K+1:Math.min(K+1,maps.length===2?6:4);
 const wordGroups=[];let level=[[]],allWords=[],rowValues=[];
 function follow(x,w){for(const a of w)x=apply(maps[a],x);return x;}
 function read(x,w){return H.map(p=>evaluate(p,follow(x,w)));}
 for(let k=0;k<=cap;k++){
  for(const w of level){allWords.push(w);const v=nodes.map(x=>read(x,w));for(let h=0;h<H.length;h++)rowValues.push(v.slice(1).map(y=>y[h]-v[0][h]));}
  const actual=rank(rowValues);ck(actual===ranks[Math.min(k,K)],"independent word evaluation rank");wordRankChecks++;
  wordGroups.push({k,count:level.length,rank:actual});level=level.flatMap(w=>maps.map((_,a)=>[...w,a]));
 }
 // Full behavioral comparison through plateau only if cap covers K.
 const sigs=pts.map(x=>({x,z:receipt(x),read:allWords.flatMap(w=>read(x,w))}));
 for(let i=0;i<sigs.length;i++)for(let j=0;j<i;j++){const l=sigs[i],u=sigs[j],eq=same(l.z,u.z),agree=same(l.read,u.read);ck(!eq||agree,"receipt implies word equality");if(cap>=K)ck(eq===agree,"word signature iff receipt");pairChecks++;}
 if(witness){for(let k=0;k<witness.depth;k++)ck(same(read(witness.x,Array(k).fill(0)),read(witness.y,Array(k).fill(0))),"sharp prefix");ck(!same(read(witness.x,Array(witness.depth).fill(0)),read(witness.y,Array(witness.depth).fill(0))),"sharp difference");}
 if(expected)special[label]={r,K,D};
 horizonHist[K]=(horizonHist[K]||0)+1;dimHist[r]=(dimHist[r]||0)+1;
 groups.push({label,n,d,E,maps,H,pull,r0,r,K,ranks,basis,decoder,update,wordGroups,wordRankDepth:cap,points:sigs,witness});
}
function mk(n,d,terms){const E=allExp(n,d),I=new Map(E.map((e,i)=>[e.join(","),i]));const p=Array(E.length).fill(0n);for(const [e,c] of terms)p[I.get(e.join(","))]=BigInt(c);return p;}
function identity(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));}
function f(n,A,b){return {A:A.map(r=>r.map(BigInt)),b:b.map(BigInt)};}
for(let n=1;n<=7;n++){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(j===i+1))),b=Array(n).fill(0n),e=Array(n).fill(0);e[0]=1;
 run(n,1,"linear-shift-"+n,[{A,b}],[mk(n,1,[[e,1]])],{r:n,K:n-1},{x:Array(n).fill(0n),y:Array.from({length:n},(_,i)=>BigInt(i===n-1)),depth:n-1});
}
for(let d=1;d<=8;d++){let p=[1n];for(let j=0;j<d;j++){const q=Array(p.length+1).fill(0n);p.forEach((v,i)=>{q[i]-=v*BigInt(j);q[i+1]+=v;});p=q;}
 run(1,d,"falling-"+d,[f(1,[[1]],[1])],[p],{r:d,K:d-1},{x:[0n],y:[1n],depth:d-1});
}
run(2,2,"radial-rotation",[f(2,[[0,-1],[1,0]],[0,0])],[mk(2,2,[[[2,0],1],[[0,2],1]])],{r:1,K:0});
run(1,2,"square-reflection",[f(1,[[-1]],[0])],[[0n,0n,1n]],{r:1,K:0});
run(1,2,"square-translation",[f(1,[[1]],[1])],[[0n,0n,1n]],{r:2,K:1});
run(2,2,"constant-output",[f(2,[[0,1],[1,0]],[2,1])],[[7n,0n,0n,0n,0n,0n]],{r:0,K:0});
for(let n=1;n<=3;n++)for(let d=1;d<=3;d++){const E=allExp(n,d),A=identity(n).map((a,i)=>a.map(x=>x*BigInt([2,3,5][i])));run(n,d,"diagonal-vandermonde-"+n+"-"+d,[{A,b:Array(n).fill(0n)}],[E.map((_,i)=>BigInt(i!==0))],{r:E.length-1,K:E.length-2});}
for(let n=1;n<=3;n++)for(let d=1;d<=3;d++)for(let t=0;t<12;t++){const E=allExp(n,d),na=1+t%3,nh=1+t%2,maps=Array.from({length:na},()=>({A:Array.from({length:n},()=>Array.from({length:n},rand)),b:Array.from({length:n},rand)})),H=Array.from({length:nh},()=>E.map(rand));if(t===0)H.forEach(p=>p.fill(0n,1));run(n,d,"random-"+n+"-"+d+"-"+t,maps,H);}
const summary={run:593,checks,systems,pairChecks,scalarChecks,wordRankChecks,relationChecks,dimHist,horizonHist,special,fullGroups:groups.length};
const replacer=(k,v)=>typeof v==="bigint"?v.toString():v;
console.log(JSON.stringify(full?{summary,groups}:summary,replacer));
```

## Original compact output
```json
{"run":593,"checks":157671,"systems":136,"pairChecks":33891,"scalarChecks":86073,"wordRankChecks":542,"relationChecks":1509,"dimHist":{"0":11,"1":19,"2":25,"3":24,"4":4,"5":13,"6":2,"7":2,"8":2,"9":22,"19":12},"horizonHist":{"0":39,"1":40,"2":25,"3":11,"4":8,"5":2,"6":2,"7":1,"8":4,"9":2,"18":2},"special":{"linear-shift-1":{"r":1,"K":0,"D":1},"linear-shift-2":{"r":2,"K":1,"D":2},"linear-shift-3":{"r":3,"K":2,"D":3},"linear-shift-4":{"r":4,"K":3,"D":4},"linear-shift-5":{"r":5,"K":4,"D":5},"linear-shift-6":{"r":6,"K":5,"D":6},"linear-shift-7":{"r":7,"K":6,"D":7},"falling-1":{"r":1,"K":0,"D":1},"falling-2":{"r":2,"K":1,"D":2},"falling-3":{"r":3,"K":2,"D":3},"falling-4":{"r":4,"K":3,"D":4},"falling-5":{"r":5,"K":4,"D":5},"falling-6":{"r":6,"K":5,"D":6},"falling-7":{"r":7,"K":6,"D":7},"falling-8":{"r":8,"K":7,"D":8},"radial-rotation":{"r":1,"K":0,"D":5},"square-reflection":{"r":1,"K":0,"D":2},"square-translation":{"r":2,"K":1,"D":2},"constant-output":{"r":0,"K":0,"D":5},"diagonal-vandermonde-1-1":{"r":1,"K":0,"D":1},"diagonal-vandermonde-1-2":{"r":2,"K":1,"D":2},"diagonal-vandermonde-1-3":{"r":3,"K":2,"D":3},"diagonal-vandermonde-2-1":{"r":2,"K":1,"D":2},"diagonal-vandermonde-2-2":{"r":5,"K":4,"D":5},"diagonal-vandermonde-2-3":{"r":9,"K":8,"D":9},"diagonal-vandermonde-3-1":{"r":3,"K":2,"D":3},"diagonal-vandermonde-3-2":{"r":9,"K":8,"D":9},"diagonal-vandermonde-3-3":{"r":19,"K":18,"D":19}},"fullGroups":136}
```
