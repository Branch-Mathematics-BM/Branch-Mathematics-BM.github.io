# Run 579 — Minimum shared squared-linear quadratic Branch libraries for quartic Trees
2026-12-29. Staged, proved for dimensions 1–9; general dimension upper/lower bounds. Finite integer certificates, not numerical pattern inference.

## Motivation and contract
The owner asks how the architecture itself forces equations, which quadratic Branches can make higher-degree Trees, and what adding dimensions costs. Run 569 restricted reusable quadratic Branches to squares of linear forms while constructing cubic outputs with independent linear carriers. Run 575 studied arbitrary reusable quadratic libraries with quadratic outer interactions and proved a four-dimensional obstruction. Here combine those restrictions in a distinct quartic contract. BM V1 https://branch-mathematics-bm.github.io/branch-mathematics.html (§§2–6,9,22) supplies structural interface; additive polynomial construction results are not universal requirements. No physical interpretation.

Let H_d denote homogeneous degree-d real forms in n variables, N=dim H₂=binom(n+1,2), D=dim H₄=binom(n+3,4). Choose once m real linear vectors v_i and fix B_i(x)=(v_i·x)^2. Each requested quartic P may have its own arbitrary signed outer symmetric matrix A with T_P(x)=B(x)ᵀ A B(x). Aim for all P∈H₄, not one polynomial whose library can change, not a positive semidefinite outer form or nonnegative coefficients, and not an approximate evaluation contract. B_i nonnegative pointwise does not make T_P nonnegative because signs in A are unrestricted.

## 1. Necessary and sufficient exact coefficient equation
For degree-4 multi-indices α and i≤j let M_{α,(i,j)}=[x^α](v_i·x)^2(v_j·x)^2. The exact coefficient follows distributivity:
M_{α,(i,j)}=Σ_{β+γ=α, |β|=|γ|=2} (2!/β!)(2!/γ!) v_i^β v_j^γ.
Then T_P=P iff M c=p, where p is coefficient vector and c_ii=A_ii, c_ij=2A_ij. Thus universal iff rank_R M=D. When square vectors are integer, M is integer. Full row rank forces m(m+1)/2≥D, or m≥ceil((sqrt(1+8D)−1)/2), and is sufficient when certified. No dimension counting alone proves full rank. General signed arbitrary quadratics upper bound is N, and the squared-linear restriction also has an N-element basis {x_i²,(x_i+x_j)²: i<j}; use ordinary polarization for offdiagonals. For n=1 the exact answer is 1; n=2, D=5 and m≥3, the three squares x²,y²,(x+y)² generate H₂ and hence H₄, exactly 3.

## 2. Explicit rational construction with N−1 squared-linear Branches, n≥3
Take S=diag(1,...,1,−1) and W={xᵀ A x: tr(SA)=0}. A squared linear Branch v has A=vvᵀ, hence is in W iff vᵀSv=0. Define v_i^±=e_i±e_n for i<n, v_{ij}=3e_i+4e_j+5e_n for 1≤i<j<n. They are all isotropic for S since 1−1=0 and 9+16−25=0. There are 2(n−1)+binom(n−1,2)=N−1.
From (x_i+x_n)^2 and (x_i−x_n)^2 obtain D_i=x_i²+x_n² as half sum, and C_in=x_i x_n as quarter difference.
Then B_{ij}=9D_i+16D_j+24 C_ij+30 C_in+40 C_jn, so solve C_ij=(B_{ij}−9D_i−16D_j−30C_in−40C_jn)/24.
The D_i are independent diagonals satisfying trace constraint; every C_ij independent offdiagonal. Together these N−1 forms span W exactly. No optimization or sampled fit required.

Why W products span H₄: every mixed even monomial x_i²x_j²=(C_ij)^2, every four-distinct monomial equals a pair of C's, and odd pair x_i x_j x_k² for k distinct from i,j equals C_ik C_jk. In the remaining odd-pair sector, diagonal projection onto i,j is surjective because an outside coordinate with S diagonal nonzero solves the constraint. This supplies the remaining x_i³x_j, x_ix_j³ after subtracting already obtainable terms. Finally for each i choose two different other indices j,k; with s_l=±1 the diagonals D=s_j x_i²−s_i x_j² and E=s_k x_i²−s_i x_k² are in W. Their product has pure fourth-power term s_j s_k x_i⁴ and only known mixed even terms. These derive all monomials of H₄. Thus all n≥3 have upper bound N−1 using squares of integer linear forms even though not every rank-one quadratic belongs to W.

Worked example n=3, library (x−z)^2,(x+z)^2,(y−z)^2,(y+z)^2,(3x+4y+5z)^2. Use the formulas above to obtain D_x=x²+z²,D_y=y²+z²,C_xy,C_xz,C_yz. Then z⁴=D_xD_y−C_xy²−C_xz²−C_yz², and x⁴=D_x²−2C_xz²−z⁴. Each object on right is a product of linear combinations of the SAME five published Branches. Thus every term is an allowed quadratic outer interaction. For n=3 counting forces at least 5 so exact 5. For n=4, previous Run575 established arbitrary eight-quadratic libraries are never universal: generic two-normal pencil has rank 34 <35, and every full-size minor vanishes for every library by density/continuity. The proof is independent of squared-linear restriction, so min≥9; nine cone squares achieve it. This yields the same exact 9 for both restrictions.

## 3. Higher-dimensional exact-minimum certificates
The count lower bound alone did not decide n≥5. Construct a concrete set of integer v_i at the lower-count m, and certify a D×D submatrix of M has determinant nonzero modulo a prime. Then its integer determinant is not zero, so it is invertible over Q and R; exactly every quartic is represented. The seed was used to construct a candidate, but rigor is the independently checkable determinant, not a statistical pattern or probability of success. Use primes p=1000003, p'=1000033 (trial division). The program emits all v vectors, row/column selection and residues; row order is pivotRows and columns pivotCols; actual signed determinant of selected minor is shown. Rows indexed by monomials in lexicographic ascending exponent recursion (first exponent 0..4, etc.; last gets remaining degree); columns pairs (i,j) increasing, i≤j, 0-based. Determinants mod p and p' both nonzero.

| n | exact min m | D | det mod 1000003 | det mod 1000033 |
|---:|---:|---:|---:|---:|
|2|3|5|4|4|
|3|5|15|904051|718715|
|4|9|35|824803|351689|
|5|12|70|20622|524181|
|6|16|126|554777|583664|
|7|20|210|945414|837393|
|8|26|330|699856|903595|
|9|31|495|69380|471748|

For n=5 explicit candidate v vectors (ordered rows):
```json
[[3,5,3,4,0],[-5,-3,-4,1,-1],[-3,-1,-4,-2,-5],[-5,-5,1,0,2],[-5,3,-3,0,-1],[1,1,4,3,0],[1,-4,-4,-4,-2],[-4,-1,1,-4,2],[-5,0,4,0,1],[-1,-2,-2,-4,-5],[3,1,-3,2,-1],[2,5,0,5,-3]]
```
It has 78 pair columns and rank 70; n=6 has 136 columns and rank126; n=7 exactly 210 columns and rank210; n=8 has351 and rank330; n=9 has496 and rank495. Each n=5..9 meets the information-independent dimension lower bound, therefore these are exact minimum reusable Branch counts both for unrestricted quadratic Branches and for squared-linear Branches. With n=7 the outer coefficients are unique; for n=5,6,8,9 kernels are 8,10,21,1 dimensional respectively. At n=3 the 15×15 map is invertible as well; n=4 has 45 columns and kernel dimension10. This is about distinct coefficients in a fixed reusable library, not unique polynomials if different libraries chosen. No exact formula at n≥10 follows from the finite witnesses. For n≥10 lower is count and upper N−1 proven; the possibility of smaller than N−1 or additional defects remains open. In any verified dimension, the nonzero minor is a polynomial in v entries, so a nonempty Zariski-open (hence Euclidean open dense) subset of the vector configurations at that m also has full rank. This is a generality statement at the verified n only, not a guarantee that arbitrary chosen v succeeds.

## 4. Explicit invalid library, implementation and comparison
For n=4 remove the last v_{23}=(0,3,4,5) from the nine cone construction. No remaining Branch contains x₂x₃, so no product can have x₂³x₃ or x₂x₃³ (the degree-two factors would require that absent monomial). Rank ≤33; modular rank 33 proves exact, sharper for this specific failing library than the overall eight-Branch ceiling34. Cannot admit every quartic, even if all eight squares are distinct.
Implementation: build M with exact integer convolution, choose independent pivot columns, solve selected square matrix for given p; set unselected coefficients zero, expand c to A with halves on offdiagonal. Exact rational coefficient solution exists for rational p, but numeric conditioning and bit complexity are separate. To find all solutions add kernel M. Do not claim a speed advantage or nonnegative physical response; if outer A is PSD the admission contract changes.

External comparator: Alzati/Russo, "On the k-normality of projected algebraic varieties" (2002), definition of k-normality via surjective symmetric-power restriction and Proposition 3.6, Remark 3.7 (Veronese surface projection to P4); primary PDF https://www.kurims.kyoto-u.ac.jp/EMIS/journals/em/docs/boletim/vol331/v33-1-a2-2002.pdf and https://air.unimi.it/handle/2434/6547. These provide the established projective-geometric analogue, with assumptions on embeddings and projections; the present exact squared-linear integer library certificates are stated as independently derived constructions, not priority or novelty over literature. The count floor and surjectivity are ordinary algebra. No comparison to optimized implementation, no data or physical holdout. 

## Verification
Original standalone program below. Generates candidates with deterministic LCG, verifies both primes by trial division, builds product coefficients via two independent versions (quadratic convolution and ordered four-index expansion), compares every coefficient, checks four integer point evaluations per fixture. Two independent modular prime runs and fixed-minor determinant signed by row permutation. Small n=2..4 full-rank witnesses also have exact BigInt Bareiss determinants; every fraction-free division checked. All number-based integer intermediate operations are exact here: modular products <(1000033)^2<2^53, input absolute values ≤5, coefficient products/point evaluations for these n and |x_i|≤3 below 2^53. Dimension 4 failure exact by two missing monomials, not a modular rank drop alone. Preserved 458743 assertions, nine full groups including negative control, 23243 ASCII bytes uncompressed including final newline. Saved source compact and full replay must agree. This is an exact finite proof certificate, not evidence from an arbitrary numerical threshold.

```js
"use strict";
let seed=579, checks=0; const chk=(x,m)=>{checks++;if(!x)throw Error(m)}, rows=[];
function rng(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n}
function mons(n,d){let out=[];function f(v,r){if(v.length===n-1){out.push([...v,r]);return}for(let j=0;j<=r;j++)f([...v,j],r-j)}f([],d);return out}
function square(v,M){return M.map(a=>{let b=1,np=0;for(let j=0;j<a.length;j++)if(a[j]){b*=v[j]**a[j];np++}return np===2?2*b:b})}
function build(v){const n=v[0].length,M2=mons(n,2),M4=mons(n,4),index=new Map(M4.map((a,i)=>[a.join(","),i])),S=M2.map(a=>M2.map(b=>index.get(a.map((x,j)=>x+b[j]).join(",")))),Q=v.map(w=>square(w,M2)), cols=[],pairs=[];
 for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){const c=Array(M4.length).fill(0);for(let k=0;k<M2.length;k++)if(Q[i][k])for(let l=0;l<M2.length;l++)if(Q[j][l])c[S[k][l]]+=Q[i][k]*Q[j][l];cols.push(c);pairs.push([i,j])}
 return {A:M4.map((_,i)=>cols.map(c=>c[i])),Q:M2.map((_,i)=>Q.map(q=>q[i])),M4,pairs};
}
const norm=(x,p)=>{const r=x%p;return r<0?r+p:r};
function inverse(a,p){let n=p-2,b=1;while(n){if(n%2)b=b*a%p;a=a*a%p;n=Math.floor(n/2)}return b}
function elim(A,p){let B=A.map(r=>r.map(x=>norm(x,p))),R=B.length,C=B[0].length,k=0,det=1,ids=Array.from({length:R},(_,i)=>i),pivotRows=[],pivotCols=[];
 for(let c=0;c<C&&k<R;c++){let t=k;while(t<R&&!B[t][c])t++;if(t===R)continue;
  if(t!==k){[B[t],B[k]]=[B[k],B[t]];[ids[t],ids[k]]=[ids[k],ids[t]];}
  const a=B[k][c],v=inverse(a,p);chk(a*v%p===1,"inverse");det=det*a%p;for(let l=k+1;l<R;l++){const factor=B[l][c]*v%p;if(factor){B[l][c]=0;for(let j=c+1;j<C;j++)B[l][j]=norm(B[l][j]-factor*B[k][j],p)}}pivotRows.push(ids[k]);pivotCols.push(c);k++;
 }return {rank:k,pivotRows,pivotCols,det};
}
function count(n){return n*(n+1)*(n+2)*(n+3)/24}
const lower=n=>Math.ceil((Math.sqrt(1+8*count(n))-1)/2);
function cone(n){const V=[];for(let i=0;i<n-1;i++)for(const s of [-1,1]){let v=Array(n).fill(0);v[i]=1;v[n-1]=s;V.push(v)}
 for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++){let v=Array(n).fill(0);v[i]=3;v[j]=4;v[n-1]=5;V.push(v)}
 return V;
}
const P=1000003,P2=1000033;
for(const p of [P,P2]){for(let a=2;a*a<=p;a++)chk(p%a!==0,"prime trial division");}
function fixedDet(e,p,n){chk(e.rank===n,"nonsingular minor");let inv=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(e.pivotRows[i]>e.pivotRows[j])inv++;return inv%2?norm(-e.det,p):e.det;}
function exactDet(M){let A=M.map(r=>r.map(BigInt)),n=A.length,prev=1n,sign=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&A[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];sign=-sign}let p=A[k][k];for(i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let w=p*A[i][j]-A[i][k]*A[k][j];chk(w%prev===0n,"Bareiss division");A[i][j]=w/prev}A[i][k]=0n}prev=p}return sign*A[n-1][n-1]}

function run(n,v,kind){const {A,Q,M4,pairs}=build(v), e=elim(A,P), e2=elim(A,P2), q=elim(Q,P);let minor=null;
 if(e.rank===A.length){const sub=e.pivotRows.map(i=>e.pivotCols.map(j=>A[i][j]));const d=elim(sub,P);chk(d.rank===A.length,"minor full");chk(d.det===e.det,"minor determinant"); // in pivot order no extra swaps for selected rows
 const detP=fixedDet(d,P,A.length),detP2=fixedDet(elim(sub,P2),P2,A.length);let exact=null;if(n<=4){const ex=exactDet(sub);chk(norm(Number(ex%BigInt(P)),P)===detP,"exact det P");chk(norm(Number(ex%BigInt(P2)),P2)===detP2,"exact det P2");exact=ex.toString()}minor={rows:e.pivotRows,cols:e.pivotCols,detP,detP2,exact};}
 // Independent ordered four-index coefficient expansion, aggregated by sorted monomial exponents.
 const idx=new Map(M4.map((a,i)=>[a.join(","),i])),lookup=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++){const a=Array(n).fill(0);a[i]++;a[j]++;a[k]++;a[l]++;lookup.push(idx.get(a.join(",")))}
 for(let j=0;j<pairs.length;j++){let [a,b]=pairs[j],u=v[a],w=v[b],c=Array(M4.length).fill(0),z=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++)c[lookup[z++]]+=u[i]*u[j]*w[k]*w[l];for(let i=0;i<c.length;i++)chk(c[i]===A[i][j],"independent coefficient")}
 // independent value expansion at integer points
 for(let sample=0;sample<4;sample++){const x=Array.from({length:n},()=>rng(7)-3);const values=v.map(y=>y.reduce((a,b,j)=>a+b*x[j],0)**2);
 const mv=M4.map(a=>a.reduce((w,b,j)=>w*x[j]**b,1));for(let j=0;j<pairs.length;j++){const [l,r]=pairs[j];chk(A.reduce((z,row,i)=>z+row[j]*mv[i],0)===values[l]*values[r],"evaluation")}}
 rows.push({n,m:v.length,D:A.length,kind,v,rank:e.rank,rank2:e2.rank,qrank:q.rank,pivotCols:e.pivotCols,pivotRows:e.pivotRows,minor});return e.rank;
}
for(let n=2;n<=4;n++){const v=n===2?[[1,0],[0,1],[1,1]]:cone(n);chk(run(n,v,"explicit cone/full")===count(n),"explicit universal");}
for(let n=5;n<=9;n++){let m=lower(n);const v=Array.from({length:m},()=>Array.from({length:n},()=>rng(11)-5));chk(run(n,v,"seeded integer witness")===count(n),"full witness");}
chk(run(4,cone(4).slice(0,8),"eight-branch failure control")<count(4),"eight branch obstruction");
console.log(JSON.stringify({run:579,checks,summary:rows.map(({n,m,D,kind,rank,rank2,qrank})=>({n,m,D,kind,rank,rank2,qrank})),...(process.argv.includes("--full")?{rows}:{})}));
```

## Original compact result
```json
{"run":579,"checks":458743,"summary":[{"n":2,"m":3,"D":5,"kind":"explicit cone/full","rank":5,"rank2":5,"qrank":3},{"n":3,"m":5,"D":15,"kind":"explicit cone/full","rank":15,"rank2":15,"qrank":5},{"n":4,"m":9,"D":35,"kind":"explicit cone/full","rank":35,"rank2":35,"qrank":9},{"n":5,"m":12,"D":70,"kind":"seeded integer witness","rank":70,"rank2":70,"qrank":12},{"n":6,"m":16,"D":126,"kind":"seeded integer witness","rank":126,"rank2":126,"qrank":16},{"n":7,"m":20,"D":210,"kind":"seeded integer witness","rank":210,"rank2":210,"qrank":20},{"n":8,"m":26,"D":330,"kind":"seeded integer witness","rank":330,"rank2":330,"qrank":26},{"n":9,"m":31,"D":495,"kind":"seeded integer witness","rank":495,"rank2":495,"qrank":31},{"n":4,"m":8,"D":35,"kind":"eight-branch failure control","rank":33,"rank2":33,"qrank":8}]}
```
