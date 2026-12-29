# Run 580 — Positive outer quartic Trees: when a smaller Branch library fails

Date: 2026-12-29 UTC. Status: proved within declared algebraic architecture; exact finite replay is verification, not the general proof. Public-safe synthetic input only. Prior work: Runs 574, 575, 579, frozen BM V1 §§2–6, 9, 22 (unchanged). The outer polynomial architecture is a declared construction contract, not an axiom asserting every BM Tree must be this form.

## Why this boundary
A signed quadratic outer Interaction over quadratic Branches can exploit cancellations. Does the same Branch library still work when a receiver requires a sum of squares, or nonnegative coefficients on products of individually nonnegative Branches? The legitimate architecture is chosen by the receiver's requirement; a positive target alone does not prove that the chosen representation is positive in the required sense. This is a construction-time distinction, not a claim of runtime speed or new physics.

## Definitions and three contracts
Let H₂ be the real homogeneous quadratic forms in n real variables, N=n(n+1)/2; H₄ the homogeneous quartics. A fixed library B=(B₁,…,B_m) spans W⊆H₂. Signed outer T=BᵀAB, real symmetric A arbitrary. PSD outer T=BᵀAB, A⪰0; equivalently T=Σ p_i², p_i∈W (spectral factorization of A, including zero eigenvalues; converse by coefficient vectors). Pair-positive outer restricts B_i=ℓ_i² and T=Σ_{i≤j} c_ij B_i B_j with c_ij≥0. Thus T=Σ c_ij(ℓ_iℓ_j)², not generally a PSD outer in the original B_i coordinates. Do not confuse entrywise nonnegative A with A⪰0: [[0,1],[1,0]] has eigenvalues ±1. PSD A need not be entrywise nonnegative, e.g. [[1,−1],[−1,1]]. Both can produce nonnegative polynomials for their stated domains, but neither class automatically contains the other for a given library.

## Lemma: finite zero-cone receiver for real indefinite quadratics
Let q be indefinite (at least one strictly positive and one strictly negative eigenvalue), possibly singular. By invertible real congruence write q(x)=Σ_{i∈I}x_i²−Σ_{j∈J}x_j², other coordinates K in kernel. Suppose p∈H₂ vanishes at the following finite points, all q=0. Write p(x)=xᵀP x symmetric.

1. For i∈I, j∈J, e_i±e_j: difference implies P_ij=0, sum implies P_ii=−P_jj. All active diagonal entries are the same signed constant c.
2. For i,k∈I distinct, choose j∈J and evaluate 3e_i+4e_k+5e_j: diagonal contributions cancel since 9+16=25; opposite sign cross terms already zero; 24P_ik=0. Likewise two negative indices and one positive. Rank-two case has no within-sign pair and does not need this step.
3. For z∈K, e_z and e_z+e_w give P_zz=P_zw=0 on kernel. For i∈I,j∈J, e_i+t e_j+u e_z, t,u∈{−1,1}: active q and kernel terms cancel, leaving 2u(P_iz+tP_jz)=0, so both cross terms vanish.
Hence P=c diag(I,−J,0) and p=cq. Conversely cq vanishes on this set and the entire real zero cone. Pull points through the inverse coordinate transformation for general q. The finite point receiver E with rows of all ordinary degree-two monomials at these points has kernel exactly span(coeff(q)); rank N−1. This proof uses real indefiniteness, not algebraic irreducibility; it includes reducible rank-two indefinite q and degenerate q. For positive definite q, the real zero cone is only the origin and the claim fails; for a nonzero PSD singular q, p need only vanish on its kernel and the conclusion need not hold.

## PSD outer universality theorem
If q²=Σ p_i² with real p_i∈W, then each p_i=0 wherever q=0 because every square is nonnegative. By the finite lemma p_i=c_iq. At least one c_i≠0, Σ c_i²=1. Therefore q² is representable with PSD outer over W iff q∈W, for indefinite q. This establishes even the unique PSD Gram operator in a full independent quadratic basis for this particular target (coefficient vector of q times its transpose); redundant Branch coordinates can have nonunique lifts. In general positive quartics need not have unique Gram matrices.

Suppose the same W represents every SOS quartic. For n≥2 it must contain every indefinite q. The nondegenerate indefinite forms form a nonempty open set in H₂. A proper linear subspace cannot contain an open set: fix a diagonal nondegenerate indefinite q₀ and for each basis direction d choose sufficiently small ε≠0 so q₀+εd remains indefinite by continuity of eigenvalues, then d=((q₀+εd)−q₀)/ε∈W. Thus W=H₂, m≥N. For n=1 a nonzero square x⁴ already forces m≥1. Conversely basis of H₂ suffices: express each quadratic summand p_i in B, add its coefficient outer product. Even if Branches must be squared-linear, choose x_i² and (x_i+x_j)² for i<j: subtract x_i²+x_j² and divide by 2 to obtain x_ix_j. Exact minimum m=N for universal SOS construction, no minimality claim for arbitrary individual quartics. Nonnegative quartics are a bigger target than SOS for n≥4; Run 574 exhibited a nonnegative non-SOS quartic. Therefore universal PSD representation of all nonnegative forms is impossible for n≥4 regardless of library size. For n=1 simply a nonnegative scalar multiple of x⁴; binary and ternary nonnegative quartics are SOS by the classical Hilbert classification (imported, not proved here).

Compare signed squared-linear universality Run 579 n=1…9: 1,3,5,9,12,16,20,26,31 versus PSD 1,3,6,10,15,21,28,36,45. E.g. n=9 needs 14 extra Branches under PSD guarantee, not extra bits. This is independent of any implementation or runtime.

## Finite rejection certificate
For target q², form E and evaluate B at the same finite points (E C if C columns are Branch coefficients). At each zero point B(x)ᵀAB(x)=0 with A⪰0 implies A B(x)=0 by the spectral square root. If q∉W and B independent then E C has full column rank (kernel E is span(q)), so A=0, contradiction q² nonzero. With redundant B, only the induced Gram on W is forced zero. Thus rejection can be certified by rank rather than sampling generic near-zero values. A positive-definite quadratic target cannot be rejected by this null-cone method.

## Pair-positive obstruction
For squared-linear Branches and c_ij≥0, each nonzero summand is a square of a product of two real linear forms. For indefinite q, q²=Σ c_ij(ℓ_iℓ_j)² forces every positively weighted nonzero product proportional to q by the same lemma. Conversely if one product is a nonzero multiple of q, the scaled pair gives q². A product of two real linear forms has symmetric coefficient matrix (uvᵀ+vuᵀ)/2 of rank≤2. In n≥3 choose q full-rank indefinite, e.g. x₁²+x₂²−x₃² for n=3; no such product exists, so not even a target-adaptive finite library solves this q². In n=2 each indefinite q factors into two distinct real lines, but the lines range continuously. A fixed finite line dictionary misses some pair (unique factorization in R[x,y]); choose two distinct lines neither in the dictionary. No fixed finite library can cover all indefinite q². An adaptive two-Branch library can represent any chosen binary indefinite square; this is not the fixed universal contract. For n=1 B=x² and c≥0 gives universal SOS. Positive pair coefficients may still be useful for a narrower target family where products are prescribed.

## Worked signed-only construction
Let x,y,z variables and q=x²+y²−z². Five squared-linear Branches: (x+z)²,(x−z)²,(y+z)²,(y−z)²,(3x+4y+5z)². Define S=x²+z²=(B₁+B₂)/2, T=y²+z²=(B₃+B₄)/2, U=xz=(B₁−B₂)/4, V=yz=(B₃−B₄)/4, W₀=xy=(B₅−9S−16T−30U−40V)/24. Then exactly
q²=S²+T²−ST+3W₀²−3U²−3V².
This is the signed outer Tree and is nonnegative as a polynomial, but no PSD outer exists using these five Branches. Their coefficient matrices lie in the hyperplane tr(diag(1,1,−1)P)=0, while q has trace pairing 3. Finite E has rank 5 and E restricted to their five-dimensional span is injective. Adding z² (sixth Branch) gives q=S+T−3z² and q² a rank-one PSD outer. If pair-positive is required, even expanding the dictionary to all squared-linear Branches does not help.

## Implementation and comparisons
Use the signed library only if arbitrary coefficients are admitted. For an SOS receiver build C on ordinary monomial coordinates; choose the full basis if every SOS target must be admitted, or test a restricted W for a particular target. PSD Gram feasibility is the standard semidefinite formulation, not a novel solver. The finite cone rank gate is a derived exact special-case certificate; a general quartic still requires its own Gram feasibility test. Pair-positive uses a different cone (nonnegative linear coefficients on prescribed product columns), not an interchangeable PSD check. A BM Branch is a typed quadratic map; the Tree outer law determines admission; Root exports the chosen polynomial or certificate under its receiver contract. PM can retain the basis and outer coefficient type to make later reproduction possible; GURF can classify the output-admission fibre, but no physical SHGD equation is involved. Do not infer a gravity law, observational validation, universal runtime advantage, or novel general algebra from this test.

Primary comparison: Chua, Plaumann, Sinn, Vinzant, *Gram Spectrahedra* (2016), https://arxiv.org/abs/1608.00234, establishes standard PSD Gram parametrization. Blekherman, Plaumann, Sinn, Vinzant, *Low-Rank Sum-of-Squares Representations on Varieties of Minimal Degree*, https://arxiv.org/abs/1606.04387, explicitly notes classical Hilbert ternary quartic SOS result. Prior Run 579 uses projected polynomial multiplication comparisons. This proof is a scoped architectural derivation using classical algebra. No external novelty claim.

## Verification
Exact integer finite witness point generation for every indefinite inertia (number of positive, negative and zero eigenvalues) in n=2…9, three trials each including identity and two integer unimodular shear transformations. Verify every witness lies on q=0 and transformed coefficient row dot product is exactly zero. Rank lower bound from nonzero minors modulo two primes; rank upper bound from nonzero q coefficient kernel, so ranks exact over R. Omit one monomial with nonzero q coefficient to verify the complementary evaluation rank. Independent exact point evaluation of explicit ternary signed expression over integer grid [−4,4]³, and full squared-linear basis rank and explicit coefficient reconstruction controls. Inputs seeded internally; all outputs reproducible; finite controls corroborate, not replace, proofs. Node-compatible JavaScript, no dependencies. Run with no flags for compact output and --full for all 1179 raw case groups.

```js
// Run 580, node >=18, no dependencies. --full includes all exact witness matrices.
const out=[];let assertions=0;
function ck(v){++assertions;if(!v)throw Error("assertion "+assertions)}
const P=1000003, P2=1000033;
function mod(x,p){return ((x%p)+p)%p}
function pow(x,k,p){let r=1;while(k){if(k&1)r=r*x%p;x=x*x%p;k>>=1}return r}
function rank(A,p){let a=A.map(r=>r.map(x=>mod(x,p))),rs=a.map((_,i)=>i),k=0,cols=[],det=1;
 for(let j=0;j<a[0].length&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
 if(i!==k){[a[i],a[k]]=[a[k],a[i]];[rs[i],rs[k]]=[rs[k],rs[i]]}
 let z=a[k][j];det=det*z%p;let inv=pow(z,p-2,p);
 for(let t=k+1;t<a.length;t++){let f=a[t][j]*inv%p;if(f)for(let l=j;l<a[t].length;l++)a[t][l]=mod(a[t][l]-f*a[k][l],p)}
 cols.push(j);k++}return {rank:k,rows:rs.slice(0,k),cols,det}}
function pairs(n){let a=[];for(let i=0;i<n;i++)for(let j=i;j<n;j++)a.push([i,j]);return a}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}
function ev(v,ps){return ps.map(([i,j])=>v[i]*v[j])}
function evalq(v,s){return v.reduce((a,x,i)=>a+s[i]*x*x,0)}
function witness(n,a,b){const w=[];function add(...terms){let v=Array(n).fill(0);for(const [i,x] of terms)v[i]+=x;w.push(v)}
 for(let i=0;i<a;i++)for(let j=a;j<a+b;j++)for(const t of [-1,1])add([i,1],[j,t]);
 for(let i=0;i<a;i++)for(let k=i+1;k<a;k++)add([i,3],[k,4],[a,5]);
 for(let i=a;i<a+b;i++)for(let k=i+1;k<a+b;k++)add([i,3],[k,4],[0,5]);
 for(let z=a+b;z<n;z++){add([z,1]);for(let w=z+1;w<n;w++)add([z,1],[w,1]);
 for(let i=0;i<a;i++)for(let j=a;j<a+b;j++)for(let t of [-1,1])for(let u of [-1,1])add([i,1],[j,t],[z,u])}
 return w}
let seed=580;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const hist={},cases=[];for(let n=2;n<=9;n++){const ps=pairs(n),N=ps.length;
 for(let a=1;a<n;a++)for(let b=1;a+b<=n;b++){const s=Array.from({length:n},(_,i)=>i<a?1:i<a+b?-1:0),w=witness(n,a,b);
  for(let trial=0;trial<3;trial++){let ops=[];for(let t=0;t<(trial?2*n:0);t++){let i=rnd(n),j=rnd(n-1);if(j>=i)j++;ops.push([i,j,rnd(2)?1:-1])}
   const map=v=>{v=v.slice();for(const [i,j,k] of ops)v[i]+=k*v[j];return v},inv=v=>{v=v.slice();for(const [i,j,k] of ops.slice().reverse())v[i]-=k*v[j];return v};
   const W=w.map(map),E=W.map(v=>ev(v,ps));
   const e=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
   let Q=ps.map(([i,j])=>i===j?evalq(inv(e[i]),s):evalq(inv(e[i].map((x,k)=>x+e[j][k])),s)-evalq(inv(e[i]),s)-evalq(inv(e[j]),s));
   ck(Q.some(x=>x));for(let i=0;i<W.length;i++){ck(inv(W[i]).every((x,j)=>x===w[i][j]));ck(evalq(w[i],s)===0);ck(dot(E[i],Q)===0)}
   let r=rank(E,P),r2=rank(E,P2);ck(r.rank===N-1);ck(r2.rank===N-1);ck(r.det!==0&&r2.det!==0);hist[n]=(hist[n]||0)+1;
   // Full-row certificate for any span complementary to q: omit one monomial with nonzero q coefficient.
   let omit=Q.findIndex(x=>x!==0);const H=E.map(r=>r.filter((_,j)=>j!==omit));let h=rank(H,P);ck(h.rank===N-1);
   cases.push({n,a,b,trial,ops,Q,points:W,rank:r,rank2:r2,omittedMonomial:ps[omit],complementRank:h.rank});
  }
 }
}
// Explicit ternary signed library, and finite positive controls via full squared-linear basis.
function polyEval(x){let [a,b,c]=x,B=[(a+c)**2,(a-c)**2,(b+c)**2,(b-c)**2,(3*a+4*b+5*c)**2];
 let S=(B[0]+B[1])/2,T=(B[2]+B[3])/2,U=(B[0]-B[1])/4,V=(B[2]-B[3])/4;
 let W=(B[4]-9*S-16*T-30*U-40*V)/24;
 let q=a*a+b*b-c*c,signed=S*S+T*T-S*T+3*W*W-3*U*U-3*V*V;
 ck(signed===q*q);ck(W===a*b);return {x,B,q,signed}}
let ternary=[];for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++)ternary.push(polyEval([a,b,c]));
let controls=[];for(let n=1;n<=9;n++){let ps=pairs(n),basis=ps.map(([i,j])=>Array.from({length:n},(_,k)=>+(k===i)+(j!==i&&k===j?1:0)));
 let coeff=basis.map(v=>ps.map(([i,j])=>v[i]*v[j]*(i===j?1:2)));ck(rank(coeff,P).rank===ps.length);
 // Given any q, q is a linear combination of the basis, and its square is a rank-one PSD outer form.
 for(let z=0;z<10;z++){let q=ps.map(()=>rnd(9)-4),c=q.map((x,k)=>ps[k][0]===ps[k][1]?x:x/2);
 for(let k=0;k<ps.length;k++){let [i,j]=ps[k];if(i!==j){c[ps.findIndex(([a,b])=>a===i&&b===i)]-=c[k];c[ps.findIndex(([a,b])=>a===j&&b===j)]-=c[k]}}
 let x=Array.from({length:n},()=>rnd(7)-3),v=ev(x,ps),B=basis.map(w=>dot(w,x)**2);
 ck(dot(c,B)===dot(q,v));ck(dot(c,B)**2===dot(q,v)**2);controls.push({n,q,c,x,B,value:dot(q,v)**2})}}
const compact={run:580,assertions,signaturesAndTransforms:cases.length,byDimension:hist,ternarySignedChecks:ternary.length,fullBasisControls:controls.length,
 signedMinimum:[1,3,5,9,12,16,20,26,31],psdMinimum:[1,3,6,10,15,21,28,36,45],
 nonnegativePairCoefficients:"no universal finite library for n>=2; n>=3 even adaptive fails for full-rank indefinite q squared"};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,cases,ternary,controls}:compact,null,2));
```

## Original compact result
```json
{
  "run": 580,
  "assertions": 63441,
  "signaturesAndTransforms": 360,
  "byDimension": {
    "2": 3,
    "3": 9,
    "4": 18,
    "5": 30,
    "6": 45,
    "7": 63,
    "8": 84,
    "9": 108
  },
  "ternarySignedChecks": 729,
  "fullBasisControls": 90,
  "signedMinimum": [
    1,
    3,
    5,
    9,
    12,
    16,
    20,
    26,
    31
  ],
  "psdMinimum": [
    1,
    3,
    6,
    10,
    15,
    21,
    28,
    36,
    45
  ],
  "nonnegativePairCoefficients": "no universal finite library for n>=2; n>=3 even adaptive fails for full-rank indefinite q squared"
}
```
