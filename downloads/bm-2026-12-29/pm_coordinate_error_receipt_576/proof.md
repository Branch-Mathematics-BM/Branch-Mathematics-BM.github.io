# Run 576 — One stochastic Passport receipt for deferred binary tasks: the worst-case coordinate contract
2026-12-29 UTC. Derived finite probabilistic mathematics, verified and staged; not physical inference.

## Why and source boundary
Follow Run572 (deferred independently selectable receivers) and Run571 (single stochastic receipt). The question is what forces 2-, 3-, or 4-bit storage when a later caller might ask for any one of several binary outputs, and every possible query must meet its own worst-case error budget. The earlier summed-error contract is different. This construction uses the public Passport Tasks/Laws/Continuation interface (https://branch-mathematics-bm.github.io/passports.html, source read in Run571) and BM V1 typed Tree/Branch/Root/Seed obligations (https://branch-mathematics-bm.github.io/branch-mathematics.html, §§2–6,9,22). Derived extension, not a change to these source documents or a claim that these quantitative formulas were already in V1.

Established comparison: Nevskii and Ukhalov, Five-dimensional Perfect Simplices, https://arxiv.org/abs/1709.06068 (primary author abstract), and their On minimal absorption index for an n-dimensional simplex, https://doi.org/10.18255/1818-1015-2018-1-140-150 (journal abstract), study cube absorption by homothetic simplices, including the equality n for Hadamard dimensions. Standard convex hull separation, barycentric coordinates, and Sylvester Hadamard matrices are ordinary mathematics. Their homothety is centered at the simplex centroid; our general encoder uses the fixed cube center, so do not import every numerical absorption result as a receiver threshold. No novelty claim. The proofs below are explicit and independent; their use as typed stochastic-receipt admission is the construction.

## 1. Exact contract, support test and minimum width
Source x in C_d's corners {−1,+1}^d, with C_d=[−1,1]^d. Sender knows x but does not yet know which j in {1,...,d} an independent external caller will request. Sender chooses one of k symbols z with probabilities a_z(x), nonnegative, summing to 1. Decoder for j is Bernoulli on {−1,+1} with mean v_zj in [−1,1]. Fixed known codebook; only local randomization, no additional source side information, second message, or shared random codebook selector. Error bound e∈[0,1/2] for EVERY x,j. Define alpha=1−2e. Set y(x)=sum_z a_z(x)v_z (vector). The exact error is Pr(output_j != x_j | x,j)=(1−x_j y_j(x))/2. Hence the requirement is x_j y_j(x)≥alpha.

Claim: a k-symbol contract is feasible iff there are k points v_z∈C_d whose hull P satisfies alpha C_d ⊆ P ⊆ C_d. Proof forward: for every vector u, choose x_j=sign u_j (arbitrary on zero); then h_P(u)≥u·y(x)=sum_j |u_j| x_j y_j(x)≥alpha||u||_1 =h_{alpha C_d}(u). By separation of compact convex sets this is equivalent to containment. Reverse: alpha x∈P, choose any nonnegative barycentric mixture of the v_z yielding alpha x and use it as the sender distribution. The decoder outputs +1 with probability (1+v_zj)/2, yielding error exactly e on each coordinate. Neither direction demands jointly independent output bits or access to all bits at once. An arbitrary feasible receiver may have better than e for some tasks; the converse constructs exact e.

Thus minimum k is the minimum number of generators of such a sandwich polytope (redundant points may be removed), and minimum fixed binary width b=ceil(log2 k). For alpha=0, one zero-mean decoder, k=1 and b=0. For alpha>0, P has affine dimension d; k≥d+1 and b≥ceil(log2(d+1)). At alpha=1 every corner is extreme in C_d and must be a decoder, so k=2^d, b=d. These are exact protocol bounds, not claims about computer memory including the codebook.

## 2. Necessary simplex cap (all d)
If k=d+1 and alpha>0, P is a full-dimensional simplex containing 0 in its interior; write its unique origin barycentric weights w_i>0. Because P⊆C_d, −alpha P⊆alpha C_d⊆P. For each vertex v_i, the barycentric representation of −alpha v_i is (1+alpha)w−alpha e_i: its weights sum to 1 and its weighted points sum to −alpha v_i. Nonnegativity of coefficient i yields w_i≥alpha/(1+alpha). Summing d+1 inequalities gives 1≥(d+1)alpha/(1+alpha), equivalently alpha≤1/d. Consequently k=d+1 is impossible when e<(d−1)/(2d). At equality all w_i=1/(d+1). We have not asserted the converse for every dimension. For alpha=0 simplex is not required. For d=1 alpha>1 lies outside the error domain; the algebraic negative-weight witness there is only a boundary arithmetic control.

## 3. Hadamard construction and bit-width theorem valid in every dimension
Let H∈{−1,+1}^{k×k} satisfy H^T H=kI, first column all +1. Keep any d columns other than the first (k≥d+1), giving decoder rows v_i∈C_d. Then sum_i v_i=0 and sum_i v_i v_i^T=kI_d. For each corner x and 0≤alpha≤1/d, set
a_i(x)=(1+alpha v_i·x)/k.
Nonnegative since |v_i·x|≤d; sum is 1 by the zero column sums; sum_i a_i v_i=alpha x by the second moment identity. So this is a complete lawful encoder and decoder. Decoders happen to be deterministic here; randomness is in the sender. There is no assumed pattern from a finite run.

For k=d+1, row dot products equal −1 for distinct rows and d on the diagonal because H H^T=kI. Thus the d+1 rows are affinely independent and define a simplex with facets v_i·y≥−1. At alpha=1/d the scaled cube fits, and §2 is sharp. For every real normalized Hadamard order d+1, k=d+1 is EXACT for 0<alpha≤1/d and impossible at alpha>1/d. Sylvester recurrence H_1=[1], H_(2k)=[[H_k,H_k],[H_k,−H_k]] establishes existence at all powers of 2 by block multiplication. For arbitrary d choose k=2^ceil(log2(d+1)) and retain d columns: now lower and upper width match exactly:
b_min=ceil(log2(d+1)) for 0<alpha≤1/d, i.e. (d−1)/(2d)≤e<1/2.
This does not claim k=d+1 in non-Hadamard dimensions or exclude that the same width suffices at stricter error in some non-Hadamard dimensions.

Worked instances: d=3 gives 2 bits at e≥1/3 but <1/2; e<1/3 requires at least 5 symbols and therefore 3 bits, with exact 3-bit identity encoder sufficient. d=7 gives 3 bits for 3/7≤e<1/2, and at least 4 bits below 3/7 (not an exact width claim for the whole lower-error interval). d=15 gives 4 bits for 7/15≤e<1/2, and at least 5 bits below 7/15. d=5 gives exactly 3 bits at e=2/5 using projected order-eight H, even if the exact six-symbol feasibility is not decided by this proof. At e=1/2 each of these can transmit zero bits. For d=3 take decoder rows (+++),(+−−),(−+−),(−−+). Source (++−), at alpha=1/3, weights (1/3,1/3,1/3,0): each coordinate returns the requested sign with probability 2/3. This is not recovery of all three bits with that probability.

## 4. Coordinate simplex for all d; separable block construction
For k=d+1 let v_0=−1 (all negative), v_i=e_i (standard coordinate unit vectors). Barycentric coefficients at y∈R^d are w_0=(1−sum_j y_j)/(d+1), w_i=y_i+w_0. These sum to 1 and reconstruct y. On alpha C_d, w_0≥(1−d alpha)/(d+1), w_i≥(1−(2d−1)alpha)/(d+1) since (d+1)y_i−sum_j y_j has absolute maximum (2d−1)alpha. Hence k=d+1 suffices for 0<alpha≤1/(2d−1) in arbitrary d and is minimal by dimension. Between that and 1/d in non-Hadamard dimensions the exact symbol count is not settled here; width is settled by §3. Example d2, alpha=1/3 works with k3; we do not claim alpha=1/2 achievable by a triangle.

For blocks of sizes s_1+...+s_r=d, use independent local sender draws from the projected Hadamard encoders for each block, with common alpha≤1/L, L=max s_i. Transmit their tuple in a single fixed receipt, with K=product_i 2^ceil(log2(s_i+1)); b=sum_i ceil(log2(s_i+1)). Decoder uses only the block of the independently chosen coordinate; marginalization over other blocks leaves its own law. This is a sufficient construction, not universal optimality. For d8, blocks 7+1 use 4 bits at alpha=1/7 (e=3/7), stricter than the general whole-block alpha=1/8 guarantee, and dimension proves 4 bits is minimum. For d7, blocks 3+3+1 give 5 bits at e=1/3, while §2 only forces at least 4 bits; the gap is unresolved. For singleton blocks the construction is the lossless identity.

## 5. High-fidelity exact width; explicit protocol limitation
If alpha>1−1/d (equiv e<1/(2d)), containment forces for each corner x some decoder vertex v with x·v≥alpha d>d−1. No same v can serve two distinct corners x,x': (x+x')·v≤||x+x'||_1≤2(d−1). This contradicts both strict inequalities. Hence 2^d distinct vertices, k=2^d, b=d. Strictness is essential: at equality the proof no longer rules out one decoder serving two corners. For d1 all alpha>0 require 1 bit. Intermediate region in general is not solved by this argument. The sum-error lower bounds from Run572 remain valid if applied with E=d e; they do not replace the per-task exact geometry.

Shared randomness changes the obligation: if a freely shared uniform J∈{1,...,d} is available, the sender transmits x_J, decoder returns it for task J and otherwise an unbiased bit. Per coordinate error (d−1)/(2d) with ONE transmitted bit for any d. This does not contradict §3 because the pair (J,x_J) effectively adds side information and the codebook depends on J. This is an explicit failure mode of claiming width without fixing the communication contract. Likewise, revealed task before encoding, average instead of worst-case error, expected variable-length bit cost, exact joint recovery, or a physical observation model are distinct problems.

## 6. Reproduction and implementation
Exact integer replay, no Monte Carlo: Sylvester codebook, direct column orthogonality, source corners, integer barycentric weights, output means and mismatch probabilities (denominator 2kd); separate coordinate simplex direct reconstruction; all corner pairs d≤8 for high-fidelity support cap; seven block sizes and all corners for independent marginal factor checks. Hadamard d1..10 all corners, d15 256 deterministic distinct masks (not exhaustive); simplex d1..10 all corners. Upper-bound rejection uses alpha=(d+1)/d² and the opposite vertex for full Hadamard simplex: negative barycentric coefficient. The d1 alpha exceeds the allowed range, arithmetic control only. Exact theorem is by proofs above, not empirical generalization. Counts are assertions, not independent experiments or observations. Source included as runnable JS; node program.js for compact, node program.js --full for raw. Run 576 compact and full outputs reproduced byte-identically from saved source; raw 5,652 groups, 1,012,007 ASCII bytes including newline. No observational velocities opened, physical readiness gates unchanged.

```js
// Run 576: exact integer verification of receiver means, not statistical sampling.
const full=process.argv.includes("--full"), data=[], dims=[], simple=[], split=[], high=[];
let checks=0;
function ok(v,msg){checks++;if(!v)throw Error(msg)}
function add(type,obj){data.push({type,...obj})}
function had(k){let H=[[1]];while(H.length<k){const old=H;H=old.map(r=>r.concat(r)).concat(old.map(r=>r.concat(r.map(a=>-a))))}return H}
function dot(a,b){return a.reduce((s,x,j)=>s+x*b[j],0)}
function corn(d,i){return Array.from({length:d},(_,j)=>1-2*((i>>j)&1))}
for(const d of [1,2,3,4,5,6,7,8,9,10,15]){
 const k=2**Math.ceil(Math.log2(d+1)), H=had(k),V=H.map(r=>r.slice(1,d+1));
 for(let i=0;i<k;i++)for(let j=0;j<k;j++)ok(dot(H[i],H[j])===(i===j?k:0),"Hadamard rows");
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)ok(V.reduce((s,r)=>s+r[i]*r[j],0)===(i===j?k:0),"projected columns");
 const n=2**d, trials=d===15?256:n;
 let min=k*d,max=0, zeros=0;
 for(let t=0;t<trials;t++){
  const mask=d===15?(t*127)%n:t,x=corn(d,mask), den=k*d, a=V.map(v=>d+dot(v,x));
  ok(a.every(z=>z>=0),"weights"); ok(a.reduce((s,z)=>s+z,0)===den,"sum");
  const numer=x.map((_,j)=>a.reduce((s,z,i)=>s+z*V[i][j],0));
  ok(numer.every((z,j)=>z===k*x[j]),"decoder mean");
  const err=x.map((z,j)=>den-z*numer[j]);
  ok(err.every(z=>z===k*(d-1)),"mismatch numerator denominator 2kd");
  min=Math.min(min,...a);max=Math.max(max,...a);zeros+=a.filter(z=>z===0).length;
  add("hadamard",{d,k,mask,x,a,den,numer,err});
 }
 dims.push({d,k,trials,bitWidth:Math.log2(k),alpha:[1,d],error:[d-1,2*d],min,max,zeros});
 // When d+1=k the next alpha=(d+1)/d^2 exceeds 1/d.
 if(d+1===k){const den=d*d,num=d+1;ok(num*d>den,"above simplex cap");
 const v=V[0],x=v.map(z=>-z),weights=V.map(r=>den+num*dot(r,x));
 ok(weights[0]<0,"negative opposite barycentric weight");
 add("simplex_reject",{d,k,alpha:[num,den],x,weights,weightDen:k*den});}
}
for(let d=1;d<=10;d++){
 let min=Infinity,zeros=0;
 const b=2*d-1,den=(d+1)*b;
 for(let mask=0;mask<2**d;mask++){
  const x=corn(d,mask),a0=b-x.reduce((s,z)=>s+z,0),a=[a0,...x.map(z=>(d+1)*z+a0)];
  ok(a.every(z=>z>=0),"coordinate simplex weights");
  ok(a.reduce((s,z)=>s+z,0)===den,"coordinate simplex sum");
  const numer=x.map((_,j)=>a[j+1]-a[0]);
  ok(numer.every((z,j)=>z===(d+1)*x[j]),"coordinate simplex means");
  min=Math.min(min,...a);zeros+=a.filter(z=>z===0).length;
  add("coordinate_simplex",{d,mask,x,a,den,numer});
 }simple.push({d,k:d+1,alpha:[1,b],minimumNumerator:min,zeros});
}
// Pairwise support witness for all distinct sign corners. Coordinate-wise maximization independent of V.
for(let d=1;d<=8;d++){
 let max=-1,pairs=0;
 for(let i=0;i<2**d;i++)for(let j=i+1;j<2**d;j++){
  const x=corn(d,i),y=corn(d,j),bound=x.reduce((s,z,l)=>s+Math.abs(z+y[l]),0);
  ok(bound<=2*(d-1),"two high fidelity corners");max=Math.max(max,bound);pairs++;
 }
 high.push({d,pairs,max});add("high_fidelity",{d,pairs,max,thresholdError:[1,2*d]});
}
// Block construction: one receipt tuple. Each block uses its own projected Hadamard decoder.
for(const sizes of [[1,1],[2,1],[3,3,1],[3,4],[2,2,2,2],[7,1],[3,3,3]]){
 const d=sizes.reduce((s,z)=>s+z,0),L=Math.max(...sizes),ks=sizes.map(s=>2**Math.ceil(Math.log2(s+1))),k=ks.reduce((s,z)=>s*z,1);
 const Vs=sizes.map((s,i)=>had(ks[i]).map(r=>r.slice(1,s+1)));
 for(let mask=0;mask<2**d;mask++){
  const x=corn(d,mask);let off=0;
  const ws=Vs.map((V,i)=>{const p=x.slice(off,off+sizes[i]);off+=sizes[i];const a=V.map(v=>L+dot(v,p));ok(a.every(z=>z>=0),"block positive");ok(a.reduce((s,z)=>s+z,0)===ks[i]*L,"block sum");
  ok(p.every((z,j)=>a.reduce((s,w,l)=>s+w*V[l][j],0)===ks[i]*z),"block decoder");return a});
  // Independent product encoder: factors sum to one, so every other block marginal cancels.
  add("block",{sizes,mask,ks,L,x,weightNumerators:ws});
 }split.push({sizes,d,k,bits:Math.log2(k),alpha:[1,L],trials:2**d});
}
console.log(JSON.stringify({run:576,checks,groups:data.length,dims,simple,high,split,...(full?{data}:{})}));
```

Original compact result:
```json
{"run":576,"checks":71923,"groups":5652,"dims":[{"d":1,"k":2,"trials":2,"bitWidth":1,"alpha":[1,1],"error":[0,2],"min":0,"max":2,"zeros":2},{"d":2,"k":4,"trials":4,"bitWidth":2,"alpha":[1,2],"error":[1,4],"min":0,"max":4,"zeros":4},{"d":3,"k":4,"trials":8,"bitWidth":2,"alpha":[1,3],"error":[2,6],"min":0,"max":6,"zeros":4},{"d":4,"k":8,"trials":16,"bitWidth":3,"alpha":[1,4],"error":[3,8],"min":0,"max":8,"zeros":8},{"d":5,"k":8,"trials":32,"bitWidth":3,"alpha":[1,5],"error":[4,10],"min":0,"max":10,"zeros":8},{"d":6,"k":8,"trials":64,"bitWidth":3,"alpha":[1,6],"error":[5,12],"min":0,"max":12,"zeros":8},{"d":7,"k":8,"trials":128,"bitWidth":3,"alpha":[1,7],"error":[6,14],"min":0,"max":14,"zeros":8},{"d":8,"k":16,"trials":256,"bitWidth":4,"alpha":[1,8],"error":[7,16],"min":0,"max":16,"zeros":16},{"d":9,"k":16,"trials":512,"bitWidth":4,"alpha":[1,9],"error":[8,18],"min":0,"max":18,"zeros":16},{"d":10,"k":16,"trials":1024,"bitWidth":4,"alpha":[1,10],"error":[9,20],"min":0,"max":20,"zeros":16},{"d":15,"k":16,"trials":256,"bitWidth":4,"alpha":[1,15],"error":[14,30],"min":0,"max":30,"zeros":2}],"simple":[{"d":1,"k":2,"alpha":[1,1],"minimumNumerator":0,"zeros":2},{"d":2,"k":3,"alpha":[1,3],"minimumNumerator":0,"zeros":2},{"d":3,"k":4,"alpha":[1,5],"minimumNumerator":0,"zeros":3},{"d":4,"k":5,"alpha":[1,7],"minimumNumerator":0,"zeros":4},{"d":5,"k":6,"alpha":[1,9],"minimumNumerator":0,"zeros":5},{"d":6,"k":7,"alpha":[1,11],"minimumNumerator":0,"zeros":6},{"d":7,"k":8,"alpha":[1,13],"minimumNumerator":0,"zeros":7},{"d":8,"k":9,"alpha":[1,15],"minimumNumerator":0,"zeros":8},{"d":9,"k":10,"alpha":[1,17],"minimumNumerator":0,"zeros":9},{"d":10,"k":11,"alpha":[1,19],"minimumNumerator":0,"zeros":10}],"high":[{"d":1,"pairs":1,"max":0},{"d":2,"pairs":6,"max":2},{"d":3,"pairs":28,"max":4},{"d":4,"pairs":120,"max":6},{"d":5,"pairs":496,"max":8},{"d":6,"pairs":2016,"max":10},{"d":7,"pairs":8128,"max":12},{"d":8,"pairs":32640,"max":14}],"split":[{"sizes":[1,1],"d":2,"k":4,"bits":2,"alpha":[1,1],"trials":4},{"sizes":[2,1],"d":3,"k":8,"bits":3,"alpha":[1,2],"trials":8},{"sizes":[3,3,1],"d":7,"k":32,"bits":5,"alpha":[1,3],"trials":128},{"sizes":[3,4],"d":7,"k":32,"bits":5,"alpha":[1,4],"trials":128},{"sizes":[2,2,2,2],"d":8,"k":256,"bits":8,"alpha":[1,2],"trials":256},{"sizes":[7,1],"d":8,"k":16,"bits":4,"alpha":[1,7],"trials":256},{"sizes":[3,3,3],"d":9,"k":64,"bits":6,"alpha":[1,3],"trials":512}]}
```
