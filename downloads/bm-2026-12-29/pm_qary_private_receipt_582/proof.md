# Run 582 — Q-ary private randomized Passport receipts: exact asymptotic rate and finite success contracts

Date: 2026-12-29 UTC. Status: proved in the stated classical fixed-alphabet, private-randomness deferred-task contract; exact reproducible finite controls. Prior Runs 572, 576, 578. No external data or physical hypothesis.

## Why
A receipt written before the receiver chooses one coordinate does not necessarily need to reproduce every source word. But the minimum receipt size depends on what the receiver demands: merely a success probability, an exact prediction law, deterministic decoding, or no mistakes. We derive the q-ary analogue of the fixed private randomized binary rate (Run 578), together with finite sharp architecture boundaries. This supplies an independent Passport core and a lawful BM bit-width gate rather than imposing a bit count.

## Domain and architecture
Fix integer q≥2, d≥1, x∈[q]^d, deferred task j∈{1,…,d}. Sender selects receipt M∈{1,…,k} by source-dependent distribution a(m|x) before j is known. Decoder selects symbol Y from distribution b_j(y|m), with private random draws conditionally independent of the source given m and j. No shared randomness, no source side channel, no joint-law promise about multiple later reads, no assumption of independent source bits for the worst-case condition. Require
∀x,j: Σ_m a(m|x)b_j(x_j|m)≥s=1−ε.
Here k is fixed number of available receipts; minimum fixed binary width b=ceil(log₂k), including unused encodings if k is not a power of two. This is not expected length. A deterministic decoder restricts each b_j to a point mass, so receipt m identifies a fixed word w_m; a stochastic sender is still allowed. A success-only tolerance is not an exact output distribution. A separate full-law contract is discussed below.

Established comparisons: Ambainis, Nayak, Ta-Shma and Vazirani, *Dense Quantum Coding and Quantum Finite Automata* (JACM 2002), §§4–5, https://people.eecs.berkeley.edu/~vazirani/pubs/qc.pdf, classical binary private-randomness random access codes and asymptotic entropy bound; Robert M. Gray, *Source Coding Theory*, §4.3, https://ee.stanford.edu/~gray/sourcecodingtheory_rmg.pdf, uniform q-ary Hamming rate-distortion formula. Rate-distortion is usually an average source distortion contract; below we establish achievability also for the stronger separate per-source/per-task bound with private encoder randomness. No claim of novel entropy/rate-distortion formula or research priority.

## 1. Entropy lower bound
Choose source X uniform over all q^d words solely for a lower bound on the worst-case code; X_j are independent uniform. Let each Y_j be produced from the same M by its decoder distribution (a counterfactual separate query suffices, no joint output required). By the chain rule and conditional subadditivity,
I(X;M)=d log₂q−H(X|M)≥Σ_j[log₂q−H(X_j|M)].
Because X_j→M→Y_j is a Markov chain, H(X_j|M)≤H(X_j|Y_j). Set e_j=Pr(Y_j≠X_j)≤ε. With mismatch indicator E_j, conditional entropy bound
H(X_j|Y_j)≤H(E_j)+Pr(E_j=1)log₂(q−1)=h₂(e_j)+e_j log₂(q−1).
Indeed if no error the symbol is known from Y_j, while if error occurs there are at most q−1 possibilities. This expression increases on [0,1−1/q], so for 0≤ε≤1−1/q:
log₂ k≥H(M)≥I(X;M)≥d R_q(ε),
R_q(ε)=log₂q−h₂(ε)−ε log₂(q−1).
This bound applies to private randomized sender and receiver, deterministic included. It follows from a worst-case guarantee; replacing it by average distortion in the protocol would be a different specification.

## 2. Exact weighted task feasibility for a fixed deterministic decoder library
Fix a finite nonempty dictionary D⊆[q]^d. For each source x and word w define loss vector ℓ_x(w)_j=1_{x_j≠w_j}. The sender may choose weights a_x, hence admissible error vectors are conv{ℓ_x(w): w∈D}. For target ε,
∃ a_x with each coordinate error≤ε iff ∀λ∈Δ_d, min_{w∈D} λ·ℓ_x(w)≤ε,
where Δ_d={λ≥0,Σ λ_j=1}. Forward: weighted error expectation ≤ε, some word has loss no larger than its expectation. Reverse: if the convex hull fails to meet the closed down-set of vectors ≤ε1, strong separation of compact convex hull and closed convex set gives a separating nonzero vector λ. Its coordinates must be nonnegative because that down-set extends unbounded toward each negative coordinate. Normalize Σλ=1; then all dictionary words have λ·ℓ>ε, contradicting the condition. Alternatively finite zero-sum minimax gives exact best worst-coordinate error min_a max_j E_aℓ_j = max_λ min_w λ·ℓ. The same argument works for stochastic decoder rows with loss ℓ_x(m)_j=1−b_j(x_j|m); deterministic words suffice for the upper bound but not always finite minimum. The dual λ is a certificate of failure. Sender weights are obtained by a finite feasibility LP, not guessed from observed patterns.

## 3. Uniform shell construction establishes worst-case achievability
Take 0<ε0<ε1<ε<1−1/q, t=floor(d ε0). Choose W uniformly among all q^d words. For fixed x and λ∈Δ_d, conditional on Hamming distance exactly t, the mismatch subset is uniform over all t-subsets: each has (q−1)^t choices of incorrect symbols. Thus
Pr(distance=t)=binom(d,t)(q−1)^t/q^d,
E[λ·ℓ_x(W)|distance=t]=t/d≤ε0.
Markov gives conditional Pr(weighted loss≤ε1)≥1−ε0/ε1. Consequently every fixed x,λ has good-word probability at least
p=(1−ε0/ε1) binom(d,t)(q−1)^t/q^d>0.
This bound uses nonnegative task weights; a Hamming shell alone would not establish individual coordinate guarantees.

For an integer m≥d/(ε−ε1), construct a finite simplex net N_m of normalized nonnegative integer d-tuples with sum m. Round mλ down, then distribute remaining integer units to largest fractional remainders. Each coordinate error≤1/m, so L1 distance≤d/m≤ε−ε1. Net cardinality binom(m+d−1,d−1)≤(m+1)^d, including d=1. For any word the weighted loss difference is at most the L1 distance because all components are between zero and one.

Choose K iid uniform words once, offline. For every pair source x and net direction u, probability all K words miss the ε1 bound is ≤(1−p)^K≤exp(−pK). There are at most q^d(m+1)^d pairs. Thus take
K=ceil([d ln q+d ln(m+1)+1]/p).
The union bound on a miss anywhere is at most e^-1<1. Some dictionary succeeds for every source and net direction simultaneously. Removing duplicate words cannot worsen coverage. By rounding, every λ has minimum weighted loss≤ε, and §2 supplies a private randomized sender for each source. No shared RNG at runtime: freeze the dictionary in advance, then only sample the receiver label with the sender's source-dependent feasible weights. Exhaustive finite search can find such a set if needed; practical construction time and storage of weights/dictionary aren't claimed. One can always cap k by q^d using the full dictionary.

For fixed q and 0<ε<1−1/q, d sufficiently large, set ε0=ε−2/d, ε1=ε−1/d, m=2d². Then t/d=ε+O(1/d). Stirling's estimates for fixed interior ε yield
log₂[binom(d,t)(q−1)^t/q^d]=−d R_q(ε)−(1/2)log₂d+O_(q,ε)(1).
The Markov factor 1−ε0/ε1=1/(d ε1) has log₂=−log₂d+O(1). The logarithm of union-bound factor d ln q+d ln(m+1)+1 is log₂d+log₂ ln d+O(1). Ceiling costs at most constant bits. Combine:
dR_q(ε) ≤ log₂ k_min ≤ dR_q(ε)+(5/2)log₂d+log₂ ln d+O_(q,ε)(1).
Thus lim b_min/d=R_q(ε), including the deterministic decoder/private randomized sender subclass. The finite asymptotic upper is sufficient, not an exact finite optimal code or efficient construction. Uniform q-ary Hamming average rate-distortion has the same limiting expression; this proof meets the stronger deferred worst-case requirement explicitly.

At ε=0, every code label used for x must decode every coordinate to x_j with probability one, so disjoint nonempty label supports for distinct x force k≥q^d, full dictionary attains. For ε≥1−1/q, a one-label code with uniform stochastic decoder per task suffices (zero transmitted bits). At this endpoint deterministic decoder does not generally suffice with one label: pick a source coordinate different from its fixed output. Distinguish zero bits from absence of decoder randomness or pre-shared implicit source information.

## 4. Exact finite one-coordinate and full-law difference
For d=1 and 0<s≤1, let a=min(q,floor(1/s)). A decoder label has total mass one, so it gives success at least s to at most a symbols. If x can be encoded with averaged success≥s, some label has probability≥s on x. Thus the sets of such symbols must cover the alphabet, k≥ceil(q/a). Conversely partition [q] into k disjoint groups of size≤a, encode the group, and decode uniformly on it; every x succeeds at least 1/a≥s. Exact
k_min(q,1,s)=ceil(q/min(q,floor(1/s))).
For general d, a single chosen coordinate gives the same lower bound; applying the coordinate grouping independently gives k≤ceil(q/a)^d (not always optimal). For q=3,s=2/5, two labels suffice: one decodes uniformly on {0,1}, another outputs 2 with certainty. The fixed binary width is one bit.

Now impose an exact q-ary symmetric output distribution P(y|x)=s if y=x and (1−s)/(q−1) otherwise. For d=1 the q×q matrix P=(s−u)I+u11ᵀ, u=(1−s)/(q−1), has eigenvalue 1 on all-ones and s−u=(qs−1)/(q−1) on perpendicular subspace. At s>1/q full rank q. Every receipt factorization P=AB with k inner labels has rank≤k, so k≥q, and identity encoder plus stochastic decoder realizes q. Thus q=3,s=.4 requires two bits for the full law, one bit for mere success≥.4. A stronger receiver contract changes forced capacity; neither output law nor independence of multiple reads is implied by the success bound.

## 5. High-fidelity bounds with stochastic decoder
If dε<1/2, for every x the average over M of sum_j(1−b_j(x_j|M))≤dε<1/2. Some m has total loss<1/2. Then every coordinate b_j(x_j|m)>1/2, so each coordinate has that unique majority symbol. One such m cannot witness a different x. Therefore k_min=q^d if ε<1/(2d), and full dictionary is sufficient. This is a strict bound: equality not covered.

A second, potentially useful bound on the whole range comes from generating an auxiliary decoded tuple independently conditionally on m from the d decoder distributions. This is a proof device, not actual simultaneous-read authorization. For source x, union bound gives Pr(tuple=x|x)≥1−dε. Write decoder tuple distribution B_m(z), whose sum over z is one. Summing per-source success over all x, Σ_x success_x=Σ_xΣ_m a(m|x)B_m(x)≤Σ_mΣ_x B_m(x)=k since a≤1. Hence k≥ceil(q^d max(0,1−dε)). May combine with entropy and single-coordinate bounds; no claim these determine all intervening finite k.

## 6. Sharp deterministic decoder boundary at ε=1/d
For deterministic decoder words, if ε<1/d, any x absent from the dictionary incurs at least one wrong coordinate at every chosen m, so expected total error≥1>dε. Thus k_min^det=q^d. At exact ε=1/d for d≥2, an absent x has total expected error≤1 and every dictionary word differs at least once; therefore every positively used word differs in exactly one coordinate. Each coordinate error must equal 1/d (their sum is exactly one and each ≤1/d), forcing a dictionary neighbor along every axis j. This means every coordinate line (all coordinates but j fixed) intersects the dictionary: if an empty line existed, every x on it would be missing and no Hamming-one neighbor along j possible. Conversely if every coordinate line intersects D, for x absent choose one dictionary neighbor per coordinate line and sample these d neighbors uniformly; each differs from x only at that coordinate, giving per-task error 1/d. For present x output its exact word. For each j there are q^(d−1) disjoint coordinate lines, yielding k≥q^(d−1). The modular parity library
D={w∈Z_q^d: Σ_j w_j≡0 mod q}
has exactly one word in each coordinate line, size q^(d−1); composite q works since the coefficient is 1. Thus exact k_min^det(q,d,1/d)=q^(d−1). At q=3,d=3 this is nine labels/four fixed bits rather than 27 labels/five bits just below ε=1/3. This theorem does not impose deterministic decoding on the larger private stochastic-decoder class, which may admit fewer labels.

Also for deterministic decoder and s>0, every symbol must appear in each column, so k≥q. For exactly q labels every column is a permutation of the q labels. For any source x choose the corresponding wanted label at each coordinate; if these labels include r distinct values, encoder weights on each must be≥s, hence r s≤1. There exist sources with r=min(d,q) distinct labels. Conversely constant words w=(a,…,a) and uniform choice among the source's distinct symbols gives success at least 1/min(d,q). Therefore k_min^det=q iff 0<s≤1/min(d,q). Between these exact regimes finite optimality remains open; do not confuse label cardinality and rounded bits.

## 7. Implementation and evidence
A Passport receipt is created before the selected task; the admissible Root must specify fixed label budget, alphabet, per-task tolerance, private randomness, and whether full-law, deterministic or joint-output evidence is needed. BM can turn exact cardinality into bit width, GURF can express the finite convex admission fibre or dual task weights; no SHGD dependency or physical claim. The upper construction may need enormous offline dictionary search and LP; not a practical speed or compression comparison without measuring overhead. Correct failure is an infeasible receipt/adversarial weight, not changing the tolerance after observing data.

Exact replay: enumerate uniform q-ary Hamming shells for q=2..4,d≤5 and integer task-weight simplex compositions; check counts, weighted mean, Markov fraction, and deterministic rounding error by integer cross-multiplication. Single-task grid enumerate decoder distributions with small common denominator, check upper coverage and exact grouping; all grids are only controls. Parity dictionary generates and verifies all source-specific witnesses for q≤6,d≤5 subject to q^d≤2000, independently counts coordinate fibres. Exhaustive dictionary masks for small cases compare incidence to explicit missing-coordinate neighbor predicate; exact minima match the general proof. Log scaling diagnostics are floating illustrations, not interval-certified; no random simulation is used as theorem. Full raw output preserves all shell, rounding, grouping, parity, exhaustive histograms and scaling inputs and results. Reproduce Node >=18 with no dependencies, no flag compact or --full for raw data.

```js
// 582: exact q-ary deferred coordinate receipt fixtures, Node >=18; no dependencies.
let assertions=0;function ck(b){assertions++;if(!b)throw Error("check "+assertions)}
function choose(n,k){if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)}
const words=(q,d)=>Array.from({length:q**d},(_,a)=>Array.from({length:d},(_,j)=>Math.floor(a/q**j)%q));
function comps(d,m){if(d===1)return [[m]];let a=[];for(let i=0;i<=m;i++)for(let v of comps(d-1,m-i))a.push([i,...v]);return a}
const sum=a=>a.reduce((s,x)=>s+x,0);let shell=[],rounding=[],single=[],parity=[],exhaustive=[],scaling=[];
for(let q=2;q<=4;q++)for(let d=1;d<=5;d++){let W=words(q,d),weights=comps(d,5);for(let t=0;t<=d;t++){
 let S=W.filter(w=>w.filter(a=>a!==0).length===t),n=choose(d,t)*(q-1)**t;ck(S.length===n);
 for(let w of weights){let losses=S.map(v=>sum(v.map((a,i)=>a===0?0:w[i]))),total=sum(losses);ck(total*d===n*t*5);
 // eps0=t/d, eps1=(2t+1)/(2d) (t=d is excluded from Markov claim).
 let good=losses.filter(z=>2*d*z<=5*(2*t+1)).length;if(t<d)ck(good*(2*t+1)>=n); // 1-t/d / eps1 =1/(2t+1)
 shell.push({q,d,t,weights:w,count:n,weightedLossSum:total,good,epsilon1:[2*t+1,2*d]})}
}}
let seed=582;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
// Exact integer largest-remainder simplex rounding.
for(let d=1;d<=20;d++)for(let j=0;j<40;j++){let nums=Array.from({length:d},()=>rnd(31)),den=sum(nums);if(!den){nums[0]=1;den=1}
 let m=d*d+1,base=nums.map(x=>Math.floor(m*x/den)),order=nums.map((x,i)=>[m*x%den,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);let remaining=m-sum(base);for(let i=0;i<remaining;i++)base[order[i][1]]++;
 ck(sum(base)===m);let err=sum(base.map((b,i)=>Math.abs(b*den-m*nums[i])));ck(err<=d*den);
 for(let t=0;t<5;t++){let mask=nums.map(()=>rnd(2));let diff=Math.abs(sum(mask.map((v,i)=>v*(base[i]*den-m*nums[i]))));ck(diff<=err)}
 rounding.push({d,nums,den,m,base,l1Numerator:err,l1Denominator:m*den})
}
// Single task capacities over rational decoder simplex grids, and exact partition construction.
for(let q=2;q<=8;q++)for(let den=1;den<=8;den++){let all=comps(q,den);for(let num=1;num<=den;num++){let a=Math.min(q,Math.floor(den/num)),k=Math.ceil(q/a),max=0;
 for(let r of all){let hits=r.filter(v=>v>=num).length;ck(hits<=a);if(hits>max)max=hits}
 ck(max===a);let groups=Array.from({length:k},(_,i)=>Array.from({length:Math.min(a,q-i*a)},(_,j)=>i*a+j));ck(sum(groups.map(g=>g.length))===q);for(let g of groups)ck(g.length*num<=den);
 single.push({q,s:[num,den],maxCovered:max,k,groups,gridRows:all.length})}}
// Deterministic dictionary exact at epsilon=1/d. All lines hit by one parity codeword.
// For every missing input, change any single coordinate to force zero mod q.
for(let q=2;q<=6;q++)for(let d=2;d<=5;d++){if(q**d>2000)continue;let W=words(q,d),D=W.filter(w=>sum(w)%q===0);ck(D.length===q**(d-1));let fixtures=[];
 for(let x of W){let r=sum(x)%q,enc=r===0?[x]:x.map((v,j)=>x.map((w,i)=>i===j?(w-r+q)%q:w));
 for(let y of enc)ck(sum(y)%q===0);let e=x.map((v,j)=>enc.filter(y=>y[j]!==v).length);ck(e.every(a=>a*d<=enc.length));ck(r===0||e.every(a=>a===1));fixtures.push({x,enc,errorNumerators:e,den:enc.length})}
 // independent check of every coordinate-fibre transversal
 for(let j=0;j<d;j++){let M=new Set(D.map(w=>w.filter((_,i)=>i!==j).join(",")));ck(M.size===q**(d-1))}
 parity.push({q,d,k:D.length,dict:D,fixtures})
}
// Exhaust all dictionaries for d=2 (q<=4) and q=2,d=3.
// At epsilon=1/d, hitting every coordinate line is equivalent to for each missing x every axis has a Hamming-one neighbour.
for(let [q,d] of [[2,2],[3,2],[4,2],[2,3],[2,4]]){let W=words(q,d),N=W.length,min=N,counts=Array(N+1).fill(0),examples=[];
 const lineMasks=W.map(x=>Array.from({length:d},(_,j)=>W.reduce((s,y,i)=>s|(y.every((v,k)=>k===j||v===x[k])?(1<<i):0),0)));
 for(let mask=1;mask<(1<<N);mask++){let n=0,t=mask;while(t){t&=t-1;n++}let a=lineMasks.every(L=>L.every(v=>(v&mask)!==0));
 let b=true;for(let i=0;i<N&&b;i++){if(mask&(1<<i))continue;for(let j=0;j<d;j++){let exists=false;for(let h=0;h<N;h++)if((mask&(1<<h))&&W[h][j]!==W[i][j]&&W[h].every((x,k)=>k===j||x===W[i][k])){exists=true;break}if(!exists){b=false;break}}}
 ck(a===b);if(a){counts[n]++;if(n<min){min=n;examples=[mask]}else if(n===min&&examples.length<8)examples.push(mask)}
 }
 ck(min===q**(d-1));exhaustive.push({q,d,min,counts,examples,examined:(1<<N)-1})
}
// Log asymptotic diagnostics (not interval certificates).
function h(e){return -e*Math.log2(e)-(1-e)*Math.log2(1-e)}
for(let q of [2,3,4,8,16])for(let eps of [.1,.25,.4])for(let d of [64,256,1024,4096]){if(eps>=1-1/q)continue;let e0=eps-2/d,e1=eps-1/d,t=Math.floor(e0*d),m=2*d*d,lnC=0;for(let i=1;i<=t;i++)lnC+=Math.log(d-i+1)-Math.log(i);let logP=Math.log1p(-e0/e1)+lnC+t*Math.log(q-1)-d*Math.log(q),logK=(Math.log(d*(Math.log(q)+Math.log(m+1))+1)-logP)/Math.LN2,rate=Math.log2(q)-h(eps)-eps*Math.log2(q-1);
 ck(Number.isFinite(logK));scaling.push({q,eps,d,t,rate,logUpperBeforeCeiling:logK,excessOverRate:logK-d*rate,cap:d*Math.log2(q)})
}
const compact={run:582,assertions,shellCases:shell.length,roundingCases:rounding.length,singleTaskCases:single.length,parityCases:parity.length,parityInputs:sum(parity.map(x=>x.fixtures.length)),exhaustiveCases:exhaustive.length,exhaustiveDictionaries:sum(exhaustive.map(x=>x.examined)),scalingCases:scaling.length,exactBoundary:exhaustive.map(x=>({q:x.q,d:x.d,min:x.min})),fullGroups:shell.length+rounding.length+single.length+parity.length+exhaustive.length+scaling.length};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,shell,rounding,single,parity,exhaustive,scaling}:compact,null,2));
```

## Original compact result
```json
{
  "run": 582,
  "assertions": 337799,
  "shellCases": 3420,
  "roundingCases": 800,
  "singleTaskCases": 252,
  "parityCases": 18,
  "parityInputs": 4103,
  "exhaustiveCases": 5,
  "exhaustiveDictionaries": 131851,
  "scalingCases": 60,
  "exactBoundary": [
    {
      "q": 2,
      "d": 2,
      "min": 2
    },
    {
      "q": 3,
      "d": 2,
      "min": 3
    },
    {
      "q": 4,
      "d": 2,
      "min": 4
    },
    {
      "q": 2,
      "d": 3,
      "min": 4
    },
    {
      "q": 2,
      "d": 4,
      "min": 8
    }
  ],
  "fullGroups": 4555
}
```
