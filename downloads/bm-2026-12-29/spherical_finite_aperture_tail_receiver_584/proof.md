# Run 584 — Finite-aperture spherical stress receiver: sharp exterior-moment bounds and force ambiguity

Date: 2026-12-29 UTC. Status: proved over the declared positive monotone exterior completion class for a conventional isotropic spherical moment transform; exact rational finite checks plus separately labeled numerical projection checks. Staged, no new observational data or gravity-law confirmation.

## Why and source lock
Run 581 showed that complete matched projected stress profiles can recover intrinsic moment stresses, but a finite aperture cannot generally do that. Real data have a finite radius. This run asks which additional independent exterior measurement would constrain the missing Abel tail and whether it suffices to infer attraction. We use classical spherical isotropic Jeans and Abel projection; projection source M. Cappellari (2015), https://arxiv.org/abs/1504.05533, and Run 581. The native SHGD source-selection, independent writer/H, compact-to-galactic map and relativistic completion remain unresolved; AeST is a comparison candidate rather than foundation. No new target or holdout velocities read. Derived receiver bounds are not a physical field law.

## Domain and units
Spherical, nonrotating stationary tracer, isotropic intrinsic velocity second moments (p=t=nu sigma_r^2), matched tracer density nu(r)>0 where Jeans is used. Radius r>0; projected radius R>=0. All three projected stresses coincide with P(R)=A[p](R)=2∫_R^∞ p(r) r dr/√(r²−R²). P is surface density times squared speed; p is volume density times squared speed. No use of a normalized dispersion without known matched surface density. Known continuous projected profile up through aperture A>0, including its inner boundary value P_A>0. Not discrete noisy samples. Unknown exterior P≥0 nonincreasing for R>A, tending to zero, and when known support bound B>A, zero for R>B. Use a=A², b=B², h=r²<a, S=R_drop². Allow a positive measure of projected drops, including an endpoint atom at A interpreted as a jump immediately outside the measured aperture (left-limit value P_A); if continuity at A or smoothness is required those endpoints are bounds in closure, generally not attained. For B finite all measures have finite first moment; if B=∞ the basic bound needs only mass of the drop measure. No global nonnegative distribution-function assumption; any independent physical positivity or dynamical restriction must be imposed separately.

## 1. Exact tail representation, including jumps
The normalized exterior drop measure μ on [a,b] is the image under R↦R² of −dP/P_A on the exterior. Total mass is one because P falls from P_A to zero. Conversely P(R)=P_A μ({S>R²}) for R>A, apart from immaterial jump conventions; every probability measure gives a monotone exterior extension. Abel inversion at r<A:
p(r)=p_in(r)+(P_A/π) E[(S−h)^−1/2],
p_in(r)=−(1/π)∫_r^A P'(R)/√(R²−r²) dR,
with the measured-part derivative term interpreted in ordinary sense for locally absolutely continuous measured profile. If there is an exterior atom at s, it adds a positive intrinsic pressure P_A/(π√(s−r²)) times the atom's weight for 0<=r<√s, and zero outside. Directly project this term: for R²<s,
(2/π)∫_R^√s r dr/[√(s−r²)√(r²−R²)]=1
by u=(r²−R²)/(s−R²), beta integral ∫_0^1 du/√(u(1−u))=π. It projects to a step of height one. Integrating with positive μ by Tonelli proves the tail formula independently of differentiating a jump. For R<A the tail projection is the same constant P_A for all μ; the measured interior drop profile accounts for the rest. If measured P is nonincreasing too, complete inverse stress is nonnegative. At r<A tail kernels and derivatives are bounded locally, permitting differentiation under integral. This holds also for infinite support; any stronger volume-integrability requirements must be separately checked.

## 2. Total-drop and mean-drop bounds
Define F_h(s)=(s−h)^−1/2 and G_h(s)=(s−h)^−3/2. Both positive and strictly decreasing and strictly convex on s>h; for exponent alpha>0 the second derivative of (s−h)^−alpha is alpha(alpha+1)(s−h)^−alpha−2>0. For finite b, whenever μ is supported on [a,b],
F_h(b)≤E F_h≤F_h(a),
and the same formula for G_h. Point masses at b and a attain these bounds in the relaxed class. For b=∞, the lower bound on either positive expectation is infimum zero, not attained for P_A>0. No finite B is inferred from a finite aperture.

An independent outer integrated projected stress
J=∫_A^B 2R P(R) dR
equals P_A E[S−a] by Tonelli: ∫_a^b 1_{u<S} du=S−a. Thus m=a+J/P_A determines E[S]. This is a separate scalar measurement, not the integrated stress inside A or an estimate fitted to desired gravity. Necessary and sufficient measure feasibility at finite b: a≤m≤b. For K=F_h or G_h, Jensen and the secant inequality give
K(m)≤E K(S)≤((b−m)K(a)+(m−a)K(b))/(b−a).
Proof: convexity gives K(s)≤linear chord pointwise, while Jensen gives lower. The point mass δ_m and the endpoint mixture [(b−m)/(b−a)]δ_a+[(m−a)/(b−a)]δ_b attain their respective bounds for every inner r simultaneously. For a<m<b strict convexity makes lower equality unique at δ_m and upper equality unique for that endpoint mixture. For m=a or b the admissible distribution is the unique atom at that end. With continuity/smoothness restrictions (and a<m<b), narrow symmetric bumps about m approximate the lower, and narrow interior bumps near a,b with their weights adjusted to exactly retain m approximate the upper. Thus the box endpoints are sharp but generally not simultaneously selectable independently. With only lower radius bound and finite independently measured mean, Jensen still holds; the upper supremum approaches K(a) by sending a vanishing amount of mass to arbitrarily large S, for m>a. No such claim of attainment at infinite radius.

## 3. Derivative, Jeans force, and tied receivers
Differentiate for r<A:
p'_tail(r)=(P_A/π) r E G_h.
If p_in differentiable at r, conventional isotropic spherical Jeans gives g(r)=−p'(r)/nu(r) (positive means inward), hence
g=−p'_in/nu−(P_A r/(π nu)) E G_h.
For known nu, each sharp stress-tail derivative bound gives a force interval with its order reversed. At r=0 the derivative tail is zero; do not divide by r there. An observational test may reject a stipulated attractive-force model if all completions imply g<0, but a sign-admitting moment completion does not establish a positive kinetic distribution or global force law; g derived from moments is not necessarily physical.

A common μ must be used for all radii and outputs. Each single inner r tail derivative satisfies
1/(b−h)≤p'_tail/(r p_tail)≤1/(a−h)
since E G_h/E F_h is the expectation of 1/(s−h) under the F_h-weighted probability measure. With 0≤r1<r2<A, let h1=r1²,h2=r2². The tail ratio p_tail(r2)/p_tail(r1) is the F_h1-weighted average of sqrt((S−h1)/(S−h2)), strictly decreasing in S, so lies between sqrt((b−h1)/(b−h2)) and sqrt((a−h1)/(a−h2)), sharp by endpoint masses. For b infinite lower infimum 1. Under an interior fixed mean, demanding the precise Jensen-lower tail at one radius forces δ_m, hence the lower value at every radius and for each derivative, never an upper value at another radius. Conversely any exact secant-upper value forces the endpoint mixture and all upper values. These are explicit incompatible joint requests that individually satisfy scalar intervals. We do not claim these few inequalities characterize every joint vector.

## 4. Worked force ambiguity with identical aperture and outer moment
Use numerical units with A²=2, B²=37, r²=1, P_A=1, and prescribed aperture P(R)=1+C(2−R²), 0≤R≤A. Then p_in=(2C/π)√(2−r²), p'_in=−2Cr/(π√(2−r²)). Compare exterior measures μ1=δ_10 and μ2=(16/21)δ_5+(5/21)δ_26, both inside [2,37], both mean 10, same independent J=8. All projected stress channels are identical on the aperture, and both full profiles positive in the aperture and nonincreasing everywhere. Intrinsic inverse pressures nonnegative by the positive drop representation. At r=1,
π nu g/r=2C−E[(S−1)^−3/2],
E_1=1/27, E_2=(16/21)/8+(5/21)/125=17/175.
For C=1/32, these scaled forces are 11/432 (inward) and −97/2800 (outward). For C=1/8, they are 23/108 and 107/700, both inward but distinct. These strict signs persist under sufficiently narrow symmetric continuous drop distributions replacing the atoms (means retained exactly). Smooth symmetric density bumps supported within [a,b] also work by continuity; no claim of global Jeans equilibrium, positive distribution function, monotone physical mass, or a physically admissible repulsive gravity alternative. The example isolates the information loss and the need for a separate physical admission gate.

## 5. Stable evaluation and finite tests
If S is uniform on [u,v], h<u, normalized expectations are F=2/(√(u−h)+√(v−h)), G=2/[√(u−h)√(v−h)(√(u−h)+√(v−h))]. These rationalized expressions follow by elementary integration and avoid subtracting nearly equal square roots. In the pressure formula for uniform drops, for u≤r²<v the (π/P_A)-scaled contribution is 2√(v−r²)/(v−u), zero outside v; below u it is F. Independent numerical integration of that pressure projects back to P(R)/P_A=clamp((v−R²)/(v−u),0,1).

Replay covers 47,880 exact rational three-atom distributions for mass, Jensen, chord and ratio inequalities (rational inverse-square-root kernels by S−h perfect squares; Jensen checked by positive squaring). Includes equality characterization. 14,175 exact rational two-radius ratio tests using common difference of integer squares. 729 floating continuous uniform-drop approximations retaining mean, 54 independently integrated Abel projection checks (max absolute dimensionless discrepancy 7.673e−7), exact sign witnesses and numerical smoothing controls. 415,830 assertions includes exact and floating checks; numeric checks are not interval proof. All analytic bounds precede tests. Program with --full reproduces 410 raw groups and 6539893 ASCII bytes including final newline. No empirical model fit, no novelty claim over classical convexity/Abel calculus.

```js
'use strict';
let assertions=0;const ck=(x,m)=>{assertions++;if(!x)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
const F=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error('den');const g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>F(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],eq=(a,b)=>le(a,b)&&le(b,a);
const pow=(a,n)=>{let b=F(1);for(let i=0;i<n;i++)b=mul(b,a);return b},sum=a=>a.reduce(add,F(0)),str=a=>a[0]+'/'+a[1],val=a=>Number(a[0])/Number(a[1]);
const exact=[],joint=[],uniform=[],projection=[],witness=[];
function expectation(w,f){return sum(w.map((a,i)=>mul(a,f[i])))}
// All exact single-radius bounds: use S-r² equal to positive squares.
for(let h of [0,1,4,9])for(let a of [1,2,3])for(let b=a+3;b<=a+6;b++)for(let c=a+1;c<b;c++){
 const roots=[a,c,b],S=roots.map(z=>h+z*z),low=F(S[0]),high=F(S[2]),f=roots.map(z=>F(1,z)),g=roots.map(z=>F(1,z**3));const fixtures=[];
 for(let n=1;n<=10;n++)for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){
  const weights=[F(i,n),F(j,n),F(n-i-j,n)],m=expectation(weights,S.map(x=>F(x))),q=expectation(weights,f),v=expectation(weights,g);
  const left=div(sub(high,m),sub(high,low)),right=sub(F(1),left),upper=add(mul(left,f[0]),mul(right,f[2])),upperG=add(mul(left,g[0]),mul(right,g[2]));
  ck(le(F(1),mul(pow(q,2),sub(m,F(h)))),'Jensen f');
  ck(le(F(1),mul(pow(v,2),pow(sub(m,F(h)),3))),'Jensen g');
  ck(le(q,upper)&&le(v,upperG),'secant');
  ck(le(f[2],q)&&le(q,f[0])&&le(g[2],v)&&le(v,g[0]),'mass only');
  const ratio=div(v,q);ck(le(F(1,b*b),ratio)&&le(ratio,F(1,a*a)),'weighted derivative ratio');
  ck(eq(q,upper)===(j===0)&&eq(v,upperG)===(j===0),'strict secant');
  ck(eq(mul(pow(q,2),sub(m,F(h))),F(1))===(i===n||j===n||i+j===0),'strict Jensen');
  ck(eq(mul(pow(v,2),pow(sub(m,F(h)),3)),F(1))===(i===n||j===n||i+j===0),'strict derivative Jensen');
  fixtures.push({w:[i,j,n-i-j],n,m:str(m),f:str(q),g:str(v),upper:str(upper),upperG:str(upperG),ratio:str(ratio)});
 }
 exact.push({h,S,fixtures});
}
// Exact cross-radius ratios: three or more factor pairs of the same integer.
for(const D of [105,165,195,225,315,385,495,525,585,693]){
 const roots=[];for(let x=1;x*x<D*D;x++){const y=Math.sqrt(x*x+D);if(Number.isInteger(y))roots.push([x,y]);}
 if(roots.length<2)continue;
 const h1=1,h2=h1+D,ordered=roots.sort((u,v)=>u[0]-v[0]);
 for(let i=0;i<ordered.length-1;i++)for(let k=i+1;k<ordered.length;k++){
  const [u,v]=ordered[i],[U,V]=ordered[k],out=[];
  for(let n=1;n<=15;n++)for(let j=0;j<=n;j++){
   const w=[F(j,n),F(n-j,n)],T1=expectation(w,[F(1,v),F(1,V)]),T2=expectation(w,[F(1,u),F(1,U)]),ratio=div(T2,T1);
   ck(le(F(V,U),ratio)&&le(ratio,F(v,u)),'joint radius ratio');
   ck(eq(ratio,F(v,u))===(j===n)&&eq(ratio,F(V,U))===(j===0),'strict ratio');
   out.push({n,j,T1:str(T1),T2:str(T2),ratio:str(ratio)});
  }
  joint.push({h1,h2,S:[h2+u*u,h2+U*U],roots:[u,v,U,V],out});
 }
}
// Smooth mean-preserving approximations: uniform S on shrinking intervals.
function U(a,b,h){let A=Math.sqrt(a-h),B=Math.sqrt(b-h);return [2/(A+B),2/(A*B*(A+B))]}
for(let A of [2,5,10])for(let B of [26,37,81])for(let f of [.2,.5,.8])for(let h of [0,A/4,A*.8]){
 const m=A+f*(B-A),lo=[(m-h)**-.5,(m-h)**-1.5],hi=[(1-f)*(A-h)**-.5+f*(B-h)**-.5,(1-f)*(A-h)**-1.5+f*(B-h)**-1.5];
 let oldLE=Infinity,oldUE=Infinity;const seq=[];
 for(let n=1;n<=9;n++){
  const delta=Math.min(m-A,B-m)/(2**n),z=U(m-delta,m+delta,h);
  const a=A+delta/2,b=B-delta/2,t=(b-m)/(b-a),L=U(A,A+delta,h),R=U(B-delta,B,h),w=L.map((v,i)=>t*v+(1-t)*R[i]);
  ck(Math.abs(t*a+(1-t)*b-m)<1e-12*Math.max(1,m),'mean retained');
  for(let i=0;i<2;i++){ck(z[i]>=lo[i]-1e-12&&z[i]<=hi[i]+1e-12,'smooth lower');ck(w[i]>=lo[i]-1e-12&&w[i]<=hi[i]+1e-12,'smooth upper')}
  const eL=z[0]-lo[0],eU=hi[0]-w[0];ck(eL<=oldLE+1e-12&&eU<=oldUE+1e-12,'approach endpoints');oldLE=eL;oldUE=eU;
  seq.push({delta,z,w,t,eL,eU});
 }
 uniform.push({A,B,m,h,lo,hi,seq});
}
// Independent numerical projection of a uniform-in-squared-radius drop measure.
// p(r) without 1/pi scale: 2 sqrt(b-r²)/(b-a) for a<=r²<b;
// below a use rationalized expression 2/(sqrt(b-r²)+sqrt(a-r²)).
function pU(a,b,s){if(s>=b)return 0;if(s>=a)return 2*Math.sqrt(b-s)/(b-a);return 2/(Math.sqrt(b-s)+Math.sqrt(a-s))}
function simpson(f,a,b,N){if(a===b)return 0;let z=f(a)+f(b),h=(b-a)/N;for(let i=1;i<N;i++)z+=(i%2?4:2)*f(a+i*h);return z*h/3}
let maxProjectionError=0;
for(let a of [2,5,10])for(let b of [26,37,81])for(let R2 of [0,a/2,a,(a+b)/2,b*.999,b]){
 const expected=Math.max(0,Math.min(1,(b-R2)/(b-a)));
 const C=Math.sqrt(Math.max(0,b-R2)),D=Math.sqrt(Math.max(0,a-R2));
 // r² = R² + t², t = C sin theta; integrand includes C cos theta.
 const split=C?Math.asin(Math.min(1,D/C)):0;
 const f=t=>2/Math.PI*pU(a,b,Math.min(b,R2+(C*Math.sin(t))**2))*C*Math.cos(t);
 const numerical=simpson(f,0,split,2048)+simpson(f,split,Math.PI/2,2048),error=Math.abs(numerical-expected);
 ck(error<2e-6,'independent projection quadrature');maxProjectionError=Math.max(maxProjectionError,error);
 projection.push({a,b,R2,expected,numerical,error});
}
// Explicit same measured P, same J, opposite reconstructed force signs.
const h=1,A=2,B=37,m=10,prob=[F(16,21),F(5,21)];
const eA=F(1,27),eB=expectation(prob,[F(1,8),F(1,125)]);
ck(eq(eB,F(17,175)),'exact B derivative');ck(eq(expectation(prob,[F(5),F(26)]),F(m)),'same mean');
for(let C of [F(1,32),F(1,8)]){const forceA=sub(mul(F(2),C),eA),forceB=sub(mul(F(2),C),eB);
 ck(forceA[0]>0n,'A attractive');ck((forceB[0]>0n)===eq(C,F(1,8)),'B force boundary');
 const smooth=[];for(let d of [.1,.01,.001]){const e1=U(10-d,10+d,h)[1],e2=(16*U(5-d,5+d,h)[1]+5*U(26-d,26+d,h)[1])/21;
 const g1=2*val(C)-e1,g2=2*val(C)-e2;ck(g1>0&&((g2>0)===eq(C,F(1,8))),'smooth sign control');smooth.push({d,e1,e2,g1,g2})}
 witness.push({h,A,B,m,J:m-A,C:str(C),forceA_scaled:str(forceA),forceB_scaled:str(forceB),smooth});
}
const compact={run:584,assertions,exactGroups:exact.length,exactDistributions:exact.reduce((n,x)=>n+x.fixtures.length,0),jointGroups:joint.length,jointDistributions:joint.reduce((n,x)=>n+x.out.length,0),uniformGroups:uniform.length,uniformCases:uniform.reduce((n,x)=>n+x.seq.length,0),projectionCases:projection.length,maxProjectionError,witness,fullGroups:exact.length+joint.length+uniform.length+projection.length+witness.length};
console.log(JSON.stringify(process.argv.includes('--full')?{...compact,exact,joint,uniform,projection}:compact));
```

## Original compact result
```json
{"run":584,"assertions":415830,"exactGroups":168,"exactDistributions":47880,"jointGroups":105,"jointDistributions":14175,"uniformGroups":81,"uniformCases":729,"projectionCases":54,"maxProjectionError":7.672902344602051e-7,"witness":[{"h":1,"A":2,"B":37,"m":10,"J":8,"C":"1/32","forceA_scaled":"11/432","forceB_scaled":"-97/2800","smooth":[{"d":0.1,"e1":0.0370398951109752,"e2":0.09718009689196196,"g1":0.025460104889024802,"g2":-0.034680096891961956},{"d":0.01,"e1":0.037037065615025504,"e2":0.09714322935897393,"g1":0.025462934384974496,"g2":-0.03464322935897393},{"d":0.001,"e1":0.03703703732281666,"e2":0.09714286086500018,"g1":0.025462962677183343,"g2":-0.03464286086500018}]},{"h":1,"A":2,"B":37,"m":10,"J":8,"C":"1/8","forceA_scaled":"23/108","forceB_scaled":"107/700","smooth":[{"d":0.1,"e1":0.0370398951109752,"e2":0.09718009689196196,"g1":0.2129601048890248,"g2":0.15281990310803806},{"d":0.01,"e1":0.037037065615025504,"e2":0.09714322935897393,"g1":0.2129629343849745,"g2":0.15285677064102607},{"d":0.001,"e1":0.03703703732281666,"e2":0.09714286086500018,"g1":0.21296296267718334,"g2":0.15285713913499982}]}],"fullGroups":410}
```
