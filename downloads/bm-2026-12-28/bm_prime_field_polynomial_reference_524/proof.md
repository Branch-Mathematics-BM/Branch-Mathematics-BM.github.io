# Run 524 — Exact prime-field polynomial Tree features and binary Passport width

Date: 2026-12-28 06:30 UTC. Priorities 01A, 02, 03, 04, 05, 06, 07. Handbook edition 1.7. Analytic result and independent exact finite replay.

## Why and source lock

Run 523 derived the exact size of a linear executor for a triangular chain with quadratic/cubic and higher-degree Branches over the reals, also valid over fields with characteristic larger than the output weight. This result must not be copied indiscriminately to binary or other small-field systems. Derive the actual finite polynomial-function closure, and distinguish linear feature count from the smallest unrestricted fixed-length binary Seed. That gives a concrete reason for choosing 2-, 3-, or 4-bit receivers, not an arbitrary choice of BM architecture name.

Frozen BM V1 canonical foundation SHA-1 595ef7739f513d3dc944f733aca4e80327222636, §§3–6,9,13–17,22, https://branch-mathematics-bm.github.io/downloads/bm-2026-10-23/Branch_Mathematics_V1_Canonical_Foundation.md ; Run 523 exact continuation and Koopman invariant-space comparison (https://arxiv.org/abs/1510.03007), Runs 508–509 for code width and linear receiver contracts. The native carrier and action laws precede the receipt, with the smallest linear feature span following from the exact word outputs. Standard finite-field arithmetic, Vandermonde interpolation, reachability and counting are reused. The exact triangular count is derived as a contract specialization, with no historical novelty claim. Passport sufficiency is established for these observations and actions, not authorization, authentication, error tolerance or security. GURF completion fibres are consistent with the result; no SHGD physical law is involved.

## 1. Finite polynomial functions, not formal polynomials

Let p be prime. State x=(x_0,...,x_n)∈F_p^(n+1), all states admitted, with n≥1 and declared positive integer exponents d_j. Actions are A_0:x_0←x_0+1 and A_j:x_j←x_j+x_(j−1)^(d_j) for 1≤j≤n; all other coordinates unchanged. All finite action words are allowed, no hidden switching or domain guard. Observe T=x_n. All arithmetic is exactly in F_p. These shears are permutations, but no separate inverse interface is assumed: A_j^p=id.

For k≥0 let rho_p(0)=0, rho_p(k>0)=1+((k−1) mod(p−1)). For every t∈F_p, t^k=t^rho_p(k): at t=0 both positive powers are zero; nonzero t has t^(p−1)=1. The constant power is handled separately, including its value 1 at zero. Thus reduce each positive exponent modulo p−1 with representative 1,...,p−1, *never* reduce a positive multiple of p−1 to exponent zero. E.g. in F_3, x² distinguishes x=0 from nonzero x, whereas x^0 cannot.

All functions F_p^m→F_p have a unique expression as a linear combination of reduced monomials x^a with 0≤a_i≤p−1. Independence: a univariate polynomial of degree<p vanishing at every field element is zero by the root bound. For more variables, hold all but one fixed and apply the root bound, then induct on the remaining coefficient functions. There are exactly p^m such monomials and p^m independent possible point-value coordinates, so they form a basis of the function space. In particular actual reduced exponents are semantic, not a merely formal truncation. Aliases d_j and d'_j with rho_p(d_j)=rho_p(d'_j) yield identical native actions, at every state and every word.

## 2. Exact monomial graph for all positive degrees

Define P_j g=g∘A_j acting linearly on *functions*. Let V*=span{T∘A_w: all finite words w} be the minimum common invariant span containing T. As in Run 523, the smallest homogeneous exact linear lift has dim V* scalar field features: any fixed linear updates and readout must span all word functions, and an invariant basis constructs them. Allowing a free constant reduces the required count to dim span(V*,1)−1.

For a reduced monomial x^a, repeated action A_j^k, k∈{0,...,p−1}, sends x_j to x_j+k x_(j−1)^d_j (or x_0+k for j=0). The binomial expansion is a polynomial in k of degree a_j≤p−1 with reduced monomial coefficients:
  A_0: a_0→a_0−l;
  A_j (j≥1): a_j→a_j−l, a_(j−1)→rho_p(a_(j−1)+d_j l);
  0≤l≤a_j, other exponents unchanged.
The coefficient of k^l is binomial(a_j,l) times the resulting monomial function. Since a_j<p, all factorials in these binomial coefficients are nonzero in F_p, so each coefficient can be divided by its binomial factor. The p distinct translation amounts give an invertible Vandermonde matrix of powers k^0,...,k^(p−1). Therefore if x^a belongs to V*, every graph successor belongs to V*: it is an actual linear combination of word outputs, not a guessed dependency. Conversely the span of the monomials reachable from a=e_n contains T and is invariant under all P_j, by the same expansion at k=1. So it equals V*, with a basis of exactly those reachable monomials. Distinct reduced monomials are independent.

An executable algorithm: initialize set S={e_n}; insert all graph successors with l≥1 of every member until closed. For j≥1 the highest-index changed exponent a_j strictly decreases, irrespective of wrap in a_(j−1); j=0 strictly decreases a_0. Thus after excluding self-loops the directed graph is acyclic under reverse lexicographic order, not an infinite formal-polynomial expansion. At most p^(n+1) distinct nodes, in fact at most 1+p^n because the only monomial containing x_n is the original x_n. This is an exact construction for a fixed finite chain, not a universal efficient algorithm for arbitrary polynomial network topologies. Each matrix row is the binomial coefficient expansion with reduced exponent destinations; known constants can be factored out.

## 3. Every state variable is recoverable, so bits are forced independently of degree

Starting from x_n, repeatedly transfer the entire positive exponent b from x_j to x_(j−1) through a graph edge with l=b. From pure x_j^b this produces pure x_(j−1)^rho_p(d_j b), whose exponent remains positive. Hence a pure positive power of every coordinate belongs to V*. For a target x_j^b with b>1 and j≥1, transfer b−1 to x_(j−1), leaving x_j^1. Cascade all the remaining upstream power down through successively lower indices, each time taking the entire exponent. Finally eliminate the x_0 power using A_0. This gives x_j; for j=0 simply lower directly via A_0. Thus every x_j is a linear combination of word outputs, including when characteristic is small. Eliminate the power of x_0 completely to obtain 1 as well.

Consequently equality of *all* required word outputs is equivalent to equality of full x. The coarsest continuation equivalence E* is identity. A fixed-length binary code for the full continuation contract must encode p^(n+1) distinct classes, hence precisely
  b_min=min{k∈N:2^k≥p^(n+1)}=ceil(log_2(p^(n+1))).
This is achieved by enumerating base-p state symbols as a single integer and encoding that integer in b_min bits, with possible unused codes rejected. It does not make a nonlinear update linear in the bits or authorize a Root. The underlying n+1 native field elements already solve execution.

Moreover V* contains 1 and n+1 independent native coordinate functions, so dim V*≥n+2. Equality holds exactly when rho_p(d_j)=1 for every j. Sufficiency: all shears then are affine and preserve span{1,x_0,...,x_n}, which is already contained in V*. Necessity: if some rho_p(d_j)>1, then P_j x_j−x_j=x_(j−1)^rho_p(d_j) lies in V*, a distinct independent reduced monomial not in the affine span. This gives a sharp minimum test without enumerating word histories.

For p=2, every positive power equals x, so all such chains reach the minimum n+2 homogeneous features, n+1 affine features, and n+1 binary bits. A one-stage chain on two native binary symbols forces 2 bits; a two-stage chain on three forces 3 bits; a three-stage chain on four forces 4 bits. These widths are forced because every original bit can alter a later required output. They are not universal definitions of BM-2, BM-3 or BM-4. If the continuation only requested the current x_n, it would require only ceil(log_2 p) bits. The future contract is what forces the increase.

## 4. Closed formula for two Branch stages, for every prime

Write x=x_0,y=x_1,z=x_2; actions X:x←x+1, Y:y←y+x^d, Z:z←z+y^e. Set a=rho_p(d), b=rho_p(e), both positive. Starting with z, subtract original value from P_Z z to get y^b. The lower monomial graph has y-exponent j from b down to zero. For each j, the reachable x-exponents are 0..m_j since X lowers any positive exponent arbitrarily. At j=b only y^b occurs, m_b=0. Every move of Y from j down to k<j transfers exponent a(j−k), reduced after adding the present x power. Consequently
  m_k = max_(j>k) max_(0≤i≤m_j) rho_p(i+a(j−k))
      = max_(j>k) min(p−1,rho_p(a(j−k))+m_j).
The second identity holds because for a positive starting integer s, rho_p(s+i) runs through 1,...,p−1 cyclically; its greatest value on a contiguous i interval is min(p−1,rho_p(s)+m_j). Note that s>0 here, so zero is not a member of this cycle.

This recurrence has an even simpler exact solution:
  m_k=min(p−1,a(b−k)).
Upper bound: every l-step adds at most a l to x exponent before wrap, and reduction never increases this nonnegative total. Each X move lowers it. So at y degree k, x degree is at most min(p−1,a(b−k)). Lower bound by induction descending k: use only a one-step Y from k+1, and the maximum over i≤m_(k+1) is min(p−1,a+m_(k+1)) (since 1≤a≤p−1); the induction yields the claimed cap. Lower exponent values follow by X. This proves equality of the reachable set, not just its count.

The exact feature dimension and a count using a fixed number of integer arithmetic operations (not constant bit complexity) are therefore
  r=1+Σ_(l=0)^b (1+min(p−1,a l)),
  t=min(b,floor((p−1)/a)),
  r=1+(b+1)+a t(t+1)/2+(b−t)(p−1).
Affine count r−1. The maximum over positive integer d,e for fixed p is 2+p(p−1): since m_b=0 and m_k≤p−1 for b≤p−1, this is the upper bound, attained by a=b=p−1. The minimum is 4 (constant and three states), attained iff a=b=1. In ordinary characteristic zero Run 523 gave r_real=1+(e+1)(1+de/2). Here a≤d,b≤e and each cap≤a l, proving r≤r_real. Equality holds exactly if de≤p−1: then d,e<p, no reduced exponent collapse and all caps equal d l. Otherwise, if d or e exceeds p−1, alias reduction strictly lowers the count (positive exponents); if both are at most p−1 but de>p−1, the l=e term is strictly capped. This addresses high-degree field boundaries directly.

Worked quadratic/cubic chain d=2,e=3:
| p | effective (a,b) | caps m_0,...,m_b | homogeneous linear features | affine features | native state symbols | unrestricted binary Seed |
|---:|---|---|---:|---:|---:|---:|
| 2 | (1,1) | 1,0 | 4 | 3 | 3 | 3 bits |
| 3 | (2,1) | 2,0 | 5 | 4 | 3 | 5 bits |
| 5 | (2,3) | 4,4,2,0 | 15 | 14 | 3 | 7 bits |
| 7 | (2,3) | 6,4,2,0 | 17 | 16 | 3 | 9 bits |
| 11 | (2,3) | 6,4,2,0 | 17 | 16 | 3 | 11 bits |

For F_3, basis is z,y,1,x,x². Native update z←z+y³=z+y; Y sends y←y+x²; X sends x²←x²+2x+1. Keeping those five functions yields the exact linear matrices, including the constant. For F_5, x^6=x²; nevertheless x^4 survives by taking successive Y then X operations. Checking only the direct high power would miss that distinction. The graph proof accounts for all words.

## 5. Why the prime-field assumption matters: a real failure boundary

Over F_4=F_2[α]/(α²+α+1), repeat only the unit shift X:x←x+1 and Y:y←y+x³, output y. Characteristic two permits only shifts 0,1 by repetitions of X, not all four field elements. On nonzero F_4, x³=1. States (α,y) and (α+1,y) remain indistinguishable under all words: X swaps these two nonzero x values and Y increments y by 1 for either. The otherwise analogous prime-field theorem's coordinate-recovery step cannot be invoked; the full Vandermonde range of translation amounts is absent. With x=0 or1 the two states are distinguished by an immediate Y; those states are also distinguishable from the ambiguous pair because X can make x=0 for either. Distinct y are observed now. Thus exactly 3×4=12 continuation classes, rather than 16. If all four shifts are added as declared independent actions, any distinct x,x' can be distinguished by shifting one to zero and applying Y, hence all 16 classes return. Both unrestricted widths happen to be 4 bits, but the class-count and exact recovery contract differ. A tied bit width is not evidence of equal capabilities. No theorem for arbitrary extension fields is claimed.

## 6. Independent verification and reproducibility

Program implements the monomial graph, a second native full-state permutation-row rank method, and the three-state cap calculation. It enumerates 970 degree contracts across p=2,3,5,7,11,13,17,19, including aliases, positive degrees beyond characteristic, multiple chain lengths and very large exponents. A second graph with altered exponents verifies aliases. Exact modular arithmetic uses integers in range; binary widths computed by BigInt powers/comparison. For 122 contracts with tractable state grids, it independently constructs state permutations from the native equations, then closes the span of literal word observation rows by modular elimination; it checks that graph monomial value rows lie in that span. It also constructs signatures from that literal row basis and confirms all state points are distinct. This oracle does not use the monomial graph to generate word rows, only for the final comparison. Counts: 1,940 graphs, 2,573,456 edges, 7,653 native rows, 2,957,978 evaluations, 29,249 signature states, 1,818 independent monomial value rows, 930 cap/real formula comparisons and 501,723 exact interval checks. Of 930 two-stage contracts, 729 strictly collapse compared with the characteristic-zero count, exactly as predicted; others tie. There are 970 effective-degree alias checks and 5,824 coordinate recovery membership checks. The extension-field negative case is verified independently by literal partition refinement over all 16 states: class counts 4,8,12 under unit shifts; 4,8,16 under all shifts. The analytic proofs establish the scopes, not the enumerations. Node.js --full outputs 971 newline-delimited records, 1,102,232 ASCII bytes, deterministic twice and saved readback. No external observations, private material, or physical claims.

## Runnable program

```js
// Run 524: exact prime-field reduced monomial closure plus independent native state rank.
const full=process.argv.includes("--full");
const counts={graphContracts:0,graphEdges:0,rankContracts:0,nativeRows:0,nativeStateEvaluations:0,signatureStates:0,monomialEvaluationChecks:0,capContracts:0,capIntervalChecks:0,formulaComparisons:0,realFormulaCollapses:0,effectiveDegreeAliases:0,coordinateRecovery:0};
const rows=[], check=(x,msg)=>{if(!x)throw Error(msg)};
const range=n=>Array.from({length:n},(_,i)=>i);
const rho=(k,p)=>k===0?0:1+(k-1)%(p-1);
const mod=(k,p)=>((k%p)+p)%p;
const key=x=>x.join(",");
function pow(x,d,p){let v=1;while(d){if(d%2)v=v*x%p;x=x*x%p;d=Math.floor(d/2)}return v}
function grid(p,n){let out=[[]];for(let j=0;j<n;j++)out=out.flatMap(v=>range(p).map(i=>[...v,i]));return out}
function graph(p,d){
 const n=d.length+1,start=range(n).map(i=>+(i===n-1)),Q=[start],seen=new Set([key(start)]);let edges=0;
 for(let c=0;c<Q.length;c++){let a=Q[c];for(let j=0;j<n;j++)for(let l=1;l<=a[j];l++){let b=a.slice();b[j]-=l;if(j)b[j-1]=rho(b[j-1]+rho(d[j-1],p)*l,p);edges++;check(b[j]<a[j]&&b.slice(j+1).every((x,i)=>x===a[j+1+i]),"DAG");let k=key(b);if(!seen.has(k)){seen.add(k);Q.push(b)}}}
 check(seen.has(key(range(n).map(()=>0))),"constant");
 for(let j=0;j<n;j++){check(seen.has(key(range(n).map(i=>+(i===j)))),"state coordinate");counts.coordinateRecovery++}
 check((Q.length===n+1)===d.every(x=>rho(x,p)===1),"sharp minimum");
 counts.graphContracts++;counts.graphEdges+=edges;
 return {Q,seen,edges}
}
function ranks(p,d,G){
 const n=d.length+1,X=grid(p,n),N=X.length,ix=new Map(X.map((a,i)=>[key(a),i]));
 const M=range(n).map(j=>X.map(x=>{let y=x.slice();y[j]=mod(y[j]+(j?pow(y[j-1],d[j-1],p):1),p);return ix.get(key(y))}));
 check(M.every(m=>new Set(m).size===N),"native action permutation");
 const inv=range(p).map(i=>i?range(p).find(j=>i*j%p===1):0);
 const B=Array(N).fill(null),Q=[],growth=[];
 function add(v){counts.nativeRows++;counts.nativeStateEvaluations+=N;v=Uint16Array.from(v);
  for(let k=0;k<N;k++)if(v[k]){let a=v[k];if(!B[k]){for(let l=k;l<N;l++)v[l]=v[l]*inv[a]%p;B[k]=v;Q.push(v);return true}
   const b=B[k];for(let l=k;l<N;l++)v[l]=mod(v[l]-a*b[l],p)}
  return false}
 add(X.map(x=>x[n-1]));growth.push(1);
 let c=0;while(c<Q.length){let stop=Q.length;for(;c<stop;c++)for(const m of M)add(m.map(i=>Q[c][i]));if(Q.length!==growth.at(-1))growth.push(Q.length)}
 check(Q.length===G.Q.length,"native rank");
 const signatures=new Set(X.map((_,i)=>Q.map(v=>v[i]).join(",")));
 check(signatures.size===N,"full-state distinction");counts.signatureStates+=N;
 // Evaluate candidate graph basis independently and ensure it lies in literal native row span.
 for(const a of G.Q){let v=X.map(x=>a.reduce((z,e,j)=>z*pow(x[j],e,p)%p,1));let before=Q.length;add(v);check(Q.length===before,"monomial span");counts.monomialEvaluationChecks++}
 counts.rankContracts++;return {rank:Q.length,states:N,growth,signatures:signatures.size}
}
function bits(p,n){let x=BigInt(p)**BigInt(n),b=0;while((1n<<BigInt(b))<x)b++;return b}
function cap(p,d,e,G){
 const a=rho(d,p),b=rho(e,p),m=Array(b+1).fill(-1);m[b]=0;
 for(let k=b-1;k>=0;k--){
  let naive=-1,fast=-1;
  for(let j=k+1;j<=b;j++){
   let r=-1;for(let i=0;i<=m[j];i++){r=Math.max(r,rho(i+a*(j-k),p));counts.capIntervalChecks++}
   const s=Math.min(p-1,rho(a*(j-k),p)+m[j]);check(r===s,"interval cap");naive=Math.max(naive,r);fast=Math.max(fast,s);
  }
  m[k]=fast;check(fast===naive&&m[k]===Math.min(p-1,a*(b-k)),"closed cap")
 }
 let t=Math.min(b,Math.floor((p-1)/a));
 let r=1+(b+1)+a*t*(t+1)/2+(b-t)*(p-1);
 check(r===G.Q.length&&r===1+m.reduce((s,x)=>s+x+1,0),"closed rank");
 for(let j=0;j<p;j++)for(let i=0;i<p;i++)check(G.seen.has(key([i,j,0]))===(j<=b&&i<=m[j]),"exact lower set");
 const nativeReal=1+(e+1)*(1+d*e/2);
 check(r<=nativeReal,"finite rank <= real");
 check((r===nativeReal)===(d*e<=p-1),"strict collapse boundary");
 counts.realFormulaCollapses+=+(r<nativeReal);counts.formulaComparisons++;counts.capContracts++;
 return {effective:[a,b],caps:m,closedRank:r,realRank:nativeReal}
}
function trial(p,d,literal){
 const G=graph(p,d),n=d.length+1,R=literal?ranks(p,d,G):null;
 const c=d.length===2?cap(p,d[0],d[1],G):null;
 const alias=d.map((x,j)=>x+(p-1)*(j+2));
 const H=graph(p,alias);check(H.seen.size===G.seen.size&&G.Q.every(x=>H.seen.has(key(x))),"effective alias");counts.effectiveDegreeAliases++;
 const row={prime:p,degrees:d,dimension:G.Q.length,affine:G.Q.length-1,native:n,bits:bits(p,n),edges:G.edges,rank:R,cap:c};if(full)row.monomials=G.Q;rows.push(row)
}
for(const p of [2,3,5,7,11,13,17,19]){
 for(let d=1;d<p;d++)for(let e=1;e<p;e++)trial(p,[d,e],p<=7);
 for(const [d,e] of [[p,p],[2,p+1],[p+2,3],[2,3],[2*p+1,3*p+2],[1001,137]])trial(p,[d,e],p<=11);
}
for(const p of [2,3,5,7])for(let d=1;d<=p+1;d++)trial(p,[d],true);
for(let n=1;n<=5;n++)trial(2,range(n).map(j=>j+2),true);
for(const p of [3,5,7])for(const d of [[1,1,1],[2,3,2],[p-1,p-1,p-1],[p+1,p+2,p+3],[2,1,2,1]])trial(p,d,p**(d.length+1)<=650);
const example=[2,3,5,7,11].map(p=>rows.find(r=>r.prime===p&&key(r.degrees)==="2,3")).map(({prime,dimension,affine,native,bits,cap})=>({prime,dimension,affine,native,bits,cap}));
// Extension-field boundary: F4 with only repeated unit translations, not all parameter shifts.
function mul4(a,b){let v=0;while(b){if(b&1)v^=a;b>>=1;a<<=1;if(a&4)a^=7}return v}
const X4=grid(4,2),I4=new Map(X4.map((x,i)=>[key(x),i]));
function classes4(allShift){const acts=[...range(allShift?4:2).map(k=>X4.map(([x,y])=>I4.get(key([x^k,y])))),X4.map(([x,y])=>I4.get(key([x,y^mul4(mul4(x,x),x)])))];let C=X4.map(x=>x[1]),growth=[new Set(C).size];while(1){const m=new Map(),D=C.map((c,i)=>{let k=[c,...acts.map(a=>C[a[i]])].join(",");if(!m.has(k))m.set(k,m.size);return m.get(k)});let r=m.size;C=D;if(r===growth.at(-1))break;growth.push(r)}return {classes:new Set(C).size,growth,tag:C}}
const extension={unitShift:classes4(false),allShifts:classes4(true)};check(extension.unitShift.classes===12&&extension.allShifts.classes===16,"extension field counterexample");

const summary={extension,run:524,scope:"prime fields; full-state exact polynomial functions; total triangular actions",counts,records:rows.length,example,sharpMaxThreeStateByPrime:[2,3,5,7,11,13,17,19].map(p=>({p,max:2+p*(p-1)}))};if(full)for(const r of rows)console.log(JSON.stringify(r));console.log(JSON.stringify(summary));
```

## Original compact output

```json
{"extension":{"unitShift":{"classes":12,"growth":[4,8,12],"tag":[0,1,2,3,4,5,6,7,8,9,10,11,8,9,10,11]},"allShifts":{"classes":16,"growth":[4,8,16],"tag":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]}},"run":524,"scope":"prime fields; full-state exact polynomial functions; total triangular actions","counts":{"graphContracts":1940,"graphEdges":2573456,"rankContracts":122,"nativeRows":7653,"nativeStateEvaluations":2957978,"signatureStates":29249,"monomialEvaluationChecks":1818,"capContracts":930,"capIntervalChecks":501723,"formulaComparisons":930,"realFormulaCollapses":729,"effectiveDegreeAliases":970,"coordinateRecovery":5824},"records":970,"example":[{"prime":2,"dimension":4,"affine":3,"native":3,"bits":3,"cap":{"effective":[1,1],"caps":[1,0],"closedRank":4,"realRank":17}},{"prime":3,"dimension":5,"affine":4,"native":3,"bits":5,"cap":{"effective":[2,1],"caps":[2,0],"closedRank":5,"realRank":17}},{"prime":5,"dimension":15,"affine":14,"native":3,"bits":7,"cap":{"effective":[2,3],"caps":[4,4,2,0],"closedRank":15,"realRank":17}},{"prime":7,"dimension":17,"affine":16,"native":3,"bits":9,"cap":{"effective":[2,3],"caps":[6,4,2,0],"closedRank":17,"realRank":17}},{"prime":11,"dimension":17,"affine":16,"native":3,"bits":11,"cap":{"effective":[2,3],"caps":[6,4,2,0],"closedRank":17,"realRank":17}}],"sharpMaxThreeStateByPrime":[{"p":2,"max":4},{"p":3,"max":8},{"p":5,"max":22},{"p":7,"max":44},{"p":11,"max":112},{"p":13,"max":158},{"p":17,"max":274},{"p":19,"max":344}]}
```