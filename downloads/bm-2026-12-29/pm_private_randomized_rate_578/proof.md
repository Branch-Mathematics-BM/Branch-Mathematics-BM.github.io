# Run 578 — Private randomized deferred coordinate receipt, exact asymptotic width
Date: 2026-12-29. Status: proved for the stated finite classical contract; established random access coding rate independently recovered by a geometric construction. Reproducible synthetic verification, not a quantum, security, physical, or performance claim.

## Why and source
A Passport must be issued before a receiver chooses which of d binary attributes to read. Runs 572 and 576 separated deferred choice from averages and shared randomness; Run 576 gives a finite convex-hull test and sharp very-low/high-fidelity regimes. Here ask what storage is forced when the same positive error allowance is fixed as the number of attributes grows. Source interface: frozen BM V1 (https://branch-mathematics-bm.github.io/branch-mathematics.html), typed Branch/Root/Seed and receiver sufficiency, and additive PM stochastic receipt contract of Runs 572, 576. This is a native contract specialization using classical information theory and convex geometry. No alteration of V1. 

## Contract
Let C=[-1,1]^d. X is any sign vector x in {−1,+1}^d. Sender observes x, then samples one label Z from {1,...,k}. Receiver later chooses j (one of d coordinates) and returns sign Y_j; its conditional law given j,Z is fixed independently of x, allowing independent local randomness but no common random seed, hidden side information, or new data access. For ALL x,j, Pr(Y_j ≠ x_j | x) ≤ ε, for fixed 0<ε<1/2. One deferred marginal reading, not an all-coordinate joint success contract. Define k*(d,ε) as the least alphabet size over such laws; b*=ceil(log2 k*). Fixed length, not expected variable length. Codebook is preagreed, not charged to each receipt; enormous codebooks/LPs may be impractical.

## Exact geometric contract (reproved)
Write v_z,j=E[Y_j|Z=z] ∈[-1,1], P=conv(v_1,...,v_k), α=1−2ε. For a source x, the mean decoded vector y(x)=Σ_z a_z(x)v_z must satisfy x_j y_j(x)≥α, where a_z(x)≥0 and sum=1. For any u∈R^d, choose x_j=sign(u_j), arbitrary when zero. Then h_P(u)≥u·y(x)≥α||u||_1, i.e. h_P≥h_{αC}. By closed convex separation αC⊂P⊂C. Conversely if αC⊂P, each αx admits a convex decomposition into v_z; sampling its weights yields exactly error ε at every j. Existence of a legal encoder follows, with ≤d+1 active labels in each decomposition by Carathéodory, not necessarily only d+1 labels overall. This suffices for the approximate coordinate contract and not for a specified joint decoded law. A fixed decoder corner codebook can implement deterministic decoding; the sender alone randomizes.

## Information lower bound
For proof only, select X uniformly over the 2^d possible signs. Its entropy H(X)=d bits. For E_j=1{X_j≠Y_j}, binary X_j is determined given Y_j,E_j, hence H(X_j|Y_j)=H(E_j|Y_j)≤H(E_j)=h₂(Pr(E_j=1))≤h₂(ε), using monotonicity of binary entropy on [0,1/2]. Because X→Z→Y_j is Markov for fixed j, H(X_j|Z)≤H(X_j|Y_j). Conditional subadditivity gives H(X|Z)≤Σ_j H(X_j|Z)≤d h₂(ε). Thus
log₂ k ≥ H(Z) ≥ I(X;Z) ≥ d[1−h₂(ε)].
The first inequality follows from the size k alphabet; no source distribution assumption was needed in the original worst-case contract. Full-dimensional αC also forces k≥d+1. For ε=0, exact k=2^d; for ε=1/2, k=1 via fair independent receiver coin. Do not apply the positive-alpha dimension bound at ε=1/2.

## Finite upper bound with deterministic corner decoders
Choose real 0<ε0<ε1<ε<1/2, t=floor(ε0 d). Let u be any direction with ||u||₁=1 and x=sign(u). Choose V uniformly among all cube corners. Its shell of corners differing from x in exactly t coordinates has probability binom(d,t)/2^d. Conditional on shell, mismatch set T is uniform among t-subsets; weighted mismatch S=Σ_{i∈T}|u_i| has mean t/d≤ε0 (each i appears with probability t/d). By Markov's inequality,
Pr[S≤ε1 | shell]≥1−ε0/ε1.
Since u·V=1−2S, uniformly over all directions:
Pr[u·V≥1−2ε1] ≥ p = (1−ε0/ε1) binom(d,t)/2^d >0.
This is the crucial worst-direction guarantee; a Hamming ball alone does not certify it.

Choose δ=2(ε−ε1)>0 and integer m≥2d/δ. Round each coordinate of m u to nearest integer q_i within [-m,m], so ||u−q/m||₁≤d/(2m). Then q≠0 and v=q/||q||₁ satisfies ||u−v||₁≤2||u−q/m||₁≤d/m≤δ. (The looser bound 2d/m also suffices.) All such v belong to finite normalized grid N with size ≤N0=(2m+1)^d. Sample K independent uniform corners. For each net point probability that no sampled corner meets its threshold is ≤(1−p)^K≤exp(−pK). Union bound gives at most N0 exp(−pK)<1 if K=ceil((ln N0+1)/p). Thus at least one fixed list exists. For its hull P, h_P(v)≥1−2ε1 for every v in N. Because the corners lie in C, |h_P(u)−h_P(v)|≤||u−v||₁. Therefore h_P(u)≥1−2ε1−δ=1−2ε everywhere on the sphere, and by homogeneity αC⊂P. Delete duplicate corners. The identity code gives the independent cap 2^d:
k*≤min(2^d, ceil((d ln(2m+1)+1)/p)).
All logs here natural except stated log₂. This is a finite sufficient alphabet bound, not an equality for finite d. Nonconstructive random selection requires no shared RNG at use time; fix the resulting list. Alternatively a finite greedy search: among all 2^d corners, averaging shows some covers at least p fraction of residual net directions; deleting its covered directions until empty takes no more than K steps. Then solve the finite linear feasibility equations for each αx, sample the resulting weights, and decode coordinate j by selected corner. Greedy can be exponential, and receipt width excludes permanent dictionary and computation overhead.

## Exact asymptotic bit width, with logarithmic excess
For fixed ε, choose d sufficiently large, ε0=ε−2/d, ε1=ε−1/d, δ=2/d, m=d². Then t=εd+O(1); 1−ε0/ε1=1/(d ε1). By Stirling's formula (fixed ε in (0,1/2)), log₂ binom(d,t)=d h₂(ε)−(1/2)log₂ d+O_ε(1). Also ln N0=d ln(2d²+1)=O(d ln d). The ceiling K changes log₂ K by at most 1. Consequently
log₂ k*≤d(1−h₂(ε))+(5/2)log₂ d+log₂ ln d+O_ε(1).
Together with the lower bound and ceiling for b*,
b*(d,ε)=d(1−h₂(ε))+O_ε(log d),
lim_{d→∞} b*(d,ε)/d=1−h₂(ε).
No bound uniform as ε→0 or ε→1/2 is claimed. In particular a fixed 2,3,4-bit budget cannot retain an arbitrarily large number of independent binary coordinates at any fixed success strictly above chance, even with a stochastic receipt. Conversely a finite d threshold requires the finite criteria, not merely multiplying an asymptotic rate by d. E.g. d=3, ε=1/3: four even-parity corners suffice (send x if even, else sample uniformly among its d one-bit neighbors); dimension bound k≥4 proves b=2. The same parity rule yields d−1 bits at ε=1/d for d≥3, but not always minimum. This is sender-randomized, deterministic decoder.

## Comparison and boundary
Ambainis, Nayak, Ta-Shma and Vazirani, "Dense Quantum Coding and Quantum Finite Automata," JACM (2002), §§4–5, defines per-string, per-coordinate randomized codes; Lemma 4.2 uses a two-coordinate geometry, Theorems 5.1–5.2 establish the same entropy lower rate and private randomized classical upper with logarithmic excess (their construction uses covering codes, finite randomized symmetries and deterministic coordinate decoding). Original author-hosted PDF https://people.eecs.berkeley.edu/~vazirani/pubs/qc.pdf ; institutional https://authors.library.caltech.edu/records/36h91-pre89 . Nayak's original lower bound https://arxiv.org/abs/quant-ph/9904093 . Thus the asymptotic rate itself is established classical coding, not BM novelty. Our geometric proof uses a weighted shell and a finite direction net tied directly to the deferred receiver hull test, supplies an explicit sufficient bound and a dictionary/feasibility implementation description. It does not claim an improved optimized codec, smallest finite dictionary, runtime advantage, cryptographic guarantee or priority over earlier literature. The asymptotic logarithmic overhead proof is an existence bound; coefficients stated above refer to this derivation, not necessarily optimal. Side information or shared randomness changes the finite contract; deterministic encoder, correlated future tasks, joint exact outcomes and adversarial decoding noise require different proofs. No physical data used or unblinded.

## Verification
Original program below, no dependencies; compact output and full raw tables generated by default and --full respectively. Integer shell counts/weighted sums and Markov inequality checks for dimensions 2–10, skewed/constant/pseudorandom weights; whole-cube counts independently verify inclusion. Integer net rounding and support Lipschitz checks for dimensions 2–20. Exhaustive normalized integer grid cover for d=2,3 and independent supporting facet check; selected sizes 4,6,6, exact centered L-infinity radius 1,1/3,1/3 respectively (these particular greedy choices are not optimality witnesses). Even parity construction exhaustive all sources d=2–10. Scaling values computed using ordinary floating-point log binomial; illustrative, not interval-certified or proof of asymptotic limit. At ε=.2,d=4096 estimated lower 1138.98 bits and conservative illustrative rounded upper 1177; limiting rate near .27807. This says nothing about feasible storage construction at that scale. Proof does not rely on finite tests. Total 16,149 assertions, 5,770 full records; exact saved-source replay required before staging. Data page rationale: explore worst-direction boundary and asymptotic rate, prove lower and upper, preserve all shell, net, selected dictionary, facet, parity and scaling results.

```js
// Run 578: exact finite checks of weighted-shell and private-codebook bounds.
const full=process.argv.includes("--full"), rows=[], counts={shell:0,rounding:0,greedy:0,facet:0,parity:0,scaling:0};let assertions=0;
function check(b,msg){assertions++;if(!b)throw Error(msg)}
function rec(k,r){counts[k]++;if(full)rows.push({kind:k,...r})}
function choose(n,k){if(k<0||k>n)return 0;let v=1;for(let j=1;j<=k;j++)v=v*(n+1-j)/j;return Math.round(v)}
function pop(n){let v=0;while(n){v+=n&1;n>>>=1}return v}
let state=578;function rnd(n){state=(Math.imul(1664525,state)+1013904223)>>>0;return state%n}
const sum=a=>a.reduce((p,q)=>p+q,0),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),abs=a=>sum(a.map(Math.abs));
const corner=(d,i)=>Array.from({length:d},(_,j)=>(i>>j&1)?1:-1);
for(let d=2;d<=10;d++) for(let trial=0;trial<28;trial++){
 const w=Array.from({length:d},(_,i)=>trial===0?1:trial===1?(i===0?100:0):rnd(101));if(!sum(w))w[0]=1;
 const W=sum(w);
 for(let t=0;t<=d;t++){
  let vals=[];for(let mask=0;mask<2**d;mask++)if(pop(mask)===t)vals.push(sum(w.filter((_,i)=>mask>>i&1)));
  const C=choose(d,t), total=sum(vals);check(vals.length===C,"shell count");check(total*d===C*t*W,"weighted mean");
  for(const [a,b] of [[1,5],[1,3],[2,5],[1,2]]){
   if(t*b>=a*d)continue;
   const good=vals.filter(v=>v*b<=a*W).length;
   check(good*a*d>=C*(a*d-t*b),"Markov shell");
   // Whole-cube weighted direction, sign-corner translated to all plus.
   let whole=0;for(let mask=0;mask<2**d;mask++)if(sum(w.filter((_,i)=>mask>>i&1))*b<=a*W)whole++;
   check(whole>=good,"whole shell inclusion");
   rec("shell",{d,w,t,threshold:[a,b],C,total,good,whole,boundNumerator:C*(a*d-t*b),boundDenominator:a*d});
  }
 }
}
for(let d=2;d<=20;d++)for(let j=0;j<60;j++){
 let a=Array.from({length:d},()=>rnd(201)-100);if(!abs(a))a[0]=1;
 let W=abs(a),m=d*(2+rnd(25)),q=a.map(v=>Math.round(m*v/W)),Q=abs(q);
 check(Q>0,"nonzero net");
 let err=sum(a.map((v,i)=>Math.abs(v*Q-q[i]*W)));
 check(err*m<=2*d*W*Q,"net rounding");
 const v=corner(d,rnd(2**Math.min(d,20)));
 check(Math.abs(dot(a,v)*Q-dot(q,v)*W)<=err,"support Lipschitz");
 rec("rounding",{d,a,m,q,W,Q,err,v});
}
// Exact integer support cover of normalized grid. d=2,3 only.
for(const [d,m,a,b] of [[2,8,1,4],[3,12,1,3],[3,12,2,5]]){
 const V=Array.from({length:2**d},(_,i)=>corner(d,i));let net=[];
 function grid(q){if(q.length===d){if(abs(q))net.push(q);return}for(let x=-m;x<=m;x++)grid([...q,x])}grid([]);
 const initial=net.length,selected=[];
 while(net.length){let best=-1,bc=-1;
  for(let i=0;i<V.length;i++){const c=net.filter(q=>b*dot(q,V[i])>=(b-2*a)*abs(q)).length;if(c>bc){bc=c;best=i}}
  check(bc>0,"greedy progress");check(!selected.includes(best),"unique decoder");
  const old=net.length;net=net.filter(q=>b*dot(q,V[best])<(b-2*a)*abs(q));selected.push(best);
  check(old-net.length===bc,"cover count");rec("greedy",{d,m,a,b,initial,old,removed:bc,remaining:net.length,selected:[...selected]});
 }
 // Independently recover exact inradius in L-infinity via all supporting facets.
 const P=selected.map(i=>V[i]),facets=[];
 if(d===2)for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const [x,y]=P[i].map((v,k)=>v-P[j][k]);facets.push([y,-x],[-y,x])}
 if(d===3)for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){
  const u=P[j].map((v,l)=>v-P[i][l]),v=P[k].map((v,l)=>v-P[i][l]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
  facets.push(n,n.map(x=>-x));
 }
 let minN=1,minD=1,num=0;for(const n of facets){if(!abs(n))continue;const h=Math.max(...P.map(v=>dot(n,v)));if(P.filter(v=>dot(n,v)===h).length<d)continue;num++;
  if(h*minD<minN*abs(n)){minN=h;minD=abs(n)}
  check(h*b*m>=((b-2*a)*m-2*d*b)*abs(n),"independent facet check");
  rec("facet",{d,m,a,b,selected,n,h,norm:abs(n)});
 }
 check(num>0&&minN>0,"positive full dimensional inradius");
}
// Explicit even parity dictionary: if x omitted, uniform on its d neighbors.
for(let d=2;d<=10;d++)for(let x=0;x<2**d;x++){
 const V=pop(x)%2?Array.from({length:d},(_,j)=>x^(1<<j)):[x];
 check(V.every(i=>pop(i)%2===0),"parity code");
 const mis=Array.from({length:d},(_,j)=>V.filter(y=>(x^y)>>j&1).length);
 check(mis.every(v=>v*d<=V.length),"coordinate guarantee");
 rec("parity",{d,x,V,mis});
}
// Numerical widths from explicit net bound; use log-binomial to avoid overflow.
const h=x=>-x*Math.log2(x)-(1-x)*Math.log2(1-x);
for(const eps of [.05,.1,.2,.3,.4,.45])for(const d of [128,256,512,1024,2048,4096,8192]){
 const e0=eps-2/d,e1=eps-1/d;if(e0<=0)continue;
 const t=Math.floor(e0*d),m=d*d;
 let logC=0;for(let i=1;i<=t;i++)logC+=Math.log2((d+1-i)/i);
 const logp=Math.log2(1-e0/e1)+logC-d,lnN=d*Math.log(2*m+1),logK=Math.log2(lnN+1)-logp;
 const lower=d*(1-h(eps)), upper=Math.min(d,Math.ceil(logK+1)); // explicit safe one-bit rounding above ceil(K)
 check(upper>=lower-1e-8,"rate interval");
 rec("scaling",{d,eps,t,m,logC,logp,lower,upper,rateLower:lower/d,rateUpper:upper/d,gap:upper-lower});
}
console.log(JSON.stringify({run:578,assertions,counts,...(full?{rows}:{})}));
```

## Original compact output
```json
{"run":578,"assertions":16149,"counts":{"shell":2492,"rounding":1140,"greedy":16,"facet":36,"parity":2044,"scaling":42}}
```
