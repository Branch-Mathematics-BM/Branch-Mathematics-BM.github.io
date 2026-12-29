# Run 591 — Third exterior moment: exact spherical aperture-tail and force receiver

Date: 2026-12-29 UTC. Status: analytic proof; exact rational algebra and separately labeled numerical kernel tests. Conventional isotropic Abel/Jeans stress completion only. No new physical gravity law.

## Why and source
Runs 584 and 588 derive sharp stress-tail envelopes with one and two independent exterior moments. Does a third observation remove ambiguity, force the sign of inferred radial acceleration, or constrain the joint response more tightly? Derive the exact moment admissibility and extremal laws before evaluating a force example. The projection/Jeans source is Cappellari (2015), https://arxiv.org/abs/1504.05533; ordinary Gaussian and endpoint-constrained quadrature are classical, compare NIST DLMF §3.5 https://dlmf.nist.gov/3.5. No claim of novelty. SHGD native writer, compact-to-galactic transfer, field closure and independent unused physical target remain unresolved.

## 1. Observation contract
Same stationary nonrotating spherical isotropic tracer and matched projected stress P as Run 588; positive known tracer density ν for force. Intrinsic stress p_rad=νσ_r²,
P(R)=2∫_R^∞ p_rad(r)r/√(r²−R²)dr.
Known nonincreasing aperture profile through A, P_A>0. Beyond A the unknown positive drop law μ is supported at squared locations S∈[a,b], a=A²,b=B², finite B>A independently specified. P(R)=P_A Pr(S>R²) for R>A, with endpoint jumps interpreted in the relaxed drop class. At h=r²<a,
p_tail=(P_A/π)E(S−h)^−1/2,
p'_tail=(P_A r/π)E(S−h)^−3/2.
These are the previously derived Abel tails; add p_in from known aperture. No arbitrary density or DF constraint implied.

For integer k=1,2,3, measure independently
J_k=∫_A^B 2k R(R²−a)^{k−1}P(R)dR=P_A E[(S−a)^k].
Proof substitute z=R² and nonnegative Tonelli: ∫_a^S k(z−a)^{k−1}dz=(S−a)^k. Dimensions J_k/P_A length^{2k}. Normalize X=(S−a)/(b−a)∈[0,1], write p=E X,q=E X²,r_3=E X³ (not radius or intrinsic stress). Then (p,q,r_3)=(J_1/[P_A(b−a)],J_2/[P_A(b−a)²],J_3/[P_A(b−a)³]). These cannot be inferred from the measured interior aperture alone.

## 2. Exact third-moment feasibility
Necessarily 0≤p≤1 and p²≤q≤p by variance and X(1−X)≥0. Degenerate cases: p=0 or1 forces corresponding endpoint; q=p² forces point mass p, r_3=p³; q=p forces endpoint mixture (1−p)δ0+pδ1, r_3=p. For 0<p<1 and p²<q<p the exact third-moment boundary is
L=q²/p ≤ r_3 ≤ U=q−(p−q)²/(1−p).
Derivation: E[X(X−q/p)²]=r_3−q²/p≥0 and E[(1−X)(X−(p−q)/(1−p))²]=q−r_3−(p−q)²/(1−p)≥0. Equality in first forces support {0,q/p}; equality in second support {(p−q)/(1−p),1}. Mean fixes weights, so equality laws unique. Both have the given p,q, by direct two-point moment calculation. Every intermediate r_3 obtained by mixing the two endpoint laws with weight (r_3−L)/(U−L). U>L for strict p²<q<p because U−L=(q−p²)(p−q)/(p(1−p))>0. This proves sufficiency, not just semidefinite necessity. The relaxed positive moment class excludes any triple violating these conditions. With additional physical restrictions, feasible subset may shrink.

## 3. Two-node Gaussian lower law
Assume strict third-moment interior L<r_3<U and strict first/second moment bounds. Let V=q−p²>0. Define monic
P₂(X)=X²+uX+v, u=(pq−r_3)/V, v=(pr_3−q²)/V.
These solve E P₂=q+up+v=0 and E XP₂=r_3+uq+vp=0. They are independent of the unknown law once its moments are pinned. P₂(0)=v>0 by r_3>L, P₂(p)=p²−q<0, P₂(1)>0 by r_3<U (multiply by V, get (1−p)(U−r_3)>0). Thus two distinct roots 0<x<p<y<1. Take
μ_G=((y−p)/(y−x))δ_x+((p−x)/(y−x))δ_y.
Weights positive and sum one. Mean p. Since P₂ vanishes at roots, E_G X²=−up−v=q and E_G X³=−u q−v p=r_3. This directly constructs the Gaussian quadrature law and matches all three moments; no assumed unknown weight function required.

## 4. Three-node endpoint-constrained upper law
Let t=(q−r_3)/(p−q). From strict bound 0<t<1, and more precisely (p−q)/(1−p)<t<q/p by strict inequalities on r_3. Let
w_t=(p−q)/(t(1−t)), w_1=p−t w_t=(q−pt)/(1−t), w_0=1−w_t−w_1=(1−p)−(p−q)/t.
All positive by the inequalities; sum one. For μ_Lob=w_0δ0+w_tδ_t+w_1δ1, mean p; E X(1−X)=w_t t(1−t)=p−q, and E X²(1−X)=t(p−q)=q−r_3. Hence all moments match, including r_3. These are ordinary three-node endpoint-constrained (Lobatto-type) moment weights, not the equal-weight-distribution classical integration table.

## 5. Sharp simultaneous kernel envelope
For K∈C⁴([0,1]), K''''>0, construct cubic Hermite polynomial H_G matching values and first derivatives at x,y; H_Lob matching values at 0,t,1 and first derivative at t. Unique interpolation: a degree≤3 polynomial vanishing at the prescribed nodes with multiplicity four must vanish identically; hence the linear interpolation map is invertible. At any z distinct from nodes, subtract C times the nodal product from K−H with C chosen to make a further zero at z. Five zeros counted with multiplicity give by repeated Rolle a zero of fourth derivative within convex hull. Therefore the error is K''''(ξ)/4! times nodal product. For the Gaussian law product (z−x)²(z−y)²≥0, for endpoint law product z(z−1)(z−t)²≤0. Thus H_G≤K≤H_Lob, strict away from matching nodes. Their expectations are determined by the pinned first three moments, and coincide at their own law with E_G K and E_Lob K. Therefore
E_G K ≤ E_μ K ≤ E_Lob K.
Equality forces support exclusively on relevant nodal set, and degree≤2 moments uniquely fix weights (Vandermonde); hence both extrema unique. Every intermediate scalar value realized by mixing these two laws. If K''''<0 reverse; with non-strict sign, uniqueness need not hold.

For K(X)=(a+(b−a)X−h)^−λ, λ>0, h<a, fourth derivative is (λ)_4(b−a)^4(a+(b−a)X−h)^−λ−4>0. Same two laws optimize ALL such radii, powers, and positive h-derivative kernels simultaneously. If one exact extremal moment response is required at one radius, the optimizing common law is fixed for all others; not independent choices of bounds. No assertion that scalar intervals alone characterize the joint feasible set. Degenerate third-moment boundary unique as in §2, so both response bounds coincide there.

## 6. Strict improvement over two-moment receiver
Run588 minimizes E K for K'''<0 at upper-third law {s,1}, and maximizes at lower-third law {0,t_0}. Their third moments are U and L respectively; uniqueness holds with strict K'''<0. The same inverse powers here have K'''<0 and K''''>0. For strict r_3 between L and U neither old law is feasible. By attained extrema and old uniqueness, new lower strictly exceeds old lower and new upper strictly less than old upper, while new lower < new upper (the strict Gaussian and Lobatto supports differ). Thus an independent third moment strictly narrows all positive inverse-power responses, but still does not always establish a unique force or even its sign.

## 7. Force receiver and exact counterexample
At inner radius r>0 with ν>0, ordinary isotropic Jeans inversion g=−p'_rad/ν (positive inward) implies
g_min=−p'_in/ν−(P_A r/(πν))E_Lob G_h,
g_max=−p'_in/ν−(P_A r/(πν))E_G G_h,
where G_h(S)=(S−h)^−3/2. Same two laws attain the reversed force endpoints simultaneously. At r=0 outer derivative contributes zero. g_max<0 rules out an attractive force at that fixed radius under these receiver assumptions, not a physical phase-space theorem; g_max≥0 not sufficient for global attraction or equilibrium.

Exact rational witness: a=2,b=37,h=1,P_A=1. Gaussian S-nodes 5,26 (X=3/35,24/35), weights 44/49,5/49; endpoint law S=2,10,37 (X=0,8/35,1), weights 22/49,11/21,4/147. Both share
(p,q,r_3)=(36/245,468/8575,10044/300125),
(J_1,J_2,J_3)=(36/7,468/7,10044/7).
All five S−h are squares {1,4,9,25,36}. Exact E_G G_h=277/2450 and E_Lob G_h=3719/7938. Let measured aperture P(R)=1+C(2−R²) for R≤A. Direct Abel interior inverse p_in=(2C/π)√(2−r²), p'_in=−2Cr/(π√(2−r²)). At r=1 scaled force πνg/r=2C−E G_h. Choose C=28853/198450 (midpoint threshold), yielding scaled force range [−35269/198450,+35269/198450]. Three independent matched exterior moments and same aperture admit opposite force signs in this relaxed completion class. For C=1 both inward but unequal: [12157/7938,4623/2450]. Outer and inner stresses nonnegative by construction. This is not evidence of actual repulsive gravity, not two demonstrated viable galaxies, not a dark matter alternative, not a new SHGD law.

## 8. Smooth approximations with exact three moments
Endpoint jumps are not required for strict opposite-sign examples. Work in normalized X∈[0,1]. For ε>0 choose independent symmetric smooth compactly-supported bump Z_ε in [−ε,ε], mean and third moment zero, variance σ²_ε≤ε². Set desired center moments
p_c=p, q_c=q−σ²_ε, r_c=r_3−3p σ²_ε.
Plan center Y on [2ε,1−2ε], then X=Y+Z_ε lies strictly in (0,1) and convolution has smooth density. Rescale center to unit interval via Y=2ε+(1−4ε)U; moments of U given by binomial expansion; as ε→0 tend to (p,q,r_3). Strict feasibility inequalities define an open set, so for sufficiently small ε these perturbed triples remain strict interior. Use Gaussian and Lobatto center laws from §§3–4 on the perturbed interval. E X=p by independence; E X²=q_c+σ²=q; E X³=r_c+3p_cσ²=r_3; exact. Nodes and weights of both laws depend continuously on strict interior moments (distinct roots, denominators positive); center laws converge to original extremal laws, bump shrinks, and kernel at fixed h<a is bounded continuous, so expectations converge to sharp extrema. Thus extrema are sharp limiting bounds for smooth interior drop densities, even if strict equality impossible there. The example's strict signs persist. Matching arbitrary derivatives at the aperture endpoint is an extra constraint; a smooth outer completion need not join the measured inner derivative smoothly. Boundary moments force atoms, so no blanket smooth feasibility. Program separately checks exact uniform-bump moments (uniform is not itself smooth) and numeric kernel convergence; smooth-bump existence is the preceding analytic proof, not a numerical assertion.

## 9. Evidence and limitations
The proof uses only conventional matched isotropic stress projection, independent exterior moment measurements, finite known drop support, standard moment inequalities, polynomial interpolation and ordinary spherical Jeans equation. No physical mass profile, nonnegative DF, global equilibrium or compact-to-galactic transfer shown. SHGD native source gate remains closed. Compare 588 and 584; do not include candidate force laws as established physics. 

Replay: 70 exact rational two-node/three-node contracts with square-offset kernels, 593 generic strict-interior fixtures (numerical root/kernel tests separately labeled), 33 degenerate cases including explicit endpoint fixtures, 1,554 exact Hermite point checks, six uniform-bump exact moment cases, exact opposing-force witness. 51,266 assertions =37,591 exact and 13,675 numerical. Full output includes source measures, moments, nodes, polynomial certificates, direct kernel evaluations, force values and independent uniform-bump replay. No finite numerical test is the universal proof. Run node run591.js or node run591.js --full.

## Original program
```js
// Run 591: three exterior moments, exact rational fixtures and labeled numerical checks.
// node run591.js [--full]
"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const Z=Q(0),O=Q(1),T=Q(2),TH=Q(3);
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,n)=>Q(a[0]**BigInt(n),a[1]**BigInt(n)),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],eq=(a,b)=>cmp(a,b)===0n,lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n;
const str=a=>a[1]===1n?String(a[0]):a.join("/"),num=a=>Number(a[0])/Number(a[1]),sum=a=>a.reduce(add,Z),sq=a=>pow(a,2);
let assertions=0,exactChecks=0,numericChecks=0;function ck(v,m){assertions++;exactChecks++;if(!v)throw Error(m||"exact "+assertions)}function nc(v,m){assertions++;numericChecks++;if(!v)throw Error(m||"numeric "+assertions)}
const moments=L=>[0,1,2,3].map(k=>sum(L.map(([x,w])=>mul(w,pow(x,k))))),laws=L=>L.map(([x,w])=>[str(x),str(w)]),E=(L,f)=>sum(L.map(([x,w])=>mul(w,f(x))));
const goodL=L=>{ck(eq(sum(L.map(x=>x[1])),O));for(let [x,w] of L){ck(le(Z,x)&&le(x,O));ck(le(Z,w))}};
function compareMom(L,M){goodL(L);moments(L).forEach((v,i)=>ck(eq(v,M[i]),"moment mismatch"))}
function envelope(M){
 const [,p,q,r]=M;ck(eq(M[0],O));ck(le(Z,p)&&le(p,O));ck(le(sq(p),q)&&le(q,p));
 if(eq(q,sq(p))){ck(eq(r,pow(p,3)));return {degenerate:"point",L:[[p,O]]}}
 if(eq(q,p)){ck(eq(r,p));return {degenerate:"endpoints",L:[[Z,sub(O,p)],[O,p]]}}
 const lo=div(sq(q),p),hi=sub(q,div(sq(sub(p,q)),sub(O,p)));ck(le(lo,r)&&le(r,hi));
 const lowNode=div(q,p),hiNode=div(sub(p,q),sub(O,p));
 const L0=[[Z,sub(O,div(p,lowNode))],[lowNode,div(p,lowNode)]],L1=[[hiNode,div(sub(O,p),sub(O,hiNode))],[O,div(sub(p,hiNode),sub(O,hiNode))]];
 if(eq(r,lo)){compareMom(L0,M);return {degenerate:"lower-third",L:L0}}
 if(eq(r,hi)){compareMom(L1,M);return {degenerate:"upper-third",L:L1}}
 const varr=sub(q,sq(p)),u=div(sub(mul(p,q),r),varr),v=div(sub(mul(p,r),sq(q)),varr),P=x=>add(add(sq(x),mul(u,x)),v);
 ck(lt(Z,P(Z))&&lt(Z,P(O))&&lt(P(p),Z));ck(eq(add(add(q,mul(u,p)),v),Z));ck(eq(add(add(r,mul(u,q)),mul(v,p)),Z));
 const t=div(sub(q,r),sub(p,q)),wt=div(sub(p,q),mul(t,sub(O,t))),w1=sub(p,mul(t,wt)),w0=sub(sub(O,wt),w1);
 ck(lt(Z,t)&&lt(t,O)&&lt(Z,wt)&&lt(Z,w0)&&lt(Z,w1));
 const lob=[[Z,w0],[t,wt],[O,w1]];compareMom(lob,M);
 // independent direct construction of the two old mean/variance endpoint laws and mixture
 const mix=div(sub(r,lo),sub(hi,lo));const Lmix=[...L0.map(([x,w])=>[x,mul(w,sub(O,mix))]),...L1.map(([x,w])=>[x,mul(w,mix)])];compareMom(Lmix,M);
 return {lo,hi,u,v,t,lob,L0,L1,Lmix,P}
}
function gaussian(M,A){
 if(A.degenerate)return A.L.map(([x,w])=>[num(x),num(w)]);
 const p=num(M[1]),u=num(A.u),v=num(A.v),disc=Math.sqrt(u*u-4*v),y=(-u+disc)/2,x=v/y;
 const w=(y-p)/(y-x),L=[[x,w],[y,1-w]];
 nc(0<x&&x<p&&p<y&&y<1&&w>0&&w<1);
 for(let k=0;k<=3;k++)nc(Math.abs(L.reduce((s,[x,w])=>s+w*x**k,0)-num(M[k]))<1e-10,"numeric moment");
 return L
}
function gaussExact(M,A,x,y){
 ck(eq(A.P(x),Z)&&eq(A.P(y),Z));const w=div(sub(y,M[1]),sub(y,x));let G=[[x,w],[y,sub(O,w)]];compareMom(G,M);return G
}
function solve(rows){
 let a=rows.map(r=>r.slice()),n=a.length;
 for(let j=0;j<n;j++){let k=a.findIndex((r,i)=>i>=j&&!eq(r[j],Z));ck(k>=0);[a[k],a[j]]=[a[j],a[k]];let z=a[j][j];a[j]=a[j].map(x=>div(x,z));for(let i=0;i<n;i++)if(i!==j){let t=a[i][j];a[i]=a[i].map((v,l)=>sub(v,mul(t,a[j][l])))}}
 return a.map(r=>r[n])
}
const evalP=(c,x)=>sum(c.map((v,i)=>mul(v,pow(x,i))));
function hermite(nodes,f,df){
 let rows=[];for(let [x,m] of nodes){rows.push([O,x,sq(x),pow(x,3),f(x)]);if(m===2)rows.push([Z,O,mul(T,x),mul(TH,sq(x)),df(x)])}return solve(rows)
}
let raw=[],exactContracts=0,genericContracts=0,degenerates=0,hermiteChecks=0,smoothChecks=0;
const rootMap=(lo,hi,k)=>Q(k*k-lo*lo,hi*hi-lo*lo);
for(let lo=1;lo<=2;lo++)for(let hi=lo+4;hi<=lo+7;hi++){
 let D=hi*hi-lo*lo;
 for(let i=lo+1;i<hi-1;i++)for(let j=i+2;j<hi;j++)for(let l=i+1;l<j;l++){
  let x=rootMap(lo,hi,i),y=rootMap(lo,hi,j),t=rootMap(lo,hi,l);
  let a=mul(mul(x,sub(O,x)),sub(t,x)),b=mul(mul(y,sub(O,y)),sub(y,t)),w=div(b,add(a,b));
  let src=[[x,w],[y,sub(O,w)]],M=moments(src),A=envelope(M);ck(!A.degenerate);ck(eq(A.t,t));let G=gaussExact(M,A,x,y);ck(eq(w,G[0][1]));
  const root=new Map(Array.from({length:hi-lo+1},(_,i)=>[str(rootMap(lo,hi,lo+i)),lo+i]));
  let kernels=[];
  for(let k of [1,3,5]){
   const f=x=>Q(1,BigInt(root.get(str(x)))**BigInt(k)),df=x=>mul(Q(-k*D,2),Q(1,BigInt(root.get(str(x)))**BigInt(k+2)));
   const low=E(G,f),high=E(A.lob,f),c=hermite([[x,2],[y,2]],f,df),d=hermite([[Z,1],[t,2],[O,1]],f,df);
   ck(lt(low,high));ck(eq(E(G,z=>evalP(c,z)),low));ck(eq(E(A.lob,z=>evalP(d,z)),high));
   let points=[];for(let m=lo;m<=hi;m++){
    let z=rootMap(lo,hi,m),K=f(z),L=evalP(c,z),U=evalP(d,z);
    ck(le(L,K)&&le(K,U));ck(eq(L,K)===(m===i||m===j));ck(eq(K,U)===(m===lo||m===l||m===hi));hermiteChecks++;
    points.push([m,str(L),str(K),str(U)]);
   }
   kernels.push({power:k,low:str(low),high:str(high),lowerPoly:c.map(str),upperPoly:d.map(str),points})
  }
  raw.push({type:"exact-kernel-contract",lo,hi,i,j,l,M:M.map(str),G:laws(G),lob:laws(A.lob),kernels});exactContracts++;
 }
}
let seed=591;const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
for(let k=0;k<600;k++){
 let xs=Array.from({length:3+k%3},()=>Q(rand(21),20));let weights=xs.map(()=>1+rand(20)),W=weights.reduce((a,b)=>a+b,0);
 let L=xs.map((x,i)=>[x,Q(weights[i],W)]),M=moments(L),A=envelope(M);compareMom(L,M);
 if(A.degenerate){degenerates++;raw.push({type:"degenerate",source:laws(L),M:M.map(str),law:laws(A.L),case:A.degenerate});continue}
 let G=gaussian(M,A),U=A.lob.map(([x,w])=>[num(x),num(w)]),fxtures=[];
 for(let a of [0.3,1,5])for(let power of [0.5,1.5,2.5]){
  let f=x=>(a+3*x)**(-power),em=L=>L.reduce((s,[x,w])=>s+w*f(x),0),v=em(L.map(([x,w])=>[num(x),num(w)])),low=em(G),hi=em(U);
  let oldL=em(A.L1.map(([x,w])=>[num(x),num(w)])),oldU=em(A.L0.map(([x,w])=>[num(x),num(w)]));
  const tol=1e-10*Math.max(1,Math.abs(v),Math.abs(hi));nc(low<=v+tol&&v<=hi+tol);nc(oldL<=low+tol&&hi<=oldU+tol);fxtures.push({a,power,v,low,hi,oldL,oldU})
 }
 raw.push({type:"numeric-kernel-contract",source:laws(L),M:M.map(str),u:str(A.u),v:str(A.v),lob:laws(A.lob),G,fixtures:fxtures});genericContracts++;
}
for(let i=0;i<=12;i++){
 let p=Q(i,12);for(let L of [[[p,O]],[[Z,sub(O,p)],[O,p]]]){let M=moments(L),A=envelope(M);ck(!!A.degenerate);compareMom(A.L,M);degenerates++}
}
const lo=1,hi=6,i=2,j=5,l=3,D=35;
const x=rootMap(lo,hi,i),y=rootMap(lo,hi,j),t=rootMap(lo,hi,l),w=div(mul(mul(y,sub(O,y)),sub(y,t)),add(mul(mul(x,sub(O,x)),sub(t,x)),mul(mul(y,sub(O,y)),sub(y,t))));
const G=[[x,w],[y,sub(O,w)]],M=moments(G),A=envelope(M);ck(eq(A.t,t));let roots=new Map([[str(Z),1],[str(x),2],[str(t),3],[str(y),5],[str(O),6]]);
const EG=L=>E(L,x=>Q(1,BigInt(roots.get(str(x)))**3n)),gL=EG(G),gU=EG(A.lob),C=div(add(gL,gU),Q(4));
const scaled=[sub(mul(T,C),gU),sub(mul(T,C),gL)];ck(lt(scaled[0],Z)&&lt(Z,scaled[1]));
const J=M.slice(1).map((m,i)=>mul(m,Q(BigInt(D)**BigInt(i+1))));
const force={a:2,b:37,h:1,normalizedM:M.map(str),J:J.map(str),G:laws(G),lob:laws(A.lob),EGlo:str(gL),EGhi:str(gU),C:str(C),force:scaled.map(str),inwardAtC1: [str(sub(T,gU)),str(sub(T,gL))]};raw.push({type:"exact-force-witness",...force});
// Independent uniform-bump moment check. Uniform bump is not smooth; analytic proof uses compact smooth bump.
let bumps=[];
for(let den of [50,100,200,500,1000,2000]){
 let e=Q(1,den),A0=mul(T,e),B0=sub(O,A0),D0=sub(B0,A0),sig=div(sq(e),TH);
 let p=M[1],q=sub(M[2],sig),r=sub(M[3],mul(mul(TH,p),sig));
 const N=[O,div(sub(p,A0),D0),div(add(sub(q,mul(mul(T,A0),p)),sq(A0)),sq(D0)),div(sub(add(sub(r,mul(mul(TH,A0),q)),mul(mul(TH,sq(A0)),p)),pow(A0,3)),pow(D0,3))];
 let B=envelope(N);ck(!B.degenerate);let L=B.lob.map(([z,w])=>[add(A0,mul(D0,z)),w]);let mc=moments(L);
 ck(eq(mc[1],p));ck(eq(add(mc[2],sig),M[2]));ck(eq(add(mc[3],mul(mul(TH,mc[1]),sig)),M[3]));
 for(let [z,w] of L)ck(lt(Z,sub(z,e))&&lt(add(z,e),O));smoothChecks++;
 let GL=gaussian(N,B).map(([z,w])=>[num(A0)+num(D0)*z,w]),UL=L.map(([z,w])=>[num(z),num(w)]);
 let bumpK=(z,k)=>{let p=1-k,E=num(e),a=1+D*(z-E),b=1+D*(z+E);return (b**p-a**p)/(p*2*D*E)};
 let lower=GL.reduce((s,[z,w])=>s+w*bumpK(z,1.5),0),upper=UL.reduce((s,[z,w])=>s+w*bumpK(z,1.5),0);
 nc(num(gL)<=lower+1e-10&&upper<=num(gU)+1e-10);bumps.push({e:str(e),adjustedM:N.map(str),lob:laws(L),gauss:GL,lower,upper})
}
raw.push({type:"uniform-bump-numerical-and-exact-moments",bumps});
const compact={run:591,assertions,exactChecks,numericChecks,exactContracts,genericContracts,degenerates,hermiteChecks,smoothChecks,force,fullGroups:raw.length,scope:"isotropic Abel/Jeans, positive finite drop support, three independent exterior moments; no global equilibrium or native SHGD validation"};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,raw}:compact));
```

## Original compact result
```json
{"run":591,"assertions":51266,"exactChecks":37591,"numericChecks":13675,"exactContracts":70,"genericContracts":593,"degenerates":33,"hermiteChecks":1554,"smoothChecks":6,"force":{"a":2,"b":37,"h":1,"normalizedM":["1","36/245","468/8575","10044/300125"],"J":["36/7","468/7","10044/7"],"G":[["3/35","44/49"],["24/35","5/49"]],"lob":[["0","22/49"],["8/35","11/21"],["1","4/147"]],"EGlo":"277/2450","EGhi":"3719/7938","C":"28853/198450","force":["-35269/198450","35269/198450"],"inwardAtC1":["12157/7938","4623/2450"]},"fullGroups":672,"scope":"isotropic Abel/Jeans, positive finite drop support, three independent exterior moments; no global equilibrium or native SHGD validation"}
```
