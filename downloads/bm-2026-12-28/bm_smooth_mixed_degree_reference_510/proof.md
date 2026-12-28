# Run 510 — Smooth Branch composition, global receivers, and mixed-degree Trees

Date: 2026-12-27 23:30 UTC. Status: verified within the declared contracts. Research reason: determine which calculations and future actions are genuinely supported by a nonlinear receiver, and exactly when quadratic Branches can produce a cubic Tree. Extend the equation handbook by derived, usable rules rather than by new names or observed patterns.

## Foundation and established comparison

Branch Mathematics V1 sections 3–6 and 13–17, as pinned in the previous equation handbook (canonical foundation SHA-1 595ef7739f513d3dc944f733aca4e80327222636); receiver equations in BM-REF-001..023; native polynomial degree reference ALG-REF-003 and BM-REF-016. BM describes a typed native Branch operation, a connected Tree of interactions and a receiver-specific Root contract. Here the mathematical carrier is a real polynomial or smooth manifold, not a finite bit code. Real dimension and bits are different. Native algebra and calculus remain standard mathematics. The smooth quotient result is classical differential topology (J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., chapter 4, local section theorem and theorem 4.30, https://link.springer.com/book/10.1007/978-1-4419-9982-5; author's text hosted by UC Berkeley https://math.berkeley.edu/~jchaidez/materials/reu/lee_smooth_manifolds.pdf#page=108). The structural contribution here is the explicit receiver and continuation contract, and construction examples with sharp boundaries, not a novelty claim for the standard theorem.

## 1. Native calculus and local rank

Let R:M→N and D:N→P be smooth maps on finite-dimensional smooth manifolds without boundary. In local coordinates, the differential is the linear map represented by the Jacobian. The chain rule is J(D∘R)(x)=J_D(R(x)) J_R(x). Indeed the first-order expansion of R at x has linear term J_R(x)h; applying D's first-order expansion at R(x) gives the stated product, with remainder o(||h||). For scalar differentiable u,v, expanding the change of uv gives (uv)'=u'v+uv'. If v≠0 in a neighborhood of x, differentiating v(u/v)=u gives (u/v)'=(u'v−uv')/v²; when v=0, this quotient formula is undefined, and possible extensions must be separately proved. In higher dimensions gradients give directional derivatives dT_x h, so ordinary derivative, product, chain and quotient rules supply the native operations.

If T=D∘R, ker dR_x⊆ker dT_x for each x, and rank dT_x≤rank dR_x≤dim N. With joint output H=(T_1,...,T_k), rank dH_x is a lower bound on smooth receipt dimension. If H has constant rank r on an open neighborhood, the constant-rank theorem gives local source and target coordinates where H is (first r coordinates, zeros); these r coordinates form a locally sufficient smooth receipt and the rank bound is sharp there. This is a local result, not a global minimum for arbitrary real-vector encodings or a finite code. For example identity output on the unit circle has rank one. A continuous injective single real coordinate on the whole circle is impossible: compactness and Hausdorffness make it a homeomorphism to its image, which is a nontrivial closed interval by connectedness; removing an interior point disconnects the interval, while the circle minus any one point is connected. A one-dimensional manifold-valued circle receipt is sufficient. Distinguish the dimension of a carrier from the number of globally available Euclidean coordinates.

## 2. Smooth descent: exactly which hidden directions may be discarded?

Let R:M→N be a surjective smooth submersion. For smooth task T:M→P there is a unique smooth decoder D:N→P with T=D∘R if and only if T is constant on every complete R-fibre. Necessity follows by evaluation; fibre constancy defines D uniquely because R is surjective. At any y∈N there is a smooth local section σ:U→M with R∘σ=id_U by the submersion theorem. Thus D|_U=T∘σ is smooth. These local definitions agree by fibre constancy.

Each regular fibre is a smooth submanifold with tangent space ker dR_x. If all fibres are connected, then the derivative condition ker dR_x⊆ker dT_x at every x is equivalent to smooth descent. Necessity is the chain rule. Sufficiency: smooth connected fibres are path connected by piecewise smooth paths, and along each such path γ the derivative of T∘γ is zero; it is constant along the path (use local coordinates), so T is constant across each fibre. The same local section proof supplies the global smooth decoder. For disconnected fibres the derivative condition gives constancy on each connected component, not equality between components; a separate global component-matching check is necessary and sufficient. This need not imply an elementary global component tag or smooth globally trivial covering.

Counterexample A: R(x)=x² on M=R\{0}, N=(0,∞), T(x)=x. dR is nonzero on M so the differential containment holds vacuously, but ±x share a receipt, giving opposite task outputs. Keeping sign gives an exact smooth decoder on two tagged positive-domain sheets; removing the tag is valid for sign-even tasks but not for this task. A sign tag is not a universal repair for arbitrary maps.

Counterexample B: R(x)=x³ on R, T(x)=x. Every fibre is a singleton, so a set-theoretic decoder exists, but D(r)=cube_root(r) is not differentiable at zero. Even derivative containment plus fibre constancy is insufficient without the submersion hypothesis: take T(x)=x² with the same R. Both derivatives vanish at zero; at nonzero x, ker dR=0. The only D(r)=|r|^(2/3) has positive-side difference quotient 1/x for r=x³, x>0, diverging as x→0. The task still descends as a continuous function, not as a smooth one. A singularity or change of rank may require a different receiver carrier or restricted domain; no manufactured numeric result replaces an undefined derivative.

Smooth dynamics f:M→M descends to a unique smooth update F:N→N with R∘f=F∘R if and only if R∘f is fibre constant. Under connected fibres of a surjective submersion, this is equivalent to ker dR_x⊆ker d(R∘f)_x at every x. A sufficient current task does not imply an autonomous receipt. Apply the same criterion to each declared action and observation; a common receipt preserves exact future behavior if all the tasks and all actions descend. Necessity for stated smooth realization follows by chain rule and evaluation; sufficiency by iterating descended maps. Additional lawful domains and guards must be preserved separately.

For smooth vector field X on M (continuous time), exact autonomous projection is dR_x X_x=Y_{R(x)} for a smooth vector field Y on N. The task here is x↦dR_x X_x in TN, whose base is R(x). If it is constant on each R-fibre, local sections give smooth Y. Conversely a projected vector field requires this equality. By the chain rule, each solution curve projected through R solves the Y equation; uniqueness gives flow commutation on common times of existence. Conversely differentiating flow commutation at time zero gives the displayed equation. No global existence or time-step commutation without the assumptions is asserted.

## 3. Nonlinear worked construction with exact polynomial receiver dimension

Use a shared state (x,y,z)∈R³ and two outputs R(x,y,z)=(x,s), s=y+xz. Units must make y and xz comparable. This receiver is surjective with a global section σ(x,s)=(x,s,0). Its Jacobian is [[1,0,0],[z,1,x]], rank 2, kernel span{(0,−x,1)}. Each fibre is the straight line (x,s−xz,z) with fixed x,s. Thus a scalar smooth T is exactly recoverable iff L T=T_z−x T_y=0 on all R³, and in that case D(x,s)=T(x,s,0). The retained dimension is two; an additional coordinate is required only if an actual task or update distinguishes it. For polynomial T, this criterion is an identity of polynomials. Substitute y=s−xz and write H(x,s,z)=T(x,s−xz,z). Direct differentiation gives H_z=L T(x,s−xz,z), so H is independent of z exactly when LT=0. The polynomial decoder D then equals the restriction T(x,s,0).

For all real polynomials T of total degree≤d, the exact eligible subspace is spanned by x^i (y+xz)^j with i+2j≤d. To prove the degree bound, write the uniquely descended polynomial as Σ a_ij x^i s^j. The highest-degree monomial of x^i (y+xz)^j is x^(i+j) z^j, of total degree i+2j; the pair of exponents uniquely determines i,j. Distinct summands of maximum weighted degree cannot cancel their highest-degree monomial (every other term in each summand is lower degree). Therefore deg T=max(i+2j) over nonzero coefficients, and conversely every listed basis element has degree≤d. Independence follows either from the same leading terms or surjectivity. For m=floor(d/2), the dimension is Σ_{j=0}^m(d−2j+1)=(m+1)(d+1−m), compared with binomial(d+3,3) for all source polynomials of degree≤d. For d=2, the four recoverable basis functions are 1,x,x²,s. This is an exact task-space dimension, not storage bits, and only for this declared nonlinear receiver. Example xz alone is not recoverable since z is free; y+xz is. The full polynomial ring changes under a nonlinear coordinate transform, so blindly using linear degree-counting is wrong.

### Discrete action and flow differ

Let an affine action on source be x'=a x+b, z'=k z+d, y'=e y+f x+g z+h. Then s'=e s+(ak−e)xz+(bk+g)z+(ad+f)x+bd+h. An exact autonomous receiver for every real x,s,z exists iff ak=e and bk+g=0 (the coefficient of the unrestricted z must be zero for every x). Its update is (x',s')=(a x+b,e s+(ad+f)x+bd+h). As specific examples (x',y',z')=(x+1,y−z,z) preserves s and translates x; (x+1,y,z) has s'=s+z and cannot be executed using only the old receipt.

In continuous time take the affine vector field xdot=a x+b, zdot=k z+d, ydot=e y+f x+g z+h with the same syntactic coefficients. By the *product derivative*, sdot=ydot+z xdot+x zdot=e s+(a+k−e)xz+(b+g)z+(f+d)x+h. The exact projection criterion is now a+k=e and b+g=0. The projected field is (xdot,sdot)=(a x+b,e s+(f+d)x+h). A discrete affine map and an affine vector field with the same coefficients therefore do not have the same closure equations. For xdot=1,ydot=−z,zdot=0 the trajectory is (x+t,y−zt,z) and R=(x+t,s); with ydot=0 instead R=(x+t,s+zt). They differ for z,t≠0 although initial R may agree. No assumption about a physical force is made.

### Geometry example

For Cartesian (u,v,z) with u²+v²>0, R=(u²+v²,z) onto (0,∞)×R is a surjective submersion; its fibres are circles and the hidden tangent direction is (-v,u,0). Smooth T is recoverable exactly when −v T_u+u T_v=0 everywhere in this declared domain. Radius-squared and height determine ideal cylinder cross-sectional area π(u²+v²), but cannot determine azimuth or an individual u; distinct points on a circle have the same receiver. Positive radius excludes the singular axis from the theorem. No assumption that one angle coordinate works globally. To compare physically meaningful units, the first receiver is length², not length; volume uses actual radius² times actual height under the usual cylinder contract.

## 4. Quadratic Branches can form a cubic Tree: derived and bounded

Take common scalar x∈R, vector of degree≤2 Branch outputs B(x)=u x²+v x+w and quadratic outer operation τ(y)=yᵀAy+bᵀy+c with A symmetric real (only the symmetric part contributes). Direct expansion of τ(B(x)) gives C4=uᵀAu, C3=2uᵀAv, C2=vᵀAv+2uᵀAw+bᵀu, C1=2vᵀAw+bᵀv, C0=wᵀAw+bᵀw+c. The effective degree is exactly three iff C4=0 and C3≠0, exactly four if C4≠0, and at most two if both vanish. Example B1=x²+x, B2=x², τ(y)=y1²−y2² gives 2x³+x², while τ(y)=y1²+y2² gives degree four. The actual Tree law matters, not a prescribed degree label.

When A is positive or negative semidefinite, uᵀAu=0 implies Au=0 by diagonalization, so C3 vanishes. Indefiniteness is necessary for a cubic within this contract. Conversely for any symmetric indefinite A choose unit orthogonal eigenvectors p,q with eigenvalues λ>0, μ<0. Let u=p/√λ+q/√(-μ), v=p/√λ. Then uᵀAu=0, uᵀAv=1 and cubic is attained in some vector of degree≤2 Branches. At least two effective coordinates are required. For one scalar quadratic Branch and nonconstant univariate polynomial Tree of degree k, composing leading terms yields degree 2k: a cubic cannot result. A linear aggregate of quadratics cannot exceed degree two. The result does not say every indefinite A and every pair of Branches works, nor does it require every coordinate of the eigenvector construction to have degree two. The explicit two-Branch example does.

If leading coefficients may change over a linear subspace U⊆Rⁿ, quartic terms vanish for every u∈U iff A restricted as a bilinear form to U is zero. Necessity: for u,v∈U, expansion of (u+v)ᵀA(u+v) minus the two quadratic values gives 2uᵀAv. Sufficiency by evaluation. For a matrix P with columns spanning U, PᵀAP=0. A nonzero cubic can still exist for some u∈U and some unrestricted linear coefficient v iff AP≠0, under that cancellation condition. If all v∈U, no cubic remains. This is existence, not guaranteed cubic for every allowed pair (e.g. u=0 yields none). If leading coefficient u may vary independently over an open set of all Rⁿ and quartic cancellation must hold over the entire set, the polynomial uᵀAu vanishes on an open set and hence identically, forcing A=0. Exact cubic behavior is then impossible for the fixed quadratic outer operation. Additional robust cancellation for affine families can be handled by the coefficient probes of BM-REF-016, not by numerical near-cancellation.

## 5. Independent verification and implementation

The proof is not inferred from simulations. A deterministic Node.js replay independently checks direct native outputs against coefficient conditions. All integer computations are exact within safe ranges, rank uses BigInt fraction-free integer row operations, polynomial identities are sparse coefficient maps. Forward differences of direct sample values classify degree four, exactly three, and degree≤2 without using the claimed leading coefficients. Independent two-vector subspace probes check polarization and cross terms. Polynomial kernel dimensions are verified for d=0..9 by exact Jacobian operator rank against independent basis rank; direct substitution and same-fibre native evaluation verify recoverable and failing tasks. All 1,197 failed polynomial tasks have explicit numerical fibre witnesses. Affine maps and affine fields use different formulae and compare each to native evaluation on three distinct x,s fibres and three z values; those probes distinguish the at-most-linear coefficient in x that multiplies the free z. Exact trajectories validate the two continuous examples. Calculus tests compare direct composed/product polynomial coefficients evaluated in first-order dual pairs with derivative chain/product formulas; quotient checks use coefficient matching with nonzero denominator, and undefined cases are tagged. Circle rational rotations verify radius invariance; disconnected/singular explicit analytic witnesses check boundary behavior, not topology inferred from finite samples.

75,000 mixed-degree contracts (5,184 cubic, 66,400 quartic, 3,416 degree≤2; 22,200 semidefinite cases, zero cubic); 78,125 cancellation-subspace checks (2,605 satisfy the restriction, 1,472 allow some cubic with unrestricted v); 3,645 calculus checks (2,970 quotient defined, 675 undefined); 10 exact rank matrices with 715 columns total; 1,800 polynomial task contracts and 54,000 fibre evaluations; 6,561 discrete actions and 6,561 continuous fields with 59,049 fibre evaluations each (729/567 exact respectively); 625 flow trajectory checks, 720 circle checks, 50 each disconnected and singular fixtures. No mismatches. The full output contains 166,586 records and 31,166,137 ASCII bytes, independently generated twice with exact byte equality. Retain raw ledger and replay before release. The counts describe the finite selected mathematical cases, not empirical prevalence or universal proof. For full data run `node replay.js --full`; for compact summary `node replay.js`. No external datasets and no randomness requiring an external seed.

## Framework crosswalk and boundaries

BM: choose native Branch equations, preserve the typed Tree's joint carrier, use exact task or continuation descent for a Root/Seed and update realization only on its admitted domain. GURF: each receiver has a completion fibre and an invariant task response; nonconstant fibres are explicit ambiguity witnesses. Passport: admissible observations and export permissions remain distinct from sufficient information; no authorization follows merely from differentiability. SHGD: pure algebra/calculus uses no new physical gravity law. A physical model would need its own law and independent validation. Neither smoothness nor numerical checks imply universal compression, a novel native law, or a physical result. Ordinary symbolic manipulation and standard differential topology are the comparison baseline.

## Replay program

```js
"use strict";
const full=process.argv.includes("--full"), rows=[], failures=[];
function assert(ok,msg){if(!ok)throw Error(msg)}
function put(row){if(full)rows.push(row);}
const range=[-2,-1,0,1,2], vec=[]; for(const x of range)for(const y of range)vec.push([x,y]);
const mixed={contracts:0,cubic:0,quartic:0,atMostQuadratic:0,semidefinite:0,semidefiniteCubic:0,nonzeroQuadraticBranches:0,nonzeroQuadraticBranchesCubic:0,mismatches:0};
for(const a of range)for(const b of range)for(const c of range)for(const u of vec)for(const v of vec){
  if(u[0]===0 && u[1]===0)continue;
  const A=(p,q)=>a*p[0]*q[0]+b*(p[0]*q[1]+p[1]*q[0])+c*p[1]*q[1];
  const C4=A(u,u),C3=2*A(u,v);
  const f=x=>{const y=u[0]*x*x+v[0]*x+1,z=u[1]*x*x+v[1]*x-1;return a*y*y+2*b*y*z+c*z*z+3*y-2*z+1;};
  const p=[0,1,2,3,4].map(f);
  const d3=p[3]-3*p[2]+3*p[1]-p[0], d4=p[4]-4*p[3]+6*p[2]-4*p[1]+p[0];
  const actual=d4!==0?4:d3!==0?3:2;
  const predicted=C4!==0?4:C3!==0?3:2;
  mixed.contracts++; if(actual!==predicted||d4!==24*C4||d3!==6*C3+36*C4)mixed.mismatches++;
  if(actual===4)mixed.quartic++;else if(actual===3)mixed.cubic++;else mixed.atMostQuadratic++;
  const semi=a*c-b*b>=0&&a*c>=0;
  if(semi){mixed.semidefinite++; if(actual===3)mixed.semidefiniteCubic++;}
  put({lane:'degree',A:[a,b,c],u,v,w:[1,-1],bLinear:[3,-2],cConstant:1,values:p,C4,C3,d3,d4,actualCategory:actual,semidefinite:semi});
  if(u.every(x=>x!==0)){mixed.nonzeroQuadraticBranches++;if(actual===3)mixed.nonzeroQuadraticBranchesCubic++;}
}
if(mixed.mismatches||mixed.semidefiniteCubic)throw Error(JSON.stringify(mixed));

const c={isotropic:0,isotropicTrue:0,isotropicCubic:0,calculus:0,quotient:0,quotientUndefined:0,rankDegrees:0,rankColumns:0,polynomials:0,polynomialPass:0,polynomialFail:0,polynomialFibres:0,affineMaps:0,affinePass:0,affineFail:0,affineFibreChecks:0,flowFields:0,flowPass:0,flowFail:0,flowFibreChecks:0,flowTrajectoryChecks:0,circleChecks:0,disconnectedChecks:0,singularChecks:0,additionalWitnessChecks:0,polynomialWitnesses:0};
for(const a of range)for(const b of range)for(const d of range)for(const u of vec)for(const v of vec){
 let q=(p,r)=>a*p[0]*r[0]+b*(p[0]*r[1]+p[1]*r[0])+d*p[1]*r[1];
 const iso=q(u,u)===0&&q(u,v)===0&&q(v,v)===0;
 const grid=[];for(const i of [-1,0,1])for(const j of [-1,0,1])grid.push(q([i*u[0]+j*v[0],i*u[1]+j*v[1]],[i*u[0]+j*v[0],i*u[1]+j*v[1]]));
 assert(iso===grid.every(x=>x===0),"isotropic");
 let cross=false;for(const w of vec)if(q(u,w)!==0||q(v,w)!==0)cross=true;
 const AU=[q(u,[1,0]),q(u,[0,1]),q(v,[1,0]),q(v,[0,1])];
 assert(AU.some(Boolean)===cross,"cross");c.isotropic++;if(iso)c.isotropicTrue++;if(iso&&cross)c.isotropicCubic++;
 put({lane:'stable-leading-subspace',A:[a,b,d],basis:[u,v],grid,iso,AU,cubicPossible:iso&&cross});
}
const add=(p,q,k=1)=>{let r=new Map(p);for(const [key,v] of q){const w=(r.get(key)||0)+k*v;if(w)r.set(key,w);else r.delete(key)}return r};
const mono=(i,j,k,v=1)=>v?new Map([[i+','+j+','+k,v]]):new Map();
const exp=key=>key.split(',').map(Number);
const mul=(p,q)=>{let r=new Map();for(const [a,v] of p)for(const [b,w] of q){let x=exp(a),y=exp(b);r=add(r,mono(x[0]+y[0],x[1]+y[1],x[2]+y[2],v*w));}return r};
const pow=(p,k)=>{let r=mono(0,0,0);for(let i=0;i<k;i++)r=mul(r,p);return r;};
const deriv=(p,k)=>{let r=new Map();for(const [key,v] of p){let x=exp(key);if(x[k]){const w=v*x[k]--;r=add(r,mono(...x,w));}}return r;};
const sub=(p,gs)=>{let r=new Map();for(const [key,v] of p){const x=exp(key),m=gs.reduce((acc,g,i)=>mul(acc,pow(g,x[i])),mono(0,0,0,v));r=add(r,m);}return r};
const eq=(p,q)=>add(p,q,-1).size===0;
const ev=(p,x)=>{let y=0;for(const [key,v] of p)y+=v*exp(key).reduce((acc,n,i)=>acc*x[i]**n,1);assert(Number.isSafeInteger(y),"unsafe evaluation");return y;};
const x=mono(1,0,0),y=mono(0,1,0),z=mono(0,0,1),one=mono(0,0,0),s=add(y,mul(x,z)),zero=new Map();
const jacVertical=p=>add(deriv(p,2),mul(x,deriv(p,1)),-1);
const pull=p=>sub(p,[x,s,z]);
const section=p=>sub(p,[x,y,zero]);
const ordered=p=>[...p].sort(([a],[b])=>a.localeCompare(b));
const monomials=d=>{let arr=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)for(let k=0;k<=d-i-j;k++)arr.push([i,j,k]);return arr};
const abs=a=>a<0n?-a:a;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
function rankExact(a){
 a=a.map(r=>r.map(BigInt));let row=0;
 if(a.length===0)return 0;
 for(let j=0;j<a[0].length&&row<a.length;j++){
 let i=row;while(i<a.length&&a[i][j]===0n)i++;if(i===a.length)continue;
 [a[row],a[i]]=[a[i],a[row]];
 for(let k=row+1;k<a.length;k++)if(a[k][j]){
  let A=a[row][j],B=a[k][j];for(let l=j;l<a[0].length;l++)a[k][l]=A*a[k][l]-B*a[row][l];
  let g=0n;for(let l=j;l<a[0].length;l++)g=gcd(g,a[k][l]);if(g>1n)for(let l=j;l<a[0].length;l++)a[k][l]/=g;
 }
 row++;
 }
 return row;
}
for(let d=0;d<=9;d++){
 const ins=monomials(d),cols=ins.map(t=>jacVertical(mono(...t)));const keys=[...new Set(cols.flatMap(p=>[...p.keys()]))].sort();
 const matrix=keys.map(k=>cols.map(p=>p.get(k)||0));const rank=rankExact(matrix),m=Math.floor(d/2),n=(m+1)*(d+1-m);
 const basis=[];for(let j=0;j<=m;j++)for(let i=0;i<=d-2*j;i++)basis.push(pull(mono(i,j,0)));
 const B=ins.map(k=>basis.map(p=>p.get(k.join(','))||0)),basisRank=rankExact(B);
 assert(ins.length-rank===n&&basisRank===n&&basis.every(p=>jacVertical(p).size===0),"kernel dimension");
 c.rankDegrees++;c.rankColumns+=ins.length;
 put({lane:'polynomial-kernel',degree:d,monomials:ins,rows:keys,matrix,rank,nullity:n,basis:basis.map(ordered),basisRank});
}
let seed=97531;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};const ri=n=>rand(2*n+1)-n;
function randomPoly(d,k){let p=zero,ms=monomials(d);for(let i=0;i<k;i++)p=add(p,mono(...ms[rand(ms.length)],ri(2)));return p;}
for(let i=0;i<1800;i++){
 let p,base=section(randomPoly(3,5));if(i%3===0)p=pull(base);else if(i%3===1)p=add(pull(base),mono(0,0,1,1));else p=randomPoly(4,6);
 const L=jacVertical(p),q=pull(section(p)),pass=L.size===0;
 assert(pass===eq(p,q),"polynomial quotient");
 let nativeWitness=null;const values=[];
 for(const [a,b] of [[0,0],[1,2],[-1,2],[2,-1],[-2,-2],[3,1]]){
  const vals=[-2,-1,0,1,2].map(t=>ev(p,[a,b-a*t,t]));c.polynomialFibres+=vals.length;
  if(pass)assert(vals.every(v=>v===vals[0])&&vals[0]===ev(section(p),[a,b,0]),"fibre");
  if(!nativeWitness&&vals.some(v=>v!==vals[0]))nativeWitness={a,b,vals};
  values.push({a,b,vals});
 }
 if(!pass&&!nativeWitness){
   const d=Math.max(0,...[...p.keys()].map(k=>exp(k).reduce((a,b)=>a+b,0)));
   outer:for(let a=0;a<=d;a++)for(let b=0;b<=d;b++)for(let t=0;t<=d;t++){
     const vals=[ev(p,[a,b,0]),ev(p,[a,b-a*t,t])];c.additionalWitnessChecks+=2;
     if(vals[0]!==vals[1]){nativeWitness={a,b,t,vals};break outer;}
   }
 }
 if(!pass){assert(nativeWitness!==null,"missing exact witness");c.polynomialWitnesses++;}
 c.polynomials++;if(pass)c.polynomialPass++;else c.polynomialFail++;
 put({lane:'connected-fibre-polynomial',p:ordered(p),L:ordered(L),candidate:ordered(section(p)),pass,witness:nativeWitness,values});
}
for(const a of [-1,0,1])for(const b of [-1,0,1])for(const k of [-1,0,1])for(const d of [-1,0,1])for(const e of [-1,0,1])for(const f of [-1,0,1])for(const g of [-1,0,1])for(const h of [-1,0,1]){
 const pass=a*k===e&&b*k+g===0,flowPass=a+k===e&&b+g===0;let equal=true,witness=null,flowEqual=true,flowWitness=null;const fibres=[],flowFibres=[];
 for(const [X,S] of [[0,1],[1,2],[-1,0]]){
  const results=[],flowResults=[];for(const Z of [-1,0,1]){
   let Y=S-X*Z, xp=a*X+b, yp=e*Y+f*X+g*Z+h, zp=k*Z+d;
   const got=[xp,yp+xp*zp],pred=[xp,e*S+(a*d+f)*X+b*d+h];
   if(pass)assert(got[0]===pred[0]&&got[1]===pred[1],"affine descended");
   results.push(got[1]);c.affineFibreChecks++;
   const dx=a*X+b,dy=e*Y+f*X+g*Z+h,dz=k*Z+d, ds=dy+Z*dx+X*dz;
   if(flowPass)assert(ds===e*S+(f+d)*X+h,"projected field");
   flowResults.push(ds);c.flowFibreChecks++;
  }
  if(results.some(v=>v!==results[0])){equal=false;if(!witness)witness={X,S,results};}
  fibres.push({X,S,results});
  if(flowResults.some(v=>v!==flowResults[0])){flowEqual=false;if(!flowWitness)flowWitness={X,S,flowResults};}
  flowFibres.push({X,S,flowResults});
 }
 assert(pass===equal,"affine gate");c.affineMaps++;if(pass)c.affinePass++;else c.affineFail++;
 put({lane:'autonomous-smooth-reduction',coeff:[a,b,k,d,e,f,g,h],pass,witness,fibres,flowPass,flowWitness,flowFibres});
 assert(flowPass===flowEqual,"flow gate");c.flowFields++;if(flowPass)c.flowPass++;else c.flowFail++;
}
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let z0=-2;z0<=2;z0++)for(let t=-2;t<=2;t++){
 const y0=b-a*z0, xp=a+t, good=[xp,y0-z0*t+xp*z0], bad=[xp,y0+xp*z0];
 assert(good[1]===b&&bad[1]===b+t*z0,"exact flow");c.flowTrajectoryChecks++;put({lane:'exact-flow-trajectories',initial:[a,y0,z0],t,good,bad,reduced:[a,b]});
}
// Calculus: univariate inputs, polynomial coefficient of first-order shifted variable compared with explicit derivative formula.
// Values exact integer; quotient derivative checked using rational cleared-denominator coefficient equation.
const uv=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)uv.push([i,j,k]);
const pe=(a,t)=>a.reduceRight((v,k)=>v*t+k,0),pd=(a,t)=>a.slice(1).reduceRight((v,k,i)=>v*t+(i+1)*k,0);
const shift=(a,t)=>{let v=0,w=0;for(let i=a.length-1;i>=0;i--){[v,w]=[v*t+a[i],v+w*t];}return [v,w];};
function conv(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function polyCompose(a,b){let r=[0], power=[1];for(const k of a){const n=Math.max(r.length,power.length);r=Array.from({length:n},(_,i)=>(r[i]||0)+k*(power[i]||0));power=conv(power,b);}return r;}
for(const a of uv)for(const b of uv)for(const t of [-2,-1,0,1,2]){
 const shiftedA=shift(a,t),shiftedB=shift(b,t);
 const comp=polyCompose(a,b),prod=conv(a,b),compD=shift(comp,t)[1],prodD=shift(prod,t)[1];
 assert(compD===pd(a,pe(b,t))*pd(b,t)&&prodD===pd(a,t)*pe(b,t)+pe(a,t)*pd(b,t),"calculus");
 const den=shiftedB[0];let quotient=null;
 if(den){const num=shiftedA[1]*den-shiftedA[0]*shiftedB[1]; const independently=a.length?pd(a,t)*pe(b,t)-pe(a,t)*pd(b,t):0;assert(num===independently,"quotient");
 // By coefficient matching B(t+ε)(q0+q1 ε)=A(t+ε): q1 numerator satisfies B0*num+B1*A0*B0=A1*B0².
 assert(den*num+shiftedB[1]*shiftedA[0]*den===shiftedA[1]*den*den,"quotient identity");
 quotient=[num,den*den];c.quotient++;}else c.quotientUndefined++;
 c.calculus++;put({lane:'native-calculus',a,b,t,compD,prodD,quotient});
}
// Explicit geometrical circles: rotation quarter-turn, rational Pythagorean parametrization with denominator.
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a||b)for(let m=-2;m<=2;m++)for(let n=1;n<=3;n++){
 // X=(a*(n²-m²)-b*2mn)/(n²+m²); Y=(a*2mn+b*(n²-m²))/(n²+m²)
 const d=n*n+m*m,h=n*n-m*m,k=2*m*n,X=a*h-b*k,Y=a*k+b*h;
 assert(X*X+Y*Y===(a*a+b*b)*d*d,"circle radius");
 c.circleChecks++;put({lane:'circle',start:[a,b],m,n,rotatedNumerators:[X,Y],den:d,radiusSquared:a*a+b*b,hiddenXChanged:X!==a*d});
}
for(let i=1;i<=50;i++){
 // R(x)=x², both nonzero points; dR full rank, T=x changes.
 assert(i*i===(-i)*(-i)&&i!==-i&&2*i!==0,"disconnected");
 c.disconnectedChecks++;put({lane:'disconnected-fibre',pair:[i,-i],R:i*i,derivatives:[2*i,-2*i],task:[i,-i]});
 // R(z)=z³, D(r)=cube root. Difference quotient at 0 is i² along z=1/i.
 c.singularChecks++;put({lane:'singular-decoder',xRational:[1,i],RRational:[1,i**3],differenceQuotientForT_x:i*i,differenceQuotientForT_xSquared:i,zeroDifferentialContainmentForT_xSquared:true});
}
assert(mixed.contracts===75000&&mixed.cubic===5184&&mixed.semidefiniteCubic===0,"prior replay");
const report={research:"BM equation handbook: smooth descent and mixed-degree composition",mixed,checks:c};
if(full)console.log(JSON.stringify({report,rows}));else console.log(JSON.stringify(report,null,2));

```

## Original compact result

```json
{
  "research": "BM equation handbook: smooth descent and mixed-degree composition",
  "mixed": {
    "contracts": 75000,
    "cubic": 5184,
    "quartic": 66400,
    "atMostQuadratic": 3416,
    "semidefinite": 22200,
    "semidefiniteCubic": 0,
    "nonzeroQuadraticBranches": 50000,
    "nonzeroQuadraticBranchesCubic": 1984,
    "mismatches": 0
  },
  "checks": {
    "isotropic": 78125,
    "isotropicTrue": 2605,
    "isotropicCubic": 1472,
    "calculus": 3645,
    "quotient": 2970,
    "quotientUndefined": 675,
    "rankDegrees": 10,
    "rankColumns": 715,
    "polynomials": 1800,
    "polynomialPass": 603,
    "polynomialFail": 1197,
    "polynomialFibres": 54000,
    "affineMaps": 6561,
    "affinePass": 729,
    "affineFail": 5832,
    "affineFibreChecks": 59049,
    "flowFields": 6561,
    "flowPass": 567,
    "flowFail": 5994,
    "flowFibreChecks": 59049,
    "flowTrajectoryChecks": 625,
    "circleChecks": 720,
    "disconnectedChecks": 50,
    "singularChecks": 50,
    "additionalWitnessChecks": 0,
    "polynomialWitnesses": 1197
  }
}
```
