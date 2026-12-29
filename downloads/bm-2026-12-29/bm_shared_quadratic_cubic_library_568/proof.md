# Run 568 | Optimal shared quadratic Branch library for pure cubic Trees
December 29, 2026, 04:30 UTC. Exact derived architecture, with explicitly imported standard algebraic existence theorem and constructive fixtures.

## Why and domain
A quadratic Branch can contribute to a cubic Tree. Earlier runs 558–561 considered one target and cancellations inside a quadratic outer operation on mixed-degree Branches. This is a different system-wide obligation: prepare one reusable library of homogeneous quadratic functions q_i(x), retain d independent linear coordinate carriers, and let each target Tree choose bilinear coefficients. For every x∈R^d, each output must be an arbitrary pure homogeneous cubic P(x). Allowed Tree form
P(x)=Σ_{i=1}^m ℓ_i(x)q_i(x), ℓ_i(x)=Σ_{j=1}^d A_{ij}x_j.
A fixed quadratic library, variable coefficients per target. Count m quadratic Branch outputs separately from the d retained linear carriers. No restriction on internal expression size of q_i except homogeneous degree two. No higher degree Tree, cancellation contract, nonlinear coefficient selector, or approximate output. Polynomial equality on all real inputs is the required receiver. BM frozen V1 §§2–6,9,22 and receiver typing; Passport admits a set only if the target coefficient map is solvable; GURF response/ambiguity concerns coefficient fibres, not an additional mathematical law. Pure algebra, no physical claims.

## 1. Exact rank and universal lower bound
Let V be linear homogeneous forms of dimension d, W=span(q_i)⊂Sym²V. Let T: V⊗W→Sym³V be multiplication. In the declared q_i list and coordinate basis, build matrix M using columns coefficient vectors of x_j q_i, rows indexed by degree-three monomials x_a x_b x_c with a≤b≤c. Row count N=binom(d+2,3), by stars and bars; column count dm. For dependent library use actual rank; universal iff rank M=N. A fixed target coefficient row-vector convention p (here column) is admitted iff rank[M p]=rank M; all outer coefficient choices form one affine fibre c0+ker M when feasible. Dimension dm−rank M for listed coefficients. Left annihilator nᵀM=0, nᵀp≠0 certifies impossibility, not failure to find coefficients numerically. For multiple simultaneous target Trees P_1,…,P_t, solve M C=P_coeff; with independent outer coefficient choices, universality unchanged and each column solves its own receiver. Therefore m≥ceil(N/d)=ceil((d+1)(d+2)/6) by rank≤dm. A library with this many but poor choices can still fail.

Classical comparison settles the unconstrained existence question: the Hochster–Laksov theorem on linear multiples of generic forms (degree two here) states that over characteristic zero, general degree-two forms have degree-three products x_j q_i of rank min(dm,N). Original paper M. Hochster and D. Laksov, *The linear syzygies of generic forms*, Communications in Algebra 15 (1987), 227–239, https://doi.org/10.1080/00927872.1987.10487449 . Exact statement also explicitly reproduced as Proposition 2.1 in J. Migliore and R. Miró-Roig, *Ideals of general forms and the ubiquity of the Weak Lefschetz property*, https://citeseerx.ist.psu.edu/document?doi=2788b9d66c895bd8542bb90537c9c44700532eaa&repid=rep1&type=pdf#page=5 . This is an imported theorem, not independently reproved in Run568 and not a BM invention. Given existence of a nonzero maximal minor over characteristic zero, its coefficients are integers in the polynomial library coefficients. A nonzero polynomial over an infinite field cannot vanish on the full integer grid (induct on number of variables, with univariate finite root count). Thus there also exist real and integer coefficient choices realizing full rank. The universal minimum for this unconstrained quadratic library contract is exactly ceil((d+1)(d+2)/6), but the theorem does not tell an arbitrary chosen library will work, or give sparse inexpensive functions. The constructions below independently certify selected dimensions.

## 2. Exact monomial-only minimum; graph derivation
Suppose each q_i is one coordinate quadratic monomial, with nonzero scalar irrelevant. Pure cube x_i³ can only arise from x_i² times x_i, so every square x_i² is required. These squares already produce exactly d² distinct repeated-variable monomials x_i² x_j (including pure cubes). No other repeated-variable requirement remains. For squarefree cubic x_i x_j x_k, at least one of the three distinct mixed pairs x_i x_j, x_i x_k, x_j x_k must be retained. This is necessary because missing all three means its coefficient is zero in every product, and sufficient by choosing the third factor as multiplier. Let E be selected mixed pairs, graph of missing pairs E^c. Every triple has a selected pair iff missing graph triangle-free.

Derive bound directly: in a triangle-free graph, neighbors of endpoints u,v of any edge are disjoint, hence deg(u)+deg(v)≤d. With e missing edges, sum over edges gives Σ deg²≤d e. Cauchy–Schwarz and degree sum 2e give 4e²/d≤Σ deg². Thus e≤d²/4, including e=0. Integer e≤floor(d²/4). Achieve equality with balanced complete bipartite missing graph (no triangle). Retain all squares and all within-part pairs, no cross-part pairs. Every triple has two vertices in one of two parts, giving a retained pair. Therefore
m_mono=d+binom(d,2)−floor(d²/4).
This is Mantel's standard extremal graph theorem (see graph-theory lecture https://lmattos.web.illinois.edu/wp-content/uploads/2023/05/mantel.pdf ); proof above independent. More generally for monomial q subset, rank equals count of degree-three monomials divisible by at least one chosen q; an omitted monomial is direct impossibility witness. If all squares present, rank=d²+#covered squarefree triples. This is not the universal arbitrary quadratic minimum: dense Branches may mix monomials so that the Tree's choice of linear coefficient resolves many cubics.

## 3. Quotient separating repeated and squarefree cubics
With all d coordinate squares retained (not assumed necessary for general dense q), let extra q_s=Σ_{i<j} a_{s,ij} x_i x_j. Removing square terms from extra q loses no span since squares already present. Modulo repeated-variable subspace R=span{x_i²x_j}, degree-three quotient Q has basis of binom(d,3) squarefree triples. Define F_{T,(s,k)} = a_{s,T\{k}} if k∈T, else 0. Then columns of F are images of x_k q_s. Full rank of M equals d²+rank F: repeated subspace is contained in image, so quotient rank adds. All targets admissible iff rank F=binom(d,3). Construct coefficient choices by solve F z=p_squarefree, then subtract/reconcile repeated coefficients using unique x_i²x_j products. This is a direct construction instead of numerically induced formulas. For extra count e need de≥binom(d,3); thus retaining squares can hit general bound if appropriate F full rank, since N=d²+binom(d,3). The generic theorem does not by itself certify a prescribed squares-included library in every dimension. Below give independently certified explicit or integer-minor cases through d=10. d=1 and d=2 trivially squares alone; d=3 squares plus any single nonzero mixed term supplies remaining triple.

## 4. Explicit four-variable optimal library
d=4, N=20, lower bound m≥5. Choose q_i=x_i² for i=1..4 and q_5=Σ_{i<j} x_i x_j. Index squarefree triple by its omitted variable j; quotient matrix F=J−I, since x_k q_5 produces precisely triples containing k. Eigenvalues 3 and −1 (multiplicity 3), determinant −3. Inverse F^{-1}=J/3−I, because J²=4J. Thus m=5 exactly, including 4 linear carriers besides these; monomial min=4+6−4=6. To build x1 x2 x3, omitted index4, choose coefficients L=(x1+x2+x3−2x4)/3, weight a_i=(1,1,1,−2)/3 in L. Then
x1 x2 x3=L q_5−Σ_{i=1}^4 a_i x_i² Σ_{j≠i}x_j.
Expanded q_5L repeated monomials exactly canceled; squarefree coefficients F a=(0,0,0,1) in omitted-index convention. For any p squarefree, use F^{-1}p, then add the requested repeated terms. A concrete pure cubic Tree system from reusable quadratics, not requiring a fourth-degree cancellation trick. All operations over real/rational coefficients.

## 5. Explicit five-variable optimal library, cycle construction
d=5,N=35,m≥7. Use five coordinate squares and two mixed quadratics:
q_6=x1x2+x2x3+x3x4+x4x5+x5x1 (cycle C5),
q_7=x1x3+x1x4+x2x4+x2x5+x3x5 (its complement).
Rows lexicographic triples 123,124,125,134,135,145,234,235,245,345; columns x1q6,…,x5q6,x1q7,…,x5q7. Quotient matrix
1 0 1 0 0 0 1 0 0 0
0 0 0 1 0 1 1 0 0 0
0 1 0 0 1 1 0 0 0 0
1 0 0 0 0 0 0 1 1 0
0 0 1 0 0 1 0 0 0 1
1 0 0 1 0 0 0 0 0 1
0 1 0 1 0 0 0 1 0 0
0 0 0 0 1 0 1 1 0 0
0 1 0 0 0 0 0 0 1 1
0 0 1 0 1 0 0 0 1 0
Exact determinant 48. Reproducible fraction-free Bareiss elimination: pivot row choices (zero-index) 0,2,3,3,6,5,6,7,8; pivot values 1,1,−1,−1,1,−1,2,8,8; final −48, three swaps (sign −1), determinant 48. Fraction-free update (pivot*entry−column*row)/prior pivot, initially prior=1, exact for this matrix. Independent adjugate check F adj(F)=48 I (all entries exact). Therefore F invertible over R; reconstruct each cubic's squarefree coordinates via rational inverse, correct repeated terms. m=7 optimal (five linear carriers separate), monomial minimum 5+10−6=9. This explicit two cyclic forms plus squares was checked algebraically, not extrapolated from d=4 or random ranks.

## 6. Further finite certificates and boundaries
For dimensions 3 through 10, fixed deterministic small integer mixed quadratic coefficients were selected from generated candidate lists, with all coordinate squares. For each, modular elimination over prime 1009 chooses full-row-rank squarefree minor; independently compute its integer determinant with fraction-free elimination, check mod result, and independently form full multiplication matrix and modular rank. A nonzero integer determinant certifies full rank over R. The first candidate happens to succeed for each d in this replay; no statistical or asymptotic inference. For d>10 squares-included explicit construction not established here; the general unconstrained optimum is imported HL as above. Note a square of a linear form is a more restrictive class than an arbitrary quadratic; generic theorem does not guarantee that restricted optimum. Internal arithmetic operation count, storage precision and conditioning differ between monomial and mixed libraries. Fewer quadratic outputs is not evidence of faster evaluation. For fixed library and specified polynomial outputs, coefficient rank is the correct admission criterion; individual target minimum or arbitrary mixed-degree Branch architectures are different tasks. No outside observational data.

## 7. Exact verification
Run this original JS with Node optionally --full. Complete graph-mask enumeration d=1..6, all selected mixed pairs with squares, 33,867 masks, 6,228 full libraries; verify extremal proof and degree inequality. Independent direct divisibility tests for every monomial-quadratic subset d≤4: 1,098 masks. Explicit d=4/5 quotient adjugates; 199 coefficient targets (every monomial plus 72 dense audit targets per dimension), 5,585 complete coefficient equalities and 995 direct evaluations at integer points (scaled by det). Additional finite d3..10 exact integer minor certifications with independent modular full matrix rank. 21,738 assertions in total; records group masks by dimension, 20 raw groups. Modular determinant nonzero rather than observed numeric rank is the certificate. General proofs and cited theorem, not fixture counts, determine the minima.

```js
"use strict";
const full=process.argv.includes("--full"), rows=[], T={monomialMasks:0,completeMonomialMasks:0,allQuadraticMasks:0,explicitLibraries:0,modularCandidates:0,modularCertifiedLibraries:0,coefficientTargets:0,coefficientChecks:0,pointChecks:0,assertions:0};
function ck(c,m){T.assertions++;if(!c)throw Error(m)}
const choose3=n=>n*(n-1)*(n-2)/6, dim3=n=>n*(n+1)*(n+2)/6, lower=n=>Math.ceil(dim3(n)/n);
const pairs=(n,repeat=false)=>Array.from({length:n},(_,i)=>Array.from({length:n-i-(repeat?0:1)},(_,j)=>[i,i+j+(repeat?0:1)])).flat();
const cubics=n=>pairs(n,true).flatMap(([i,j])=>Array.from({length:n-j},(_,k)=>[i,j,j+k]));
const triples=n=>pairs(n).flatMap(([i,j])=>Array.from({length:n-j-1},(_,k)=>[i,j,j+k+1]));
const key=v=>v.join(","), pop=x=>{let c=0;while(x){c+=x&1;x>>>=1}return c};
function sqMat(n,Q){let E=pairs(n),S=triples(n),idx=new Map(E.map((e,i)=>[key(e),i]));return S.map(t=>Q.flatMap(q=>Array.from({length:n},(_,j)=>t.includes(j)?q[idx.get(key(t.filter(x=>x!==j)))]:0)))}
function expand(n,Q){let E=pairs(n),P=pairs(n,true),idx=new Map(P.map((e,i)=>[key(e),i])),out=[];
 for(let j=0;j<n;j++)out.push(P.map(([a,b])=>a===j&&b===j?1:0));
 for(let q of Q){let coeff=P.map(()=>0);for(let i=0;i<E.length;i++)coeff[idx.get(key(E[i]))]=q[i];out.push(coeff)}return out
}
function matrix(n,B){let C=cubics(n),E=pairs(n,true),idx=new Map(C.map((t,i)=>[key(t),i])),A=C.map(()=>Array(B.length*n).fill(0));
 for(let i=0;i<B.length;i++)for(let j=0;j<n;j++)for(let k=0;k<E.length;k++){let t=[...E[k],j].sort((a,b)=>a-b);A[idx.get(key(t))][i*n+j]+=B[i][k]}return A}
function determinant(A){if(!A.length)return 1n;let M=A.map(r=>r.map(BigInt)),prev=1n,sign=1n,N=M.length;
 for(let k=0;k<N-1;k++){let i=M.findIndex((r,j)=>j>=k&&r[k]!==0n);if(i<0)return 0n;if(i!==k){[M[i],M[k]]=[M[k],M[i]];sign=-sign}let p=M[k][k];for(let i=k+1;i<N;i++){for(let j=k+1;j<N;j++){let s=M[i][j]*p-M[i][k]*M[k][j];if(s%prev)throw Error("nonexact Bareiss");M[i][j]=s/prev}M[i][k]=0n}prev=p}return sign*M[N-1][N-1]}
function adjugate(A){let N=A.length;return A.map((_,i)=>A.map((_,j)=>{let B=A.filter((r,k)=>k!==j).map(r=>r.filter((x,k)=>k!==i));return BigInt((i+j)%2?-1:1)*determinant(B)}))}
function modular(A){let p=1009;if(!A.length)return {rank:0,pivots:[],det:1};let M=A.map(r=>r.map(x=>(x%p+p)%p)),r=0,columns=[],delta=1;function pow(x,n){let z=1;for(;n;n>>=1){if(n&1)z=z*x%p;x=x*x%p}return z}
 for(let c=0;c<M[0].length&&r<M.length;c++){let j=M.findIndex((v,i)=>i>=r&&v[c]!==0);if(j<0)continue;if(j!==r){[M[r],M[j]]=[M[j],M[r]];delta=(p-delta)%p}let u=M[r][c];delta=delta*u%p;let v=pow(u,p-2);for(let t=c;t<M[r].length;t++)M[r][t]=M[r][t]*v%p;for(let i=r+1;i<M.length;i++){let f=M[i][c];for(let j=c;j<M[i].length;j++)M[i][j]=(M[i][j]-f*M[r][j]+p*p)%p}columns.push(c);r++}
 return {rank:r,pivots:columns,det:r===M.length?delta:null}}
for(let n=1;n<=6;n++){
 let E=pairs(n),S=triples(n),idx=new Map(E.map((e,i)=>[key(e),i])),sm=S.map(t=>pairs(3).reduce((m,[i,j])=>m|(1<<idx.get(key([t[i],t[j]]))),0)),wanted=n+E.length-Math.floor(n*n/4),best=Infinity,maskRows=[];
 for(let M=0;M<1<<E.length;M++){
   let failures=sm.filter(m=>(M&m)===0).length,e=pop(M);T.monomialMasks++;if(!failures){T.completeMonomialMasks++;best=Math.min(best,n+e);ck(n+e>=wanted,"Mantel bound")}
   let compDegrees=Array(n).fill(0);for(let j=0;j<E.length;j++)if(!(M>>j&1)){for(let i of E[j])compDegrees[i]++}
   if(failures===0){let edges=E.length-e;ck(compDegrees.reduce((s,x)=>s+x*x,0)<=n*edges,"degree inequality")}
   maskRows.push([M,e,failures]);
 }
 ck(best===wanted,"exact monomial minimum");rows.push({kind:"monomialMasks",n,minimum:best,edges:E,maskRows});
 if(n<=4){let P=pairs(n,true),C=cubics(n),D=P.map(e=>C.map(t=>{let u=t.slice();for(let j of e){let k=u.indexOf(j);if(k<0)return false;u.splice(k,1)}return true})),other=[];
  for(let M=0;M<1<<P.length;M++){let hit=C.filter((_,j)=>D.some((r,k)=>(M>>k&1)&&r[j])).length,allSquares=P.every(([a,b],i)=>a!==b||(M>>i&1)),allTriples=S.every(t=>P.some(([a,b],i)=>a!==b&&(M>>i&1)&&t.includes(a)&&t.includes(b))),ok=hit===C.length;ck(ok===(allSquares&&allTriples),"full monomial equivalence");T.allQuadraticMasks++;other.push([M,hit,ok])}
  rows.push({kind:"allQuadraticMasks",n,rows:other})
 }
}
let seed=568;
const rand=k=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%k};
function exactTargets(n,Q){let B=expand(n,Q),A=matrix(n,B),C=cubics(n),S=triples(n),F=sqMat(n,Q),D=determinant(F),Adj=adjugate(F);ck(D!==0n,"squarefree full rank");
 for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++){let v=F[i].reduce((s,x,k)=>s+BigInt(x)*Adj[k][j],0n);ck(v===(i===j?D:0n),"adjugate")}
 let Cidx=new Map(C.map((t,i)=>[key(t),i])),Sidx=S.map(t=>Cidx.get(key(t))),targets=[];
 for(let t=0;t<C.length+72;t++){
   let y=C.map((_,i)=>t<C.length?Number(i===t):rand(13)-6),rhs=Sidx.map(i=>BigInt(y[i])),z=Adj.map(r=>r.reduce((s,x,i)=>s+x*rhs[i],0n)),coeff=Array(n*n).fill(0n).concat(z);
   for(let i=0;i<C.length;i++){let rem=D*BigInt(y[i])-A[i].reduce((s,x,k)=>s+BigInt(x)*coeff[k],0n),u=C[i];if(u[0]===u[1]||u[1]===u[2]){let j=u[0]===u[1]?u[0]:u[1],k=u[0]===u[1]?u[2]:u[0];coeff[j*n+k]+=rem}else ck(rem===0n,"squarefree reconstruction")}
   for(let i=0;i<C.length;i++){ck(A[i].reduce((s,x,k)=>s+BigInt(x)*coeff[k],0n)===D*BigInt(y[i]),"coefficient receiver");T.coefficientChecks++}
   let points=[];
   for(let k=0;k<5;k++){let x=Array.from({length:n},()=>BigInt(rand(7)-3)),quad=B.map(q=>pairs(n,true).reduce((s,[a,b],i)=>s+BigInt(q[i])*x[a]*x[b],0n)),value=quad.reduce((s,q,i)=>s+q*x.reduce((t,v,j)=>t+v*coeff[i*n+j],0n),0n),expected=D*C.reduce((s,[a,b,c],i)=>s+BigInt(y[i])*x[a]*x[b]*x[c],0n);ck(value===expected,"direct value");T.pointChecks++;points.push(x.map(String))}
   T.coefficientTargets++;targets.push({y,numerators:coeff.map(String),D:String(D),points})
 }
 T.explicitLibraries++;ck(B.length===lower(n),"optimal carrier count");rows.push({kind:"exactLibrary",n,Q,B,det:String(D),F,Adj:Adj.map(r=>r.map(String)),targets})
}
exactTargets(4,[pairs(4).map(()=>1)]);
exactTargets(5,[pairs(5).map(([i,j])=>Number(j-i===1||j-i===4)),pairs(5).map(([i,j])=>Number(j-i!==1&&j-i!==4))]);
for(let n=3;n<=10;n++){
 let E=pairs(n),S=triples(n),m=lower(n)-n,attempts=[],win=null;
 for(let t=0;t<128;t++){let Q=Array.from({length:m},()=>E.map(()=>rand(7)-3)),F=sqMat(n,Q),mod=modular(F);T.modularCandidates++;attempts.push({Q,rank:mod.rank});if(mod.rank===S.length){let f=F.map(r=>mod.pivots.map(i=>r[i])),det=determinant(f);ck(det!==0n,"integer minor");ck(Number((det%1009n+1009n)%1009n)===mod.det,"modular minor oracle");let B=expand(n,Q),A=matrix(n,B),rank=modular(A).rank;ck(rank===dim3(n),"full multiplication rank");ck(B.length===lower(n),"dimension bound attained");T.modularCertifiedLibraries++;win={Q,pivots:mod.pivots,minorDet:String(det),minorMod:mod.det,fullRank:rank};break}}
 ck(win!==null,"finite construction not found");rows.push({kind:"modularLibrary",n,m:lower(n),attempts,win})
}
console.log(JSON.stringify({run:568,totals:T,rawRows:rows.length,...(full?{rows}:{})}));
```

## Original compact result
```json
{"run":568,"totals":{"monomialMasks":33867,"completeMonomialMasks":6228,"allQuadraticMasks":1098,"explicitLibraries":2,"modularCandidates":8,"modularCertifiedLibraries":8,"coefficientTargets":199,"coefficientChecks":5585,"pointChecks":995,"assertions":21738},"rawRows":20}
```
