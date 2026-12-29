# Run 560 — Four quadratic Branches: split and Lorentz cubic architecture
Date: 2026-12-29, 00:30 UTC research cycle. Derived and exact replay verified; staged, not published.

## Why and declared contract
Runs 558–559 proved exact two- and three-Branch admission and the complete ternary classification for real homogeneous cubics under a degree-at-most-two outer Tree. The next genuine dimension boundary is whether four Branches can realize cubic leading forms that cannot be decomposed into two linear-times-quadratic products. This is not a physical gravity claim or a bit-width claim. Source interface: frozen BM V1 https://branch-mathematics-bm.github.io/branch-mathematics.html, canonical blob 595ef7739f513d3dc944f733aca4e80327222636, §§2–6,9,22. Standard comparisons: Polishchuk and Wang, Linear subspaces in cubic hypersurfaces (2022), https://arxiv.org/abs/2206.09121 (slice rank / linear zero subspaces); Stacks Project Lemma 10.120.10 https://stacks.math.columbia.edu/tag/0BC1 (polynomial UFD); ordinary Sylvester inertia and rank-one Hermitian matrices. The following are deductions for the declared Branch/Tree operation menu, not a novelty-priority claim.

Let B_i=U_i+L_i+C_i, where U_i,L_i,C_i have degrees 2,1,0 respectively and U_i nonzero for a quadratic Branch. A real scalar outer Tree has T=B^T A B+b^T B+c with A symmetric. Quartic term U^T A U must vanish identically; cubic leading form is P=2U^T A L. Let s(P) be the minimum codimension of a real linear zero subspace, equivalently the minimum count of linear-times-quadratic products (Run 559). The exact cubic receiver requests T=P, whereas a leading-only receiver allows lower terms; distinguish these.

## 1. Split-signature characterization
A nondegenerate split outer quadratic form in four variables has inertia (2,2). Up to invertible real linear coordinates and a nonzero scale, it is the determinant D(B)=B11 B22−B12 B21 of a 2×2 Branch matrix. Explicitly 4D(B)=(B11+B22)^2−(B11−B22)^2−(B12+B21)^2+(B12−B21)^2. A congruence may reduce the degree of an individual Branch, but the quartic cancellation argument below remains valid even for zero homogeneous components.

Write U for the 2×2 homogeneous quadratic matrix. Quartic cancellation means det U=0 identically. If U=0, P=0. Otherwise choose a nonzero column. Divide it by its homogeneous polynomial gcd to obtain a primitive vector u=(u1,u2). The chosen column equals u times a scalar polynomial. The other column is proportional to u over the fraction field since det U=0. Write that proportion as a reduced fraction f/g; because the column entries are polynomials, g divides each nonzero primitive entry, so g is a unit by unique factorization. If one entry is zero, the other primitive entry is a unit and the same conclusion follows. Thus U=u v^T, with homogeneous factors of degrees p and 2−p for p in {0,1,2}; zeros are allowed, and the degree of every nonzero entry in each vector is the stated common degree. Homogeneous gcd and scalar homogeneity follow by homogeneous factorization (a product of nonzero polynomials is homogeneous only if both factors are homogeneous, by comparing highest and lowest degrees).

The degree-three term of D(U+L) is
P=u1(v1 L22−v2 L21)+u2(v2 L11−v1 L12).
If p=1 this is a sum of two linear-times-quadratic products. If p=2 group by u1,u2 (quadratic factors), with linear partners. If p=0 regroup by v1,v2 (quadratic factors): P=v1(u1 L22−u2 L12)+v2(u2 L11−u1 L21). Hence s(P)≤2 for every nonzero cubic leading form with four split-signature Branches. Affine outer terms or Branch constants cannot alter this necessity. Conversely s(P)≤2 gives P=ℓ1 q1+ℓ2 q2, and the paired differences of squares (q_i±ℓ_i) recover P exactly with split outer signature. If s=1, split that product into two identical half-weighted pairs; all four Branches remain quadratic, A remains split and rank four even though Branch functions repeat. If requiring distinct Branch functions instead, choose nonzero unequal rescalings of q and ℓ preserving product. Thus split rank-four admission is equivalent to s(P)≤2, for both leading and pure receivers under the declared allowance for redundant Branches. This does not characterize rank-four Lorentz forms.

## 2. Lorentz counterexample with four quadratic Branches
In eight real input coordinates (a,b,c,d,z1,z2,z3,z4) let
U1=2(ac+bd), U2=2(bc−ad), U3=a²+b²−c²−d², U4=a²+b²+c²+d².
The identity U1²+U2²+U3²=U4² follows by expanding (ac+bd)²+(bc−ad)²=(a²+b²)(c²+d²). With A=diag(1,1,1,−1), L=z/2, B=U+L, the output is
T=P+Q/4,
P=U1 z1+U2 z2+U3 z3−U4 z4,
Q=z1²+z2²+z3²−z4².
The leading part P is cubic. Four degree-two Branches therefore suffice for the leading receiver even when split does not. The residual Q/4 is not zero, and cannot silently be ignored by a pure receiver. A fifth quadratic Branch B5=−Q/4 with linear outer coefficient one cancels it exactly. The pure receiver has a proven upper bound of five, better than the generic six-Branch product construction below. More generally a leading m-Branch realization with degree-two nonzero residual R=T−P can become pure with one additional quadratic Branch −R; if R has lower degree only, requiring every Branch to be genuinely quadratic changes the admission and needs separate handling.

## 3. Exact s(P)=3 (not sampling)
Write X0=R^4 for the base variables and Z0=R^4 for the response variables. For any linear zero subspace W of P, let X be its projection to X0, K={z:(0,z)∈W}, and r_x=4−dim X, r_z=4−dim K. Rank-nullity for the projection W→X gives codim W=r_x+r_z. For x∈X choose (x,z)∈W; then (x,z+k)∈W for every k∈K. Subtraction of the two values of P gives U(x)^T A k=0. Thus span{U(x):x∈X} has dimension ≤r_z because A is invertible.

Suppose r_x+r_z≤2.
* If r_x=0, X=X0. The four quadratics U_i are linearly independent by monomial inspection (also witnessed by four evaluation vectors). Their evaluation span is R^4, contradicting r_z≤2.
* If r_x=1, X has real dimension 3, while its U-image must span dimension ≤1. Write v=(a+ib,c+id) in C². U corresponds by an invertible real-linear coordinate map to vv* (Hermitian 2×2 matrix): diagonal (U4+U3)/2 and (U4−U3)/2, off-diagonal (U1+i U2)/2. For a nonzero v, vv* is nonzero positive semidefinite of rank one, range span_C(v). If all these matrices are in a single real line, all nonzero ones have the same complex range; then every v from X belongs to one complex line, a real two-dimensional space, contradicting dim X=3.
* If r_x=2, X has dimension 2 and r_z=0. This forces U(x)=0 on X, but U4=||x||² vanishes only at the origin. Contradiction.

No real linear zero subspace has codimension ≤2. Conversely W defined by c=d=0 and z3=z4 has codimension 3 and P=0. Hence s(P)=3 exactly. Explicit three-product decomposition:
P=c[2az1+2bz2−c(z3+z4)]+d[2bz1−2az2−d(z3+z4)]+(z3−z4)(a²+b²).
The direct paired construction uses six quadratic Branches. Four leading Branches are minimal because Run 559 proves any cubic realized by at most three Branches has s≤2 (rank-two indefinite gives a product; rank-three Pythagorean quadratics produce P in a squared ideal of two linear forms). Four split Branches are impossible by section 1. Four Lorentz Branches are admitted by section 2. This gives a strict separation between symmetric outer signatures, and between the minimal leading Branch count and the count of the always-valid paired construction.

The minimum exact pure count is bounded 4≤m_pure≤5; whether some different four-Branch pure representation exists is unresolved. In the displayed base-only U representation, no change of b or constants can cancel Q/4 because on the subspace x=0 the U terms vanish and the remaining quadratic residual on z is precisely Q/4; affine terms add at most linear/constant there. More generally for this fixed U producing the same P, the z-linear coefficient matrix of L is forced to I/2 by independence of the U_i and A invertible. Hence no alternative L with those U can eliminate Q/4 on x=0. This is not a global proof excluding four pure Branches with different U.

## 4. Implementation/adversarial checks
The program uses integer sparse coefficient maps, exact comparison, and direct evaluation independent of the coefficient multiplication. It scales the Lorentz construction by four: B=2U+z gives T=4P+Q, and the fifth Branch −Q gives exactly 4P. It varies homogeneous factors (including zero cases), arbitrary linear Branch parts, verifies determinant versus difference-square form and the two-product regrouping, checks Hermitian norm identities, explicit subspace and span witnesses, and invertible integral coordinate changes. The impossibility proof is algebraic; no finite sampling proves minimal counts. Numerical irreducibility, global minimum for pure four, physical inference, and claims of universal BM superiority are expressly excluded.

## Original replay program
```js
"use strict";
// Run 560: split determinant and Lorentz null-quadratic cubic architecture, exact integer replay.
const rows=[],counts={assertions:0,split:0,splitZeroFactor:0,splitNonzeroCubic:0,purePairs:0,lorentz:0,points:0,hermitian:0,restriction:0};
function ok(x){counts.assertions++;if(!x)throw Error("assert "+counts.assertions);}
let seed=560;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}function ri(){return rnd(5)-2;}
function ex(k){return k.split(",").map(Number);}function key(e){return e.join(",");}function term(e,c){if(!Number.isSafeInteger(c))throw Error("unsafe");return new Map(c?[[key(e),c]]:[]);}function add(...ps){let r=new Map();for(let p of ps)for(let [k,c] of p){let z=(r.get(k)||0)+c;if(!Number.isSafeInteger(z))throw Error("unsafe");if(z)r.set(k,z);else r.delete(k);}return r;}function sc(p,c){return add(...[...p].map(([k,v])=>term(ex(k),c*v)));}function mul(p,q){let r=new Map();for(let [k,a] of p)for(let [l,b] of q)r=add(r,term(ex(k).map((v,i)=>v+ex(l)[i]),a*b));return r;}function sq(p){return mul(p,p);}function canon(p){return [...p].sort((a,b)=>a[0].localeCompare(b[0]));}function eq(p,q){return JSON.stringify(canon(p))===JSON.stringify(canon(q));}function hom(p,d){return new Map([...p].filter(([k])=>ex(k).reduce((a,b)=>a+b,0)===d));}function varp(n,i){return term(Array.from({length:n},(_,j)=>+(i===j)),1);}function D(p,i){let r=new Map();for(let [k,c] of p){let e=ex(k),a=e[i];if(a){e[i]--;r=add(r,term(e,a*c));}}return r;}function restrict(p,r){return new Map([...p].filter(([k])=>ex(k).slice(0,r).every(x=>!x)));}function minOrder(p,r){return Math.min(...[...p.keys()].map(k=>ex(k).slice(0,r).reduce((a,b)=>a+b,0)));}function ev(p,x){let s=0;for(let [k,c] of p)s+=c*ex(k).reduce((a,b,i)=>a*x[i]**b,1);if(!Number.isSafeInteger(s))throw Error("unsafe");return s;}
function exps(n,d){if(n===1)return [[d]];let out=[];for(let i=0;i<=d;i++)for(let e of exps(n-1,d-i))out.push([i,...e]);return out;}
function forms(M){return M.map(r=>add(...r.map((c,i)=>sc(varp(r.length,i),c))));}function sub(p,F){let out=new Map(),n=F.length;for(let [k,c] of p){let q=term(Array(n).fill(0),c);ex(k).forEach((e,i)=>{for(let j=0;j<e;j++)q=mul(q,F[i]);});out=add(out,q);}return out;}
function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));}function matmul(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((a,b,i)=>a+b*B[i][j],0)));}function mv(A,x){return A.map(r=>r.reduce((s,c,i)=>s+c*x[i],0));}function gen(n){let M=eye(n),N=eye(n);for(let t=0;t<4;t++){let i=rnd(n),j=(i+1+rnd(n-1))%n,c=rnd(2)?1:-1;M[i]=M[i].map((v,k)=>v+c*M[j][k]);for(let k=0;k<n;k++)N[k][j]-=c*N[k][i];}ok(JSON.stringify(matmul(M,N))===JSON.stringify(eye(n)));return [M,N];}
function decomp(p,n,r){let Q=Array.from({length:r},()=>new Map());for(let [k,v] of p){let e=ex(k),i=e.slice(0,r).findIndex(c=>c>0);if(i<0)return null;e[i]--;Q[i]=add(Q[i],term(e,v));}return Q;}
function doubleDecomp(p){let out=Array.from({length:3},()=>new Map());for(let [k,c] of p){let e=ex(k),i;if(e[0]>=2){i=0;e[0]-=2;}else if(e[0]&&e[1]){i=1;e[0]--;e[1]--;}else if(e[1]>=2){i=2;e[1]-=2;}else return null;out[i]=add(out[i],term(e,c));}return out;}
function outer(B,S){return add(...B.map((p,i)=>sc(sq(p),S[i])));}function checkEval(B,S,T,n){let pts=[];for(let i=0;i<3;i++){let x=Array.from({length:n},()=>ri()),actual=B.reduce((v,p,j)=>v+S[j]*ev(p,x)**2,0),expected=ev(T,x);ok(actual===expected);counts.points++;pts.push({x,actual,expected});}return pts;}

function det(B){return add(mul(B[0],B[3]),sc(mul(B[1],B[2]),-1));}
function randomForm(n,d){let E=exps(n,d);return add(...E.map(e=>term(e,ri())));}
for(let n=2;n<=6;n++)for(let p=0;p<3;p++)for(let j=0;j<48;j++){
 let u=[randomForm(n,p),randomForm(n,p)],v=[randomForm(n,2-p),randomForm(n,2-p)],L=Array.from({length:4},()=>randomForm(n,1));
 if(j%12===0)u[0]=new Map();if(j%12===1)v[1]=new Map();if(j%12===2)u=[new Map(),new Map()];
 let U=[mul(u[0],v[0]),mul(u[0],v[1]),mul(u[1],v[0]),mul(u[1],v[1])],B=U.map((q,i)=>add(q,L[i])),T=det(B);
 ok(det(U).size===0);ok(hom(T,4).size===0);ok(eq(hom(T,2),det(L)));
 let S=[add(B[0],B[3]),add(B[0],sc(B[3],-1)),add(B[1],B[2]),add(B[1],sc(B[2],-1))];
 ok(eq(outer(S,[1,-1,-1,1]),sc(T,4)));
 let f,g;if(p===0){f=v;g=[add(mul(u[0],L[3]),sc(mul(u[1],L[1]),-1)),add(mul(u[1],L[0]),sc(mul(u[0],L[2]),-1))];}else{f=u;g=[add(mul(v[0],L[3]),sc(mul(v[1],L[2]),-1)),add(mul(v[1],L[0]),sc(mul(v[0],L[1]),-1))];}
 let P=add(mul(f[0],g[0]),mul(f[1],g[1]));ok(eq(hom(T,3),P));
 let Q=p===1?g:f,K=p===1?f:g,paired=[];Q.forEach((q,i)=>{if(q.size&&K[i].size)paired.push(add(q,K[i]),add(q,sc(K[i],-1)));});
 ok(eq(outer(paired,paired.map((_,i)=>i%2?-1:1)),sc(P,4)));ok(paired.every(q=>hom(q,2).size>0));counts.purePairs++;
 counts.split++;if(U.some(q=>q.size===0))counts.splitZeroFactor++;if(P.size)counts.splitNonzeroCubic++;
 rows.push({kind:"split",n,p,u:u.map(canon),v:v.map(canon),L:L.map(canon),T:canon(T),P:canon(P),f:f.map(canon),g:g.map(canon),pureCount:paired.length,points:checkEval(S,[1,-1,-1,1],sc(T,4),n)});
}
const n=8,[aa,bb,cc,dd,z1,z2,z3,z4]=Array.from({length:n},(_,i)=>varp(n,i));
const U=[sc(add(mul(aa,cc),mul(bb,dd)),2),sc(add(mul(bb,cc),sc(mul(aa,dd),-1)),2),add(sq(aa),sq(bb),sc(sq(cc),-1),sc(sq(dd),-1)),add(sq(aa),sq(bb),sq(cc),sq(dd))],Z=[z1,z2,z3,z4],S=[1,1,1,-1];
const P=add(...U.map((q,i)=>sc(mul(q,Z[i]),S[i]))),Q=outer(Z,S);
ok(outer(U,S).size===0);
let B=U.map((q,i)=>add(sc(q,2),Z[i])),T=outer(B,S);ok(eq(T,add(sc(P,4),Q)));ok(eq(add(T,sc(Q,-1)),sc(P,4)));
let W=[aa,bb,new Map(),new Map(),z1,z2,z3,z3];ok(sub(P,W).size===0);counts.restriction++;
let vs=[[1,0,0,0],[0,0,1,0],[1,0,1,0],[0,1,1,0]].map(v=>U.map(q=>ev(q,[...v,0,0,0,0])));
function determinant(M){if(M.length===1)return M[0][0];return M[0].reduce((s,x,i)=>s+((-1)**i)*x*determinant(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);}
ok(determinant(vs)!==0);
let prod3=[add(mul(U[0],z1),mul(U[1],z2)),mul(sq(aa),add(z3,sc(z4,-1))),mul(sq(bb),add(z3,sc(z4,-1)))];
let l=[cc,dd,add(z3,sc(z4,-1))],q=[add(sc(mul(aa,z1),2),sc(mul(bb,z2),2),sc(mul(cc,add(z3,z4)),-1)),add(sc(mul(bb,z1),2),sc(mul(aa,z2),-2),sc(mul(dd,add(z3,z4)),-1)),add(sq(aa),sq(bb))];
ok(eq(add(...l.map((v,i)=>mul(v,q[i]))),P));let pair=l.flatMap((v,i)=>[add(q[i],v),add(q[i],sc(v,-1))]);ok(eq(outer(pair,[1,-1,1,-1,1,-1]),sc(P,4)));
rows.push({kind:"hopf",U:U.map(canon),P:canon(P),Q:canon(Q),T:canon(T),evaluationSpan:vs,det:determinant(vs),threeProducts:l.map((v,i)=>[canon(v),canon(q[i])]),points:checkEval(B,S,T,n)});
for(let j=0;j<192;j++){let [M,N]=gen(n),F=forms(M),V=U.map(v=>sub(v,F)),Y=Z.map(v=>sub(v,F)),R=sub(P,F),Q1=sub(Q,F),C=V.map((v,i)=>add(sc(v,2),Y[i])),A=outer(C,S);ok(eq(A,add(sc(R,4),Q1)));ok(eq(add(A,sc(Q1,-1)),sc(R,4)));ok(eq(sub(R,forms(N)),P));counts.lorentz++;
 rows.push({kind:"lorentz",M,N,P:canon(R),lower:canon(Q1),points:checkEval(C,S,A,n)});
}
for(let j=0;j<512;j++){let x=Array.from({length:4},()=>ri()),y=U.map(q=>ev(q,[...x,0,0,0,0]));let [a,b,c,d]=x,[h,k,g,t]=y;ok(t===a*a+b*b+c*c+d*d);ok(h===2*(a*c+b*d)&&k===2*(b*c-a*d));ok((t+g)*(t-g)===h*h+k*k);ok(t>=0&&((t===0)===x.every(v=>v===0)));counts.hermitian++;rows.push({kind:"hermitian",x,y,scaledDiagonal:[t+g,t-g],scaledOffDiagonal:[h,k]});}
const summary={run:560,counts,rows:rows.length,scope:"Exact integer coefficient and direct evaluation checks; rank lower bound is proved, not inferred by sampling."};console.log(JSON.stringify(process.argv.includes("--full")?{summary,rows}:summary));
```

## Original compact output
```json
{"run":560,"counts":{"assertions":10602,"split":720,"splitZeroFactor":324,"splitNonzeroCubic":629,"purePairs":720,"lorentz":192,"points":2739,"hermitian":512,"restriction":1},"rows":1425,"scope":"Exact integer coefficient and direct evaluation checks; rank lower bound is proved, not inferred by sampling."}
```
Full --full output 1670771 ASCII bytes including newline; 1425 rows. 10602 exact assertions, 720 split constructions (324 with a zero U entry, 629 nonzero cubic), 192 transformed Lorentz constructions, 512 Hermitian controls, 2739 independent direct evaluations. Preserve original program and outputs. The paired baseline is always valid; in this specific leading contract it needs six while the Lorentz architecture needs four. The exact pure five-Branch witness is verified; global minimal pure count remains open.
