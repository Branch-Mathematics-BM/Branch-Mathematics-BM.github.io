# Run 632 — Trace-law receipt versus probabilistic lumping on public stages

## Purpose, provenance and comparison benchmark

BM-REF-039 already states the difference between predictive equality and strong lumpability for known stochastic matrices; this run does not relabel that established distinction as a new theorem. Run 629 establishes restricted finite-stage stochastic effect rank and exact affine updates. Run 631 obtains an explicit nonconsuming probe moment receiver. Here we sharpen the practical choice of a system's obligations on a public outcome-dependent directed acyclic graph: when is a trace-law class itself an exact Markov class receipt, when does it fail, and how large can the gap be between the minimum predictive label width and the minimum strongly compositional label width? The comparison baseline is standard probabilistic partition refinement and finite-horizon trace equivalence, not an optimized performance benchmark. This directly clarifies what forces 2-bit, 3-bit, or larger labels under a specified task. No physical model or real security system is asserted.

## 1. Native finite-stage instrument and two obligations

Let s be a public stage in a finite directed acyclic graph; its finite hidden carrier has n_s≥1 states. The public stage fixes which actions are allowed. Each action a and observable outcome y specifies a nonnegative matrix M_e, where e=(s,a,y,t) and t is its public successor. Column sums across outcomes satisfy Σ_y 1_t^T M_e=1_s^T. Outcomes are observed, stage is public, and there are no extra hidden availability or observation channels. A terminal stage has no further actions. All native basis-state worlds at each stage are in scope; all probability laws on each carrier are allowed when discussing law dimension. This is the full-domain case, not a claim about reachable subsets of a real application.

For a native suffix word w of actions/outcomes starting at s, its probability on p is ℓ_w=1^T M_w p. Include the empty suffix row 1_s^T. Let V_s be the span of those rows, equivalently

    V_s=span({1_s^T} ∪ {v M_e : e out of s, v∈V_t}).

The native trace partition T_s groups basis worlds i,j exactly when all their suffix likelihoods are equal, or equivalently V_s(e_i−e_j)=0. Equality for all fixed suffix paths gives equality of every adaptive policy trace law (path probabilities are the same, with policy action probabilities conditional on the public history); converse follows by specifying actions along any desired suffix path, choosing arbitrary legal actions elsewhere, and taking the event of that path. This concerns the distribution of public observations, not a guarantee of identifying the original hidden world from noisy samples.

A class receipt with a stronger Markov obligation also requires that after an edge, the full successor class distribution including its total evidence can be computed using only the old class or its probability law. This is the ordinary strong probabilistic quotient obligation. The distinction between these obligations is the mathematical meaning of the chosen receiver; one must not demand one and report the width for the other.

## 2. Backward strong probabilistic refinement

For any partition P_s define class incidence Q_s with (Q_s)_{b,i}=1 if world i is in class b and 0 otherwise. Starting from one class at each terminal stage (no remaining observable differences), construct B_s backwards by grouping worlds i,j iff, for every possible edge e=(s,a,y,t),

    Q_{B_t} M_e e_i = Q_{B_t} M_e e_j.

Each side is the vector of unnormalized mass in successor classes. Its sum is evidence of the outcome; zero evidence gives a zero vector. The definition uses a separate edge for each observed outcome, not just an outcome-marginal stochastic transition.

This B family is the coarsest family of partitions whose class incidence admits exact edge update through a stochastic class instrument. Proof: by construction equal B_s classes give equal outgoing aggregated columns for every edge. Define the reduced matrix ̄M_e by using one representative column per source class; it has the correct nonnegative masses, and the sum across outcomes of its column masses is one. Then Q_{B_t}M_e=̄M_e Q_{B_s}, which gives an exact unnormalized update for every belief; divide by outcome evidence only if positive to obtain its normalized successor class law. To show coarseness, let any other partition family satisfy the edge factorization. At terminals it refines the single class. If its successor partitions refine B_t, equality of its own successor class mass columns implies equality after aggregating them to B_t. Hence its source classes refine B_s. Reverse induction proves the assertion. No additional observable task labels were stipulated; if there are any they must be included in the partition obligations (and terminal initialization).

The B family refines T. Proof: at terminal both have a single class. If B_t refines T_t then every successor suffix likelihood row is constant on B_t classes. Equal successor B_t masses yield equal suffix effects after that particular outcome. Together with the empty row at s, equal B_s classes give identical all native words and thus traces. Induction proves refinement at all stages. This is a stronger obligation, not evidence that the ordinary trace-equivalence method is deficient.

## 3. Exact condition for a trace partition to admit a class update

Use Q_{T_s} for native trace-class incidence. Let G_t be the matrix of trace effect values on one representative of each successor T_t class, including the empty row. We may use all suffix likelihoods as rows or a spanning row basis with the constant. There is a factorization V_t=G_t Q_{T_t} in the sense that each chosen spanning effect row is constant on its trace classes. For a source world pair,

    i∼_{T_s}j iff for every edge e=(s,a,y,t),
        G_t Q_{T_t} M_e e_i = G_t Q_{T_t} M_e e_j.

This follows from the backward effect recursion or directly splitting a suffix into its first edge and remaining suffix. The empty row at s is identical on basis states. Thus trace-equivalent sources need not send exactly the same distribution across successor trace classes if the G_t columns have linear dependencies.

The trace-class partition family is itself an exact class Markov receipt iff every edge satisfies

    Q_{T_t} M_e = A_e Q_{T_s}

for some reduced matrix A_e. Equivalently, within each source T_s class the vectors Q_{T_t}M_e e_i agree. Necessity follows by evaluating the factorization on pairs of basis states. Sufficiency follows by choosing any representative column of each source class, as in Section 2; the resulting A_e is nonnegative and normalized across outcomes, and it updates arbitrary class probability laws. If every edge passes, T is at once coarsest for traces and strongly compositional, so B=T. If any edge fails, that trace class is not sufficient for exact next-class laws; in such a system B is strictly finer at at least one stage. This factorization criterion is the public-stage specialization of BM-REF-039, not a new claim about arbitrary stochastic systems.

Equal source trace laws imply equal evidence of any edge and equal normalized successor suffix-likelihood values for positive evidence. Indeed the empty successor effect forces identical outcome masses, and the other rows have equal unnormalized values, so normalizing by their common mass preserves equality. If mass is zero no posterior exists. Even when T fails to update the full class distribution, the affine effect receipt of Run 629 remains executable on the full probabilistic carrier. It answers the weaker observation-law task without pretending that it supplies the stronger class-state law.

## 4. Affine independence: when trace equality forces class-law equality

Let k_t=|T_t|. Each column of G_t represents the observable effect vector of a distinct successor trace class, with first coordinate 1. Thus columns are linearly independent iff the corresponding points are affinely independent (any linear dependency has coefficients summing to zero). Equivalently rank G_t=k_t. In that case equality G_t u=G_t v for aggregated successor mass vectors implies u=v. For every incoming edge, trace-equivalent source worlds must then have identical successor trace-class mass vectors. If every successor stage has this property, all edge factorization tests pass and T=B. For a local induction: if B_t=T_t and G_t has independent columns for every immediate successor of s, the two partitions coincide at s. The converse for a particular existing instrument is not necessary: dependent columns may still never be used differently by its particular transitions.

There is nevertheless a sharp universal boundary. If G_t has linearly dependent columns, then there is a nonzero v in ker G_t with Σ v_i=0 (constant row). Its positive and negative parts v^+,v^- have the same strictly positive mass h. Let u=v^+/h and w=v^-/h. These are distinct nonnegative normalized class laws, yet G_t u=G_t w. Pick one native representative per successor trace class and define a silent, deterministic-outcome predecessor with two basis states that transfer mass to those representatives according to u or w. Both predecessor states have identical trace law, but different successor trace-class laws. This proves that affine independence is necessary and sufficient to guarantee equality of successor trace-class distributions for every possible pair of incoming mass laws (and hence for all possible predecessor instruments of this type). For rational effects a rational dependency and resulting rational laws can be found by exact elimination. The proof is not a prescription to create such transitions in an existing physical model; it is an admissible mathematical counterexample.

## 5. Arbitrarily large width gap with one fixed three-state successor

Take three successor worlds with one last binary observation, positive probabilities θ=(0,1/2,1), after which the process terminates. They have three trace classes and three strong classes; the two-row effect basis (constant and θ) has rank 2. For any n≥2 predecessor worlds, set α_i=i/(n−1), i=0,...,n−1, and make the only action a silent transition with one certain outcome and probability law

    u_i=(α_i/2, 1−α_i, α_i/2).

All are nonnegative, sum to one, and are distinct. Their final observed positive probability is (1/2)(1−α_i)+1·α_i/2=1/2. The certain first outcome and all final probabilities are identical for every predecessor state. Consequently T_source contains one class and needs zero variable label bits for that behavioral task. Strong refinement must distinguish every u_i, so B_source has n classes and requires ceil(log₂ n) arbitrary fixed-length binary label bits. This gap is unbounded with n, even with the same successor carrier of size three, the same final probe and a depth-two graph. It is not a new computational speedup; it shows the cost of an extra compositional obligation. At n=4,8,16 the strong labels need 2,3,4 bits respectively; the trace label still needs zero variable bits. At n=5,9 the required strong label widths increase immediately to 3,4. Public stage and other metadata are assumed supplied; encoders constrained by extra authority/provenance or error-correction obligations can require additional width.

The deterministic class-label count is distinct from law dimension. On a full probability simplex, the affine dimension required to encode an arbitrary exact class distribution of k realized classes is k−1 (its full simplex is attainable by concentrating mass on representatives). If only trace probabilities are required, effect rank r=rank G forces r−1 affine real probability coordinates under the full convex simplex by the Run 629 tangent-kernel argument. At the three-state successor r=2 and k=3: one real coordinate (the mean θ) suffices for trace probabilities, whereas two real coordinates are necessary for exact arbitrary trace-class law. At the n-world source r=1, so zero free affine trace coordinates suffice; k_B=n, so the full strong source-class law has dimension n−1. It is not a claim that a scalar real coordinate consumes exactly one bit or that labels alone encode an arbitrary prior.

## 6. Construction recipe and honest comparison

For a proposed system with the declared finite public stages and instruments:

1. Decide which output is needed: native public transcript probabilities, exact successor class laws, or further independently specified obligations.
2. Build native suffix likelihood effects backwards (or a spanning row basis) and group equal columns for a deterministic trace receiver. For arbitrary belief priors use the effect rank, not only a discrete label.
3. If exact class-law graft/update is required, check Q_t M_e columns at each source trace class. If a factor fails, compute the stronger backward partition, or explicitly change the obligation to the affine law prediction receipt. Do not claim class-state update when only trace probabilities survive.
4. Size the fixed-length labels by ceil(log₂ of actual class count), and for affine probability coordinates use class simplex dimension or effect rank as appropriate. Check provenance, authority, implementation and numerical accuracy separately.
5. Compare like with like: standard finite-stage trace equivalence answers the same predictive question; standard strong probabilistic partition refinement answers the stronger Markov-class question. A smaller trace receipt does not improve on a strong quotient while preserving the stronger output; it chooses different semantics. No runtime comparison is claimed without an optimized implementation and benchmark.

## 7. Exact replay and boundary

The program uses seven-node public layered graphs (one root, two nodes per next layer), three transitions to terminal, 2–5 native states, two actions and two outcomes per nonterminal node, integer instrument numerators out of four. It uses independent native word enumeration to derive T, and backward aggregate class columns for B; independently reconstructed trace signatures use successor native effect columns. Exact integer elimination calculates rank and a dependency witness when present; positive and negative pieces are checked against every successor effect. It checks pair refinement, exact strong factors, local trace factors, independent-successor implication, normalized posterior effect equality and impossible-observation cases, and executes actual strong quotient paths against native paths. Twelve fixtures explicitly embed the strict gap with denominator four; the separate arbitrary-gap family checks n=2,...,64 with exact numerator matrices and separately recorded denominators. All results are conditional synthetic fixtures, not measured system performance. The finite replay validates code and examples; the theorem and counterexample hold algebraically within the specified contract.

The underlying comparison is standard trace equivalence versus probabilistic bisimulation/lumpability. The additive work here relative to BM-REF-039 and Run 629 is public outcome-dependent finite-stage construction, exact affine-independence criterion for universal compatibility, explicit arbitrary bit-width gap, and human construction workflow. No novelty, asymptotic optimal runtime, or real-world superiority claim is made.

## 8. Reproduce

Save the program below as run632.js and execute with Node.js. --full emits original instrument numerators, partitions, rank and dependency witnesses, local trace factor flags, native word counts, and the explicit gap families. Integer quantities are decimal strings. The compact result is the original exact summary.


```js
// Run 632: exact finite-stage trace and strong-partition comparison. Node.js [--full].
let seed=6322026,checks=0,stageCount=0,pairs=0,edgesCount=0,factorChecks=0,nativeWords=0,rankChecks=0,strictStages=0,traceFactorFails=0,depStages=0,depWitnessChecks=0,independentEdgeChecks=0,independentLocal=0,independentLocalEqual=0,posteriorChecks=0,zeroEvidence=0,quotientChecks=0,gapChecks=0;
const D=4n;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(v,m){checks++;if(!v)throw Error(m)}
const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),mv=(M,x)=>M.map(r=>dot(r,x)),rm=(r,M)=>M[0].map((_,j)=>sum(r.map((v,i)=>v*M[i][j]))),unit=(n,j)=>Array.from({length:n},(_,i)=>i===j?1n:0n),eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function canon(a){let g=a.reduce(gcd,0n);return g?a.map(x=>x/g):a}
// Exact column elimination also returns a nontrivial dependency when one exists.
function columnBasis(cols){let b=[],dep=null;for(let j=0;j<cols.length;j++){let v=cols[j].slice(),c=unit(cols.length,j);
for(let q of b)if(v[q.p]){let a=q.v[q.p],z=v[q.p];let all=canon(v.map((x,i)=>a*x-z*q.v[i]).concat(c.map((x,i)=>a*x-z*q.c[i])));v=all.slice(0,v.length);c=all.slice(v.length)}let p=v.findIndex(x=>x!==0n);if(p<0){if(!dep)dep=c;}else b.push({p,v,c})}return {rank:b.length,dep}}
function partition(vectors){let M=new Map(),ids=[];for(let x of vectors){let k=x.join(',');if(!M.has(k))M.set(k,M.size);ids.push(M.get(k))}return {ids,n:M.size,reps:Array.from({length:M.size},(_,j)=>ids.indexOf(j))}}
function aggregate(P,x){let a=Array(P.n).fill(0n);x.forEach((v,i)=>a[P.ids[i]]+=v);return a}
function classes(P,M){return Array.from({length:M[0].length},(_,j)=>aggregate(P,M.map(r=>r[j])))}
function words(A,s){let out=[[]];for(let a=0;a<A[s].length;a++)for(let y=0;y<A[s][a].length;y++)for(let w of words(A,A[s][a][y].t))out.push([[a,y],...w]);return out}
function native(A,n,s,i,w){let x=unit(n[s],i);for(let [a,y] of w){let e=A[s][a][y];x=mv(e.M,x);s=e.t}return sum(x)}
function make(i){let n=Array.from({length:7},()=>2+rnd(4)),A=Array.from({length:7},()=>[]);if(i%10===1)n[1]=3;for(let s=0;s<5;s++){let next=s===0?1:s<3?3:5;for(let a=0;a<2;a++){let t=i%10===1&&s===0?[1,2]:[next+(a%2),next+((a+1)%2)],M=t.map(z=>Array.from({length:n[z]},()=>Array(n[s]).fill(0n)));
for(let j=0;j<n[s];j++)for(let k=0;k<4;k++){let y=rnd(2),z=rnd(n[t[y]]);M[y][z][j]++}
if(i%4===0)for(let y=0;y<2;y++)for(let r of M[y])r[1]=r[0];
if(i%9===0&&s>0)for(let j=0;j<n[s];j++)for(let y=0;y<2;y++)for(let r of M[y])r[j]=r[0];
if(i%10===1&&s===0){M=M.map(A=>A.map(r=>r.map(()=>0n)));for(let j=0;j<n[s];j++){let b=BigInt(j%3);M[0][0][j]=b;M[0][1][j]=4n-2n*b;M[0][2][j]=b}}if(i%10===1&&s===1){M=M.map(A=>A.map(r=>r.map(()=>0n)));for(let j=0;j<3;j++){M[0][0][j]=4n-2n*BigInt(j);M[1][0][j]=2n*BigInt(j)}}A[s].push(t.map((z,y)=>({t:z,M:M[y]})))}}return {n,A}}
function smallGap(n0){let n=[n0,3,1],A=[[],[],[]];let M=[Array(n0).fill(0n),Array(n0).fill(0n),Array(n0).fill(0n)],d=2n*BigInt(n0-1);for(let i=0;i<n0;i++){let b=BigInt(i);M[0][i]=b;M[2][i]=b;M[1][i]=d-2n*b}
A[0].push([{t:1,M}]);A[1].push([{t:2,M:[[2n,1n,0n]]},{t:2,M:[[0n,1n,2n]]}]);return {n,A,d}}
let full=[];
for(let f=0;f<120;f++){let {n,A}=make(f),S=n.length,T=Array(S),B=Array(S),G=Array(S),W=Array(S),R=Array(S),H=Array(S),F=Array(S),dep=[];
for(let s=S-1;s>=0;s--){stageCount++;W[s]=words(A,s);nativeWords+=W[s].length;
for(let a of A[s])for(let j=0;j<n[s];j++)ok(sum(a.flatMap(e=>e.M.map(r=>r[j])))===D,'column normalization');
H[s]=Array.from({length:n[s]},(_,i)=>W[s].map(w=>native(A,n,s,i,w)));T[s]=partition(H[s]);
let sig=Array.from({length:n[s]},()=>[]),predict=Array.from({length:n[s]},()=>[1n]);
for(let a of A[s])for(let e of a){let bt=classes(B[e.t],e.M),tt=classes(T[e.t],e.M);for(let i=0;i<n[s];i++){sig[i].push(...bt[i]);predict[i].push(...W[e.t].map((_,k)=>dot(G[e.t].map(v=>v[k]),tt[i])))}}
B[s]=partition(sig);ok(eq(partition(predict).ids,T[s].ids),'backward trace vs direct');
G[s]=T[s].reps.map(i=>H[s][i]);let rb=columnBasis(G[s]);R[s]=rb.rank;rankChecks++;ok(R[s]<=T[s].n,'rank <= class count');if(rb.dep){depStages++;let c=rb.dep,p=c.map(x=>x>0n?x:0n),q=c.map(x=>x<0n?-x:0n);ok(sum(p)===sum(q)&&sum(p)>0n,'mass-zero dependence');for(let i=0;i<W[s].length;i++){ok(dot(G[s].map(v=>v[i]),p)===dot(G[s].map(v=>v[i]),q),'dependent mixtures equal');depWitnessChecks++}dep.push({s,c,p,q})}
if(B[s].n>T[s].n)strictStages++;
let factors=true,independent=true,localEqual=true;for(let a of A[s])for(let e of a){edgesCount++;let ct=classes(T[e.t],e.M),cb=classes(B[e.t],e.M);if(R[e.t]!==T[e.t].n)independent=false;if(B[e.t].n!==T[e.t].n)localEqual=false;
for(let i=0;i<n[s];i++)for(let j=i+1;j<n[s];j++){if(B[s].ids[i]===B[s].ids[j]){ok(eq(cb[i],cb[j]),'strong factor');factorChecks++}
if(T[s].ids[i]===T[s].ids[j]){let same=eq(ct[i],ct[j]);if(!same)factors=false;if(R[e.t]===T[e.t].n){ok(same,'independent successor');independentEdgeChecks++}
let mi=sum(ct[i]),mj=sum(ct[j]);ok(mi===mj,'common evidence');if(mi===0n)zeroEvidence++;else for(let k=0;k<W[e.t].length;k++){let u=dot(G[e.t].map(v=>v[k]),ct[i]),v=dot(G[e.t].map(v=>v[k]),ct[j]);ok(u*mj===v*mi,'posterior effect equality');posteriorChecks++}}
}}
F[s]=factors;if(!factors)traceFactorFails++;if(independent){independentLocal++;ok(factors,'all successor effects independent');if(localEqual){independentLocalEqual++;ok(eq(B[s].ids,T[s].ids),'inductive coincidence')}}
for(let i=0;i<n[s];i++)for(let j=i+1;j<n[s];j++){pairs++;ok(B[s].ids[i]!==B[s].ids[j]||T[s].ids[i]===T[s].ids[j],'refinement');}
}
if(f%10===1){ok(T[0].n===1&&B[0].n===Math.min(n[0],3)&&!F[0]&&R[1]===2,'embedded strict trace gap')}
// Independently execute the stronger class quotient; it must reproduce every native word.
for(let s=0;s<S;s++)for(let i=0;i<n[s];i++)for(let w of W[s]){let z=unit(B[s].n,B[s].ids[i]),t=s;for(let [a,y] of w){let e=A[t][a][y],mat=classes(B[e.t],e.M),cols=B[t].reps.map(j=>mat[j]);z=Array.from({length:B[e.t].n},(_,k)=>dot(cols.map(c=>c[k]),z));t=e.t}ok(sum(z)===native(A,n,s,i,w),'class quotient native');quotientChecks++}
full.push({f,n,A,T,B,F,R,wordCounts:W.map(w=>w.length),dep});
}
let gaps=[];
for(let n0=2;n0<=64;n0++){let {n,A,d}=smallGap(n0),w=words(A,0),H=Array.from({length:n0},(_,i)=>w.map(v=>native(A,n,0,i,v))),T=partition(H),W=words(A,1),child=partition(Array.from({length:3},(_,i)=>W.map(v=>native(A,n,1,i,v)))),B=partition(classes(child,A[0][0][0].M));ok(T.n===1&&child.n===3&&B.n===n0,'gap construction');ok(columnBasis(H).rank===1,'source trace law rank');ok(columnBasis(child.reps.map(i=>W.map(v=>native(A,n,1,i,v)))).rank===2,'child rank');for(let i=0;i<n0;i++){ok(sum(A[0][0][0].M.map(r=>r[i]))===d,'silent evidence');ok(H[i][H[i].length-1]===d,'final positive numerator');gapChecks++}gaps.push({n:n0,d,source:T.n,strong:B.n,sourceBits:0,strongBits:Math.ceil(Math.log2(B.n)),childTraceRank:2,M:A[0][0][0].M,H})}
const compact={run:632,seed:6322026,fixtures:full.length,checks,stageCount,pairs,edgesCount,factorChecks,nativeWords,rankChecks,strictStages,traceFactorFails,depStages,depWitnessChecks,independentEdgeChecks,independentLocal,independentLocalEqual,posteriorChecks,zeroEvidence,quotientChecks,gapFamilies:gaps.length,gapChecks,maxStrongClasses:64,largestGapBits:gaps[gaps.length-1].strongBits};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full,gaps}:compact,(_,v)=>typeof v==='bigint'?v.toString():v));

```

## Original compact result

```json
{"run":632,"seed":6322026,"fixtures":120,"checks":91000,"stageCount":840,"pairs":4146,"edgesCount":2400,"factorChecks":2040,"nativeWords":16680,"rankChecks":840,"strictStages":12,"traceFactorFails":12,"depStages":101,"depWitnessChecks":1097,"independentEdgeChecks":2080,"independentLocal":702,"independentLocalEqual":702,"posteriorChecks":9775,"zeroEvidence":201,"quotientChecks":57876,"gapFamilies":63,"gapChecks":2079,"maxStrongClasses":64,"largestGapBits":6}
```
