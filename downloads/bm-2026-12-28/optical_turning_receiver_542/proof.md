# Run 542 · Optical turning-point receiver and finite paired sampling
2026-12-28 15:30 UTC. Status: standard static spherical geometry plus additive receiver derivations, exact synthetic replay; staged.

## Why and source contract
A light-deflection curve, travel time curve, and local clock readings appear to be separate observations. Determine exactly which metric coordinates they identify in one monotone optical branch, and how many finite paired readings force a finite-dimensional reconstruction. This is not a physical fit, nor a proof of SHGD. Source-pin BM receiver contract to frozen V1 §§2–6, 9, 22, canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636, https://branch-mathematics-bm.github.io/branch-mathematics.html. Standard primary comparators: V. Perlick, exact spherical static lens integrals, https://arxiv.org/abs/gr-qc/0307072; W. Hasse and V. Perlick, photon-sphere and multiple imaging boundary, https://arxiv.org/abs/gr-qc/0108002; M. de Hoop and J. Ilmavirta, generalized Abel transforms in spherical geometry, https://arxiv.org/abs/1702.07625. Known mathematical mechanisms are credited, no novelty claim.

## 1. Optical geometry and turning-path equations
Use c=1 units and a calibrated time t. Let ds²=−α(r)²dt²+A(r)²dr²+r²dΩ², α,A>0. Assume u=r/α strictly increases, derivative positive, in the declared interval including known outer circumference radius U. Optical metric is dt²=F(u)²du²+u²dΩ² along null paths, F=A(dr/du)/α>0. Divide the spacetime metric by α²: conformal null paths in the ultrastatic product are optical geodesics parameterized by t (equatorial plane via spherical symmetry). Conserved b=u²dϕ/dt = L/E for positive angular sense. Thus |du/dt|=√(1−b²/u²)/F. Path turning at u=b>0 and reaching U without crossing another turning point has half sweep Θ(b)=∫_b^U b F(u)/(u√(u²−b²)) du and half coordinate travel time T(b)=∫_b^U u F(u)/√(u²−b²) du. For same-radius entry/exit multiply by two; unequal fixed endpoints require two different upper limits. Require actual path branch, unwrapped sweep, known impact calibration (a local endpoint angle at known U has sinθ=b/U). These integrals do not describe paths crossing a photon sphere, opaque region, or different turning branch. Not a claim all rays make it to a particular physical observer.

Put x=u²,y=b²,B=U²>0, f(x)=F(√x). Then 2T(√y)=∫_y^B f(x)/√(x−y) dx; 2Θ(√y)/√y=∫_y^B [f(x)/x]/√(x−y) dx. On any positive compact interval with f continuous, both are right Abel transforms of continuous functions. If H_g(y)=∫_y^B g(x)/√(x−y) dx, Fubini gives ∫_x^B H_g(y)/√(y−x)dy = ∫_x^B g(v)[∫_x^v dy/√((v−y)(y−x))]dv = π∫_x^B g(v)dv. The inner beta integral equals π by y=x+(v−x)sin²θ. Differentiate to get g(x)=−1/π d/dx∫_x^B H_g(y)/√(y−x)dy. Either full calibrated curve recovers f on that optical interval (multiply f/x by x for angle inverse). Data up to B or known removable tail needed; this is an exact inverse, not a stable derivative under arbitrary noise.

## 2. Angle/time dependency
Define K(b)=T(b)−bΘ(b)=∫_b^U F(u)√(u²−b²)/u du. Its moving-boundary integrand vanishes at u=b and derivative integrable for smooth F and interior b. Hence K′(b)=−Θ(b), T′(b)=bΘ′(b). Equivalently K(b)=∫_b^U Θ(v)dv (K(U)=0), T(b)=bΘ(b)+∫_b^U Θ(v)dv. Conversely for known T with T(U)=0, Θ(b)=T(b)/b−∫_b^U T(v)/v² dv, by integrating Θ′=T′/b. In flat optical space F=1, Θ=arccos(b/U) and T=√(U²−b²); derivative identity holds. Full noiseless curves are redundant for optical structure, though independent source measurements can check calibration and model errors. At finite samples the integral between points is unknown, so two readings can be independent finite constraints. No assumption U=∞; if using infinity, subtract a specified exterior contribution before the finite-cutoff inverse, avoid divergent absolute times.

## 3. Geometric lapse gauge
Even all optical rays give only F(u) in this class. For any smooth α(u)>0 with r(u)=uα(u) strictly increasing and r′>0, form ds²=α(u)²[−dt²+F(u)²du²+u²dΩ²]. The same null optical paths and coordinate time persist, while static clocks satisfy dτ=α(u)dt, spatial areal radius changes, and radial coefficient in areal gauge is A(r(u))=α(u)F(u)/r′(u). A common endpoint lapse must also match if comparing proper travel times at that endpoint. Local clock redshift g=ν_observed/ν_emitted=α(u_em)/α(u_obs) for calibrated static emitters/observers, so a known reference anchors the lapse where clocks are measured. A continuously known lapse recovers the two metric coefficients in areal gauge; finitely many clocks do not. Explicit smooth finite-anchor construction on 1≤u≤U: α_±(u)=1±ε∏_i(u−u_i)². Choose ε>0 so ε sup|P|<1/2 and ε sup|P+uP′|<1/2, then α_±,r′_± are positive and equal to baseline at all specified anchors. Include endpoint among anchors when required; derivative at anchor also agrees. Other points generally differ despite identical null data. No assertion these arbitrary metrics solve GR vacuum or any matter law; field equations or dynamical data can remove gauge freedom. Same conformal metric family is not same stress-energy or massive-particle motion.

## 4. Exact finite paired-readings theorem in a declared polynomial family
Let f(x)=x P(x), where P has degree ≤d in z_x=B−x, P(x)=Σ_j p_j(B−x)^j. Here all coordinates can be dimensionlessly normalized. At b²=y, z=B−y>0, substitute x=y+t² and t=√z s. Then normalized readings
a(y)=Θ(√y)/(√y√z)=∫_0^1 P(y+z s²)ds = Σ_j C_j p_j z^j,
t(y)=T(√y)/√z=y a(y)+z Q(z),
Q(z)=Σ_j D_j p_j z^j, C_j=∫_0^1 (1−s²)^j ds, D_j=∫_0^1 s²(1−s²)^j ds = C_j/(2j+3).
C_0=1, C_j=2j C_{j−1}/(2j+1) by integration by parts; D_j=C_j−C_{j+1}. Every C_j,D_j>0, so diagonal coefficient map P↔Q is invertible preserving degree. Also C_j=(2j+3)D_j, giving a=3Q+2zQ′. Therefore each paired observation determines Q(z)=(t−ya)/z and Q′(z)=(a−3Q)/(2z), not just one scalar. For k distinct interior impacts b_i, z_i>0, two polynomials have identical pairs iff difference Q vanishes with derivative at each z_i, i.e. divisible by ∏(z−z_i)². This follows from repeated root factorization. For degree d≤2k−1, the kernel is zero, precisely the usual Hermite interpolation rank condition; for d≥2k, kernel dimension d+1−2k. In general rank min(d+1,2k): for d≥2k−1 the 2k×2k Hermite restrictions on degree≤2k−1 are injective, hence onto. This counts polynomial coefficients, not a fixed number of bits for real numbers, and is not a theorem of all possible metric functions.

A positive pair of indistinguishable optical metrics is explicit: choose Q_null=∏(z−z_i)², p_null,j=q_j/D_j. Then P_±=1±εP_null, with ε<1/(2 sup|P_null|) ensured by coefficient bound on the interval. Both F_±(u)=u²P_±(u²) positive for u>0, exactly equal readings at each chosen impact, no other paired reading equal (Q_null has no other roots). This proves finite ambiguity even using both channels, not numerical approximation. More general smooth function classes also have infinitely many directions: finite linear readings impose finite linear functionals, choose more independent compactly supported smooth perturbations than measurements, find nonzero combination in kernel and scale small enough to preserve F>0 on support. Where the function class is known finite and degree gate met, the k paired readings suffice for its optical polynomial coefficients only; lapse freedom still separate. P>0 constraint remains a receiver check on any reconstructed coefficients.

Worked example B=5, y=2, z=3. Q_null=(z−3)²=9−6z+z². p_null=(27,−45,105/8). On 1≤x≤5, z_x∈[0,4], ε=1/836 satisfies strict positivity by the coefficient bound. P_± coefficients (863/836,−45/836,105/6688) and (809/836,45/836,−105/6688). Both a=1,t=3 at y=2, so Θ=√6, T=3√3. At y=1 their normalized angles 45/44 and 43/44 differ. A degree-one polynomial (two coefficients) is unique from one pair, whereas quadratic allows exact ambiguity. The finite receiver does not distinguish a model merely because a polynomial approximation fits.

## 5. Replay and comparison
Exact BigInt fractions, independent binomial expansion of s integrals, diagonal inverse in (B−x) basis, derivative identities and independent exact Hermite Gaussian solve. Numeric Simpson check after regularizing sqrt endpoint; numerical result separate. All 490 positive polynomial contracts (B=4..10, degree 0..6, ten deterministic coefficient choices), 615 finite sets (B=5..10, all one- to four-point interior subsets up to B−2), independently solve 615 Hermite degree≤2k−1 examples and also exact positive ± degree 2k null witness. 5,880 coefficient inverse checks, 8,862 exact forward, 5,880 identities, 3,804 paired equalities, 2,917 off-sample distinctions, 615 positivity bounds, 1,622 clock-gauge checks, 8,820 numeric Simpson comparisons max normalized error 4.611711953516232e−8. Numeric quadrature finite check does not prove inverse; analytic proofs above. Full 1,346 rows/1,176,820 ASCII bytes with newline, deterministic two executions. Standard Abel and Hermite interpolation are the comparison methods; no novelty, implementation latency, matter-model, observation, ray transfer or gravity-law conclusion. Commands node replay.js and node replay.js --full.

## Runnable program
```js
"use strict";
const full=process.argv.includes("--full"),rows=[],counts={polynomial:0,abel:0,forward:0,identity:0,finiteFamilies:0,hermiteRecoveries:0,pairedReadings:0,offSample:0,positivity:0,clockGauge:0,numeric:0};let maxErr=0;
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],fmt=a=>a[1]===1n?String(a[0]):a.join("/"),num=a=>Number(a[0])/Number(a[1]),qa=a=>Q(abs(a[0]),a[1]);
function ck(x,msg){if(!x)throw Error(msg)}
const val=(a,z)=>a.reduceRight((t,e)=>add(e,mul(t,z)),Z), der=a=>a.slice(1).map((x,i)=>mul(x,Q(i+1)));
function polyMul(a,b){let c=Array(a.length+b.length-1).fill(Z);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=add(c[i+j],mul(x,y))));return c;}
const C=[O],D=[Q(1,3)];for(let i=1;i<=30;i++){C.push(mul(C[i-1],Q(2*i,2*i+1)));D.push(div(C[i],Q(2*i+3)))}
function scalePoly(a,c){return a.map((x,i)=>mul(x,c[i]))}
function inv(a,c){return a.map((x,i)=>div(x,c[i]))}
// Independent expansion in t^2/z: (1-s^2)^j; exact binomial integration.
function binom(n,k){let p=1n;for(let i=1;i<=k;i++)p=p*BigInt(n-i+1)/BigInt(i);return p}
function integralBasis(j,power){let a=Z;for(let i=0;i<=j;i++)a=add(a,Q((i%2?-1n:1n)*binom(j,i),2*i+power+1));return a}
for(let j=0;j<=20;j++){ck(eq(C[j],integralBasis(j,0))&&eq(D[j],integralBasis(j,2)),"basis");counts.forward+=2}
function readings(p,B,y){let z=Q(B-y),A=val(scalePoly(p,C),z),H=val(scalePoly(p,D),z),T=add(mul(Q(y),A),mul(z,H));return {A,H,T};}
function check(p,B,y){let z=Q(B-y),R=readings(p,B,y),A=Z,H=Z,u=O;for(let j=0;j<p.length;j++){A=add(A,mul(mul(p[j],u),integralBasis(j,0)));H=add(H,mul(mul(p[j],u),integralBasis(j,2)));u=mul(u,z)}
 ck(eq(A,R.A)&&eq(H,R.H),"independent forward");counts.forward+=2;
 // T/sqrt(z) = Abel transform of f(x)=x P(x); coefficients in z.
 const f=polyMul(p,[Q(B),Q(-1)]),t=scalePoly(f,C);
 ck(eq(val(t,z),R.T),"time transform");counts.forward++;
 ck(inv(t,C).every((v,i)=>eq(v,f[i]))&&inv(scalePoly(p,C),C).every((v,i)=>eq(v,p[i])),"inverse");counts.abel+=2;
 const h=scalePoly(p,D),hp=val(der(h),z);
 ck(eq(R.A,add(mul(Q(3),R.H),mul(mul(Q(2),z),hp))),"angle derivative");
 // T'(b)=b Theta'(b) equivalently derivative of T(y). With normalized t,A: 2 T_y = A + 2y A_y (including sqrt z).
 const aa=scalePoly(p,C),ap=val(der(aa),z),tp=val(der(t),z);
 ck(eq(sub(neg(R.T),mul(mul(Q(2),z),tp)),sub(mul(Q(B-2*y),R.A),mul(Q(2*y),mul(z,ap)))),"time-angle derivative");counts.identity+=2;
 // numerical Simpson in s ∈ [0,1] after exact substitution; this avoids singular endpoint.
 const N=100, pn=p.map(num);let an=0,tn=0,hnum=0;for(let k=0;k<=N;k++){let s=k/N,x=y+(B-y)*s*s,pp=pn.reduceRight((a,c)=>a*(B-x)+c,0),w=k===0||k===N?1:k%2?4:2;an+=w*pp;tn+=w*x*pp;hnum+=w*s*s*pp}for(const [a,b] of [[an/(3*N),num(R.A)],[tn/(3*N),num(R.T)],[hnum/(3*N),num(R.H)]]){let err=Math.abs(a-b)/(1+Math.abs(b));maxErr=Math.max(maxErr,err);ck(err<0.00002,"numeric");counts.numeric++}
 return {y,A:fmt(R.A),H:fmt(R.H),T:fmt(R.T)};
}
for(let B=4;B<=10;B++)for(let deg=0;deg<=6;deg++)for(let seed=0;seed<10;seed++){const p=Array.from({length:deg+1},(_,j)=>Q(1+(j*5+seed*3)%7,1+(j+seed)%4));const result=[];for(let y=1;y<B;y++)result.push(check(p,B,y));counts.polynomial++;rows.push({kind:"positive-polynomial",B,p:p.map(fmt),result});}
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let k=M.findIndex((r,i)=>i>=j&&r[j][0]!==0n);ck(k>=0,"Hermite rank");[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>div(x,v));for(let i=0;i<n;i++)if(i!==j){let v=M[i][j];M[i]=M[i].map((x,h)=>sub(x,mul(v,M[j][h])));}}return M.map(r=>r[n])}
function comb(a,k,start=0,p=[]){if(!k)return [p];let out=[];for(let i=start;i<=a.length-k;i++)out.push(...comb(a,k-1,i+1,[...p,a[i]]));return out;}
for(let B=5;B<=10;B++)for(let k=1;k<=Math.min(4,B-2);k++)for(const ys of comb(Array.from({length:B-1},(_,i)=>i+1),k)){let h=[O];for(const y of ys){const z=B-y;h=polyMul(h,[Q(z*z),Q(-2*z),O])}const p=inv(h,D),M=p.reduce((a,v,j)=>add(a,mul(qa(v),Q(BigInt(B-1)**BigInt(j)))),Z),eps=div(O,mul(Q(2),add(O,M)));
 const plus=p.map((v,j)=>add(j===0?O:Z,mul(eps,v))),minus=p.map((v,j)=>sub(j===0?O:Z,mul(eps,v)));ck(num(mul(eps,M))<0.5,"positivity bound");counts.positivity++;
 // Independent exact Hermite solve for degree <=2k-1, from paired readings only.
 const truth=Array.from({length:2*k},(_,i)=>Q(1+(i*7+B)%11,1+i%3)), Mx=[],rhs=[];
 for(const y of ys){const z=Q(B-y),R=readings(truth,B,y),qq=div(sub(R.T,mul(Q(y),R.A)),z),qp=div(sub(R.A,mul(Q(3),qq)),mul(Q(2),z));let powers=[O];for(let j=1;j<2*k;j++)powers.push(mul(powers[j-1],z));Mx.push(powers,powers.map((_,j)=>j?mul(Q(j),powers[j-1]):Z));rhs.push(qq,qp)}
 const restored=inv(solve(Mx,rhs),D);ck(restored.every((v,j)=>eq(v,truth[j])),"Hermite recovery");counts.hermiteRecoveries++;
 const equal=[];for(const y of ys){const a=readings(plus,B,y),b=readings(minus,B,y);ck(eq(a.A,b.A)&&eq(a.T,b.T),"paired equality");counts.pairedReadings+=2;equal.push({y,A:fmt(a.A),T:fmt(a.T)})}
 const off=[];for(let y=1;y<B;y++)if(!ys.includes(y)){let a=readings(plus,B,y),b=readings(minus,B,y);ck(!(eq(a.A,b.A)&&eq(a.T,b.T)),"off sample");counts.offSample++;off.push({y,plus:[fmt(a.A),fmt(a.T)],minus:[fmt(b.A),fmt(b.T)]})}
 ck(p.length===2*k+1,"degree");counts.finiteFamilies++;rows.push({kind:"finite-paired-null",B,ys,h:h.map(fmt),p:p.map(fmt),eps:fmt(eps),hermiteTruth:truth.map(fmt),hermiteRecovered:restored.map(fmt),plus:plus.map(fmt),minus:minus.map(fmt),equal,off});
}
// Finite anchor lapse gauge: alpha(u)=1+eps times squared roots at clock anchors, r=alpha*u increasing for u∈[1,U].
// Bound alpha' by coefficient sum with |u|<=U, choose conservative epsilon.
for(let U=3;U<=8;U++)for(let k=1;k<=Math.min(3,U-1);k++)for(const anchors of comb(Array.from({length:U},(_,i)=>i+1),k)){let p=[O];for(const a of anchors)p=polyMul(p,[Q(a*a),Q(-2*a),O]);const bound=p.reduce((v,c,j)=>add(v,mul(qa(c),Q(BigInt(j+1)*BigInt(U)**BigInt(j)))),Z),eps=div(O,mul(Q(2),add(O,bound)));let details=[];for(let u=1;u<=U;u++){let a=add(O,mul(eps,val(p,Q(u)))),dr=add(a,mul(mul(Q(u),eps),val(der(p),Q(u))));ck(a[0]>0n&&dr[0]>0n,"clock gauge");if(anchors.includes(u))ck(eq(a,O),"clock anchor");else ck(!eq(a,O),"different clock");let A=div(a,dr);ck(eq(div(mul(A,dr),a),O),"same F");counts.clockGauge++;details.push({u,alpha:fmt(a),r:fmt(mul(a,Q(u))),A:fmt(A)});}rows.push({kind:"clock-gauge",U,anchors,p:p.map(fmt),eps:fmt(eps),details});}
const fixture=rows.find(r=>r.kind==="finite-paired-null"&&r.B===5&&r.ys.length===1&&r.ys[0]===2);
let out={run:542,counts,maxNormalizedSimpsonError:maxErr,fixture,scope:"static spherical monotone optical branch; analytic polynomial and finite receiver, not physical observation"};if(full)out.rows=rows;console.log(JSON.stringify(out));

```

## Compact unedited replay
```json
{"run":542,"counts":{"polynomial":490,"abel":5880,"forward":8862,"identity":5880,"finiteFamilies":615,"hermiteRecoveries":615,"pairedReadings":3804,"offSample":2917,"positivity":615,"clockGauge":1622,"numeric":8820},"maxNormalizedSimpsonError":4.611711953516232e-8,"fixture":{"kind":"finite-paired-null","B":5,"ys":[2],"h":["9","-6","1"],"p":["27","-45","105/8"],"eps":"1/836","hermiteTruth":["6","1"],"hermiteRecovered":["6","1"],"plus":["863/836","-45/836","105/6688"],"minus":["809/836","45/836","-105/6688"],"equal":[{"y":2,"A":"1","T":"3"}],"off":[{"y":1,"plus":["45/44","5921/2508"],"minus":["43/44","5783/2508"]},{"y":3,"plus":["831/836","9157/2508"],"minus":["841/836","9235/2508"]},{"y":4,"plus":["210/209","2732/627"],"minus":["208/209","2702/627"]}]},"scope":"static spherical monotone optical branch; analytic polynomial and finite receiver, not physical observation"}
```
