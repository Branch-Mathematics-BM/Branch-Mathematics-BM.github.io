# Run 512 — Finite probability, stochastic continuation and conditional-ratio dimension

2026-12-28 00:30 UTC. Verified within the declared finite stochastic and affine-receipt contracts. Purpose: derive native probability operations and explain precisely when a conditional probability or future stochastic behavior requires additional receiver dimensions. Prior handbook BM-REF-001–035 and ALG-REF matrix-native laws, V1 receiver/continuation structure. The classical comparison is finite probability, HMM/controlled probabilistic automata forward computation, Tzeng's linear-algebra equivalence https://doi.org/10.1137/0221017, and Littman, Sutton and Singh, Predictive Representations of State https://proceedings.neurips.cc/paper_files/paper/2001/hash/1e4d36177d71bbb3558e43af9577d70e-Abstract.html. We distinguish classical foundations from the explicit receiver contracts and scoped deductions here; no novelty claim for standard probability or prediction theory.

## 1. Standard native probability and statistics
For a finite sample space Ω, probability p_i≥0 and Σp_i=1. P(A)=Σ_{i∈A}p_i; P(A∪B)=P(A)+P(B)−P(A∩B) by partitioning the union; complement probability 1−P(A). Conditional probability P(A|B)=P(A∩B)/P(B) for P(B)>0. If P(B)=0, the conditional value is undefined in the declared finite formula; do not silently return 0. Chain identity P(A∩B)=P(A|B)P(B) when the conditional exists. Bayes P(A|B)=P(B|A)P(A)/P(B) when P(A),P(B)>0; zero-prior strata contribute zero joint probability, not a defined conditional on a zero-probability event. For disjoint partition B_j, P(A)=Σ P(A∩B_j)=Σ_{P(B_j)>0} P(A|B_j)P(B_j). Independence P(A∩B)=P(A)P(B), not assumed from separated Branches.

E[X]=Σ x_i p_i; linearity follows from finite sums. Var(X)=E[(X−E X)²]=E[X²]−(E X)² by expansion; Cov(X,Y)=E[XY]−E[X]E[Y]. Var(X+Y)=Var X+Var Y+2 Cov(X,Y). Independent variables have zero covariance; converse not generally true (X uniform on −1,0,1 and Y=X² are dependent but have zero covariance by symmetry). Same expectation does not imply same distribution: X=1 constantly and X∈{0,2} each with probability 1/2 both have E=1, but variance 0 and 1 respectively. Consequently a Leaf storing expectation is not automatically a receipt for threshold probabilities, moments or future conditionals. A valid receiver obligation names the precise output.

## 2. Word likelihoods and conditional prediction
Let hidden distribution p be a column vector on n finite states. Each known action a has a family of nonnegative observation-update matrices M_{a,o}, with Σ_o M_{a,o} column-stochastic. Entry (j,i) is joint probability of observation o and next state j given current i, action a. Individual matrices have column sums ≤1. A word w=((a₁,o₁),...,(a_k,o_k)) has M_w=M_{a_k,o_k}⋯M_{a₁,o₁}, unnormalized state x_w=M_w p, mass ℓ_w=1ᵀx_w. This follows inductively by summing over each transition and preserves the declared action order. If p is normalized, ℓ_w is likelihood of this word under the fixed actions. For ℓ_w>0 the posterior is x_w/ℓ_w; a task with row c has conditional expectation c x_w/ℓ_w. For ℓ_w=0 the observed word is impossible under this prior/model, so the posterior is undefined. Given positive prefix likelihood, conditional probability of next o equals ℓ_{w(a,o)}/ℓ_w; sum across o is 1 because Σ_o M_{a,o} is column-stochastic. Unnormalized values may be zero; no division until positivity established. An external action-policy probability is not included unless specified and modeled.

## 3. Exact stochastic receiver rank and execution
Declare rows C containing 1ᵀ and every desired terminal task row. Let V*=span{row(C M_w) for all finite words w, including empty}. Set V₀=row C; V_{j+1}=V_j+Σ_{a,o} V_j M_{a,o}. This is exactly the span of words of length≤j+1, because right multiplication appends a factor on the right (chronologically prepends the corresponding action/observation). It stabilizes at V*, the least common right-invariant row-space containing C. Strict growth adds dimension each time; at most n−rank C strict rounds, so all words up to length n−rank C suffice. With R a row basis of V* chosen to start with 1ᵀ, there are matrices F_{a,o},E with R M_{a,o}=F_{a,o} R and C=E R. Then unnormalized receipt y=R x executes y'=F_{a,o}y, native task masses Ey, likelihood its first coordinate. By induction this equals the complete declared forward task/evidence for any word. Exact reduced operators may have signed coefficients; a row basis does not ensure a nonnegative Markov kernel on an arbitrary vector space. Valid reduced states lie in the actual image of the nonnegative hidden state cone. This is a linear representation, not automatically fewer computations, physical state, or security.

For arbitrary nonnegative unnormalized masses, any linear receipt A that recovers all declared word masses and likelihoods must have ker A⊆V*⊥: for any h∈ker A, write h=h_+−h_- with h_±≥0, so equal receipts force each word row to vanish on h. Thus rank A≥r=dim V*, attained by R. On the full normalized prior simplex the correct minimum number of *free affine scalar coordinates* is r−1, not r. If h∈ker A∩1⊥, choose a strictly positive prior p and sufficiently small ε≠0 so p+εh remains a probability vector. Equal receipts imply every V* row vanishes on h. Equivalently V*⊆span(row A,1ᵀ), so rank of the added affine rows modulo constants is at least r−1. Conversely R starts with 1ᵀ and can omit this constant from normalized storage. For a positive next likelihood g=(F y)_1 (where y's first component is supplied as 1), normalized y'=(F y)/g, so r−1 free coordinates suffice for prediction of next conditional likelihood, next posterior receipt and all future stated tasks. If the cumulative word probability is also an obligation across multiple steps, retain/update the cumulative mass separately or work with unnormalized y; dimension r−1 does not by itself preserve a forgotten past probability. Restricted priors, attainable histories or nonlinear encoders can alter minima; no universal bit count on a real continuum is asserted.

## 4. Predictive equivalence is not always a lumpable state partition
Two pure hidden states i,j have identical declared predictive outputs for all words iff R e_i=R e_j. A partition P into classes is strongly lumpable for these labeled stochastic matrices iff for every source pair i,j in same class, every destination block B and every (a,o), Σ_{k∈B} M_{a,o}(k,i)=Σ_{k∈B} M_{a,o}(k,j). If current task rows are constant in each class, this is exactly the matrix factorization of the aggregate-probability map through every update. Necessity evaluate on e_i,e_j; sufficiency define reduced matrix by the common column sum per source class. It is nonnegative, and sums over observations preserve total probability. Refining initial output classes by block-sum signatures terminates because a strict refinement increases number of finite blocks; the coarsest stable partition obtained preserves the task. Any stable such partition refines predictive equality, by induction of aggregate update. Predictive equality itself may fail the stronger block-sum condition.

Explicit five-state example with states s,t,u,v,w; one action and two observations 0,1. From u emit 0 always and stay u; from v emit 1 always and stay v. From w emit 0 and go u with probability 1/2, or emit 1 and go v with probability 1/2. From s emit 0 and go w with certainty; from t emit 0 and transition half to u and half to v (both emit 0). Task only likelihood, C=1ᵀ. For every future word, w predictive distribution equals half u plus half v: it produces either an all-zero word or all-one word at equal probabilities, including empty word. Thus s and t have identical word likelihoods, both prefix 0 and thereafter this mixture. But from s, observation 0 leads to block {w} with probability 1; from t, probability 0 enters {w} under same action and observation. w predictive class differs from u,v because first observation is fair; differs from s,t because first observation from them is surely 0. The predictive classes are not strongly lumpable. A linear predictive receipt can capture equality without pretending the class label transition matrices are Markov. This does not claim that all probabilistic-equivalence notions coincide.

## 5. Conditional ratio receiver: a sharper dimension condition
Consider fixed linear likelihood row l≥0 and numerator c, 0≤c_i≤l_i (event probability given evidence). On full simplex Δ={p≥0,1ᵀp=1}, task is q(p)=c p/(l p) if l p>0, and undefined otherwise. A real affine receipt s=A p+b must preserve both value and undefined status. Constants b cancel in comparisons; write H=ker A∩ker 1ᵀ. 

### Nonconstant ratio
If l≠0 and c is not proportional to l, then q varies on the strictly positive simplex. Indeed if c p=k l p for all positive normalized p then linear forms coincide on an open portion of that affine hyperplane; scaling gives c=k l on the whole positive cone and globally. Necessity: for h∈H and any interior p, l p>0, and for sufficiently small ε, p+εh remains interior. Equal receipts imply
(c h)(l p)−(l h)(c p)=0
by cross multiplication. If l h≠0 this would make q constant on all positive p, contradiction. Then l h=0 and c h=0 since l p>0. Hence H⊆ker l∩ker c. Conversely inclusion means both masses are exactly recoverable from the receipt on Δ, so the ratio and zero tag are too. This yields the exact minimum number of free affine scalar measurements rank([1ᵀ;l;c])−1. It may be 1 or 2 under this nonconstant contract, not automatically one because the requested output is a scalar. It is specifically a lower bound for affine receivers on the full simplex, not arbitrary nonlinear encodings of a static ratio.

Example l=(1,1,0), c=(1,0,0), q=p₁/(p₁+p₂), undefined when p₁+p₂=0. The three rows [1ᵀ;l;c] are independent, so two affine coordinates necessary despite one conditional output. Storing the computed ratio and a status is nonlinear static evaluation and does not establish autonomous update. On the other hand l=1ᵀ fixed on Δ, q=c p has affine requirement one if c is nonconstant. Retaining only q without ℓ is not enough for the independent task of word likelihood (even constant q may occur under differing evidence probabilities).

### Constant or wholly undefined ratio, with exact guard
When l=0, task always undefined and no coordinate needed. When l≠0 and c=k l, positive-evidence ratio always equals k. If every l_i>0, no coordinate is needed because evidence always positive. If support S={i:l_i>0} is nonempty and proper, zero-evidence face is p_i=0 for every i∈S. Exactly one affine coordinate suffices: any positive weighted sum over S (e.g. l p) distinguishes zero from positive. Zero coordinates cannot distinguish a state in S from a state outside. For an arbitrary receipt A, exact status iff no h∈H has h_i≥0 for all i∈S with h_i>0 for at least one i∈S. Necessity: if a zero-face p and positive-evidence q share receipt, h=q−p has those properties. Conversely if such h exists, choose p with strictly positive weights on the complement of S only; for sufficiently small positive ε, q=p+εh is nonnegative and normalized, same receipt and has positive support mass. This cone condition handles either sign since H is a subspace. It is weaker than recovering l p. Example l=c=(1,1,0), A=(1,2,0) preserves zero status; p=(1,0,0), p'=(0,1/2,1/2) have same receipt 1, different likelihood 1 vs 1/2, yet both conditional outputs 1. This is a necessary distinction between receiver-only conditional tasks and likelihood-preserving stochastic execution.

For several nonconstant ratio obligations the same proof gives the joint row-span condition including all their l,c; constant-ratio status adds the corresponding cone gates. Do not assume independently minimal coordinates can be summed or that preserving some conditional outputs preserves all future stochastic tasks; closure operates on the actual declared obligations. The nonconstant necessity depends on full simplex interior and affinity; it need not hold on an arbitrary curved prior family.

## 6. Deterministic exact verification
Replay: 421 model fixtures (420 generated plus explicit strict partition counterexample), integer-scaled nonnegative matrices with uniform known denominator, total columns exact. Independent literal word rows up to n−1 versus closure rank by Gram determinants; BigInt exact row elimination and rational factorization R M=F R. Explicit hidden path enumeration up to three steps and direct native forward vs reduced belief states, task and zero flags, observation normalization and rational conditional values; terminal task indicator in selected models. Coarsest partition refinement vs predictive class equality under all literal word rows. 421 models, 127 rank-reduced, 1,245 total r and 824 total normalized free dimensions, 36,841 literal word rows, 4,413 factor rows, 11,788 likelihood checks (2,302 zero), 15,708 mass checks, 9,486 normalization, 6,736 literal hidden path, 17,976 branch normalization, 2,075 pair checks, one strict predictive-not-lumpable example. The conditional ratio test covers 216 (l,c) pairs over three states, each l_i ∈{0,1,2}, c_i∈{0,...,l_i}, scalar affine coefficients each −2..2. Analytic kernel and support-cone gate vs exact denominator-12 simplex equal-receipt pairs: 27,000 contracts (19,500 nonconstant, 7,500 constant/undefined), 1,851,984 comparisons, all agree, 5,178 pass and 21,822 fail; 5,250 nontrivial constant-status contracts (1,920 pass). Of 216 numerator/likelihood pairs 18 need no affine dimension, 96 need one, 102 need two under the exact full-simplex proof. Native finite probability checked 624 nonempty count tables and direct central moments. The finite grid validates implementation in this selected discrete family, not a proof by enumeration for arbitrary real coefficients. Full 28045 records/6356580 bytes twice exact. Node.js replay.js --full for full; node replay.js for compact output.

## 7. Interfaces and limits
BM chooses native stochastic operation and receiver closure rather than a fixed Branch bit-size; GURF completion fibres must retain likelihood and requested response distinctions, including undefined status; Passport lawful observations and authorized Roots still distinct from statistical sufficiency; SHGD contributes no physical law here. Assumptions are fixed known controlled kernels, full prior simplex for minima, exact input and tasks. Unknown/drifting laws, dependence between nominally independent sensors, noisy posteriors, continuous parameters and arbitrary nonlinear encodings need separate contracts. No empirical claim or runtime benchmark.

## Replay program
```js
"use strict";
const full=process.argv.includes("--full"),rows=[]; const put=x=>{if(full)rows.push(x)},assert=(x,m)=>{if(!x)throw Error(m)};
let seed=930512;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>10)%n};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),str=a=>a[0]+"/"+a[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];const zero=Q(0);
const sum=a=>a.reduce(add,zero),qdot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),rm=(r,M)=>M[0].map((_,j)=>r.reduce((v,x,i)=>v+x*M[i][j],0)),mv=(M,p)=>M.map(r=>dot(r,p));
function rank(A){if(!A.length)return 0;const a=A.map(r=>r.map(BigInt));let p=0;for(let j=0;j<a[0].length&&p<a.length;j++){let i=p;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[p],a[i]]=[a[i],a[p]];for(let k=p+1;k<a.length;k++)if(a[k][j]){let x=a[p][j],y=a[k][j];for(let l=j;l<a[0].length;l++)a[k][l]=x*a[k][l]-y*a[p][l];let g=0n;for(let l=j;l<a[0].length;l++)g=gcd(g,a[k][l]);if(g>1n)for(let l=j;l<a[0].length;l++)a[k][l]/=g;}p++;}return p}
function det(A){if(!A.length)return 1n;let s=0n;for(let j=0;j<A.length;j++)s+=(j%2?-1n:1n)*BigInt(A[0][j])*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function rankByMinors(A,n){let basis=[];for(const r of A){let next=[...basis,r],d=next.length,G=next.map(a=>next.map(b=>a.reduce((s,v,i)=>s+BigInt(v)*BigInt(b[i]),0n)));const determinant=(B)=>{if(!B.length)return 1n;let s=0n;for(let j=0;j<B.length;j++)s+=(j%2?-1n:1n)*B[0][j]*determinant(B.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s};if(d<=n&&determinant(G)>0n)basis.push(r);if(basis.length===n)return n;}return basis.length}
function close(C,M){let R=[];const ins=r=>{if(rank([...R,r])>R.length){R.push(r);return true}return false};C.forEach(ins);const history=[R.length];for(;;){let K=[...R];for(const r of K)for(const a of M)ins(rm(r,a));history.push(R.length);if(R.length===K.length)break}return {R,history}}
function coordinates(R,r){let I=[];for(let j=0;j<r.length;j++){let K=[...I,j],A=R.map(v=>K.map(i=>v[i]));if(rank(A)>I.length)I.push(j)}const A=I.map(i=>R.map(v=>v[i])),den=det(A),co=R.map((_,j)=>Q(det(A.map((row,i)=>row.map((v,k)=>k===j?r[I[i]]:v))),den));assert(R[0].every((_,k)=>eq(sum(co.map((c,i)=>mul(c,Q(R[i][k])))),Q(r[k]))),"factor");return co}
function classes(sig){const map=new Map();return sig.map(x=>{const k=JSON.stringify(x);if(!map.has(k))map.set(k,map.size);return map.get(k)})}
function refinement(C,M,n){let P=classes(Array.from({length:n},(_,i)=>C.map(r=>r[i])));for(;;){let k=Math.max(...P)+1,N=classes(P.map((v,i)=>[v,...M.flatMap(A=>Array.from({length:k},(_,j)=>A.reduce((s,r,l)=>s+(P[l]===j?r[i]:0),0)))]));if(N.every((v,i)=>v===P[i]))return P;P=N}}
function stable(P,M){const k=Math.max(...P)+1;for(const A of M)for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(P[i]===P[j])for(let c=0;c<k;c++){let a=0,b=0;for(let l=0;l<P.length;l++)if(P[l]===c){a+=A[l][i];b+=A[l][j]}if(a!==b)return false}return true}
let st={models:0,rankSum:0,reducedRank:0,affineFreeDimensions:0,wordRows:0,factorRows:0,probabilityChecks:0,zeroLikelihood:0,nonzeroLikelihood:0,partitionChecks:0,predictiveNotLumpable:0,beliefMassChecks:0,normalizationChecks:0,ratioContracts:0,nonconstantRatio:0,constantOrUndefined:0,ratioPass:0,ratioFail:0,ratioGridPairs:0,ratioGuardOnly:0,basicProbability:0,covarianceChecks:0,nativePathChecks:0,branchNormalizationChecks:0,ratioStatusMixedPass:0,ratioStatusMixedFail:0,minRatioZero:0,minRatioOne:0,minRatioTwo:0};
function analyse(name,n,D,M,C){
 let {R,history}=close(C,M);
 let L=[...C],front=[...C];for(let k=1;k<=n-1;k++){front=front.flatMap(r=>M.map(A=>rm(r,A)));L.push(...front)}
 assert(rankByMinors(L,n)===R.length,"native literal word rank");st.wordRows+=L.length;st.models++;st.rankSum+=R.length;st.affineFreeDimensions+=R.length-1;if(R.length<n)st.reducedRank++;
 let F=M.map(A=>R.map(r=>coordinates(R,rm(r,A)))),E=C.map(r=>coordinates(R,r));st.factorRows+=M.length*R.length+C.length;
 const pred=classes(Array.from({length:n},(_,i)=>R.map(r=>r[i]))),part=refinement(C,M,n),lump=stable(pred,M);assert(stable(part,M),"stable partition");for(let i=0;i<n;i++)for(let j=0;j<i;j++){assert(pred[i]===pred[j]===L.every(r=>r[i]===r[j]),"predictive equivalence");if(part[i]===part[j])assert(pred[i]===pred[j],"partition refinement");st.partitionChecks++}if(!lump)st.predictiveNotLumpable++;
 let checks=[];
 for(let c=0;c<4;c++){
 let p=Array.from({length:n},()=>rnd(4));if(!p.some(Boolean))p[0]=1;let x=p,receipt=R.map(r=>Q(dot(r,p))),word=[];let denom=p.reduce((a,b)=>a+b,0);
 for(let t=0;t<7;t++){
 if(t<=3){
 let paths=Array(n).fill(0);
 function walk(i,k,weight){if(k===word.length){paths[i]+=weight;return}for(let j=0;j<n;j++){let v=M[word[k]][j][i];if(v)walk(j,k+1,weight*v);}}
 for(let i=0;i<n;i++)if(p[i])walk(i,0,p[i]);
 assert(paths.every((v,i)=>v===x[i]),"literal hidden paths");st.nativePathChecks++;
 }
 for(let act=0;act<M.length/2;act++){let z=mv(M[2*act],x).reduce((a,b)=>a+b,0)+mv(M[2*act+1],x).reduce((a,b)=>a+b,0);assert(z===D*x.reduce((a,b)=>a+b,0),"branch weights");st.branchNormalizationChecks++}
 const masses=C.map(r=>dot(r,x)),recovered=E.map(row=>qdot(row,receipt));assert(recovered.every((v,i)=>eq(v,Q(masses[i]))),"receiver output");st.beliefMassChecks+=masses.length;
 const l=masses[0], conditional=l?masses.slice(1).map(v=>str(Q(v,l))):null;
 assert(l>=0&&l<=denom,"word probability");st.probabilityChecks++;if(l===0)st.zeroLikelihood++;else {st.nonzeroLikelihood++;let norm=receipt.map(v=>div(v,Q(l)));assert(eq(qdot(E[0],norm),Q(1)),"normalized likelihood");for(let i=1;i<C.length;i++)assert(eq(qdot(E[i],norm),Q(masses[i],l)),"normalized output");st.normalizationChecks++}
 checks.push({priorNumerators:p,word:[...word],denom,likelihoodNumerator:l,masses,conditional});
 let a=rnd(M.length);word.push(a);x=mv(M[a],x);receipt=F[a].map(row=>qdot(row,receipt));denom*=D;
 }
 }
 put({lane:"stochastic",name,n,D,M,C,R,history,rank:R.length,literalRowCount:L.length,predictiveClasses:pred,lumpable: lump,stablePartition:part,F:F.map(A=>A.map(r=>r.map(str))),E:E.map(r=>r.map(str)),checks});
 return {R,pred,part,lump};
}
for(let k=0;k<420;k++){
 let n=2+rnd(4),a=1+rnd(2),D=4,M=Array.from({length:2*a},()=>Array.from({length:n},()=>Array(n).fill(0)));
 for(let j=0;j<n;j++)for(let act=0;act<a;act++)for(let q=0;q<D;q++){
 let o=k%5===0?0:k%5===1?(j%2):rnd(2),i=k%5===2?j:rnd(n);M[2*act+o][i][j]++;
 }
 let C=[Array(n).fill(1)];if(k%3===0)C.push(Array.from({length:n},()=>rnd(2)));
 for(let act=0;act<a;act++)for(let j=0;j<n;j++)assert(M[2*act].reduce((s,r)=>s+r[j],0)+M[2*act+1].reduce((s,r)=>s+r[j],0)===D,"probability columns");
 analyse("fixture-"+k,n,D,M,C);
}
// s,t,u,v,w: s emits0 to w, t emits0 to u/v equiprobable; w emits0 to u or 1 to v; u,v absorbing emit0/1.
let N=5,D=2,M=[0,1].map(()=>Array.from({length:N},()=>Array(N).fill(0)));
M[0][4][0]=2;M[0][2][1]=1;M[0][3][1]=1;M[0][2][2]=2;M[1][3][3]=2;M[0][2][4]=1;M[1][3][4]=1;
const ex=analyse("predictive-not-lumpable",N,D,M,[Array(N).fill(1)]);assert(ex.pred[0]===ex.pred[1]&&!ex.lump&&ex.part[0]!==ex.part[1],"strict counterexample");
// finite probability moments on 4 joint outcomes of two binary measurements.
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++)for(let d=0;d<=4;d++){
 const n=a+b+c+d;if(!n)continue;const px=Q(c+d,n),py=Q(b+d,n),pBoth=Q(d,n),pUnion=Q(b+c+d,n),ex2=px;
 assert(eq(add(sub(add(px,py),pBoth),zero),pUnion),"inclusion-exclusion");const variance=sub(ex2,mul(px,px)),cov=sub(pBoth,mul(px,py));
 const directVar=sum([a,b,c,d].map((v,i)=>mul(Q(v,n),mul(sub(Q(i>=2?1:0),px),sub(Q(i>=2?1:0),px)))));
 const directCov=sum([a,b,c,d].map((v,i)=>mul(Q(v,n),mul(sub(Q(i>=2?1:0),px),sub(Q(i%2),py)))));
 assert(eq(variance,directVar)&&eq(cov,directCov),"moments");if(b+d){let pXgivenY=Q(d,b+d);assert(eq(mul(pXgivenY,py),pBoth),"Bayes joint");}if(c+d){let pYgivenX=Q(d,c+d);assert(eq(mul(pYgivenX,px),pBoth),"Bayes reverse")}let total=add(b+d?mul(Q(d,b+d),py):zero,a+c?mul(Q(c,a+c),sub(Q(1),py)):zero);assert(eq(total,px),"total probability");st.basicProbability++;st.covarianceChecks++;put({lane:"native-probability",counts:[a,b,c,d],px:str(px),py:str(py),both:str(pBoth),union:str(pUnion),variance:str(variance),covariance:str(cov),xGivenY:b+d?str(Q(d,b+d)):null});
}
// single affine coordinate on the 3-state simplex. Denominator l≥0, 0≤c≤l.
const vs=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)vs.push([i,j,k]);
const beliefs=[];for(let i=0;i<=12;i++)for(let j=0;j<=12-i;j++)beliefs.push([i,j,12-i-j]);
for(let a=0;a<=2;a++)for(let b=0;b<=2;b++)for(let d=0;d<=2;d++){const l=[a,b,d];for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=d;k++){const c=[i,j,k],nonconstant=rank([l,c])===2;let min=nonconstant?rank([[1,1,1],l,c])-1:l.some(Boolean)&&l.some(v=>v===0)?1:0;if(min===0)st.minRatioZero++;else if(min===1)st.minRatioOne++;else st.minRatioTwo++;
 for(const A of vs){
 const constantA=A.every(v=>v===A[0]),H=constantA?[[1,-1,0],[1,0,-1]]:[[A[1]-A[2],A[2]-A[0],A[0]-A[1]]];let pass;
 if(nonconstant){pass=H.every(h=>dot(c,h)===0&&dot(l,h)===0);st.nonconstantRatio++;}
 else {st.constantOrUndefined++;let S=l.map((v,i)=>v?i:-1).filter(i=>i>=0);if(S.length===0||S.length===3)pass=true;else {st.ratioGuardOnly++;pass=!constantA&&!H.some(h=>{let x=S.map(i=>h[i]);return (x.every(v=>v>=0)&&x.some(v=>v>0))||(x.every(v=>v<=0)&&x.some(v=>v<0))});}}
 const seen=new Map();let witness=null,comp=0;for(const p of beliefs){let key=dot(A,p),L=dot(l,p),C=dot(c,p);if(seen.has(key)){let z=seen.get(key);comp++;if((L===0)!==(z.L===0)||(L&&z.L&&C*z.L!==z.C*L)){if(!witness)witness={p,q:z.p,L,C,Lq:z.L,Cq:z.C};}}else seen.set(key,{p,L,C})}
 assert(pass===!witness,"ratio grid gate "+JSON.stringify({l,c,A,pass,witness,H}));if(!nonconstant&&l.some(Boolean)&&l.some(v=>v===0)){if(pass)st.ratioStatusMixedPass++;else st.ratioStatusMixedFail++}st.ratioContracts++;st.ratioGridPairs+=comp;if(pass)st.ratioPass++;else st.ratioFail++;
 put({lane:"conditional-receipt",l,c,A,H,nonconstant,pass,witness});
 }}
}
const report={research:"BM exact finite stochastic receiver and conditional ratio",checks:st};console.log(JSON.stringify(full?{report,rows}:report,null,full?0:2));

```

## Original compact output
```json
{
  "research": "BM exact finite stochastic receiver and conditional ratio",
  "checks": {
    "models": 421,
    "rankSum": 1245,
    "reducedRank": 127,
    "affineFreeDimensions": 824,
    "wordRows": 36841,
    "factorRows": 4413,
    "probabilityChecks": 11788,
    "zeroLikelihood": 2302,
    "nonzeroLikelihood": 9486,
    "partitionChecks": 2075,
    "predictiveNotLumpable": 1,
    "beliefMassChecks": 15708,
    "normalizationChecks": 9486,
    "ratioContracts": 27000,
    "nonconstantRatio": 19500,
    "constantOrUndefined": 7500,
    "ratioPass": 5178,
    "ratioFail": 21822,
    "ratioGridPairs": 1851984,
    "ratioGuardOnly": 5250,
    "basicProbability": 624,
    "covarianceChecks": 624,
    "nativePathChecks": 6736,
    "branchNormalizationChecks": 17976,
    "ratioStatusMixedPass": 1920,
    "ratioStatusMixedFail": 3330,
    "minRatioZero": 18,
    "minRatioOne": 96,
    "minRatioTwo": 102
  }
}
```
