# Run 521 — Stochastic Branch order, retained outcome interactions, and forced marginal coordinates
2026-12-28 05:00 UTC. Priorities 01A, 02, 03, 04, 05, 06, 07. Classical finite stochastic instruments, exact mathematical contracts. No physical experiment, external data, quantum mechanism, or deployed software.

## Why and native contract
The deterministic order test of Run 520 and stochastic receiver of Run 512 meet at a real issue: an action can hide native differences when its outcomes are summed, while preserving an outcome label can expose a difference in a future Branch. Rather than impose an extra bit or assume that marginal probability adequacy implies full adequacy, derive exactly which joint response coordinates are missing. Frozen V1 canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636; native Branches, dynamic descent and receiver-relative exactification are not changed. Classical comparison: Tzeng, A Polynomial-Time Algorithm for the Equivalence of Probabilistic Automata (1992), https://doi.org/10.1137/0221017, and Littman, Sutton, Singh, Predictive Representations of State, https://proceedings.neurips.cc/paper_files/paper/2001/hash/1e4d36177d71bbb3558e43af9577d70e-Abstract.html. Primary abstract pages checked. Ordinary probability, character expansion, contingency-table constraints, automata equivalence and matrix commutators are standard; our scoped receiver and order synthesis has no historical novelty claim.

Let p be a nonnegative normalized column on n hidden states. Each action a has nonnegative matrices M_(a,x) where x is an outcome, and T_a=Σ_x M_(a,x) is column-stochastic. Matrix entry (j,i) is joint outcome and next-state probability given state i. For a prescribed chronological event word w of action/outcome labels, M_w=M_last...M_first, p_w=M_w p, likelihood ℓ_w=1ᵀp_w. If ℓ_w>0 posterior normalized state p_w/ℓ_w; if zero, no posterior defined. A hidden outcome is summed: using T in place of its individual M is an exact marginalization because multiplication distributes over sums. Actions are total and externally specified, not dependent on a hidden future outcome. If an actual policy adapts to observed outcomes, swapping actions may change admissibility or the policy; this theorem does not license that swap. The comparison identifies outcomes with action event identity, not chronological positions. Ordered transcript as its own required output is a different task.

## 1 Exact four context gates
Fix allowed initial set X and terminal receiver C containing 1ᵀ and optional further task rows; include future action/outcome labels in the declared context. Let U=span{M_p x: p finite context, x∈X}, V=span rows(C M_s) for all allowed unrestricted finite labelled suffix words. If some labels may be hidden, maps T are sums of M and add no new span when the labelled alphabet already contains all outcomes. Both spaces stabilize by repeated adding of M actions to the appropriate side as in Run 520. All future probabilities/evidence and task masses are preserved by the observable quotient on U; normalized responses and undefined tags then follow. Conversely normalized outcomes alone need not preserve mass (Run 512).

For distinct action identities a,b with outcomes x,y, define the signed order difference:
D_xy=M_(b,y) M_(a,x)−M_(a,x) M_(b,y).
Actual chronological prefix and suffix response difference is C M_s D_xy M_p p0. By bilinearity, invariance of every such response with both labels retained iff V D_xy U=0 for every x,y. For each not-retained outcome, sum over that outcome. Hence exact gates at fixed fully labelled U,V:
- Both outcomes hidden: V[T_b,T_a]U=0 (chronological order convention [B,A]=BA−AB).
- Only a outcome retained: V[T_b,M_(a,x)]U=0 for all x.
- Only b outcome retained: V[M_(b,y),T_a]U=0 for all y.
- Both retained: V D_xy U=0 for all x,y.
Full gate implies both single gates, each implies hidden gate. No converse in general, even both singles together. Necessity follows by assuming equality in every actual prefix/suffix, then extending linearly; sufficiency by evaluating actual contexts. Sequentially swapping independently authorized adjacent events preserves the declared joint labelled law if every required pair passes. The lower-context task with every event hidden and terminal row 1ᵀ is trivial: all T are stochastic, so final total mass is 1 regardless of order. That is not even an equality of hidden state distributions; it is a single mass receiver. Do not confuse it with the both-hidden-pair gate within a fully labelled context.

The finite basis witness again needs no infinite search: spans of initial and terminal rows stabilize within n−dim(span X), n−rank C steps respectively for nonzero spaces; choose bases of actual word vectors, not artificial signed priors. Nonzero contraction provides an allowed initial state, actual prefix, swapped labelled pair and actual suffix; if a nonzero mass difference contains a zero probability, it is a valid outcome impossibility distinction, not a numeric conditional estimate. The declared comparison is exact, not approximate or a fitted common law.

## 2 Binary outcome contrast decomposition
For binary outcomes 0,1, define H_a=M_(a,0)−M_(a,1), H_b analogous; M_(a,x)=(T_a+(-1)^x H_a)/2. For any fixed u∈U, v∈V, let d_xy=v D_xy u. Define four contrasts
g00=Σ_xy d_xy = v[T_b,T_a]u,
g10=Σ_xy (-1)^x d_xy = v[T_b,H_a]u,
g01=Σ_xy (-1)^y d_xy = v[H_b,T_a]u,
g11=Σ_xy (-1)^(x+y) d_xy = v[H_b,H_a]u.
This is a bilinear expansion with the indicated order. Inversion is
d_xy=(g00+(-1)^x g10+(-1)^y g01+(-1)^(x+y)g11)/4.
Therefore hiding both requires only g00=0 in all contexts; retaining only a requires g00=g10=0, retaining only b g00=g01=0; joint requires all four. If both singles pass, the remaining d is δ(1,−1,−1,1) in row-major order, with δ=g11/4. This is the exact missing interaction, not an error in marginalizing. The structural equations apply even when a receiver is signed; if v and u are nonnegative physical contexts, each original table is nonnegative. If table masses equal and positive, conditional event distributions normalize by that common mass, and their total variation is (1/2)Σ|d_xy|/mass=2|δ|/mass. Without equal positive mass normalization must be separate; zero mass is undefined conditioning.

## 3 Worked counterexamples with actual native probability
First two-state example, initial hidden bit fair. A emits a new independent fair bit and sets hidden state to it. B emits the old hidden bit and resets hidden state to a new fair bit. Both total action matrices are the uniform reset on two states, hence commute. In order A then B, joint event-labelled outcome (a,b) is equal bits: probabilities (1/2,0,0,1/2). In order B then A, probabilities (1/4,1/4,1/4,1/4). Both immediate marginal distributions fair; TV=1/2. The example concerns the immediate pair, not the stronger universal single-label gate with arbitrary future outcomes.

Stronger example: even universal single-label gates can both pass yet a labelled future differs. Three states. Let J be the all-ones 3×3 matrix, k=(1,−1,0)ᵀ, l=(0,1,−1)ᵀ, K=kkᵀ, L=llᵀ. Define
M_(a,0)=(J+K)/6, M_(a,1)=(J−K)/6,
M_(b,0)=(J+L)/6, M_(b,1)=(J−L)/6.
Entries are nonnegative, every individual column sum 1/2, their totals T_a=T_b=J/3 stochastic. JK=KJ=JL=LJ=0 because k,l sum to zero. Thus full matrix commutators of T_a,T_b and either opposing individual outcome matrix vanish. This proves the both-hidden and both single gates for any initial state, any future context whatsoever, including a third probe reading the hidden state. But for the two zero outcomes, D_00=(LK−KL)/36, and D_00 e1=(0,−1,1)ᵀ/36. Every immediate joint (a,b) probability is 1/4 in either order; a later deterministic state probe distinguishes them. For probe state 2, the joint event (a=0,b=0,probe=2) differs by −1/36. Hence even complete immediate joint outcome equality does not provide stochastic continuation equality. No quantum mechanism is used. The example preserves equal observed single-label-and-future laws, but a joint outcome with future probe is different.

## 4 Binary table marginal bounds and exact forced coordinates
Consider normalized 2×2 probability table P with row-0 mass a, column-0 mass b. Its top-left p uniquely sets the rest:
P=(p,a−p,b−p,1−a−b+p).
Nonnegativity iff max(0,a+b−1)≤p≤min(a,b), directly from four components. Interval endpoints attainable, so this is the exact Fréchet range from marginals. If interval has positive width, one arbitrary extra real scalar (p, or parity contrast) is necessary and sufficient to recover joint distribution when marginals are known. A constant receipt cannot distinguish two different p; within linear measurements, rank 1 on the fibre is forced. This is not necessarily one binary bit on a continuum. If interval collapses, no extra information needed. Maximum possible TV between two tables with these marginals is exactly 2[min(a,b)−max(0,a+b−1)], attained by endpoints; at a=b=1/2 the equal-bit and unequal-bit joints are disjoint and TV=1. The earlier independent/fair example attains TV=1/2, not that extreme.

General normalized m×n joint table with fixed compatible strictly positive row and column sums: m+n−1 independent constraints (all row sums and n−1 column sums independent; final column follows). Nullspace dimension mn−m−n+1=(m−1)(n−1). Explicit basis for each i<m,j<n: E_ij−E_i,n−E_m,j+E_m,n. Each has zero sums; top-left coefficients determine arbitrary difference, proving independence and spanning. The positive outer product of marginals is an interior table in that affine fibre, so small perturbations in each direction are admissible. Therefore at least (m−1)(n−1) additional independent real linear coordinates necessary for full joint recovery (rank-nullity on that open fibre); top-left block suffices. Remove zero rows/columns before applying; other restrictions can lower dimension, and rank is not finite code width. Count actual discrete tables if an integer contract is requested.

## 5 Additional binary dimensions: exact high-order missing interactions
For k binary variables X∈{0,1}^k define character χ_S(x)=(-1)^(Σ_(i∈S)x_i) for each S⊆{1,…,k}. Let m_S=Σ_x P(x) χ_S(x), so m_empty=1. Orthogonality Σ_x χ_S(x)χ_T(x)=2^k if S=T and zero otherwise (pair terms by flipping an index in symmetric difference). Hence
P(x)=2^(−k) Σ_S m_S χ_S(x).
A marginal on subset J depends exactly on coefficients m_S with S⊆J: summing over the complementary bits cancels any remaining character. Conversely m_S is the contrast of the S marginal. If all marginals of size≤r are known, with 0≤r<k, the known character coordinates are exactly all |S|≤r. The affine nullspace of the linear marginal map has dimension
D(k,r)=Σ_(j=r+1)^k choose(k,j)=2^k−Σ_(j=0)^r choose(k,j).
At a strictly positive table the fibre has relative interior in this nullspace, so D independent additional real linear measurements are necessary; high-order m_S attain the bound. A specified boundary table may have fewer feasible degrees. This extends the two-bit joint interaction to higher dimensions without inducing a particular model. Example: k=4, all singles known requires 16−(1+4)=11 extra real contrast coordinates, all pairs known requires5, all triples known requires1. For k≥2, uniform distributions on even parity vs odd parity have all proper marginals equal (each partial assignment has equal completions of either parity). Supports disjoint, TV=1; missing full-order contrast m_full is ±1. Even *every* proper marginal cannot establish the missing joint law. This does not prove physically arbitrary correlations; if native law excludes those distributions, incorporate that restriction. If exact finite code under quantized probabilities is desired, count realizable classes rather than declaring bits equal to rank.

## 6 Exact fixture verification
Use integer matrix numerators D times the stochastic matrices. Every action in a fixture has same fixed denominator D, and each prefix/pair/suffix contraction shares its positive denominator between compared chronological orders. Initial integer weights are normalized by their sum. Integer rank closure uses gcd reduction and safe-int checks, then directly compares with literal finite words up to length n−1. Independent path oracle explicitly sums over initial/intermediate/terminal state indices for each pair and both orders. Contrasts checked against four commutators; nonzero witnesses replayed; zero-mass cases counted, no posterior invented. All tests scoped classical. 768 exhaustive deterministic action/prior fixtures, 900 seeded rational models, 10,000 pairs of every 2-state denominator-two instrument for fixed fair prior, and two worked cases =11,670; 23,340 rank checks, 45,641 basis contexts, 482,174 literal contexts, 182,564 contrast comparisons, 46,680 model-level gates. 2,922 models pass both-hidden pair gate in full labelled contexts but fail full outcome gate. One (explicit constructed) passes both universal single gates but fails joint. 6,712 pass trivial fully-hidden mass-only test but fail the both-hidden-pair test in labelled context. 577 immediate both-single false admissions; 1,164 immediate all-joint passes but future-labelled failures; 952,051 zero-in-one-or-both mass cases, not empirical frequencies.
For fixed binary table margins: denominator 1..12, all row/column sums, 818 groups, 8,280 feasibility checks, 5,403 pair TV comparisons. Orthogonal binary contrasts k≤6: 5,460 character inner products, 21 low-order margin ranks, 21 parity witnesses with disjoint support. 25 m×n rectangular table basis checks with m,n from 2 to 6. Full output 12,534 records, 5,848,555 bytes including newline; two full executions byte-identical. No numerical approximation or runtime claim: fixture exact integer arithmetic. Full output contains all model matrices, priors, exact gates and witnesses plus table/basis rows. Public-safe Node replay --full.

## Framework and limits
BM: what information and lawful continuation must be preserved determines the receipt dimension and whether operation order may change. Passport: event identities, reporting contract, known action law, choice of conditioning and actual permission remain explicit; a marginal equality is not a license to disclose outcomes or run a different policy. GURF: native response completion fibre and missing contrasts expose tight bounds conditional on supplied constraints. SHGD is not implicated by this stochastic algebra. No unsupported physical mechanism, novel probability algebra, universal code width or claim of performance. Derive from ordinary algebra and probability, preserving distinctions required by the declared task.

## Runnable program
```js
// Run 521 — exact classical finite stochastic instruments, integer weights.
// Every action in a fixture uses the same D; divide k-step matrix product by D^k.
// node replay.js [--full] (no dependencies).
const full=process.argv.includes('--full'),records=[],C={models:0,ranks:0,basisContexts:0,literalContexts:0,contrastChecks:0,partialGates:0,marginalFalse:0,bothSingleFalse:0,unobservedFalse:0,immediateBothSingleFalse:0,strongFutureOnly:0,zeroGuards:0,tableGroups:0,tablePairs:0,frechetChecks:0,walshContracts:0,walshOrthogonality:0,marginalRankChecks:0,parityWitnesses:0,transportDimensionChecks:0};
function assert(c,m){if(!c)throw Error(m)}
let seed=5212026;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>9)%n}
const z=n=>Array(n).fill(0),e=(n,i)=>z(n).map((_,j)=>+(i===j)),ones=n=>z(n).map(()=>1),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const mv=(A,x)=>A.map(r=>dot(r,x)),rm=(x,A)=>A[0].map((_,j)=>A.reduce((s,r,i)=>s+x[i]*r[j],0));
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),ma=(A,B)=>A.map((r,i)=>add(r,B[i])),ms=(A,B)=>A.map((r,i)=>sub(r,B[i]));
const nonzero=a=>a.some(x=>x!==0),eq=(a,b)=>a.every((x,i)=>x===b[i]);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a};
function reduce(x){let g=x.reduce(gcd,0);return g?x.map(v=>v/g):x}
function insert(B,x,w){
 let y=reduce(x);for(const a of B){let v=y[a.p];if(v)y=reduce(y.map((t,i)=>t*a.y[a.p]-v*a.y[i]));assert(y.every(Number.isSafeInteger),'rank overflow')}
 let p=y.findIndex(v=>v);if(p<0)return false;B.push({x:x.slice(),w:w.slice(),p,y});return true
}
function closure(mats,init,left){
 const B=[];init.forEach((x,i)=>insert(B,x,[i]));
 for(let k=0;k<B.length;k++)for(let i=0;i<mats.length;i++)insert(B,left?rm(B[k].x,mats[i]):mv(mats[i],B[k].x),[...B[k].w,i]);
 return B;
}
function literal(mats,init,left,depth){
 let all=init.map((x,i)=>({x,w:[i]})),level=all.slice();
 for(let k=0;k<depth;k++){
  let next=[];for(const v of level)for(let i=0;i<mats.length;i++)next.push({x:left?rm(v.x,mats[i]):mv(mats[i],v.x),w:[...v.w,i]});
  all.push(...next);level=next;
 }return all;
}
function comm(A,B,x){return sub(mv(B,mv(A,x)),mv(A,mv(B,x)))}
function masks(A,B,u,v){
 return A.flatMap(a=>B.map(b=>dot(v,comm(a,b,u))));
}
function ctr(d){return [d[0]+d[1]+d[2]+d[3],d[0]+d[1]-d[2]-d[3],d[0]-d[1]+d[2]-d[3],d[0]-d[1]-d[2]+d[3]]}
function observe(d){const f=ctr(d);return [f[0]===0,f[0]===0&&f[1]===0,f[0]===0&&f[2]===0,f.every(x=>x===0)]}
const and=(a,b)=>a.map((x,i)=>x&&b[i]);
function direct(A,B,u,v){
 // Independent literal sum over initial, intermediate and terminal state.
 let ab=[],ba=[],n=u.length;
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  let P=0,Q=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
   P+=u[i]*A[a][j][i]*B[b][k][j]*v[k];Q+=u[i]*B[b][j][i]*A[a][k][j]*v[k];
  }ab.push(P);ba.push(Q);
 }
 return {ab,ba,d:sub(ab,ba)};
}
function check(A,B,extra,P,D,tag){
 const n=P.length,cols=ones(n),H=ma(A[0],A[1]),J=ma(B[0],B[1]),all=[...A,...B,...extra],totals=[H,J];
 for(const M of [A,B])for(let i=0;i<n;i++)assert(M.reduce((s,m)=>s+dot(cols,m.map(r=>r[i])),0)===D,'column probability');
 assert(all.every(m=>m.every(r=>r.every(x=>Number.isInteger(x)&&x>=0))),'nonnegative');
 const U=closure(all,[P],false),V=closure(all,[cols],true),L=literal(all,[P],false,n-1),R=literal(all,[cols],true,n-1);
 const UL=[],VR=[];for(const u of L)insert(UL,u.x,u.w);for(const v of R)insert(VR,v.x,v.w);
 assert(UL.length===U.length&&VR.length===V.length,'closure ranks');C.ranks+=2;
 const TA=ma(A[0],A[1]),TB=ma(B[0],B[1]),HA=ms(A[0],A[1]),HB=ms(B[0],B[1]);
 let gate=[true,true,true,true],brute=[true,true,true,true],witness=[null,null,null,null];
 for(const u of U)for(const v of V){
  const d=masks(A,B,u.x,v.x),f=ctr(d),
  g=[dot(v.x,comm(TA,TB,u.x)),dot(v.x,comm(HA,TB,u.x)),dot(v.x,comm(TA,HB,u.x)),dot(v.x,comm(HA,HB,u.x))];
  assert(eq(f,g),'contrast commutators');C.contrastChecks+=4;
  const good=observe(d);gate=and(gate,good);C.basisContexts++;
  good.forEach((yes,i)=>{if(!yes&&!witness[i])witness[i]={prefix:u.w.slice(1),suffix:v.w.slice(1).reverse(),d,contrasts:f}});
 }
 for(const u of L)for(const v of R){
  const a=direct(A,B,u.x,v.x);assert(eq(a.d,masks(A,B,u.x,v.x)),'literal path');
  const g=observe(a.d);brute=and(brute,g);C.literalContexts++;
  const d=a.d,f=ctr(d);
  if(f[0]===0&&f[1]===0&&f[2]===0){
   assert(d[0]===d[3]&&d[1]===d[2]&&d[0]===-d[1],'hidden interaction');
   assert(d.reduce((s,x)=>s+Math.abs(x),0)===4*Math.abs(d[0]),'TV identity');
  }
  for(let i=0;i<4;i++)if(a.ab[i]===0||a.ba[i]===0){C.zeroGuards++;assert(a.ab[i]>=0&&a.ba[i]>=0,'zero mass')}
 }
 assert(eq(gate,brute),'basis literal equivalence');
 for(let i=0;i<4;i++)if(witness[i]){
  const w=witness[i];let u=P;for(const k of w.prefix)u=mv(all[k],u);
  let v=cols;for(const k of w.suffix.slice().reverse())v=rm(v,all[k]);
  assert(eq(direct(A,B,u,v).d,w.d)&&!observe(w.d)[i],'literal witness');
 }
 // Fully outcome-hidden contexts, and immediate only (distinguish context obligations).
 const U0=closure(totals,[P],false),V0=closure(totals,[cols],true);
 // With terminal mass only, all-hidden actions are stochastic so this always passes.
 const unobs=U0.every(u=>V0.every(v=>dot(v.x,comm(H,J,u.x))===0));
 const now=direct(A,B,P,cols),nowGate=observe(now.d);
 if(gate[0]&&!gate[3])C.marginalFalse++;
 if(gate[1]&&gate[2]&&!gate[3])C.bothSingleFalse++;
 if(unobs&&!gate[0])C.unobservedFalse++;
 if(nowGate[1]&&nowGate[2]&&!nowGate[3])C.immediateBothSingleFalse++;
 if(nowGate[3]&&!gate[3])C.strongFutureOnly++;
 C.models++;C.partialGates+=4;
 const rec={type:'instrument',tag,D,P,A,B,extra,rankU:U.length,rankV:V.length,gate,unobservedOnly:unobs,immediate:nowGate,ab:now.ab,ba:now.ba,witness};
 if(full)records.push(rec);return rec;
}
function det(k){let M=[[[0,0],[0,0]],[[0,0],[0,0]]];for(let i=0;i<2;i++){let t=Math.floor(k/4**i)%4;M[t>>1][t%2][i]=1}return M}
const ex={};
function remember(r){
 if(r.immediate[1]&&r.immediate[2]&&!r.immediate[3]&&!ex.immediate)ex.immediate=r;
 if(r.gate[1]&&r.gate[2]&&!r.gate[3]&&!ex.strong)ex.strong=r;
 if(r.gate[0]&&!r.gate[3]&&!ex.hidden)ex.hidden=r;
}
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(const p of [[1,0],[0,1],[1,1]])remember(check(det(a),det(b),[],p,1,'exhaustive deterministic'));
function randomInst(n,D){
 let M=[Array.from({length:n},()=>z(n)),Array.from({length:n},()=>z(n))];
 for(let i=0;i<n;i++)for(let k=0;k<D;k++)M[rand(2)][rand(n)][i]++;
 return M;
}
for(let k=0;k<900;k++){
 let n=2+k%2,D=2+k%3,P=Array.from({length:n},()=>rand(3));if(!nonzero(P))P[0]=1;
 remember(check(randomInst(n,D),randomInst(n,D),[],P,D,'seeded rational'));
}
// All 2-state denominator-two actions: 10 possible columns per instrument.
const cs=[];for(let i=0;i<=2;i++)for(let j=0;j<=2-i;j++)for(let k=0;k<=2-i-j;k++)cs.push([i,j,k,2-i-j-k]);
function inst(c,d){return [[[c[0],d[0]],[c[1],d[1]]],[[c[2],d[2]],[c[3],d[3]]]]}
for(let a=0;a<100;a++)for(let b=0;b<100;b++){
 let A=inst(cs[a%10],cs[Math.floor(a/10)]),B=inst(cs[b%10],cs[Math.floor(b/10)]);
 remember(check(A,B,[],[1,1],2,'all denominator-two'));
}
// Worked two-state example: A emits next fair bit; B emits old bit then resets uniformly.
const A=[[[1,1],[0,0]],[[0,0],[1,1]]],B=[[[1,0],[1,0]],[[0,1],[0,1]]];
const fair=check(A,B,[],[1,1],2,'worked fair vs correlated');
assert(eq(fair.ab,[4,0,0,4])&&eq(fair.ba,[2,2,2,2]),'fair worked');
// All binary marginals equal for every labelled context, yet joint outcomes reveal a future state.
// J all ones; K,L rank-one signed contrasts with zero row and column sums.
const J=Array.from({length:3},()=>ones(3)),outer=x=>x.map(v=>x.map(w=>v*w)),K=outer([1,-1,0]),L=outer([0,1,-1]);
const a=[ma(J,K),ms(J,K)],b=[ma(J,L),ms(J,L)],probe=[0,1,2].map(i=>Array.from({length:3},(_,j)=>e(3,i).map((v,k)=>j===i?6*v:0)));
const strong=check(a,b,probe,[1,0,0],6,'worked universally hidden marginals');
assert(strong.gate[1]&&strong.gate[2]&&!strong.gate[3]&&strong.immediate[3],'strong marginal worked');
ex.worked={fair,strong};
// Sharp 2x2 probability table bounds with fixed row/column sums; denominator N.
for(let N=1;N<=12;N++)for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){
 const lo=Math.max(0,a+b-N),hi=Math.min(a,b),tables=[];
 for(let t=0;t<=N;t++){
  let d=[t,a-t,b-t,N-a-b+t],feasible=d.every(v=>v>=0);
  assert(feasible===(t>=lo&&t<=hi),'Frechet');
  C.frechetChecks++;if(feasible)tables.push(d);
 }
 let maxTV2=0;
 for(const d of tables)for(const f of tables){
  let x=sub(d,f),tv2=x.reduce((s,v)=>s+Math.abs(v),0);
  assert(tv2===4*Math.abs(d[0]-f[0]),'binary interaction TV');
  maxTV2=Math.max(maxTV2,tv2);C.tablePairs++;
 }
 assert(maxTV2===4*(hi-lo),'sharp TV');C.tableGroups++;
 if(full)records.push({type:'frechet',N,a,b,lo,hi,maxTVNumerator:maxTV2/2,tables});
}
// Marginal hierarchy: independent literal marginal rows compared with Walsh characters.
for(let k=1;k<=6;k++){
 const n=1<<k,pc=x=>{let t=0;while(x){t+=x&1;x>>=1}return t},W=Array.from({length:n},(_,S)=>Array.from({length:n},(_,x)=>pc(S&x)%2?-1:1));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){assert(dot(W[i],W[j])===(i===j?n:0),'orthogonal characters');C.walshOrthogonality++}
 for(let r=0;r<k;r++){
  let B=[],low=0,high=[];
  for(let S=0;S<n;S++){
    if(pc(S)<=r){
     low++;for(let a=0;a<n;a++)if((a&S)===a){let row=Array.from({length:n},(_,x)=>+( (x&S)===a));insert(B,row,[])}
    }else high.push(S);
  }
  assert(B.length===low&&high.length===n-low,'marginal null dimension');C.marginalRankChecks++;
  for(const i of high)for(const b of B)assert(dot(b.x,W[i])===0,'high contrast invisible');
  const plus=W[n-1].map(x=>1+x),minus=W[n-1].map(x=>1-x);
  assert(!plus.some((x,i)=>x&&minus[i])&&B.every(b=>dot(b.x,plus)===dot(b.x,minus)),'disjoint parity distributions');
  C.parityWitnesses++;C.walshContracts++;
  if(full)records.push({type:'walsh',k,r,dim:n-low,rank:low,high,parityPlus:plus,parityMinus:minus});
 }
}
// m by n tables with all row and column marginals fixed. Explicit rectangle basis.
for(let m=2;m<=6;m++)for(let n=2;n<=6;n++){
 let B=[],M=[];
 for(let i=0;i<m-1;i++)for(let j=0;j<n-1;j++){
  let v=z(m*n);v[i*n+j]=1;v[(m-1)*n+j]=-1;v[i*n+n-1]=-1;v[m*n-1]=1;
  for(let a=0;a<m;a++)assert(v.slice(a*n,(a+1)*n).reduce((s,x)=>s+x,0)===0,'row zero');
  for(let a=0;a<n;a++)assert(v.filter((_,b)=>b%n===a).reduce((s,x)=>s+x,0)===0,'col zero');
  insert(B,v,[]);M.push(v);
 }
 let R=[];for(let i=0;i<m;i++)insert(R,z(m*n).map((_,j)=>+(Math.floor(j/n)===i)),[]);
 for(let i=0;i<n;i++)insert(R,z(m*n).map((_,j)=>+(j%n===i)),[]);
 assert(B.length===(m-1)*(n-1)&&R.length===m+n-1&&B.length+R.length===m*n,'transport dimension');C.transportDimensionChecks++;
 if(full)records.push({type:'table_basis',m,n,dim:B.length,rank:R.length,basis:M});
}
console.log(JSON.stringify(full?{summary:{...C,examples:ex},records}:{...C,examples:ex}));
```
## Original compact result
```json
{"models":11670,"ranks":23340,"basisContexts":45641,"literalContexts":482174,"contrastChecks":182564,"partialGates":46680,"marginalFalse":2922,"bothSingleFalse":1,"unobservedFalse":6712,"immediateBothSingleFalse":577,"strongFutureOnly":1164,"zeroGuards":952051,"tableGroups":818,"tablePairs":5403,"frechetChecks":8280,"walshContracts":21,"walshOrthogonality":5460,"marginalRankChecks":21,"parityWitnesses":21,"transportDimensionChecks":25,"examples":{"hidden":{"type":"instrument","tag":"exhaustive deterministic","D":1,"P":[0,1],"A":[[[1,1],[0,0]],[[0,0],[0,0]]],"B":[[[0,1],[0,0]],[[1,0],[0,0]]],"extra":[],"rankU":2,"rankV":2,"gate":[true,true,false,false],"unobservedOnly":true,"immediate":[true,true,false,false],"ab":[0,1,0,0],"ba":[1,0,0,0],"witness":[null,null,{"prefix":[],"suffix":[],"d":[-1,1,0,0],"contrasts":[0,0,-2,-2]},{"prefix":[],"suffix":[],"d":[-1,1,0,0],"contrasts":[0,0,-2,-2]}]},"immediate":{"type":"instrument","tag":"exhaustive deterministic","D":1,"P":[1,1],"A":[[[0,1],[0,0]],[[0,0],[1,0]]],"B":[[[0,0],[0,1]],[[1,0],[0,0]]],"extra":[],"rankU":2,"rankV":2,"gate":[true,true,false,false],"unobservedOnly":true,"immediate":[true,true,true,false],"ab":[0,1,1,0],"ba":[1,0,0,1],"witness":[null,null,{"prefix":[],"suffix":[0],"d":[0,0,1,-1],"contrasts":[0,0,2,-2]},{"prefix":[],"suffix":[],"d":[-1,1,1,-1],"contrasts":[0,0,0,-4]}]},"worked":{"fair":{"type":"instrument","tag":"worked fair vs correlated","D":2,"P":[1,1],"A":[[[1,1],[0,0]],[[0,0],[1,1]]],"B":[[[1,0],[1,0]],[[0,1],[0,1]]],"extra":[],"rankU":2,"rankV":2,"gate":[true,false,false,false],"unobservedOnly":true,"immediate":[true,true,true,false],"ab":[4,0,0,4],"ba":[2,2,2,2],"witness":[null,{"prefix":[],"suffix":[2],"d":[0,-4,0,4],"contrasts":[0,-8,0,8]},{"prefix":[0],"suffix":[],"d":[0,0,-4,4],"contrasts":[0,0,-8,8]},{"prefix":[],"suffix":[],"d":[2,-2,-2,2],"contrasts":[0,0,0,8]}]},"strong":{"type":"instrument","tag":"worked universally hidden marginals","D":6,"P":[1,0,0],"A":[[[2,0,1],[0,2,1],[1,1,1]],[[0,2,1],[2,0,1],[1,1,1]]],"B":[[[1,1,1],[1,2,0],[1,0,2]],[[1,1,1],[1,0,2],[1,2,0]]],"extra":[[[6,0,0],[0,0,0],[0,0,0]],[[0,0,0],[0,6,0],[0,0,0]],[[0,0,0],[0,0,0],[0,0,6]]],"rankU":3,"rankV":3,"gate":[true,true,true,false],"unobservedOnly":true,"immediate":[true,true,true,true],"ab":[9,9,9,9],"ba":[9,9,9,9],"witness":[null,null,null,{"prefix":[],"suffix":[5],"d":[-6,6,6,-6],"contrasts":[0,0,0,-24]}]}}}}
```
