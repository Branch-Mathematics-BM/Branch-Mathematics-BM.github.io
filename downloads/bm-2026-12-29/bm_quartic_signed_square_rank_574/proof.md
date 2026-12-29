# Run 574 — Minimum quadratic Branch count for homogeneous quartic Trees
December 29, 2026, 07:30 UTC. Exact derived structural architecture; staged, not yet published.

## Why and source
Continue the owner's question about what degree and added dimensions force when quadratic Branches build higher-degree Trees. Frozen BM V1 §§2–6, 9 and 22 define the native interaction/Tree/receiver vocabulary; Runs558–569 derive cubic cancellation and shared quadratic libraries. This run fixes a DIFFERENT outer interaction: signed summation of squares of real homogeneous quadratic Branches, with arbitrary real magnitudes absorbed into Branch coefficients. It does not assert all BM Trees use this law, nor identify Branch count with bit width. Preserve the frozen V1. The ordinary Gram construction and PSD rank formulation are established mathematical techniques; compare Chua, Plaumann, Sinn and Vinzant, Gram Spectrahedra, arXiv:1608.00234v3, https://arxiv.org/abs/1608.00234 (2018 revision). Hilbert's ternary quartic theorem is imported from Powers, Reznick, Scheiderer and Sottile, https://arxiv.org/abs/math/0405475 (2004), not a BM discovery. The signed rank characterization, dimension bounds and explicit contract examples below are derived using standard algebra, with no priority claim.

## 1. Homogeneous signed-square receiver
Let P be any degree-four homogeneous real polynomial in n variables, v the vector of all degree-two monomials, N=binom(n+1,2), D=binom(n+3,4). Outer interaction is P=Σ_i ε_i Q_i² with ε_i=±1, Q_i=l_iᵀv. Define G(P)={A∈Sym_N(R): vᵀAv=P}. Every degree-four monomial is a product of two degree-two monomials, and a symmetric matrix coefficient on a cross term can be divided by two. Thus the coefficient map is onto and each G(P) is an affine space of dimension N(N+1)/2−D. The exact minimum number of nonzero Branches is m(P)=min_{A∈G(P)} rank A. Proof: a representation gives A=Σ ε_i l_i l_iᵀ of rank ≤m. Conversely spectral decomposition of a real symmetric A of rank r gives exactly r terms by absorbing sqrt(|λ|) into eigenvectors. All P admit a representation with ≤N. Zero requires zero terms. If permission restricts ε_i=+1, require A⪰0, and the minimum rank in that PSD subset is the exact positive-only count; if empty, the architecture is impossible. Fixed coefficients, restricted libraries, precision, or future receipt obligations change the contract. Rank minimization is not a convex SDP in general; merely finding a feasible Gram matrix does not prove minimum rank.

## 2. Exact rank-one and rank-two gates
Nonzero m=1 iff P=±Q². For m≤2 the complete algebraic condition is P=UV for real homogeneous quadratics U,V, OR P=±Q conjugate(Q) for complex homogeneous quadratic Q. The first comes from opposite signs, factor Q1²−Q2²=(Q1−Q2)(Q1+Q2); the reverse is UV=((U+V)/2)²−((U−V)/2)². Equal signs yield ±(Q1+iQ2)(Q1−iQ2) and conversely the real and imaginary parts. Rank-one and zero are included by degeneracy. In particular complex irreducibility excludes rank ≤2, even if the polynomial is everywhere nonnegative. A sign-changing rank-two representation must be indefinite; positive-only cannot generate a negative value.

## 3. Complete binary classification
For P=a x⁴+b x³y+c x²y²+d xy³+e y⁴ and v=(x²,xy,y²),
A(t)=[[a,b/2,t],[b/2,c−2t,d/2],[t,d/2,e]], t∈R
is the entire Gram slice by coefficient matching. Its determinant is
2t³−ct²+(bd/2−2ae)t+ace−ad²/4−eb²/4.
Leading coefficient 2 ensures a real zero by opposite limiting signs. So rank ≤2 for some t, giving m=0 for zero, m=1 exactly for signed squares, m=2 otherwise. For example x⁴+y⁴ needs two (no real signed square), and x³y has two with Q±=(x²±xy)/2. More precisely their difference of squares equals x³y; no sign-definite square equals it.

Exact binary square test: let k be first nonzero coefficient in ordered array (a,b,c,d,e); it must be even. Let A=P_k, normalize Q to leading coefficient 1 at index k/2. Then P=A Q². For k=0 the remaining coefficients q1=b/(2A), q2=c/(2A)−b²/(8A²); for k=2 q2=d/(2A), and for k=4 no remaining coefficient. Check all five coefficient equations. This uses rational arithmetic when coefficients rational; signed square means sqrt(|A|)Q, not necessarily rational. The integer replay uses 8A² times Q to check without division. It does not infer rank from numerical eigenvalue thresholds.

A nonnegative binary form also always has an all-positive two-square representation: factor over C into homogeneous linear forms, including the y factor corresponding to the projective root at infinity. Complex roots come in conjugate pairs; real projective roots must have even multiplicity by nonnegativity, using a local real affine chart through each root. Split each real even power in half and choose one from each conjugate pair with multiplicity; the product is a homogeneous degree-two complex Q up to constant. The remaining real scalar is positive by evaluation at a nonzero value. Absorb its square root. Hence P=|Q|² and Q's real and imaginary parts supply the squares. Negative forms have the analogous all-negative representation; mixed signs demand signed architecture. The real-root determinant argument does not by itself guarantee PSD, so do not mistake an arbitrary singular Gram root for a PSD one.

## 4. Added dimensions really change the count
For the ternary P=x⁴+y⁴+z⁴, three squares give upper3. Over C[x,y], x⁴+y⁴ has four distinct linear factors. Viewing P as monic in z, any one such factor is a prime dividing every non-leading coefficient and not dividing the constant term twice. Eisenstein and Gauss's lemma imply irreducible in C[x,y,z]. Section 2 excludes 1 or 2, so m=3 exactly. For arbitrary real ternary quartic use C=Σ|p_α|, R=x²+y²+z². On the unit sphere each monomial has |x^α|≤1, thus P+C R²≥0 there and everywhere by homogeneity. Hilbert's established theorem gives P+C R² as a sum of at most three quadratic squares. Subtract (sqrt(C)R)² to get at most four signed Branches. This does not show any particular quartic needs four, nor whether three always suffice over R. No claim on that open-in-this-audit classification.

A dimension obstruction holds for larger n. Real symmetric matrices of rank r form strata of dimension rN−r(r−1)/2: choose a coordinate chart where an r×r principal block B is invertible (exists by spectral factorization A=UΛUᵀ and an invertible r-row minor of U); with remaining cross block C, lower block must be CᵀB⁻¹C by the Schur complement. Parameters are r(r+1)/2+r(N−r). A finite set of charts covers all matrices of each rank. Their polynomial coefficient images are semialgebraic of dimension no larger (equivalently the smooth chart maps have measure-zero images when domain dimension<D, by countable compact charts and Lipschitz covering). Therefore if mN−m(m−1)/2<D, quartics representable with ≤m Branches occupy a measure-zero subset of coefficient space; a generic quartic needs more. With n=4, N=10,D=35, m=4 gives 34, so almost every quaternary quartic requires ≥5 signed Branches. This is a lower bound, not sufficiency; rank dimensions alone do not guarantee all P are reached. No hardware/latency claim.

## 5. Positive-only obstruction beyond three dimensions
Consider P=x²y²+y²z²+z²x²+w⁴−4xyzw. AM-GM on the four nonnegative terms gives ≥4|xyzw|, so P≥0. Suppose P=Σ Q_i² with homogeneous real Q_i. Coefficients of x⁴,y⁴,z⁴ are zero, forcing every x²,y²,z² coefficient in each Q_i zero. Then x²w²,y²w²,z²w² coefficients are sums of squared xw,yw,zw coefficients (pure-square cross terms already absent); hence these coefficients vanish in all Q_i. Remaining monomials xy,xz,yz,w² cannot produce xyzw, contradiction. This is the classical nonnegative non-SOS quartic example, directly proved here. A signed Gram decomposition remains available; positive-only receiver cannot accept it at any finite Branch count. Nonnegativity at inputs is not a certificate of PSD representability.

## 6. Construction and replay
For implementation assemble the exact coefficient map from degree-two monomials, solve the affine coefficient equations, then address the rank/sign requirement. Binary case: exact rank-one gate; otherwise find a real determinant root (algebraic root isolation if certificate required) and factor an at-most-rank-two Gram. Numerical bisection and Jacobi eigensolver here demonstrate the construction, not exact floating-point proofs. Independently enumerate all 5^5 binary integer coefficient vectors and verify the determinant's third finite difference, reconstruct from two spectral terms, and check signed-square fixtures; also verify real-factor and PSD-square identities, monomial map coverage/dimensions for n=1..8, and excluded SOS monomial support. Exact theorem establishes the general results, finite replay is diagnostic. The program uses integer arithmetic in the bounded coefficient tests (all values within JS exact range). Numerical reconstruction threshold relative to coefficient scale is stated in source. No observation or private material. Program --full emits every generated group, including original inputs, numerical eigenvalues and reconstructed coefficients. Compact output below, full output 1605586 ASCII bytes including trailing newline. Independent replay from saved source required before publication.

```js
// Run 574: signed homogeneous quadratic Branches for quartic Trees.
// Node.js, no dependencies; --full prints every replay group.
"use strict";
let state=574,checks=0;const groups=[],max={coeffError:0,rootResidual:0},counts={};
function chk(ok,msg){checks++;if(!ok)throw Error(msg)}
function rnd(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function add(a,b,s=1){return a.map((v,i)=>v+s*b[i])}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function gram(p,t){let [a,b,c,d,e]=p;return [[a,b/2,t],[b/2,c-2*t,d/2],[t,d/2,e]]}
function coeff(A){return [A[0][0],2*A[0][1],2*A[0][2]+A[1][1],2*A[1][2],A[2][2]]}
function det(A){return A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0])}
function root(p){let f=t=>det(gram(p,t)),l=-1,r=1;while(f(l)>0)l*=2;while(f(r)<0)r*=2;for(let i=0;i<100;i++){let m=(l+r)/2;if(f(m)===0)return m;if(f(m)<0)l=m;else r=m;}return (l+r)/2;}
function normalizedSquare(p){let k=p.findIndex(x=>x!==0);if(k<0)return 0;if(k%2)return -1;
 // Q first nonzero coefficient at k/2, normalized to one. Integer-scaled reconstruction.
 let a=p[k],q=Array(3).fill(0);q[k/2]=8*a*a;
 if(k===0){q[1]=4*a*p[1];q[2]=4*a*p[2]-p[1]*p[1];}
 if(k===2)q[2]=4*a*p[3];
 let m=mul(q,q),den=q[k/2]**2;
 return m.every((v,i)=>a*v===p[i]*den)?Math.sign(a):-1;
}
// Square status needs separate negative-square flag from nonsquare.
function squareClass(p){if(p.every(x=>x===0))return 0;let k=p.findIndex(x=>x!==0);let s=Math.sign(p[k]);return normalizedSquare(p.map(x=>s*x))===1?1:2;}
function jacobi(A){A=A.map(r=>r.slice());let V=[[1,0,0],[0,1,0],[0,0,1]];
 for(let k=0;k<60;k++){let p=0,q=1;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(Math.abs(A[i][j])>Math.abs(A[p][q])){p=i;q=j}
 if(Math.abs(A[p][q])<1e-13)break;
 let theta=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(theta),s=Math.sin(theta);
 let J=[[1,0,0],[0,1,0],[0,0,1]];J[p][p]=J[q][q]=c;J[p][q]=s;J[q][p]=-s;
 let M=(X,Y)=>X.map((r,i)=>Y[0].map((_,j)=>r.reduce((v,a,k)=>v+a*Y[k][j],0)));
 A=M(J.map((r,i)=>r.map((_,j)=>J[j][i])),M(A,J));V=M(V,J);
 }
 return [0,1,2].map(i=>({lambda:A[i][i],v:V.map(r=>r[i])})).sort((a,b)=>Math.abs(b.lambda)-Math.abs(a.lambda));
}
function binary(p,kind){let t=root(p),A=gram(p,t),d=det(A),e=jacobi(A),terms=e.slice(0,2).map(o=>({sign:Math.sign(o.lambda),q:o.v.map(x=>x*Math.sqrt(Math.abs(o.lambda)))})),rec=terms.reduce((c,o)=>add(c,mul(o.q,o.q),o.sign),[0,0,0,0,0]);
 let err=Math.max(...p.map((x,i)=>Math.abs(x-rec[i]))),scale=1+Math.max(...p.map(Math.abs));
 chk(coeff(A).every((x,i)=>Math.abs(x-p[i])<1e-10*scale),"coefficient");
 chk(Math.abs(e[2].lambda)<1e-9*scale,"zero eigenvalue");
 chk(err<1e-9*scale,"reconstruction");max.coeffError=Math.max(max.coeffError,err);max.rootResidual=Math.max(max.rootResidual,Math.abs(d));
 let cls=squareClass(p);counts[cls]=(counts[cls]||0)+1;groups.push({kind,p,t,det:d,eigen:e.map(o=>o.lambda),terms,rec,err,minBranches:cls});}
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++)for(let e=-2;e<=2;e++){let p=[a,b,c,d,e],f=t=>8*det(gram(p,t));chk(f(3)-3*f(2)+3*f(1)-f(0)===96,"leading cubic");binary(p,"binary-grid")}
for(let i=0;i<120;i++){let q=Array.from({length:3},()=>rnd(13)-6),r=Array.from({length:3},()=>rnd(13)-6);
 let p=mul(q,q);for(let sign of [-1,1]){let pp=p.map(x=>sign*x);chk(squareClass(pp)===(p.every(x=>!x)?0:1),"signed square");binary(pp,"signed-square")}
 let qr=mul(q,r),u=add(q,r),v=add(q,r,-1),four=add(mul(u,u),mul(v,v),-1);chk(four.every((x,i)=>x===4*qr[i]),"factor difference");
 let sos=add(mul(q,q),mul(r,r));groups.push({kind:"factor-and-sos",q,r,product:qr,four,sos});binary(qr,"real-factor");binary(sos,"positive-squares");}
function mons(n,d){if(n===1)return [[d]];return Array.from({length:d+1},(_,i)=>mons(n-1,d-i).map(m=>[i,...m])).flat()}
for(let n=1;n<=8;n++){let v=mons(n,2),w=mons(n,4),m=new Map();for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){let k=add(v[i],v[j]).join(",");m.set(k,(m.get(k)||0)+1)}chk(m.size===w.length&&w.every(x=>m.has(x.join(","))),"surjective");let N=v.length;chk([...m.values()].reduce((a,b)=>a+b,0)===N*(N+1)/2,"domain dimension");let genericLower=0;while(genericLower*N-genericLower*(genericLower-1)/2<w.length)genericLower++;chk(genericLower<=N,"rank dimension");groups.push({kind:"monomial-map",n,N,codomain:w.length,freedom:N*(N+1)/2-w.length,genericLower,multiplicities:[...m]})}
let ternary=mons(3,2),terms=ternary.filter(v=>v.includes(2));chk(terms.length===3,"ternary upper");
groups.push({kind:"ternary-witness",P:"x^4+y^4+z^4",quadratics:terms,lower:"Eisenstein proof in report, not numerical inference"});
// Nonnegative quaternary example: missing x_i^4 forces every x_i^2 coefficient zero for i<3;
// missing x_i^2 w^2 then forces every x_i*w coefficient zero. Cannot create xyzw.
let allowed=["xy","xz","yz","ww"];let possible=new Set();for(let a of allowed)for(let b of allowed)possible.add((a+b).split("").sort().join(""));chk(!possible.has("wxyz"),"SOS impossible");
groups.push({kind:"nonnegative-not-sos",P:"x^2y^2+y^2z^2+z^2x^2+w^4-4xyzw",allowed,possible:[...possible]});
const summary={run:574,groups:groups.length,checks,counts,max,fixtureCounts:groups.reduce((a,b)=>(a[b.kind]=(a[b.kind]||0)+1,a),{})};
console.log(JSON.stringify(process.argv.includes("--full")?{...summary,groups}:summary));
```

## Original compact output
```json
{"run":574,"groups":3735,"checks":14326,"counts":{"0":1,"1":268,"2":3336},"max":{"coeffError":1.5987211554602254e-13,"rootResidual":2.3283064365386963e-10},"fixtureCounts":{"binary-grid":3125,"signed-square":240,"factor-and-sos":120,"real-factor":120,"positive-squares":120,"monomial-map":8,"ternary-witness":1,"nonnegative-not-sos":1}}
```
