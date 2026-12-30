# Run 628 — Threshold-indexed Passport probes and exact finite-horizon observability

## Purpose, provenance and scope

The resource receipt in Runs 619, 622 and 625 has a hidden remaining capacity and one-bit (possibly noisy) status. Run 625 adds a nonconsuming test of strictly positive capacity. Here we change the declared command family, not the native meaning of a Branch: several nonconsuming tests may ask whether the remaining capacity reaches different thresholds. The questions are (i) which capacity distinctions are forced by the future allowed commands, (ii) whether an uninformative consuming command may still make information obtainable, (iii) whether a finite-horizon receipt updates without reconstructing the full hidden law, and (iv) what this receipt does not promise about finite-query or noisy identification.

Source: Frozen BM V1 §§3–5 (receiver factorization and future-safe distinctions), Passport typed admission and continuation interface, and the explicit finite capacity/known memoryless channel model of Runs 622 and 625. The additional threshold-indexed observation contract is an additive specialization, not a change to the frozen architecture or an assertion about real credential systems. It is not a new physical law or a claim that these standard probability and decision-tree tools originated in BM.

## 1. Native command contract

Let L range over the nonnegative integers and ∞. Its initial law is p (a probability distribution; a deterministic hidden world is a point mass). One Attempt is always available. Its internal truth is 1[L≥1], it changes capacity to max(0,L−1), and infinity remains infinity. Probe_k, for each member k of a finite family of positive integers, tests truth 1[L≥k] and does not consume capacity. Distinct commands may have the same threshold but different channels. Every command, even a denied Attempt or an uninformative probe, counts as one of T opportunities. At action a with threshold k_a, the externally observed symbol y has distribution c_a^+(y) if its truth is one and c_a^−(y) if zero. The rows are fixed known probability vectors on the action's finite output alphabet. Conditional on the true evolving capacity and chosen commands the channel draws are independent; no hidden persistent channel mode. There is no other observation of success, phase, timing, true cost or capacity and no recharge, early termination or side-channel. Policy decisions depend only on the previous observed transcript and independent policy randomness. Policy randomization has the same law under both hypotheses.

Let I be the finite set of thresholds of informative commands, meaning c_a^+ ≠ c_a^−. Include threshold 1 if Attempt is informative. Define the survival coordinates S_j(p)=P_p(L≥j) for j≥1. Set D_0=∅, and for T≥1,

    D_T = union over k ∈ I of {k,k+1,...,k+T−1}.

The full finite horizon belongs to the contract. Distinctness of rows, not the mere existence of a probe, is essential.

## 2. Attainable observations and the exact quotient

**Theorem.** Two initial laws p,q induce identical transcript laws for every adaptive policy using at most T commands exactly when S_j(p)=S_j(q) for every j∈D_T. This holds for arbitrary finite or countable capacity support including infinity. T=0 has no observations.

Proof (sufficiency): before any command with a prior Attempts (successful or denied), the remaining capacity is max(0,L−a). For an informative command with threshold k>0, the truth is exactly 1[L≥k+a]. At most T−1 prior Attempts can occur. Thus each informative truth is read from the finite clean vector B_T(L)=(1[L≥j])_{j∈D_T}. Uninformative rows can be sampled without knowing the truth. Starting from B_T and independent channel/policy randomness, recursively reproduce every policy action and every observation. This is a Markov kernel independent of p,q. Sort D_T as d_1<...<d_r. For the nested bits, the only possible signatures are initial runs of ones followed by zeros. Their masses are 1−S_{d_1}, S_{d_1}−S_{d_2}, ..., S_{d_{r−1}}−S_{d_r}, S_{d_r}; if r=0 the sole mass is one. Consequently equality of the indicated survival coordinates determines exactly the clean vector law and all transcript laws.

Proof (necessity): each j∈D_T has j=k+a for an informative command with threshold k and 0≤a≤T−1. Use a Attempts (ignore their emissions), then that command. Its emitted-symbol marginal is c^-+(c^+−c^-)S_j. At least one output coordinate has a nonzero row difference, so identical transcript laws force S_j(p)=S_j(q). In particular, an uninformative Attempt can still move the hidden capacity toward a later informative threshold. This proves both directions without requiring one policy to observe all clean bits within T.

For deterministic initial worlds, let X be the actual allowed capacity carrier and N_T=|{B_T(l):l∈X}| (zero-width case assumes X nonempty). The coarsest arbitrary receipt for all transcript-law distinctions has N_T labels, and fixed-length binary width ceil(log_2 N_T). The lower bound follows from the necessity above and pigeonhole; indexing the realized nested signatures attains it. Empty threshold bins are not counted. This is a storage width for lossless deterministic-world behavior under this contract. It is not the number of observed channel symbols or a guarantee that one policy identifies the label.

For arbitrary initial probability laws over X, the vector of the N_T realized bin masses, summing to one, is precisely the observable law. Its set is the full (N_T−1)-dimensional simplex if every prior over X is allowed, because one can place each desired mass at a representative of the corresponding nonempty bin. An affine receipt of the law that recovers every transcript law must be injective on this simplex: if its linear part has a nonzero direction in the tangent subspace of the simplex, perturb the strictly positive uniform bin mass in both directions by a sufficiently small amount; both are valid laws with identical receipt but different bin masses. Therefore at least N_T−1 real affine coordinates are necessary and the bin masses omitting one are sufficient. No claim is made about pathological encodings of real numbers, finite numerical precision, or the width of a particular prior family.

## 3. Exact first horizon and permanent invisibility

If a distinguishing survival difference exists at any index i≥k with k∈I, its least achievable command length is i−k+1. Hence

    T_first(p,q)=min { i−k+1 : k∈I, i≥k, S_i(p)≠S_i(q) },

with the empty minimum interpreted as infinity. For T<T_first all policy traces coincide; at T_first the fixed construction in the necessity proof gives a differing marginal. This is first statistical distinction, not guaranteed identification and not a minimum sample size for a desired confidence.

If I is empty all states and distributions remain observationally indistinguishable at every horizon. Otherwise with k_min=min I, the union of all D_T is the complete integer tail {k_min,k_min+1,...}. Unlimited-policy equivalence is equality of aggregate mass below k_min, and each individual mass at k_min,k_min+1,... and infinity. Indeed S_j−S_{j+1}=p_j and S_j decreases to p_infinity as j tends to infinity; aggregate low mass is 1−S_{k_min}. If the only informative probe has k=3 and Attempt gives no true-status information, L=0 and L=1 remain forever indistinguishable. L=3 and L=4 are indistinguishable in one command, but Attempt followed by Probe_3 distinguishes them. Infinity versus L=6 first distinguishes at five commands (four Attempts then Probe_3). These statements include the fact that consuming Attempts cannot increase remaining capacity.

## 4. Stage-consistent posterior receipt

For the current stage t with t remaining commands, keep exactly the survival coordinates S_j for j∈D_t, along with public stage t. The next command and observed symbol y have a known channel with probabilities u=c^+(y), v=c^−(y), and threshold k. Evidence is

    Z=v+(u−v)S_k.

If u=v, this formula is just Z=v and requires no stored S_k. An informative k belongs to D_t. For Z>0 the next survival coordinates for j∈D_{t−1} are:

    Attempt: S'_j = u S_{j+1}/Z.
    Probe_k: S'_j = [v S_j+(u−v) S_{max(j,k)}]/Z.

Proof: for Attempt, the event that next capacity ≥j with j positive is exactly L≥j+1, which implies true Attempt success (L≥1); evidence numerator is u S_{j+1}. For Probe, capacity is unchanged and 1[L≥j]1[L≥k]=1[L≥max(j,k)]. The displayed expression is the corresponding expectation. Every needed coordinate is present: D_{t−1}⊆D_t, j+1∈D_t for j∈D_{t−1} (the window shifts by one), and max(j,k) is either j or k; when u=v the second term is zero. At Z=0 the observation is impossible under the prior, and the conditional law is undefined. This proves that the finite-horizon observable law, not necessarily the full hidden law, is closed under the declared commands with the public stage decreased. No arbitrary stage-free merging or compression of arbitrary real probabilities has been proved.

Worked example: Probe_3 noiseless with p(L=2)=p(L=4)=1/2, T=2, D_2={3,4}, S_3=S_4=1/2. If Attempt is uninformative and always emits the same symbol, its evidence Z=1; S'_3=S_4=1/2. A later positive Probe_3 proves the initial world had L=4. If the initial command is Probe_3 and gives positive observation, its evidence is 1/2, and the next S'_3=1. Both posterior computations use only the indicated stage receipt.

## 5. Total variation, optimal policy, and joint-versus-one-policy distinction

For equal prior weights on two candidate laws p,q, keep both unnormalized evidence vectors (or their stage-compatible bin masses) α,β. For action a and symbol y let M_{a,y} be the linear operator applying the channel weight at each initial remaining capacity and pushing mass along the native state transition. Then J_0(α,β)=min(Σα,Σβ), and

    J_t(α,β)=min_a Σ_y J_{t−1}(M_{a,y}α,M_{a,y}β).

This is the exact minimum overlap of transcript masses (Run 625); induction on depth proves the recursion since each policy branch can choose its own optimal continuation. The finite action and output alphabets guarantee attainment by deterministic policies. For normalized p,q, maximum TV is 1−J_T and equal-prior Bayes error is J_T/2. The usual identity TV(p,q)=1−Σ min(p_i,q_i) follows by expanding |p_i−q_i|. Policy randomization cannot improve the optimum because revealing independent randomization makes its performance a mixture of deterministic policies. The stage survival formula also applies to unnormalized masses, replacing v with v times total mass in evidence and not dividing until needed; relative mass between hypotheses must not be lost.

For any horizon T, maximum transcript TV over policies satisfies

    max_{a informative,0≤b<T} |S_{k_a+b}(p)−S_{k_a+b}(q)| TV(c_a^+,c_a^-)
       ≤ TV_opt(T) ≤ TV(law_p B_T, law_q B_T).

The lower bound uses a fixed marginal and TV can only increase when retaining the full transcript. Upper bound is the common Markov kernel from Section 2: sum absolute differences of output masses is bounded by the sum of absolute input mass differences via triangle inequality and stochastic normalization. Empty maximum is zero. Fixed-sequence optimum cannot exceed the adaptive optimum. Neither clean upper equality nor attainment by one fixed policy is assured.

Explicit gap: take noiseless Probe_1 and Probe_2 and an always-silent Attempt. Let p=δ_1, q=(δ_0+δ_2)/2. For T=1, B_1 has three signatures on these states, with disjoint p and q support and TV=1. Each single probe gives TV=1/2; Attempt gives zero. Randomizing probes cannot exceed 1/2. The all-policy quotient and one-policy decision power are different. Run 625's exact adaptive advantage is separately replayed: p=(2,1,1,3,1)/8, q=(3,2,0,3,0)/8 on capacities 0..4, Attempt positive/negative emission probabilities (3,1)/4 and Probe_1 (1,0)/4. At T=3, normalized overlaps are 436/512 adaptive and 440/512 fixed. This is a strict but scoped advantage over a fixed sequence, not a claim of superiority over conventional optimal experimental design.

## 6. Noiseless nonconsuming search comparator

When only noiseless nonconsuming binary threshold queries are used, with finite threshold set K, each realized nested-signature bin (on a nonempty actual carrier) can be identified exactly in worst-case ceil(log_2 N) queries, where N is the number of nonempty bins for K. A binary tree of depth d has at most 2^d terminal labels, so d≥ceil(log2 N). For the upper bound, order the nonempty bins. If there are n>1 candidates, choose a threshold between adjacent nonempty bins separating floor(n/2) and ceil(n/2) of them. Such a threshold belongs to K by the definition of distinct nested signatures; no query outside K needed. Recurse, and the depth is at most ceil(log2 N) by balanced halving. This construction does not require reconstruction of capacities within a bin. It is ordinary binary decision-tree search, a comparator for the noiseless case. It cannot be transferred unchanged to noisy channels, consuming actions, arbitrary hypothesis mixtures or to the all-policy set D_T generated partly by shifted probes.

## 7. Exact replay and limitations

The program below uses only integer arithmetic for binary channels with row numerators out of 4 and priors of 8 equal mass units. Carrier 0..6 plus infinity; finite horizon 1..4. Fixed sequence probabilities are independently obtained by traversing the true native capacities and multiplying symbol probabilities; the optimal DP uses a separate push-forward of unnormalized remaining-capacity masses. Replay checks the DP-selected policy directly through the native paths, enumerates all fixed words, and enumerates all two-step decision trees for action alphabets of at most three. It compares threshold labels to native state-pair marginal distinctions, earliest horizon to direct command sequences, survival inversion to explicit bin counts, posterior unnormalized coordinates to native push-forwards, and noiseless search depth to exhaustive recursive threshold splits. The seeded generated cases include point masses, equal laws, different channels, blind consuming commands, and thresholds outside finite support. No measured status channels, real credentials, observational physics or calibrated priors are introduced. Tests replay examples and check implementation; the arguments above, not sampling, establish the stated mathematical claims. The sample's strict-gain counts are descriptive of synthetic fixtures, not population estimates.

The direct recurrence is a standard finite-horizon Bayesian decision method; the nested survival law uses elementary probability, TV contracts under stochastic kernels, and balanced search is standard. The additive BM/Passport contribution is the exact command-indexed receipt, finite-stage update closure and boundaries of storage versus observation under this native model. For applications with costs depending on hidden status, shared latent channel laws, correlated emissions, or reset/recharge, the equivalence must be re-derived; no silent extension is valid.

## 8. Reproduction

Save the following program as run628.js and execute with Node.js. Run with --full for all fixtures, chosen policies, original native leaf masses, fixed-word overlaps, stage update numerators and search comparisons. Compact output is the exact original summary. Integer products fit within the safe-integer range for the tested horizons. 

```js
// Run 628: exact integer, synthetic finite carrier; infinity is final index.
// Node.js: node run628.js [--full]
const D=4,M=6,W=M+2,Q=8;
const worlds=Array.from({length:M+1},(_,i)=>i).concat(Infinity);
let seed=6282026, checks=0, dpCalls=0, fixedCount=0, nativeLeaves=0, pairCount=0, marginalCount=0, earliestCount=0, balanceCount=0, strictAdaptive=0, strictClean=0, invisible=0, blindShift=0, bruteCount=0, updateCount=0,zeroEvidence=0,binChecks=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(v,msg){checks++;if(!v)throw Error(msg)}
const sum=x=>x.reduce((s,v)=>s+v,0), dot=(x,y)=>sum(x.map((v,i)=>v*y[i]));
const A=(t,f)=>({k:1,t,f,consume:true}), P=(k,t,f)=>({k,t,f,consume:false});
const unit=i=>Array.from({length:W},(_,j)=>j===i?Q:0);
function mass(){let v=Array(W).fill(0);for(let i=0;i<Q;i++)v[rnd(W)]++;return v}
function survival(p,k){return sum(p.filter((v,i)=>worlds[i]>=k))}
function thresholds(actions,T){return [...new Set(actions.flatMap(a=>a.t===a.f?[]:Array.from({length:T},(_,i)=>a.k+i)))].sort((a,b)=>a-b)}
function label(l,ts){return ts.filter(k=>l>=k).length}
function bins(p,ts){let v=Array(ts.length+1).fill(0);p.forEach((x,i)=>v[label(worlds[i],ts)]+=x);return v}
function clean(p,q,ts){let x=bins(p,ts),y=bins(q,ts);return sum(x.map((z,i)=>Math.min(z,y[i])))}
function step(p,a,y){let out=Array(W).fill(0);for(let l=0;l<W;l++){let r=worlds[l]>=a.k?a.t:a.f,w=y?r:D-r;let j=a.consume&&l!==W-1?Math.max(0,l-1):l;out[j]+=p[l]*w;}return out}
function dp(p,q,actions,T){let memo=new Map();function rec(x,y,n){dpCalls++;if(n===0)return {v:Math.min(sum(x),sum(y)),a:-1};let key=n+'|'+x+'|'+y;if(memo.has(key))return memo.get(key);let best=null;actions.forEach((a,i)=>{let left=rec(step(x,a,0),step(y,a,0),n-1),right=rec(step(x,a,1),step(y,a,1),n-1),v=left.v+right.v;if(!best||v<best.v)best={v,a:i,left,right}});memo.set(key,best);return best}return rec(p,q,T)}
// Direct world likelihood uses native remaining resource and never calls step.
function likelihood(l,acts,ys){let w=1;for(let i=0;i<acts.length;i++){let a=acts[i],r=l>=a.k?a.t:a.f;w*=ys[i]?r:D-r;if(a.consume)l=Math.max(0,l-1)}return w}
function nativePair(p,q,acts,ys){let v=worlds.map(l=>likelihood(l,acts,ys));return [dot(p,v),dot(q,v)]}
function nativePolicy(p,q,actions,tree){let leaves=[];function visit(t,acts,ys){if(t.a<0){let m=nativePair(p,q,acts,ys);nativeLeaves++;leaves.push([ys.join(''),...m]);return Math.min(...m)}let a=actions[t.a];return visit(t.left,[...acts,a],[...ys,0])+visit(t.right,[...acts,a],[...ys,1])}let v=visit(tree,[],[]);return {v,leaves}}
function choices(n,T){if(!T)return [[]];return choices(n,T-1).flatMap(w=>Array.from({length:n},(_,j)=>[...w,j]))}
function fixed(p,q,actions,T){let rows=[];for(let word of choices(actions.length,T)){let acts=word.map(i=>actions[i]),v=0,sx=0,sy=0;for(let ys of choices(2,T)){let [x,y]=nativePair(p,q,acts,ys);v+=Math.min(x,y);sx+=x;sy+=y}fixedCount++;ok(sx===Q*D**T&&sy===Q*D**T,'fixed mass');rows.push([word.join(''),v])}return rows}
function first(p,q,actions){let k=actions.filter(a=>a.t!==a.f).map(a=>a.k),best=Infinity;for(let a of k)for(let i=a;i<=Math.max(a,M+1);i++)if(survival(p,i)!==survival(q,i))best=Math.min(best,i-a+1);return best}
function directFirst(p,q,actions){let A0=actions.find(a=>a.consume);for(let n=1;n<=M+2;n++){for(let a of actions){let x=worlds.map(l=>{for(let z=0;z<n-1;z++)l=Math.max(0,l-1);return l>=a.k?a.t:a.f});if(dot(p,x)!==dot(q,x))return n}}return Infinity}
function upperEvidence(p,q,actions,T){let g=0;for(let a of actions)for(let j=0;j<T;j++){let v=worlds.map(l=>{for(let z=0;z<j;z++)l=Math.max(0,l-1);return l>=a.k?a.t:a.f});let x=dot(p,v),y=dot(q,v),xp=a.f*Q+(a.t-a.f)*survival(p,a.k+j),yp=a.f*Q+(a.t-a.f)*survival(q,a.k+j);ok(x===xp&&y===yp,'native marginal');marginalCount++;g=Math.max(g,Math.abs(x-y)*D**(T-1))}return g}
function serializeTree(t){return t.a<0?t.v:[t.a,serializeTree(t.left),serializeTree(t.right)]}
const fixtures=[
{p:unit(1),q:[4,0,4,0,0,0,0,0],actions:[A(0,0),P(1,4,0),P(2,4,0)],name:'single-probe gap'},
{p:unit(0),q:unit(1),actions:[A(2,2),P(3,4,0)],name:'permanently hidden low states'},
{p:unit(3),q:unit(4),actions:[A(2,2),P(3,4,0),P(7,1,1)],name:'blind attempt shifts threshold'},
{p:unit(M),q:unit(W-1),actions:[A(2,2),P(3,3,1)],name:'finite versus infinity'},
{p:unit(0),q:unit(W-1),actions:[A(1,1),P(3,2,2)],name:'no informative channel'},
{p:[2,1,1,3,1,0,0,0],q:[3,2,0,3,0,0,0,0],actions:[A(3,1),P(1,1,0)],name:'625 adaptive control'}
];
for(let i=0;i<144;i++){let action=[A(rnd(5),rnd(5))];let a=1+rnd(3);for(let j=0;j<a;j++)action.push(P(1+rnd(9),rnd(5),rnd(5)));let p=mass(),q=mass();if(i%12===0){p=unit(rnd(W));q=unit(rnd(W))}if(i%15===0)q=p.slice();fixtures.push({p,q,actions:action,name:'generated '+i})}
let full=[];
for(let f of fixtures){let {p,q,actions}=f;ok(sum(p)===Q&&sum(q)===Q,'initial masses');let F=first(p,q,actions),Fd=directFirst(p,q,actions);ok(F===Fd,'earliest horizon');earliestCount++;let results=[];
for(let T=1;T<=4;T++){let ts=thresholds(actions,T),cl=clean(p,q,ts)*D**T,base=Q*D**T,tree=dp(p,q,actions,T),n=nativePolicy(p,q,actions,tree),rows=fixed(p,q,actions,T),fix=Math.min(...rows.map(z=>z[1])),g=upperEvidence(p,q,actions,T);
ok(n.v===tree.v,'native selected policy');ok(tree.v<=fix&&fix<=base&&tree.v>=cl,'TV bounds');ok(base-tree.v>=g,'marginal lower bound');ok((tree.v===base)===(F>T),'threshold horizon equivalence');ok((cl===base)===ts.every(k=>survival(p,k)===survival(q,k)),'nested law equivalence');if(T===1)ok(tree.v===fix,'one command');if(tree.v<fix)strictAdaptive++;if(tree.v>cl)strictClean++;if(tree.v===base)invisible++;if(actions[0].t===actions[0].f&&F===T&&T>1)blindShift++;
// Stage receipt update in unnormalized joint-mass coordinates, valid for any symbol.
let updates=[];
for(let a of actions)for(let y of [0,1]){
  const t=y?a.t:D-a.t,f=y?a.f:D-a.f;
  const Z=f*Q+(t-f)*survival(p,a.k),native=step(p,a,y);
  ok(sum(native)===Z,'evidence update');
  if(!Z)zeroEvidence++;
  let stage=[];
  for(let j of thresholds(actions,T-1)){
    const next=a.consume?t*survival(p,j+1):f*survival(p,j)+(t-f)*survival(p,Math.max(j,a.k));
    ok(survival(native,j)===next,'posterior stage update');
    ok(ts.includes(a.consume?j+1:j),'stage coordinate closure');
    if(t!==f)ok(ts.includes(a.k),'evidence threshold closure');
    updateCount++;stage.push([j,next]);
  }
  updates.push({a,y,Z,stage});
}
for(let prior of [p,q]){let sv=[Q,...ts.map(k=>survival(prior,k)),0],b=sv.slice(0,-1).map((v,i)=>v-sv[i+1]);ok(JSON.stringify(b)===JSON.stringify(bins(prior,ts)),'survival inversion');binChecks++;}
let labels=worlds.map(l=>label(l,ts)),count=new Set(labels).size,bits=Math.ceil(Math.log2(count));ok(2**bits>=count&&(bits===0||2**(bits-1)<count),'width');
for(let i=0;i<W;i++)for(let j=i+1;j<W;j++){let eq=labels[i]===labels[j],diff=false;for(let a of actions)for(let b=0;b<T;b++){let u=worlds[i],v=worlds[j];for(let z=0;z<b;z++){u=Math.max(0,u-1);v=Math.max(0,v-1)}if((u>=a.k?a.t:a.f)!==(v>=a.k?a.t:a.f))diff=true}ok(eq===!diff,'world quotient');pairCount++}
if(T===2&&actions.length<=3){let vals=[];for(let w of choices(actions.length,3)){let v=0;for(let y of [0,1])for(let z of [0,1])v+=Math.min(...nativePair(p,q,[actions[w[0]],actions[w[y+1]]],[y,z]));vals.push(v);bruteCount++}ok(tree.v===Math.min(...vals),'explicit 2-step trees')}
results.push({T,ts,labels,bits,base,cleanOverlap:cl,adaptiveOverlap:tree.v,bestFixedOverlap:fix,marginalTVNumerator:g,policy:serializeTree(tree),nativeLeaves:n.leaves,fixed:rows,updates});}
full.push({...f,first:F===Infinity?'infinity':F,results})}
ok(full[0].results[0].adaptiveOverlap===16&&full[0].results[0].cleanOverlap===0,'gap exact');
ok(full[1].first==='infinity'&&full[2].first===2&&full[3].first===5&&full[4].first==='infinity','controls');
ok(full[5].results[2].adaptiveOverlap===436&&full[5].results[2].bestFixedOverlap===440,'625 replay');
// Noiseless nonconsuming thresholds: independent exact worst-case tree depth.
let balance=[];
for(let t=0;t<180;t++){let support=worlds.filter(()=>rnd(5)<3);if(!support.length)support=[Infinity];let ts=[...new Set(Array.from({length:1+rnd(8)},()=>1+rnd(9)))].sort((a,b)=>a-b);let reps=[...new Map(support.map(x=>[label(x,ts),x])).values()].sort((a,b)=>a-b);function depth(v){if(v.length<=1)return 0;let best=Infinity;for(let k of ts){let a=v.filter(x=>x<k),b=v.filter(x=>x>=k);if(a.length&&b.length)best=Math.min(best,1+Math.max(depth(a),depth(b)))}return best}let d=depth(reps),e=Math.ceil(Math.log2(reps.length));ok(d===e,'balanced depth');balanceCount++;balance.push({support:support.map(x=>Number.isFinite(x)?x:'infinity'),ts,reps:reps.map(x=>Number.isFinite(x)?x:'infinity'),depth:d})}
const compact={run:628,seed:6282026,denominator:D,priorMass:Q,fixtures:fixtures.length,horizons:4*fixtures.length,checks,dpCalls,fixedCount,nativeLeaves,pairCount,marginalCount,earliestCount,balanceCount,strictAdaptive,strictClean,invisible,blindShift,bruteCount,updateCount,zeroEvidence,binChecks,controls:full.slice(0,6).map(f=>({name:f.name,first:f.first,horizons:f.results.map(r=>({T:r.T,ts:r.ts,bits:r.bits,base:r.base,clean:r.cleanOverlap,adaptive:r.adaptiveOverlap,fixed:r.bestFixedOverlap}))}))};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full,balance}:compact));

```

## Original compact result

```json
{"run":628,"seed":6282026,"denominator":4,"priorMass":8,"fixtures":150,"horizons":600,"checks":87592,"dpCalls":119190,"fixedCount":25070,"nativeLeaves":4500,"pairCount":16800,"marginalCount":4520,"earliestCount":150,"balanceCount":180,"strictAdaptive":56,"strictClean":459,"invisible":97,"blindShift":3,"bruteCount":1650,"updateCount":11304,"zeroEvidence":332,"binChecks":1200,"controls":[{"name":"single-probe gap","first":1,"horizons":[{"T":1,"ts":[1,2],"bits":2,"base":32,"clean":0,"adaptive":16,"fixed":16},{"T":2,"ts":[1,2,3],"bits":2,"base":128,"clean":0,"adaptive":0,"fixed":0},{"T":3,"ts":[1,2,3,4],"bits":3,"base":512,"clean":0,"adaptive":0,"fixed":0},{"T":4,"ts":[1,2,3,4,5],"bits":3,"base":2048,"clean":0,"adaptive":0,"fixed":0}]},{"name":"permanently hidden low states","first":"infinity","horizons":[{"T":1,"ts":[3],"bits":1,"base":32,"clean":32,"adaptive":32,"fixed":32},{"T":2,"ts":[3,4],"bits":2,"base":128,"clean":128,"adaptive":128,"fixed":128},{"T":3,"ts":[3,4,5],"bits":2,"base":512,"clean":512,"adaptive":512,"fixed":512},{"T":4,"ts":[3,4,5,6],"bits":3,"base":2048,"clean":2048,"adaptive":2048,"fixed":2048}]},{"name":"blind attempt shifts threshold","first":2,"horizons":[{"T":1,"ts":[3],"bits":1,"base":32,"clean":32,"adaptive":32,"fixed":32},{"T":2,"ts":[3,4],"bits":2,"base":128,"clean":0,"adaptive":0,"fixed":0},{"T":3,"ts":[3,4,5],"bits":2,"base":512,"clean":0,"adaptive":0,"fixed":0},{"T":4,"ts":[3,4,5,6],"bits":3,"base":2048,"clean":0,"adaptive":0,"fixed":0}]},{"name":"finite versus infinity","first":5,"horizons":[{"T":1,"ts":[3],"bits":1,"base":32,"clean":32,"adaptive":32,"fixed":32},{"T":2,"ts":[3,4],"bits":2,"base":128,"clean":128,"adaptive":128,"fixed":128},{"T":3,"ts":[3,4,5],"bits":2,"base":512,"clean":512,"adaptive":512,"fixed":512},{"T":4,"ts":[3,4,5,6],"bits":3,"base":2048,"clean":2048,"adaptive":2048,"fixed":2048}]},{"name":"no informative channel","first":"infinity","horizons":[{"T":1,"ts":[],"bits":0,"base":32,"clean":32,"adaptive":32,"fixed":32},{"T":2,"ts":[],"bits":0,"base":128,"clean":128,"adaptive":128,"fixed":128},{"T":3,"ts":[],"bits":0,"base":512,"clean":512,"adaptive":512,"fixed":512},{"T":4,"ts":[],"bits":0,"base":2048,"clean":2048,"adaptive":2048,"fixed":2048}]},{"name":"625 adaptive control","first":1,"horizons":[{"T":1,"ts":[1],"bits":1,"base":32,"clean":28,"adaptive":30,"fixed":30},{"T":2,"ts":[1,2],"bits":2,"base":128,"clean":96,"adaptive":112,"fixed":112},{"T":3,"ts":[1,2,3],"bits":2,"base":512,"clean":384,"adaptive":436,"fixed":440},{"T":4,"ts":[1,2,3,4],"bits":3,"base":2048,"clean":1536,"adaptive":1708,"fixed":1726}]}]}
```
