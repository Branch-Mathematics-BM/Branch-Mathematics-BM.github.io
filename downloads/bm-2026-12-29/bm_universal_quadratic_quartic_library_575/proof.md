# Run 575 — Universal shared quadratic Branch library for quartic Trees
December 29, 2026, 08:00 UTC. Derived structural results; staged, no publication yet.

## Why, contract, sources
The owner asks how added dimensions force architecture and which equations arise from the Branch/Tree structure, not merely patterns. Run574 found the signed-square Branch count for a SINGLE quartic with freely chosen quadratics. This run fixes ONE shared linear library W of homogeneous quadratic Branches, then permits each receiver to select an arbitrary real quadratic form on the same Branch outputs. Frozen BM V1 §§2–6,9,22 supply vocabulary; neither architecture is universally mandatory. Unlike Run568, which used linear carriers to make cubics, here degree-four Trees are built by arbitrary quadratic outer interactions. Ordinary algebra baseline is multiplication of symmetric powers. There is an established projective-geometric analogue: Alzati and Russo, On the k-normality of projected algebraic varieties (2002), https://air.unimi.it/handle/2434/6547 ; in particular their discussion of projections of Veronese surfaces (searchable paper https://www.maths.tcd.ie/EMIS/journals/em/docs/boletim/vol331/v33-1-a2-2002.pdf, p.13). The institutional abstract was verified; the full PDF direct browser retrieval failed, so do not claim a detailed comparison or novelty. Our construction and lower bounds below are self-contained elementary linear algebra over R and C. No physical inference.

## 1. Exact universal library receiver
Let V=R^n, H_d all homogeneous real forms of degree d, N=dim H_2=binom(n+1,2), D=dim H_4=binom(n+3,4). Let Q_1,...,Q_m be a basis of W⊆H_2, q=(Q_i). Fixed library with arbitrary outer symmetric B yields P=qᵀBq. Coefficient map μ_W:Sym²W→H_4 sends basis Q_i Q_j, i≤j, to their polynomial products; offdiagonal B coefficients carry half factors. This map is onto iff rank M_W=D, where column (i,j) is the degree-four coefficient vector. Equivalently no nonzero linear functional on H_4 annihilates every product. Thus m(m+1)/2≥D is necessary for a universal library, full monomial W=H_2 sufficient, but counting may not be sufficient. If full rank, solve once for a right inverse of M_W; each P then has output interaction coefficients c=R p and B_ii=c_ii,B_ij=c_ij/2. If rank deficient, p admitted iff p∈im M_W or all left-null tests vanish. Distinct B differ by coefficient-kernel; uniqueness only if map injective. The minimum number of stored Branches shared by ALL receivers is not the number needed for a single P when Q_i may depend on P (Run574), nor the bit width of a Seed.

## 2. Parity sector decomposition
Suppose W contains every offdiagonal monomial x_i x_j and its diagonal quadratics have coefficient vectors a∈U⊆R^n. In the quartic target:
- Every mixed even monomial x_i²x_j² is available via (x_i x_j)². Pure fourth-power coefficients remaining after quotient by these mixed terms are precisely span{a⊙b:a,b∈U}, coordinatewise products of diagonal vectors. All-even rank is binom(n,2)+dim span(U⊙U).
- For a fixed odd pair i,j, possible monomials are x_i x_j x_k², k=1,...,n. Products (x_i x_j)·Σ a_k x_k² supply U; (x_i x_k)(x_j x_k) supply e_k for k≠i,j. All products in this sector are these types, so rank =dim(U+span{e_k:k≠i,j}). This equals n−2+rank of projection U→R^{i,j}.
- Each four-distinct monomial x_i x_j x_k x_l is available directly. It has its own parity sector; count binom(n,4).
The multiplication rank is the sum of these ranks, since target sector monomials are disjoint and each pure-sector product has exactly one parity. Check dimension D=binom(n,2)+n+n binom(n,2)+binom(n,4). This is an exact receiver equation for diagonal restrictions, not general W.

## 3. Every hyperplane: exact deficiency
A hyperplane W in H_2 is W={q=xᵀAx:tr(SA)=0} for a unique nonzero symmetric normal S up to scalar (trace pairing nondegenerate). Change of variables induces invertible maps on H_2/H_4, preserving multiplication rank and transforming S by invertible congruence. Over R diagonalize S, obtaining diagonal entries λ≠0 as vector; U=λ^⊥. Write r=rank S=# nonzero λ_i.

Odd-pair projection U→R^{i,j} is full iff some λ_k≠0 with k outside the pair. If support⊆pair, one linear restriction remains, giving exactly one missing target dimension in that sector. Thus r=1 loses n−1 odd sectors, r=2 loses one, r≥3 none.

Even pure coefficient rank: if r=1 then one coordinate of every a∈U is zero, other coordinates free, loses exactly one pure coefficient. If r=2, active two coordinates lie on a line so their products span one common direction, while inactive coordinates independent; loses exactly one. If r≥3, for every active i choose distinct other active j,k, a=λ_j e_i−λ_i e_j and b=λ_k e_i−λ_i e_k. Both in U and a⊙b=λ_jλ_k e_i, obtaining each active e_i. For inactive i, e_i∈U supplies e_i by squaring. Hence no even loss. Four-distinct sectors never fail. Therefore for every n≥2 and every nonzero S:
dim H_4−rank μ_W = n if rank S=1; 2 if rank S=2; 0 if rank S≥3.
This includes the low-dimensional cases n=2 where no hyperplane is universal. This derives the exact rank obstruction, not a fitted correlation or dimension count.

Example n=3: W=span{xy,xz,yz,x²−y²,x²−z²}; normal I, universally generates all 15 quartic monomials. For pure x⁴, (x²−y²)(x²−z²)+(xy)²+(xz)²−(yz)²=x⁴. Cyclic analogous formula yields y⁴,z⁴. For x³y, (xy)(x²−z²)+(xz)(yz)=x³y. All mixed and remaining odd monomials follow by permutation. Thus minimum shared library m=5 for n=3 since m=4 has only 10 products; n=2 exact m=3 via full library. No guarantee if W selected by number alone: e.g. S=diag(1,1,0), rank μ=13 (2 missing), S=diag(1,0,0) rank12. The receiver that asks for all quartics rejects these two five-Branch libraries even though cardinality is correct.

## 4. A simple two-normal pencil: rank changes again
For codimension two, consider independent symmetric normals S,T and the generic pencil condition det S≠0 and det(T−tS) has n distinct complex roots. This is a nonempty dense condition in real pairs: determinant and discriminant are polynomials not identically zero (take S=I,T diagonal with distinct entries), so their simultaneous nonvanishing is dense. Over C, operator S⁻¹T has distinct eigenvectors. It is self-adjoint for the nondegenerate complex symmetric bilinear form S, so distinct eigenvectors are mutually S-orthogonal; every eigenvector has nonzero self-pairing (otherwise orthogonality to the full eigenbasis would violate nondegeneracy). In this eigenbasis both S,T diagonal with S entries s_i≠0 and T entries s_i t_i, t_i pairwise distinct. Multiplication rank over C equals its real rank before complex change of coordinates (ranks via real minors). We can apply parity sector analysis over C:
U={a:Σ_i s_i a_i=Σ_i s_i t_i a_i=0}.
Any two columns (s_i,s_i t_i)ᵀ are independent, so for n≥4 every odd pair has full projection (solve the two constraints on two distinct outside coordinates). Mixed even/four-distinct sectors are full.
For n≥5, given coordinate i choose two disjoint pairs of other coordinates j,k and l,h. On triple {i,j,k} solve two constraints to get a vector supported exactly on the triple with nonzero a_i. Similarly choose b supported exactly {i,l,h}, b_i≠0. Then a⊙b is a nonzero multiple of e_i. Every pure coefficient is therefore reachable, so a generic codimension-two library, equivalently any satisfying simple-pencil condition, is universal for n≥5. This proves m≤N−2 for these n, not a minimum. No claim about arbitrary pencils with repeated roots or singular S.

For n=4, U is two-dimensional, so span(U⊙U) has dimension at most3<4. It has exactly3: any two coordinate linear forms on U are independent (the two complement columns solve the constraints uniquely), so at least three distinct projective coordinate directions have independent symmetric squares. To see this without projective terminology, take two independent coordinate forms as basis x,y, then the third is αx+βy with αβ≠0; its square has nonzero xy term. Thus pure coefficient rank3. The rank is 35−1=34 for the simple pencil. In n=3, U is one-dimensional with all three components nonzero; pure rank1 and each odd-pair projection rank1; 3 mixed+1 pure+3·2=10, agreeing with the 10 available products.

## 5. No eight-Branch universal quartic library in four variables
Naive dimension test gives m=8 candidate since 8·9/2=36≥35. But ANY real 8-dimensional W⊂H₂(R⁴) has two independent symmetric normals. Approximate those normals arbitrarily closely by generic simple-pencil pairs just proved to give rank 34. Their kernels converge to W: choose an invertible two-column minor of the original normal coefficient map, solve in that chart to obtain continuous nearby bases. All 35×35 minors of the nearby multiplication matrices vanish; their continuity implies every such minor vanishes at W itself. Thus rank μ_W≤34 for every 8-dimensional library, not merely generic. Smaller libraries extend to an 8-dimensional library, so cannot be universal either. A hyperplane with rank S≥3 has nine Branches and is universal by §3. The true minimum in n=4 is 9, even though the counting lower bound is 8. This exact obstruction is the main advancement for the owner's dimensional design question, not just a failure to find an 8-vector construction.

Worked failure: S=I,T=diag(0,1,2,3), diagonal plane generated by a=(1,−2,1,0), b=(2,−3,0,1). Library also includes the six x_i x_j. Pure quartic coefficient functional c=(-3,1,-1,3) annihilates a⊙a, a⊙b, b⊙b by direct dot products and all other products because they have no pure fourth-power term. It rejects x₁⁴ since c₁=−3. This one missing dimension is specific to the chosen W; another W may reject a different quartic. It does not say a single P requires nine quadratics if the library may change. Nine gives freedom to generate all quartic Trees with arbitrary pairwise interactions, not nine independent bit states.

## 6. Implementation and independent verification
Program constructs degree-two and degree-four monomial lists, independently multiplies coefficient vectors, and applies modular Gaussian elimination modulo 1,000,003 and exact BigInt fraction-free elimination for selected fixtures. Modular rank lower bounds real rational rank on integral matrices; exact upper bounds are derived in text (and independently checked for selected cases). Do not equate a modular drop with proof of real rank loss. Fixtures cover n=2..6 diagonal hyperplanes all rank/sign counts, invertible shears, simple pencils, arbitrary 8-dimensional quaternary libraries, minimal universal examples with retained product matrices, and explicit dual certificate. All 80 arbitrary libraries have rank34, 12 exact checked; this finite result is diagnostic, the all-W lower bound comes from density/continuity. Exact rank routine verifies divisions internally; check counter includes modular inverse assertions. Original output below, full output 235599 ASCII bytes with newline. No external data, no performance comparison, no claims about arbitrary higher codimension.

```js
// Run 575: shared quadratic Branch library, quartic pairwise receiver.
// Node.js; --full emits original library and rank diagnostics.
"use strict";
let checks=0,seed=575;const groups=[],P=1000003;
const chk=(p,m)=>{checks++;if(!p)throw Error(m)};
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function mons(n,d){if(n===1)return [[d]];return Array.from({length:d+1},(_,i)=>mons(n-1,d-i).map(v=>[i,...v])).flat()}
function algebra(n){let v=mons(n,2),w=mons(n,4),vi=new Map(v.map((a,i)=>[a.join(),i])),wi=new Map(w.map((a,i)=>[a.join(),i]));
 let map=v.map(a=>v.map(b=>wi.get(a.map((x,i)=>x+b[i]).join())));
 function mul(q,r){let a=Array(w.length).fill(0);for(let i=0;i<q.length;i++)if(q[i])for(let j=0;j<r.length;j++)if(r[j])a[map[i][j]]+=q[i]*r[j];return a}
 function unit(i,j){let e=Array(n).fill(0);e[i]++;e[j]++;let a=Array(v.length).fill(0);a[vi.get(e.join())]=1;return a}
 function diagonal(d){let a=Array(v.length).fill(0);for(let i=0;i<n;i++)if(d[i])a=a.map((x,j)=>x+d[i]*unit(i,i)[j]);return a}
 function base(){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push(unit(i,j));return a}
 function matrix(Q){let col=[];for(let i=0;i<Q.length;i++)for(let j=i;j<Q.length;j++)col.push(mul(Q[i],Q[j]));return w.map((_,i)=>col.map(c=>c[i]))}
 function shear(q,i,j,t){let out=Array(v.length).fill(0);for(let k=0;k<q.length;k++)if(q[k]){let a=v[k],m=a[i];for(let z=0;z<=m;z++){let b=a.slice();b[i]-=z;b[j]+=z;let bin=m===2&&z===1?2:1;out[vi.get(b.join())]+=q[k]*bin*t**z}}return out}
 return {n,v,w,unit,diagonal,base,matrix,shear};
}
const mod=x=>((x%P)+P)%P;
function inv(x){let a=mod(x),b=P,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}chk(a===1,"inverse");return mod(u)}
function rankMod(M){let A=M.map(r=>r.map(mod)),m=A.length,n=A[0].length,r=0,piv=[];
 for(let c=0;c<n&&r<m;c++){let j=r;while(j<m&&!A[j][c])j++;if(j===m)continue;[A[r],A[j]]=[A[j],A[r]];let iv=inv(A[r][c]);for(let k=c;k<n;k++)A[r][k]=mod(A[r][k]*iv);
 for(let i=r+1;i<m;i++){let t=A[i][c];if(t)for(let k=c;k<n;k++)A[i][k]=mod(A[i][k]-t*A[r][k]);}
 piv.push(c);r++;}return {rank:r,piv};}
function exactRank(M){let A=M.map(r=>r.map(BigInt)),m=A.length,n=A[0].length,r=0,prev=1n;
 for(let c=0;c<n&&r<m;c++){let j=r;while(j<m&&A[j][c]===0n)j++;if(j===m)continue;[A[r],A[j]]=[A[j],A[r]];let p=A[r][c];
 for(let i=r+1;i<m;i++){for(let k=c+1;k<n;k++){let s=p*A[i][k]-A[i][c]*A[r][k];if(s%prev!==0n)throw Error("Bareiss fraction");A[i][k]=s/prev;}A[i][c]=0n;}prev=p;r++;}
 return r;}
function hyper(A,l){let Q=A.base(),i=l.findIndex(v=>v!==0);for(let j=0;j<l.length;j++)if(j!==i){let d=Array(l.length).fill(0);d[i]=-l[j];d[j]=l[i];Q.push(A.diagonal(d));}return Q}
function pencil(A,l,t){let Q=A.base(),i=0,j=1;let d0=l[i]*l[j]*(t[j]-t[i]);chk(d0!==0,"pencil determinant");for(let k=2;k<l.length;k++){let d=Array(l.length).fill(0);d[k]=d0;d[i]=l[j]*l[k]*(t[k]-t[j]);d[j]=l[i]*l[k]*(t[i]-t[k]);chk(d.reduce((s,x,k)=>s+x*l[k],0)===0,"first normal");chk(d.reduce((s,x,k)=>s+x*l[k]*t[k],0)===0,"second normal");Q.push(A.diagonal(d));}return Q}
function transform(A,Q){let ops=[];for(let k=0;k<4;k++){let i=rand(A.n),j=(i+1+rand(A.n-1))%A.n,t=rand(2)?1:-1;Q=Q.map(q=>A.shear(q,i,j,t));ops.push([i,j,t]);}return {Q,ops}}
function audit(A,Q,expected,kind,params,exact=false){let M=A.matrix(Q),v=rankMod(M),e=exact?exactRank(M):null;chk(v.rank===expected,"rank "+kind+" "+JSON.stringify(params)+" actual "+v.rank+" exp "+expected);if(exact)chk(e===expected,"exact rank");let r={kind,n:A.n,params,Q,rank:v.rank,exactRank:e,expected,pivots:v.piv};groups.push(r);return r}
for(let n=2;n<=6;n++){let A=algebra(n);for(let r=1;r<=n;r++)for(let neg=0;neg<=r;neg++){
 let l=Array.from({length:n},(_,i)=>i<r?(i<neg?-1:1)*(i+1):0),expected=A.w.length-(r===1?n:r===2?2:0),Q=hyper(A,l);
 audit(A,Q,expected,"hyperplane",{l},n<=4);let tr=transform(A,Q);audit(A,tr.Q,expected,"hyperplane-shear",{l,ops:tr.ops},n<=3);
 }}
for(let n=3;n<=6;n++){let A=algebra(n);for(let it=0;it<12;it++){let l=Array.from({length:n},()=>1+rand(5)),t=Array.from({length:n},(_,i)=>3*i+rand(3));let Q=pencil(A,l,t),expected=n===3?9:n===4?34:A.w.length;
 // n=3 pencil: one diagonal direction yields one pure rank versus 3; all three odd sectors rank 2 instead of 3, so image 10? exact count 3 mixed+1 pure+3*2=10.
 if(n===3)expected=10;
 audit(A,Q,expected,"simple-pencil",{l,t},n<=4);let tr=transform(A,Q);audit(A,tr.Q,expected,"pencil-shear",{l,t,ops:tr.ops},n<=4);
 }}
// Arbitrary 8-dimensional libraries in 4 variables, not all diagonal-pencil examples.
let A=algebra(4);
for(let i=0;i<80;i++){let Q;do{Q=Array.from({length:8},()=>A.v.map(()=>rand(7)-3));}while(rankMod(Q).rank!==8);
 let M=A.matrix(Q),r=rankMod(M),e=i<12?exactRank(M):null;chk(r.rank<=34,"quaternary ceiling");if(e!==null)chk(e<=34&&e===r.rank,"exact quaternary ceiling");groups.push({kind:"arbitrary-8-library",Q,rank:r.rank,exactRank:e,pivots:r.piv});}
for(let n of [3,4]){let a=algebra(n),l=Array(n).fill(1),Q=hyper(a,l),r=audit(a,Q,a.w.length,"minimal-universal",{l},true);r.monomials=a.v;r.target=a.w;r.multiplication=a.matrix(Q);}
// Explicit pure-coefficient annihilator on an 8-library in R^4.
{let l=[1,1,1,1],t=[0,1,2,3],Q=pencil(A,l,t),M=A.matrix(Q),c=[-3,1,-1,3],dual=A.w.map(e=>{let i=e.indexOf(4);return i<0?0:c[i]});
 for(let j=0;j<M[0].length;j++)chk(M.reduce((s,row,i)=>s+row[j]*dual[i],0)===0,"dual witness");chk(dual.some(x=>x!==0),"nonzero");groups.push({kind:"explicit-dual",n:4,Q,dual,monomials:A.w,rank:34,exactRank:exactRank(M)});}
const summary={run:575,groups:groups.length,checks,counts:groups.reduce((a,b)=>(a[b.kind]=(a[b.kind]||0)+1,a),{}),arbitraryRanks:groups.filter(x=>x.kind==="arbitrary-8-library").reduce((a,b)=>(a[b.rank]=(a[b.rank]||0)+1,a),{}),exactChecks:groups.filter(x=>x.exactRank!==null).length};
console.log(JSON.stringify(process.argv.includes("--full")?{...summary,groups}:summary));
```

## Original compact output
```json
{"run":575,"groups":329,"checks":20696,"counts":{"hyperplane":75,"hyperplane-shear":75,"simple-pencil":48,"pencil-shear":48,"arbitrary-8-library":80,"minimal-universal":2,"explicit-dual":1},"arbitraryRanks":{"34":80},"exactChecks":105}
```
