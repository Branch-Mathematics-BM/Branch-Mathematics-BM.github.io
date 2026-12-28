# Run 523 — Polynomial Branch composition and the forced size of an exact linear Tree executor

Date: 2026-12-28 06:00 UTC. Priorities 01A, 02, 03, 04, 05, 06, 07. Additive equation handbook 1.6. Status: analytic theorem and independent exact finite-field replay within stated contracts.

## Why and source lock

A quadratic Branch and a cubic Branch can compose into a higher-degree response, but a degree, state dimension, and number of bits are three different things. The useful engineering question is: if the user insists on a *linear* autonomous executor for nonlinear native Branch updates, which additional equations and coordinates are mathematically forced? Could that executor ever need infinitely many features while ordinary nonlinear execution still needs only one state? Resolve that question from native laws, not a numerical trend.

Source: Frozen BM V1 September 2026 Edition 1.1, canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636; https://branch-mathematics-bm.github.io/downloads/bm-2026-10-23/Branch_Mathematics_V1_Canonical_Foundation.md §§3–6,9,13–17,22; Run 509 matrix row closure and Run 510 polynomial/smooth descent. The Tree uses exact declared native interactions; a Root or Seed used by a linear receiver must preserve required continuations and not silently switch the executor's type. Standard comparison: observable pullback and invariant function spaces are the classical Koopman construction, e.g. Brunton, Brunton, Proctor and Kutz, *Koopman invariant subspaces and finite linear representations of nonlinear dynamical systems for control* (2016), https://arxiv.org/abs/1510.03007. We derive an explicit minimal contract and closed count for the triangular family below; no historical novelty claim for Koopman theory, polynomial composition, Vandermonde interpolation or weighted monomial spaces. PM's independent admission/authority requirements are not automatically established by a polynomial factorization. GURF's completion fibre distinguishes what a receiver can recover; SHGD introduces no additional algebraic law here.

## 1. Native polynomial operations and receiver closure

Let x∈R^m, all real states admissible. Each declared action a is a total polynomial map f_a:R^m→R^m. There are finitely many action labels, all known and permitted at every state, and any finite word is admissible. A word w=(a1,...,ak) executes f_w=f_ak∘...∘f_a1, including identity for the empty word. Output T is a scalar polynomial, or a finite vector of polynomial components T_j. Native composition is substitution, not componentwise multiplication. Define a linear pullback on polynomial functions P_a g=g∘f_a. It is linear because substitution commutes with addition and scalar multiplication, even if f_a is not linear. It also preserves products, P_a(gh)=(P_a g)(P_a h). Chronologically prepending a to w corresponds to P_a(T_j∘f_w).

V_0=span{T_j}, V_{k+1}=V_k+Σ_a P_a V_k. Induction shows V_k is exactly the span of word outputs of length≤k. Their union V*=span{T_j∘f_w: all j,w} is the least common invariant linear space containing the observations. If successive dimensions agree once, the spaces agree and the iteration has closed for every future action. Otherwise the space may grow without bound. Truncating high-degree terms changes this exact contract unless those terms independently cancel under the actual declared domain.

A homogeneous linear lift of size r is a vector of functions R=(g_1,...,g_r), not necessarily polynomial for the lower bound, and fixed A_a,C such that R(f_a(x))=A_a R(x), T(x)=C R(x) for every x. Then T(f_w(x))=C A_ak...A_a1 R(x); every observable word component belongs to span{g_i}. Necessarily dim V*≤r. Conversely if dim V*=r is finite, choose a polynomial basis g_i of V*, express each P_a g_i uniquely in that basis as the i-th row of A_a, express the T_j in C, and the equations hold identically. Thus the *minimum homogeneous linear feature count* is exactly dim V*, and existence is equivalent to finite dimension. Each polynomial basis has finite degree, so finite dimension implies a uniform finite degree bound for all word outputs. Conversely polynomials in fixed finite variables with any bounded total degree form a finite-dimensional space (monomial basis), proving equivalence. The lower bound applies even if the competing linear features are arbitrary functions. No claim about arbitrary nonlinear decoders or state-dependent linear matrices.

For affine updates and affine output readout allow a free constant 1, i.e. augment R by 1. The minimal number of nonconstant stored coordinates is dim span(V*,1)−1. Necessity follows by the same span argument including 1, sufficiency by taking a basis beginning with 1 (which is invariant, P_a1=1). If 1∈V* this is r−1; otherwise r. Counting a homogeneous constant as an independent information-bearing coordinate would be misleading. Matrix update counts are not memory-bit counts.

Example of rigorous nonexistence: f(x)=x² and T(x)=x on R. Iterates x^(2^k) have distinct degrees, hence are linearly independent for *all* k by uniqueness of polynomial coefficients on R. V* is infinite, no finite linear lift of any feature type with fixed linear updates/readout exists. One native real coordinate with the nonlinear update x←x² exactly solves the problem. On F_2, x²=x as a function, so this infinite-dimensional conclusion must not be copied to a finite field or a restricted state set. Likewise an invariant restricted set can identify different polynomials.

## 2. Weight-safe closed polynomial spaces

Assign positive integer weights w_i to coordinate variables (mathematical degree weights, not physical units unless separately declared). For a multi-index α∈N^m, x^α=∏ x_i^α_i and weight w·α. For a nonzero polynomial g define deg_w(g)=max weight among its nonzero terms; zero has degree −∞. P_D=span{x^α:w·α≤D}. Its dimension is the finite count of these multi-indices, since distinct monomials are independent on the whole real domain. If deg_w(f_{a,i})≤w_i for every coordinate and every action, each substituted monomial has weight≤Σ α_i w_i by product expansion. Consequently P_a P_D⊆P_D. If all output components have weight≤D, the true V* lies inside P_D; exact iterative coefficient rank finds the least subspace, which need not equal the full monomial space. A degree weight is not arbitrary once a particular sufficient bound is chosen, but positive weight feasibility is not necessary for finite closure.

For polynomial differential equations dx_i/dt=F_i(x) on an interval of existence, the observable derivative is Lg=Σ F_i ∂_i g by the chain rule. If deg_w(F_i)≤w_i, each nonzero term of L x^α has weight at most w·α; hence L preserves P_D. For a basis g of an invariant finite-dimensional space, Lg=A g, so along native solutions g(x(t))=exp(tA)g(x(0)) while the solution exists. This is exact on that interval and does not authorize indefinite continuation beyond native blowup or loss of domain. Weight feasibility is just a sufficient closure test; one can calculate the true Lie-derivative span for a declared set of vector fields instead.

Nonnecessity even for all native coordinates: let H(x,y)=(x,y+x²) and S(u,v)=(v,u). The polynomial map F=H^(-1)∘S∘H is F(x,y)=(y+x², x−(y+x²)²). Because H has polynomial inverse and S²=id, F²=id. For arbitrary fixed output g, V* is contained in span{g,g∘F}, or for both state coordinates in a span of at most four. But the x² term in F_1 forces 2w_x≤w_x, impossible for positive w_x. Thus rejecting all systems without a feasible weight vector would reject an exact finite linear executor.

## 3. General triangular chain — exact, not just an upper bound

Let n≥1, state x_0,...,x_n, positive integer exponents d_1,...,d_n. Distinct actions are
  A_0: x_0←x_0+1;
  A_j: x_j←x_j+x_(j−1)^(d_j), j=1,...,n,
with every other coordinate unchanged, and observation T=x_n. All words allowed; neither the upstream nor downstream action is silently omitted. Set w_0=1, w_j=d_j w_(j−1), W=w_n. Let
  U=span{x_n} ⊕ span{x_0^α0...x_(n−1)^α(n−1): Σ_(i=0)^(n−1) w_i α_i≤W}.
U is invariant: upstream actions preserve the weighted cap and do not introduce x_n; the last action changes x_n by x_(n−1)^(d_n), an allowed monomial. Thus V*⊆U.

For the reverse inclusion, x_n∈V*; subtracting its original value from P_(A_n)x_n gives x_(n−1)^(d_n)∈V*. Suppose a monomial M times x_j^b belongs to V*, where M depends only on later coordinates x_(j+1),...,x_(n−1). Repeating A_j k times for k=0,...,b gives M(x_j+k x_(j−1)^(d_j))^b, in V* by invariance. Its coefficients as a polynomial of k are binomial(b,l) M x_j^(b−l) x_(j−1)^(d_j l); the evaluation matrix in k is Vandermonde, invertible because k are distinct. In characteristic zero each binomial factor is nonzero, so all those monomials lie in V*. Choose each intended exponent α_j in turn, descending j=n−1,...,1, keeping exactly α_j and passing the remaining capacity to x_(j−1) as exponent d_j(b−α_j). The available exponent at stage j is (W−Σ_(i>j) w_i α_i)/w_j, an integer since w_i are multiples of w_j, and α_j≤that count by the target weight inequality. At j=0, repeat the translation A_0 and extract each x_0^α0 with α0 at most the residual exponent by the same interpolation. This produces *every* monomial of the weighted lower set, including 1. Therefore V*=U. The argument also applies over F_q if char(F_q)>W, so Vandermonde points and all binomial factors remain invertible, and degrees<q ensure polynomial functions are distinguished; do not assume it for smaller characteristic.

The exact homogeneous linear feature count is
  r=1+# {α∈N^n: Σ_(i=0)^(n−1) w_i α_i≤W}.
For computational use, define L_0(D)=1 for D≥0 and L_0(D)=0 for D<0, L_j(D)=Σ_(k=0)^floor(D/w_(j−1)) L_(j−1)(D−kw_(j−1)) for D≥0, with L_j(D)=0 when D<0. Then r=1+L_n(W). This recurrence counts by the last exponent and can be evaluated with integer arithmetic. The affine count is r−1 because 1 is in V*.

For n=2, x=x_0,y=x_1,z=x_2, d=d_1,e=d_2:
  r=1+Σ_(j=0)^e (d(e−j)+1)=1+(e+1)(1+de/2).
d=2,e=3 gives 17 homogeneous features: z and 16 monomials x^i y^j with i+2j≤6 (counts 7+5+3+1); 16 affine stored features, vs three native variables. For d=(2,3,2), W=12, weights (1,2,6,12), count 1+49+16+1=67 (66 affine features, four native real variables).

The actual matrix construction for the three-variable case is especially easy. Write g_ij=x^i y^j. Under A_0,
  g_ij' = Σ_(k=0)^i binomial(i,k) g_kj.
Under A_1,
  g_ij' = Σ_(l=0)^j binomial(j,l) g_(i+d l,j−l).
Under A_2, all g_ij are unchanged and z'=z+g_(0,e). Under A_0 and A_1, z'=z. The displayed matrix entries are forced by the binomial expansion of the native laws; only terms inside the specified weighted set occur. There is no need for high-degree terms outside that set.

Worked example x=2,y=1,z=0,d=2,e=3. Executing A_0,A_1,A_2 gives x=3, y=10, z=1000. Executing A_2 first gives z=1; subsequent A_0,A_1 leave z=1. The same operations in another order need not give the same Tree. The lift equations reproduce 1000 or 1 according to the declared sequence and never conflate the two. A cubic action changes z by y³; its upstream quadratic dependency yields degree six in x before possible cancellation. This supplements the independently derived quadratic-Branches→cubic-Tree cancellation in Run 510, not a rule that degrees always multiply in sums.

## 4. What is actually forced — linear features versus native state versus bits

Since V* contains x_0,...,x_n, all these coordinate functions are finite linear combinations of future word outputs. Therefore equality of every required word output forces equality of the full native state; the coarsest continuation relation is identity for this family, even though the current output observes only x_n. This does NOT force r arbitrary nonlinear state coordinates. Keeping the n+1 native coordinates with the declared nonlinear updates is already sufficient. If all encoders, updates and readouts are smooth on open state/receipt domains, the n+1 coordinates are jointly a smooth decoder of the receipt, built as a finite linear combination of smooth future readouts. Differentiating this identity gives rank at least n+1, so the native smooth dimension is sharp. Without regularity no Euclidean coordinate lower bound is asserted for arbitrary set encodings. No advantage over directly storing x is asserted; the extra cost buys the specifically linear executor.

On F_q with characteristic>W, continuation class count is exactly q^(n+1); minimal unrestricted fixed-length binary Seed width is ceil(log2(q^(n+1))). For d=2,e=3,q=101, this is 20 bits, not 17 features or 16 bits. For d=(2,3,2),q=101, it is 27 bits, not 67 features. Such unrestricted codes do not imply linear update matrices on those bits or efficient decoding. Linear feature count depends on contract and representation class; code width depends on distinguishable states; physical units and geometric dimension are distinct again. State-dependent admission, partial updates, unknown exponents, noise, numerical rounding and finite resource budgets require their own analyses. Real arithmetic claims are symbolic, not floating-point exactness guarantees.

## 5. Verification design and evidence

Replay uses no external datasets and two independent exact rank oracles over primes 101 and 103. For 49 degree tuples and each prime, it builds the weighted lower-set basis, then uses generic sparse polynomial multiplication/substitution to obtain the action matrices. It performs modular row closure from the last-coordinate observation. Separately it evaluates chronological native words A_0^k0,...,A_(n−1)^k(n−1),A_n on an interpolation grid consisting of the lower-set exponent tuples with last state coordinate 0, plus one node with last coordinate 1 and all others 0. It finds rank directly on these native word values; no substitution matrices or pre-derived coefficient rows are used in this second computation. The lower-set grid is nonsingular for this monomial space: use the multivariate falling-factorial basis indexed by the same lower set, ordered compatibly with componentwise order. Evaluation is triangular with diagonal products of factorials, nonzero because prime>W. The extra probe makes x_n independent. Thus the value rank checks the asserted exact dimension in its finite field; the analytic interpolation proof, not extrapolation from ranks, establishes the real theorem.

All 98 contracts gave claimed rank in both methods, with 8,228 coefficient-action and 8,228 rank-expansion checks; 7,416 native word rows and 336,414 native evaluations. Every one of 623,808 literal coordinate comparisons along additional native paths agreed with its lifted update. There were 8,228 exact derivative closure checks and 20,810 full finite-field involution point checks. Squaring obstruction has 41 finite symbolic support prefixes through horizon 40; the general proof is by distinct degrees, not by these finite samples. d=(2,3) over F_101 has rank progression 1,2,3,5,9,16,17; d=(2,3,2) gives 1,2,3,5,9,18,34,67. Original compact and two full outputs re-executed exactly; full 140 newline-delimited records, 54,723 ASCII bytes. Node.js, no dependencies; append --full for all degree records, basis and squaring exponent supports. The source theorem and replay are public-safe; no private original reports, data, or conversations are required.

## Runnable program

```js
// Run 523: independent polynomial coefficient and native evaluation closure.
// Node.js, no dependencies. --full emits all finite contract records.
const full=process.argv.includes("--full"), rows=[];
const counts={contracts:0,coefficientActions:0,coefficientRanks:0,nativeWordRows:0,nativeEvaluations:0,executionComparisons:0,derivativeChecks:0,involutionChecks:0,squaringRanks:0};
const check=(b,m)=>{if(!b)throw Error(m)};
const range=n=>Array.from({length:n},(_,i)=>i);
const key=a=>a.join(",");
const inverse=(x,p)=>{let a=x,b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}check(a===1,"inverse");return ((u%p)+p)%p};
const mod=(x,p)=>((x%p)+p)%p;
function pow(x,n,p){let z=1;for(let j=0;j<n;j++)z=z*x%p;return z}
function ranker(n,p){const B=Array(n).fill(null);let rank=0;return {add(x){x=x.map(a=>mod(a,p));for(let i=0;i<n;i++){if(!x[i])continue;if(!B[i]){let d=inverse(x[i],p);for(let j=i;j<n;j++)x[j]=x[j]*d%p;B[i]=x;rank++;return x}let a=x[i];for(let j=i;j<n;j++)x[j]=mod(x[j]-a*B[i][j],p)}return null},get rank(){return rank}}}
function addTerm(m,a,c,p){let k=key(a),v=mod((m.get(k)||0)+c,p);if(v)m.set(k,v);else m.delete(k)}
function mul(A,B,p){const C=new Map();for(const [a,c] of A)for(const[b,d]of B){let x=a.split(",").map(Number),y=b.split(",").map(Number);addTerm(C,x.map((z,i)=>z+y[i]),c*d,p)}return C}
function productPower(A,n,dim,p){let R=new Map([[key(Array(dim).fill(0)),1]]);for(let i=0;i<n;i++)R=mul(R,A,p);return R}
function weights(d){let w=[1];for(const x of d)w.push(w.at(-1)*x);return w}
function exponents(w,W){let out=[];function rec(a,r){if(a.length===w.length){out.push(a);return}for(let k=0;k*w[a.length]<=r;k++)rec([...a,k],r-k*w[a.length])}rec([],W);return out}
function grid(max){let out=[];function rec(a){if(a.length===max.length){out.push(a);return}for(let i=0;i<=max[a.length];i++)rec([...a,i])}rec([]);return out}
function native(x,a,k,d,p){let y=x.slice();y[a]=mod(y[a]+k*(a===0?1:pow(y[a-1],d[a-1],p)),p);return y}
function evalMono(a,x,p){let z=1;for(let i=0;i<a.length;i++)z=z*pow(x[i],a[i],p)%p;return z}
function trial(d,p){
 const n=d.length,w=weights(d),W=w[n],dim=n+1;check(p>W,"characteristic");
 const lower=exponents(w.slice(0,n),W).map(a=>[...a,0]),z=[...Array(n).fill(0),1],basis=[...lower,z],N=basis.length,ix=new Map(basis.map((a,i)=>[key(a),i]));
 // Native shears composed by generic polynomial multiplication, not the rank formula.
 const unit=i=>range(dim).map(j=>+(i===j)),zero=Array(dim).fill(0);
 const ops=range(dim).map(a=>basis.map(alpha=>{
  let C=new Map([[key(zero),1]]);
  for(let j=0;j<dim;j++){
   let F=new Map([[key(unit(j)),1]]);
   if(j===a){let v=zero.slice();if(a>0)v[a-1]=d[a-1];addTerm(F,v,1,p)}
   C=mul(C,productPower(F,alpha[j],dim,p),p);
  }
  let out=Array(N).fill(0);for(const[k,v]of C){check(ix.has(k),"weight bound");out[ix.get(k)]=v}counts.coefficientActions++;return out
 }));
 const apply=(v,a)=>{let t=Array(N).fill(0);for(let i=0;i<N;i++)if(v[i])for(let j=0;j<N;j++)t[j]=mod(t[j]+v[i]*ops[a][i][j],p);return t};
 const R=ranker(N,p),start=Array(N).fill(0);start[N-1]=1;let q=[R.add(start)],growth=[1],cursor=0;
 while(cursor<q.length){let stop=q.length;for(;cursor<stop;cursor++){for(let a=0;a<dim;a++){const v=R.add(apply(q[cursor],a));counts.coefficientRanks++;if(v)q.push(v)}}if(q.length!==growth.at(-1))growth.push(q.length)}
 check(R.rank===N,"coefficient closure");
 // Independent native word observations on a lower-set interpolation grid.
 // No polynomial substitution, no lift matrices in this path.
 const nodes=[...lower,z],S=ranker(N,p);S.add(nodes.map(x=>x[n]));
 let nativeRows=1;
 for(const ks of grid(w.slice(0,n).map(x=>W/x))){
  const vals=nodes.map(x=>{let y=x;for(let a=0;a<n;a++)y=native(y,a,ks[a],d,p);y=native(y,n,1,d,p);return y[n]});
  S.add(vals);nativeRows++;counts.nativeEvaluations+=nodes.length;
 }
 counts.nativeWordRows+=nativeRows;check(S.rank===N,"native sample rank");
 // All target monomials' shear derivatives stay inside the certified span.
 for(let a=0;a<dim;a++)for(const alpha of basis){let b=alpha.slice();if(b[a]){b[a]--;if(a>0)b[a-1]+=d[a-1];check(ix.has(key(b)),"Lie derivative closure")}counts.derivativeChecks++}
 // Independent longer native path; every lift coordinate is compared at every step.
 let sample=0;for(let seed=0;seed<12;seed++){let x=range(dim).map(i=>mod((seed+1)*(i+3)-9,p)),v=basis.map(a=>evalMono(a,x,p));for(let t=0;t<24;t++){let a=(seed*7+t*t+3*t)%dim;x=native(x,a,1,d,p);let next=ops[a].map(row=>row.reduce((s,c,j)=>mod(s+c*v[j],p),0));let actual=basis.map(a=>evalMono(a,x,p));check(next.every((z,j)=>z===actual[j]),"literal path");v=next;sample+=N}}
 counts.executionComparisons+=sample;counts.contracts++;
 const row={degrees:d,prime:p,weights:w,dimension:N,affineCoordinates:N-1,nativeCoordinates:dim,minBits:Math.ceil(dim*Math.log2(p)),coefficientRank:R.rank,rankGrowth:growth,nativeRank:S.rank,nativeRows,executionComparisons:sample};
 if(full)row.basis=basis;rows.push(row);
}
const ds=[];for(let d=1;d<=5;d++)ds.push([d]);for(let d=1;d<=4;d++)for(let e=1;e<=4;e++)ds.push([d,e]);
for(let d=1;d<=3;d++)for(let e=1;e<=3;e++)for(let f=1;f<=3;f++)if(d*e*f<=12)ds.push([d,e,f]);
ds.push([1,1,1,1],[2,1,2,1],[1,2,1,2],[2,2,2,1],[1,1,1,1,1]);
for(const p of [101,103])for(const d of ds)trial(d,p);
// Conjugated involution: no coordinatewise positive weighted degree bound,
// yet all output-polynomial orbits have at most two independent functions each.
let involution=[];
for(const p of [101,103]){const F=([x,y])=>{let u=mod(y+x*x,p);return[u,mod(x-u*u,p)]};for(const x of range(p))for(const y of range(p)){let r=F(F([x,y]));check(r[0]===x&&r[1]===y,"involution");counts.involutionChecks++}involution.push({prime:p,points:p*p})}
// Infinite real-degree obstruction: exact monomial supports through horizons.
// Distinct exponents are a symbolic certificate, not proof by finite sampling.
let squaring=[];for(let k=0;k<=40;k++){let powers=range(k+1).map(j=>(1n<<BigInt(j)).toString());check(new Set(powers).size===k+1,"support");counts.squaringRanks++;squaring.push({horizon:k,degree:powers.at(-1),independent:k+1,...(full?{powers}:{})})}
const example=rows.find(r=>r.prime===101&&key(r.degrees)==="2,3"),nested=rows.find(r=>r.prime===101&&key(r.degrees)==="2,3,2");
const summary={run:523,scope:"exact triangular polynomial continuation, two finite-field rank oracles, full-real proofs separate",counts,example:{...example,basis:undefined},nested:{...nested,basis:undefined},involution,squaringFinal:squaring.at(-1).degree};
if(full)for(const row of [...rows,...squaring])console.log(JSON.stringify(row));
console.log(JSON.stringify(summary));

```

## Original compact output

```json
{"run":523,"scope":"exact triangular polynomial continuation, two finite-field rank oracles, full-real proofs separate","counts":{"contracts":98,"coefficientActions":8228,"coefficientRanks":8228,"nativeWordRows":7416,"nativeEvaluations":336414,"executionComparisons":623808,"derivativeChecks":8228,"involutionChecks":20810,"squaringRanks":41},"example":{"degrees":[2,3],"prime":101,"weights":[1,2,6],"dimension":17,"affineCoordinates":16,"nativeCoordinates":3,"minBits":20,"coefficientRank":17,"rankGrowth":[1,2,3,5,9,16,17],"nativeRank":17,"nativeRows":29,"executionComparisons":4896},"nested":{"degrees":[2,3,2],"prime":101,"weights":[1,2,6,12],"dimension":67,"affineCoordinates":66,"nativeCoordinates":4,"minBits":27,"coefficientRank":67,"rankGrowth":[1,2,3,5,9,18,34,67],"nativeRank":67,"nativeRows":274,"executionComparisons":19296},"involution":[{"prime":101,"points":10201},{"prime":103,"points":10609}],"squaringFinal":"1099511627776"}
```
