# Run 572 — Deferred task selection with one stochastic Passport receipt
2026-12-29 UTC. Verified finite-law mathematics; staged and unpublished.

## Why this boundary matters
Run571 resolved a single conditional-law receiver and a joint repeated-word receiver. A system may instead transmit one receipt before learning which of several receivers will be requested. Ordinary horizontal concatenation of probability matrices looks like an easy common factorization, but may silently change the task selection mechanism. This run derives the actual execution condition and an exact exponentially separated family, with independent PM semantics and a BM-compatible typed receiver interface. The public Passport architecture (https://branch-mathematics-bm.github.io/passports.html, fields Tasks, Laws/context, Continuation; read Run571) supplies the motivation, not a claimed pre-existing numerical theorem. No physical or security claims.

Established mathematical comparison: Fiorini, Kaibel, Pashkovich and Theis, Combinatorial bounds on nonnegative rank and extended formulations, Discrete Mathematics 313, 67–83 (2013), https://doi.org/10.1016/j.disc.2012.09.015, studies the rectangle-cover lower bound; Fiorini et al., Exponential lower bounds for polytopes in combinatorial optimization, https://homepages.cwi.nl/~rdewolf/publ/qc/stoc130-fiorini.pdf, Theorem 4, proves the standard support rectangle bound. Gillis–Glineur https://arxiv.org/abs/1009.0880 for nonnegative rank and convex geometry. The product-simplex example is closely related to slack matrices of products of simplexes; the proof below is elementary and does not claim new extension-complexity mathematics.

## 1. Common sender, deferred external choice
Finite source i in [n]; tasks r in [d], each P_r a row-stochastic n-by-m_r matrix. The sender knows i but not r and emits symbol z according to a single row-stochastic A. After receiving z, an external caller chooses which task to execute. The declared obligation is that for every independently requested task r, the output conditional on i is P_r(i,:); we are not conditioning the law on a task-selection event depending on z. Receiver B_r is row-stochastic. No source-dependent side information or second message.
Exact admission: P_r=A B_r simultaneously for every r.
For positive w_r with sum w_r=1, let P*=[w_1 P_1 | ... | w_d P_d]. Let B* be row-stochastic and block partitioned. Then a lawful common sender exists iff
P*=A B*, A,B* >=0, A 1=1, and sum_{j in block r} B*_{zj}=w_r for every z,r.
Proof: B*=[w_1 B_1 | ... | w_d B_d] from any common receiver; conversely use B_r=B*_{:,block r}/w_r. The per-block conditions are indispensable. Without them an unconstrained decoder may choose the task as part of its own stochastic output; even when task marginal conditioned on i equals w, task probabilities given z may change. That protocol is not deferred independently selectable reception.

## 2. Exact geometry and general bounds
Define row tuple p_i=(P_1(i,:),...,P_d(i,:)) in K=product_r Δ_(m_r-1), the product of probability simplexes. Decoder tuple b_z=(B_1(z,:),...,B_d(z,:)) in K. A common sender with k messages exists exactly when each p_i is a convex combination of at most k shared points b_z in K (the same point set across inputs). This follows directly from the matrix equations in each block and their converse. Decoder points need not be extreme points of K, nor lie in the affine hull of the input rows. Write k_sel for minimum such k. It satisfies
max(rank_+(P*), max_r rank_+(P_r)) <= k_sel <= min(n, product_r m_r).
The second term in max is redundant because P_r is a scaled submatrix of P*, but makes the independent-task bound clear. The identity sender upper n. For upper product m_r, send an output tuple u sampled with A_i,u=product_r P_r(i,u_r). Each selected decoder returns u_r deterministically. Normalization follows by expanding the product of row sums; summing over all coordinates except r returns P_r. This is a construction from declared marginals, not proof the original outputs must have that joint distribution. Shared codebook and external protocol are not counted as transmitted bits. Fixed binary width ceil(log2 k_sel).

For deterministic task rows (each block an extreme probability vector), every b_z with A_iz>0 must agree in every coordinate with p_i: each required zero is a nonnegative sum, forcing all positive-weight decoder entries there to be zero; the remaining entry is one by normalization. Thus distinct deterministic row tuples cannot have any common positive-weight symbol. Exact k_sel=number of distinct tuples, also achieved by deterministic sender. This is true regardless of randomized codebook design.

## 3. Full product witness: ordinary factorization is exponentially smaller
Take m_r>=2, every x in product_r [m_r] as a source, N=product m_r. Each task outputs x_r deterministically. There are q=sum m_r output columns in P*. Define W_(x,(r,j))=1[x_r=j]. P* is a positive column scaling of W; scaling preserves real rank and nonnegative rank by inverse scaling. Each column's positive support size N/m_r. Each row has d positive entries.

Exact rank(W)=1+sum_r(m_r-1)=1+q-d. The q columns have d-1 independent relations because sums within any task block equal the all-ones vector, bounding rank above. Take the row for all reference outcomes and differences between that row and rows with one coordinate changed. Differences from each task span its (m_r-1)-dimensional zero-sum block, independent across blocks. The base row has block sum one so is outside their span. This witnesses the matching lower rank.

Exact unconstrained rank_+(W)=q. To prove lower, any nonnegative rank-one term contributes a rectangle inside the support (no cancellation); all positive entries must be covered by their union. Give each positive entry in block r weight m_r/N. Then each column's mass equals one, total q. A nonempty support rectangle cannot include two different outcome columns of one task: no row permits them both. A rectangle with columns selected from nonempty set S of tasks can contain at most N/product_{r in S} m_r rows. Its weight is at most (sum_{r in S} m_r)/(product_{r in S} m_r) <=1. For one task equality. For two integers a,b>=2, ab>=a+b since (a−1)(b−1)>=1. Induct for larger sets: prior product >= prior sum a>=2, multiplying by b>=2 implies >= a+b. Therefore every rectangle weight <=1, and even overlapping covering rectangles require at least q by subadditivity of total weight. The trivial identity decoder factorization uses q symbols, matching. This proves the weighted bound for mixed sizes, not just binary.

For the actual choice-later contract, section 2 forces N symbols. Thus
rank(P*)=1+q-d, rank_+(P*)=q, k_sel=N.
If m_r=2 for d tasks: rank=d+1, rank_+=2d, k_sel=2^d. At d=3, 6 vs 8 symbols but both need three binary bits; at d=8, 16 vs 256 symbols, 4 vs 8 bits. For m=(2,3,4), unconstrained 9 vs common 24 (4 vs 5 bits). For five ternary tasks, 15 vs 243 (4 vs 8 bits). A literal symbol (r,x_r) sampled with weights w_r realizes P* with q symbols, but decoder then emits only that task block and violates all other block mass requirements when d>1. The unconstrained factorization is neither an impossible nor wrong numerical solution; it answers a different protocol.

## 4. Approximate deterministic frontier, precise metric
Let every source be a distinct target tuple x and suppose a single shared A and each B_r yield success probability at least 1−ε_r for its correct output, 0<=ε_r<=1. For source x define expected total mismatch conditional on z,
L_x(z)=sum_r (1−B_r(z,x_r)).
Then sum_z A_xz L_x(z)<=E=sum_r ε_r, so some positively weighted z has L_x(z)<=E. Choose a modal outcome c_z,r in each block (deterministic tie breaking). Whenever x_r differs from the mode, B_r(z,x_r)<=1/2 (a different outcome has at least equal probability). Hence Hamming distance d_H(x,c_z)<=2 L_x(z)<=2E. Every target tuple must be covered by at least one Hamming ball of integer radius floor(2E) about a decoder modal tuple. For equal alphabet size m and all m^d target tuples, ball volume V=sum_{j=0}^{min(d,floor(2E))} binom(d,j)(m−1)^j and k_sel>=ceil(m^d/V). For mixed m_r the exact volume is sum_{S subset [d], |S|<=R} product_{r in S}(m_r−1), independent of center. In particular E<1/2 forces k_sel=N even though the probabilities may have nonzero errors. This is exact robustness threshold for the total mismatch metric: choose two tuples differing in one coordinate, merge them into one symbol with that coordinate a half-half decoder, keep all other tuple symbols; maximal per-source expected total mismatch is 1/2, k=N−1. This sharpness is for total mismatch (or mean mismatch E/d), not for uniform individual tolerance ε_r<1/2. For arbitrary bounds that do not permit a half error on any block, this construction may not be admitted.

Additional bound: sample a virtual full output tuple from each decoder by product B_r, with the common sender. Union bound gives per-input probability of complete correct tuple >=max(0,1−E). Each z's joint decoder distribution sums to one, so sum_x Pr(output=x|x)=sum_z,x A_xz B_joint(z,x)<=sum_z 1=k. Thus k>=ceil(N max(0,1−E)); valid also for any specified joint decoder that has these marginals. Combine bounds by max. These are lower bounds, not a complete approximate cardinality formula. No claim about other metrics, variable message length, or adversarially correlated task selection.

## 5. Joint-law firewall
Selectable marginals do not specify their joint law. Two binary receivers, sources i=0 and 1, each needs marginal (1/2,1/2). A single symbol suffices for either selected marginal. If source0 requires joint uniform on 00/11 and source1 joint uniform on 01/10, two joint distributions have disjoint support, rank two, and exact one-message joint cardinality two. A product-of-marginals construction from section 2 cannot generate either required correlated law. Therefore a combined Passport must type marginals versus joint semantics explicitly. This is a mechanism boundary, not a claim that sources have any particular hidden physical law.

## 6. Verification
No observational data. Deterministic synthetic exact integer fixtures; independent modular rank at prime 1009, analytic rank bounds above. Program enumerates every consistent literal-column set for the rectangle with all compatible rows, checks weight <=1 and smaller cases by direct tuple enumeration; any valid rectangle is contained in one of these. Explicit literal factor block-mass rejection; independent product factorizations with rational rows tracked by integer numerators and denominators; Hamming ball volume controls, half-total-error merging (binary) and joint-parity comparison. Counts are individual checks, not independent observations. Final deduplication removed a repeated mixed-size shape before saving. 496 groups, 653,613 assertions; 624,957 ASCII bytes full output. Product-case inputs stored as unnormalized positive integer rows; denominators are sums. No general constrained NMF solver, novel classical result, or physical inference asserted.

## Original program
```js
// Run 572: deferred stochastic receiver contracts, exact rational integer fixtures.
const full=process.argv.includes("--full"),rows=[],counts={};
function ck(v,k){if(!v)throw Error(k);counts[k]=(counts[k]||0)+1}
const sum=x=>x.reduce((a,b)=>a+b,0),prod=x=>x.reduce((a,b)=>a*b,1);
function tuples(m){let a=[[]];for(const k of m)a=a.flatMap(t=>Array.from({length:k},(_,j)=>[...t,j]));return a}
function widths(k){return Math.ceil(Math.log2(k))}
const mod=1009,mp=x=>((x%mod)+mod)%mod;
function pow(a,n){let p=1;for(;n;n>>=1,a=mp(a*a))if(n&1)p=mp(p*a);return p}
function rank(M){M=M.map(r=>r.map(mp));let k=0;for(let j=0;j<M[0].length&&k<M.length;j++){let p=M.findIndex((r,i)=>i>=k&&r[j]!==0);if(p<0)continue;[M[k],M[p]]=[M[p],M[k]];let inv=pow(M[k][j],mod-2);for(let i=k+1;i<M.length;i++){let c=mp(M[i][j]*inv);if(c)for(let l=j;l<M[i].length;l++)M[i][l]=mp(M[i][l]-c*M[k][l])}k++}return k}
let shapes=[];for(let d=1;d<=5;d++)for(let m of tuples(Array(d).fill(3)).map(r=>r.map(x=>x+2)))if(prod(m)<=256)shapes.push(m);shapes.push(...[6,7,8,9,10].map(d=>Array(d).fill(2)),[2,3,4,5],[3,3,3,3,3]);
shapes=[...new Map(shapes.map(m=>[m.join(','),m])).values()];
for(let m of shapes){let d=m.length,n=prod(m),q=sum(m),X=tuples(m),cols=m.flatMap((s,r)=>Array.from({length:s},(_,j)=>[r,j]));
 let W=X.map(x=>cols.map(([r,j])=>+(x[r]===j)));
 ck(W.every(r=>sum(r)===d),"support row"); ck(cols.every(([r,j],c)=>sum(W.map(x=>x[c]))*m[r]===n),"support column");
 let total=0;for(let c=0;c<q;c++)total+=sum(W.map(x=>x[c]))*m[cols[c][0]];ck(total===n*q,"weighted total");
 let max=0,rects=0,bySize=Array(d+1).fill(0),tight=0;
 // Every nonempty rectangle can enlarge its row set to all tuples matching its selected literals.
 // Enumerate every maximal row set for every nonempty selection, excluding conflicting same-block literals.
 for(let a of tuples(m.map(x=>x+1))){let s=a.map((x,r)=>x===m[r]?-1:x),sel=s.flatMap((x,r)=>x<0?[]:[r]);if(!sel.length)continue;let den=prod(sel.map(r=>m[r])),num=sum(sel.map(r=>m[r]));let weight=num/den;ck(num<=den,"rectangle weight");if(num===den)tight++;max=Math.max(max,weight);rects++;bySize[sel.length]++;
 if(n<=64){let count=X.filter(x=>sel.every(r=>x[r]===s[r])).length;ck(count*den===n,"row intersection");ck(count*num<=n,"integer rectangle check")}}
 ck(max===1,"tight cover");let rk=rank(W);ck(rk===1+q-d,"rank");ck(new Set(X.map(x=>x.join(","))).size===n,"distinct corners");
 // Explicit alternative factor emits a randomly chosen task alongside its deterministic output;
 // its decoder has only one nonzero block, unlike an externally selectable task decoder.
 let weights=m.map((_,r)=>r+1),den=sum(weights),bad=cols.map(([r,j])=>m.map((_,s)=>s===r?den:0));
 ck(d===1||bad.every(r=>r.some((v,s)=>v!==weights[s])),"block mass rejection");
 ck(W.every(row=>sum(row.map((x,c)=>x*weights[cols[c][0]]))===den),"concatenated factor row");
 rows.push({kind:"corners",m,n,q,rank:rk,shared:n,unrestricted:q,sharedBits:widths(n),freeBits:widths(q),rects,bySize,tight,max,weightNumerators:weights,weightDenominator:den,unrestrictedBlockMassNumerators:bad});}
let state=572;function rnd(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
for(let f=0;f<160;f++){let m=Array.from({length:2+rnd()%4},()=>2+rnd()%4),X=tuples(m),n=2+rnd()%6;
 let P=Array.from({length:n},()=>m.map(s=>Array.from({length:s},()=>1+rnd()%7)));
 let Y=[];
 for(let i=0;i<n;i++){let R=P[i].map(sum),den=prod(R),a=X.map(x=>prod(x.map((j,r)=>P[i][r][j])));ck(sum(a)===den,"product normalization");
  for(let r=0;r<m.length;r++)for(let j=0;j<m[r];j++){let z=sum(a.filter((_,k)=>X[k][r]===j));ck(z*R[r]===P[i][r][j]*den,"product marginal")}
  // Rational shared concatenation, with weights r+1 normalized.
  let w=m.map((_,r)=>r+1),wden=sum(w),block=X.map(x=>m.flatMap((s,r)=>Array.from({length:s},(_,j)=>x[r]===j?w[r]:0)));
  for(let b of block){let start=0;for(let r=0;r<m.length;r++){ck(sum(b.slice(start,start+m[r]))===w[r],"exact block mass");start+=m[r]}}
  let out=block[0].map((_,j)=>sum(a.map((v,z)=>v*block[z][j])));let start=0;for(let r=0;r<m.length;r++){for(let j=0;j<m[r];j++)ck(out[start+j]*R[r]===P[i][r][j]*den*w[r],"concat replay");start+=m[r]}
  Y.push({rowSums:R,den,a,concatenatedNumerators:out,concatDen:den*wden})}
 rows.push({kind:"product",m,P,Y});}
// Exhaustive small binary modal-ball covering bounds and tight total-error threshold.
function choose(n,j){let z=1;for(let l=1;l<=j;l++)z=z*(n-l+1)/l;return z}
for(let d=1;d<=8;d++){let X=tuples(Array(d).fill(2)),n=X.length;for(let R=0;R<=d;R++){let size=sum(Array.from({length:R+1},(_,j)=>choose(d,j)));for(let c of X){let q=X.filter(x=>sum(x.map((v,j)=>+(v!==c[j])))<=R).length;ck(q===size,"Hamming ball count")}rows.push({kind:"ball",d,R,n,size,lower:Math.ceil(n/size)})}
 // All corners except the pair differing only in coordinate 0 remain deterministic; merge that pair.
 let codes=X.slice(2).map(x=>x.map(j=>j*2)); // lex order: first pair differs in last coordinate
 let pair=X[0].map((x,r)=>x+X[1][r]);codes.push(pair);
 let errs=X.map(x=>Math.min(...codes.map(b=>sum(x.map((j,r)=>j?2-b[r]:b[r])))));
 ck(codes.length===n-1,"threshold construction");ck(Math.max(...errs)===1,"half total error");rows.push({kind:"threshold",d,n,k:codes.length,merged:[X[0],X[1]],decoderNumerators:pair,denominator:2,errors:errs});}
// Independent marginal-only vs forced joint parity witness.
const even=[1,0,0,1],odd=[0,1,1,0];for(let P of [even,odd]){ck(P[0]+P[1]===1&&P[2]+P[3]===1,"parity first marginal");ck(P[0]+P[2]===1&&P[1]+P[3]===1,"parity second marginal")}ck(rank([even,odd])===2,"joint rank");rows.push({kind:"parity",even,odd,den:2,marginalK:1,jointK:2});
let summary={run:572,groups:rows.length,assertions:counts,total:sum(Object.values(counts)),byKind:Object.fromEntries([...new Set(rows.map(r=>r.kind))].map(k=>[k,rows.filter(r=>r.kind===k).length])),witnesses:rows.filter(r=>r.kind==="corners"&&["2,2,2","2,3,4","2,2,2,2,2,2,2,2","3,3,3,3,3"].includes(r.m.join(","))).map(({m,n,q,rank,sharedBits,freeBits,rects})=>({m,n,q,rank,sharedBits,freeBits,rects}))};
console.log(JSON.stringify(full?{...summary,rows}:summary));
```

## Compact result (unedited)
```json
{"run":572,"groups":496,"assertions":{"support row":283,"support column":283,"weighted total":283,"rectangle weight":226338,"row intersection":12608,"integer rectangle check":12608,"tight cover":283,"rank":283,"distinct corners":283,"block mass rejection":283,"concatenated factor row":283,"product normalization":766,"product marginal":10736,"exact block mass":373440,"concat replay":10736,"Hamming ball count":4096,"threshold construction":8,"half total error":8,"parity first marginal":2,"parity second marginal":2,"joint rank":1},"total":653613,"byKind":{"corners":283,"product":160,"ball":44,"threshold":8,"parity":1},"witnesses":[{"m":[2,2,2],"n":8,"q":6,"rank":4,"sharedBits":3,"freeBits":3,"rects":26},{"m":[2,3,4],"n":24,"q":9,"rank":7,"sharedBits":5,"freeBits":4,"rects":59},{"m":[3,3,3,3,3],"n":243,"q":15,"rank":11,"sharedBits":8,"freeBits":4,"rects":1023},{"m":[2,2,2,2,2,2,2,2],"n":256,"q":16,"rank":9,"sharedBits":8,"freeBits":4,"rects":6560}]}
```
