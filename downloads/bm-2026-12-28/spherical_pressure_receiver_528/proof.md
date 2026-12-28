# Run 528 — General spherical projected-pressure receiver and exact observational obstructions

## Why and scope
The owner wants equations that are derived, usable, and honest about what observations determine. Run 525 solved a constant-anisotropy power-law family. This run removes that restriction, deriving when full projected second-moment profiles force the intrinsic pressure and gravitational acceleration, and when even three observed velocity channels at finitely many radii cannot do so. Source pin: frozen Branch Mathematics V1 §§2–6, 9, 22, canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636; Run 525. Standard spherical projection factors: Michele Cappellari, [General spherical anisotropic Jeans models of stellar kinematics](https://arxiv.org/html/1504.05533v3), equations 1–5; [Wolf et al., 2010](https://arxiv.org/abs/0908.2995v6) for a scoped LOS mass estimator, not a general exact inversion. These are standard dynamics and integral calculus, applied to BM/GURF receiver sufficiency. No SHGD law, no physical target score and no new gravity model.

## 1. Native assumptions and projection
A steady, spherical, nonrotating collisionless Newtonian tracer has known physical radius r, tracer density ν(r)>0, radial pressure u=νσ_r² and tangential pressure per component v=νσ_t². Spherical symmetry and no mean streaming make the local second-moment tensor diagonal in radial/polar/azimuthal axes with two equal tangential components. Let C=rΦ′(r), so C=v_c² when a circular orbit exists. The first moment of the steady collisionless equation yields u′+2(u−v)/r=−νΦ′; thus
C=−[r u′+2(u−v)]/ν.
This is necessary for a distribution function (DF), but arbitrary moment functions satisfying it need not admit a nonnegative DF. Density and force can be distinct: tracer need not be all gravitating mass.

Define Abel projection A[f](R)=2∫_R^∞ f(r)r/√(r²−R²) dr. Σ=A[ν] is projected tracer density. L, P, Q are LOS, projected radial, projected tangential second moments in common physical velocity units, respectively; I_L=ΣL, I_P=ΣP, I_Q=ΣQ. These are projected pressures, not unweighted dispersions.
At a position with sky radius R and LOS coordinate z, r²=R²+z². The expected squared LOS velocity is σ_r² z²/r²+σ_t² R²/r²; PM radial has the complementary weights, and PM tangential is σ_t². Integrating along z yields, with h=u−v,
I_Q=A[v],
I_P=I_Q+R² A[h/r²],
I_L=I_Q+A[h]−R² A[h/r²].
Equivalently F=I_L−I_Q=2∫_R^∞ h(r)√(r²−R²)/r dr. Differentiating under the integral (the lower-limit integrand is zero) gives F′=−R A[h/r²]. Therefore the exact compatibility identity is
I_P−I_Q=−R(I_L−I_Q)′,
and I_L+I_P−I_Q=A[u]. The complementary sum I_L+I_P=A[u+v] is useful even without Q.
These identities use geometric projection, not constant anisotropy. Distance conversion, spherical symmetry, and measurement of common tracer are required.

## 2. Exact continuous recovery
Assume sufficient local regularity, absolute convergence and decay for Fubini, differentiation, and inversion: for example smooth u,v,ν on (0,∞) with adequate decaying derivatives at infinity and no divergence at R>0. Abel inverse is B[g](r)=−(1/π)∫_r^∞ g′(R)/√(R²−r²) dR. To see the Abel mechanism, set s=r²,t=R²: g(√t)=∫_t^∞ f(√s)/√(s−t) ds. Applying the same squared-radius transform again gives π∫_t^∞ f(√s)ds, since ∫_t^s[(s−w)(w−t)]^−1/2 dw=π. Differentiate, or integrate by parts with vanishing boundary, to obtain B. This demonstrates injectivity in its stipulated class.

Knowing Σ on all R>0 fixes ν=B[Σ]. Either pair containing Q determines both intrinsic pressures:
* P,Q: v=B[I_Q], h=r² B[(I_P−I_Q)/R²], u=v+h.
* L,Q: v=B[I_Q], h=r² B[−(I_L−I_Q)′/R], u=v+h.
* All three: v=B[I_Q], u=B[I_L+I_P−I_Q]; the derivative identity is an independent consistency gate. For regularity/decay sufficient above, consistency plus inverse positivity gives moments reproducing all three, not necessarily a nonnegative DF. One way to show this is to reconstruct from P,Q, then compare L with its derivative: their difference is constant and vanishes under the decay condition.

A pair L,P without Q is slightly different. D=I_L−I_P=F+RF′=(RF)′. If RF→0 at 0, solve
F(R)=(1/R)∫_0^R D(t)dt.
If RF→0 at infinity, instead F(R)=−(1/R)∫_R^∞ D(t)dt.
For either model class where one such boundary is fixed, Q=L−F, v=B[I_Q], u=B[I_L+I_P]−v. With both boundaries, ∫_0^∞ D(t)dt=0 is required. Without a fixed boundary, F can carry c/R. Abel inversion shows this is the only kernel:
ΔI_Q=−c/R, Δv=−c/(πr²), Δu=c/(πr²).
Here A[r^-2]=π/R. Consequently ΔC=−2c/(πνr²). This mode is compatible with exact L,P equality, not a numerical near-degeneracy. It is excluded by regular center or sufficiently fast falloff, not merely by L,P data. Run 525's γ=2 models are actual positive local equilibria realizing the unrestricted mode: ν=r^-2, u=(s+ε)r^-2,v=(s−ε)r^-2, s>|ε|, both I_L=I_P=πs/R, I_Q=π(s−ε)/R, C=2(s−ε). Their constant β=2ε/(s+ε)<1 and γ−2β>0 permit the Run 525 positive log-potential DF. For example s=100, ε=0 or 20 gives C=200 or160, same full L,P, different Q. Neither an exact boundary condition nor angular coverage should be silently assumed.

## 3. Why one channel is not enough, even with a fixed boundary
Choose any sufficiently regular decaying h(r), for example smooth compact support away from zero, and W(r)=∫_r^∞ h(t)/t dt. Interchange integrals to verify A[W]=F=A[h]−R²A[h/r²]. The following nonzero homogeneous perturbations preserve exactly one specified observed pressure with Σ fixed:
* L alone: (Δu,Δv)=(h−W,−W). Force numerator changes −(rh′+3h).
* P alone: (Δu,Δv)=(W,W−h). Force numerator changes −h.
* Q alone: (Δu,Δv)=(h,0). Force numerator changes −(rh′+2h).
The force changes are obtained by inserting each pair in the native Jeans equation, W′=−h/r. A nonzero compactly supported h cannot solve either homogeneous first-order power-law equation globally; hence each receiver has exact nontrivial force ambiguity. Small perturbations of strictly positive smooth pressures and force on the relevant compact region preserve their positivity (inside the hole, W is constant and h=0, so the force perturbation vanishes). This establishes moment-level obstruction, not automatically DF existence for anisotropic perturbations. It does not contradict restricted-family single-channel results, e.g. the special slope γ=3 in Run 525.

## 4. Finite sampled rays: actual positive equilibria with exactly identical samples
Stronger than a dimension-count argument, construct two isotropic positive DFs in distinct spherical potentials with identical density at every r and all three projected second moments at any finite prescribed positive radii R_i. Use dimensionless r (a fixed length unit) and s=r². Choose ν=e^(−s/2), base u=v=ν, so Φ_0=s/2, C_0=s. Let G(t)=∏_i(t−R_i²). For a Gaussian polynomial, writing f(r)=e^(−λr²)H(r²),
A[f](R)=√(π/λ)e^(−λR²) T_λ[H](R²),
T_λ[s^j]=Σ_(i=0..j) binom(j,i) (2(j−i)−1)!!/(2λ)^(j−i) s^i, with (−1)!!=1.
Prove by integrating over LOS z with e^(−λz²); normalized even moments are (2n−1)!!/(2λ)^n. T is triangular with diagonal one, hence polynomial inverse exists. Set H=T_1^−1 G. Then perturb both pressures by ε e^(−s)H(s). All three projected pressure changes equal ε√π e^(−R²)G(R²), zero exactly at all samples, while density unchanged everywhere.

The pressure is genuinely different, and for K(s)=−2(H′(s)−H(s))≠0, C_ε=s[1+ε e^(−s/2)K(s)]. Set k(s)=e^(−s/2)K(s). For sufficiently small ε≠0, pressure stays positive, C>0 for r>0; Φ_s=(1+εk)/2 bounded away from zero. Source mass M=rC/G_N (if ordinary Newtonian Poisson sourcing is imposed) has derivative r²[3+ε(3k+2s k′)]/G_N, also positive for small ε. This is a confining spherical toy model of infinite total gravitational mass; tracer mass is finite. No claim of isolated finite galaxy.

We can certify a nonnegative equilibrium DF, not just Jeans moments. With ν=e^(−s/2) as function of Φ_ε, its second derivative is ν(Φ_s+2Φ_ss)/(4Φ_s³)>0 since Φ_s+2Φ_ss=(1+ε(k+2k′))/2. All these inequalities hold uniformly by bounding e^(−s/2) times polynomials: for P=Σ p_j s^j, use B(P)=Σ |p_j|(2j)^j (j=0 uses1). The maximum at s=2j carries the smaller factor e^(−j), so bound is conservative. Let Δ=K′−K/2. Choose ε=1/[4(1+B(H)+B(K)+B(3K+2sΔ)+B(K+2Δ))]. This ensures pressure positivity, positive force, positive source density and ν convex in Φ (each corresponding scaled polynomial ≤1/4). The potential grows linearly in s asymptotically, ν and its derivatives decay at large Φ.

For isotropic f(E), E=Φ+|w|²/2, density equals 4π√2∫_Φ^∞ f(E)√(E−Φ)dE. Define f(E)=1/(√8π²)∫_E^∞ ν″(φ)/√(φ−E)dφ for E≥Φ(0). It is nonnegative. Substitute and interchange: inner ∫_Φ^φ √(E−Φ)/√(φ−E)dE=π(φ−Φ)/2, so the density is ∫_Φ^∞ ν″(φ)(φ−Φ)dφ=ν(Φ). This is the standard isotropic Abel inversion for a confining potential with the stated boundaries, derived here. Its pressure obeys isotropic Jeans and vanishing infinity boundary. The constructed pressure obeys the same equation and boundary, so it is exactly that DF's pressure. Base and perturbed systems therefore have nonnegative isotropic steady DFs, the same tracer density, exact equality of all three sampled channels, and different circular forces away from a finite set. If physically isolated finite total gravitating mass is additionally required, that is a separate domain and this particular witness does not establish it. A finite amount of extra sampling cannot in general eliminate the fibre without further assumptions.

For an explicit single sample R=1, G(t)=t−1, H(s)=s−3/2, K=2s−5. All three pressure changes vanish at R=1, but ΔC at r=1 is −3ε e^(−1/2), nonzero. The perturbation can be chosen via the explicit bound.

## 5. Verification and implementation
Exact rational Gaussian-polynomial fixture arithmetic in Node.js using BigInt; independent triangular inverse and three separate pair reconstruction implementations, no use of observations from a real galaxy. Projected quantities normalized by the common Gaussian factor. 1,215 tested synthetic pressure polynomial models include signed coefficient stresses to audit algebra; not every test polynomial is claimed physically admissible. Independent LOS numerical quadrature uses actual geometric weights and inverse quadrature uses the projected radial derivative. Test the boundary mode and single-channel kernels separately. Construct the explicit finite-sampling positive-equilibrium family over every nonempty subset of six squared radii; exact projected zeros, nonzero force polynomial, rigorous rational positivity certificates and independent numerical LOS checks. Initial code exposed a factor-two transcription error in the W polynomial recurrence; corrected by solving W'−λW=−H/2 coefficientwise before all final replays. No theorem adjusted to accommodate tests. Final counts: {"models":1215,"projectionIdentities":3645,"pairReconstructions":3645,"forceReconstructions":3645,"abelRoundtrips":3645,"quadratureChecks":276,"quadratureInverseChecks":276,"LPBoundaryWitnesses":132,"singleChannelWitnesses":126,"singleChannelQuadratures":252,"finiteSampleContracts":63,"finiteSampleEqualities":576,"finiteSampleForceDifferences":63,"positivityCertificates":252,"finiteSampleNumericChecks":192}. Maximum normalized numerical errors: {"maxQuad":4.523693179846405e-15,"maxInv":5.258973457990296e-15,"maxSingle":1.1800556145300222e-15,"maxFinite":6.112212481632363e-13}. Full ledger 1628 rows / 382600 ASCII bytes including newline, two full replays byte-identical; proof and compact output staged. Use node replay.js or node replay.js --full. Ordinary Abel and Jeans methods are the external baseline; no new computational acceleration asserted.

## 6. Limits and interpretation
A full noiseless continuous pair, with the stated boundary when required, can determine the spherical moment-level force. Three pressure signals have a differential compatibility condition. This does not imply stable inversion from noisy, discrete sampled data, known distance, spherical equilibrium, or identification of the sources producing that force. Abel inversion differentiates and is nonlocal; the Jeans force adds another derivative. Unknown tracer distance, anisotropy outside observations, selection, rotation, nonstationarity, asphericity, and self-consistency constraints need explicit contracts. The finite-sample positive DF witnesses defeat universal force recovery even with three sampled channels in the allowed confining class, not all restricted parametric or isolated models. Any SHGD or Steadman physical inference needs separate physical laws and independently identified data. No target velocities opened.

## Runnable program
```js
"use strict";
const full=process.argv.includes("--full");
const ck=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);ck(b!==0n,"zero denominator");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),z=R(0),num=a=>Number(a[0])/Number(a[1]),str=a=>a[1]===1n?String(a[0]):a.join("/");
const trim=a=>{a=a.slice();while(a.length>1&&!a[a.length-1][0])a.pop();return a};
const P=a=>a.map(x=>R(x)),at=(a,i)=>a[i]||z,plus=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(at(a,i),at(b,i)))),minus=(a,b)=>plus(a,b.map(neg)),scale=(a,r)=>trim(a.map(v=>mul(v,r))),shift=a=>trim([z,...a]),der=a=>trim(a.length===1?[z]:a.slice(1).map((v,i)=>mul(v,R(i+1)))),same=(a,b)=>JSON.stringify(trim(a).map(str))===JSON.stringify(trim(b).map(str)),show=a=>a.map(str);
function times(a,b){let c=Array(a.length+b.length-1).fill(z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return trim(c)}
function ev(a,s){let v=z;for(let i=a.length-1;i>=0;i--)v=add(mul(v,s),a[i]);return v}
function evN(a,s){let v=0;for(let i=a.length-1;i>=0;i--)v=v*s+num(a[i]);return v}
function choose(n,k){let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
// Normalized Gaussian Abel operator, diagonal one in the polynomial basis.
function T(a,l){let mu=[R(1)];for(let i=1;i<a.length;i++)mu.push(div(mul(mu[i-1],R(2*i-1)),mul(R(2),l)));let b=Array(a.length).fill(z);for(let j=0;j<a.length;j++)for(let i=0;i<=j;i++)b[i]=add(b[i],mul(a[j],mul(R(choose(j,i)),mu[j-i])));return trim(b)}
function Ti(a,l){let b=Array(a.length).fill(z),rem=a.slice();for(let j=a.length-1;j>=0;j--){b[j]=at(rem,j);let mon=Array(j+1).fill(z);mon[j]=b[j];rem=minus(rem,T(mon,l))}ck(same(rem,[z]),"triangular Abel inverse");return trim(b)}
const diff=(a,l)=>minus(der(a),scale(a,l));
// D=F+2s(F'-lambda F). Its top coefficient determines F's top coefficient.
function LPsolve(D,l){if(same(D,[z]))return [z];let n=D.length-2;ck(n>=0,"D not compatible");let b=Array(n+1).fill(z),rem=D.slice();for(let i=n;i>=0;i--){b[i]=div(at(rem,i+1),mul(R(-2),l));let mon=Array(i+1).fill(z);mon[i]=b[i];rem=minus(rem,plus(mon,scale(shift(diff(mon,l)),R(2))))}ck(same(rem,[z]),"LP boundary compatibility");return trim(b)}
function unshift(a){ck(!a[0][0],"not divisible by s");return a.length<2?[z]:trim(a.slice(1))}
function simpson(f,b,n=1024){let h=b/n,s=f(0)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(i*h);return s*h/3}
const stats={models:0,projectionIdentities:0,pairReconstructions:0,forceReconstructions:0,abelRoundtrips:0,quadratureChecks:0,quadratureInverseChecks:0,LPBoundaryWitnesses:0,singleChannelWitnesses:0,singleChannelQuadratures:0,finiteSampleContracts:0,finiteSampleEqualities:0,finiteSampleForceDifferences:0,positivityCertificates:0,finiteSampleNumericChecks:0};
const raw={models:[],quad:[],boundary:[],single:[],finite:[]};let maxQuad=0,maxInv=0,maxSingle=0,maxFinite=0;
function near(a,b,tol,label){let e=Math.abs(a-b)/(1+Math.max(Math.abs(a),Math.abs(b)));ck(e<tol,label+" "+e);return e}
for(let l0 of [1,2,3])for(let a of [1,2,4])for(let b of [0,1,3])for(let c of [0,1,2])for(let d of [-2,-1,0,1,2])for(let e of [-1,0,1]){
 const l=R(l0),v=P([a,b,c]),h=P([d,e]),u=plus(v,shift(h)),nu=P([a+1,1]),Q=T(v,l),J=shift(T(h,l)),U=T(u,l),L=minus(U,J),PP=plus(Q,J),F=minus(L,Q),D=minus(L,PP),force=scale(plus(shift(diff(u,l)),shift(h)),R(-2));
 ck(same(J,scale(shift(diff(F,l)),R(-2))),"projection derivative");ck(same(minus(plus(L,PP),Q),U),"radial projection");ck(same(plus(L,PP),T(plus(u,v),l)),"sum");stats.projectionIdentities+=3;
 // Three independent two-channel reconstructions. LQ inversion uses derivative, PQ direct; LP solves ODE.
 const RQ=Ti(Q,l),pairs=[];
 for(const j of [scale(shift(diff(F,l)),R(-2)),minus(PP,Q)]){
  let hh=Ti(unshift(j),l);pairs.push([plus(RQ,shift(hh)),RQ])
 }
 let ff=LPsolve(D,l),qq=minus(L,ff),vv=Ti(qq,l),uu=minus(Ti(plus(L,PP),l),vv);pairs.push([uu,vv]);
 for(const [ur,vr] of pairs){ck(same(ur,u)&&same(vr,v),"pair inverse");stats.pairReconstructions++;let fr=scale(plus(shift(diff(ur,l)),minus(ur,vr)),R(-2));ck(same(fr,force),"Jeans numerator");stats.forceReconstructions++}
 ck(same(Ti(T(nu,l),l),nu)&&same(Ti(U,l),u)&&same(Ti(Q,l),v),"Abel inverse");stats.abelRoundtrips+=3;stats.models++;
 if(full)raw.models.push({l:l0,u:show(u),v:show(v),nu:show(nu),L:show(L),P:show(PP),Q:show(Q),forceNumerator:show(force),pairReconstructions:pairs.map(([ur,vr])=>[show(ur),show(vr)])});
 // Independent direct line-of-sight projection with actual radial/tangential geometric weights.
 if((stats.models-1)%53===0)for(const R0 of [.125,.5,1,2]){
  const s=R0*R0,bound=Math.sqrt(45/l0),norm=Math.sqrt(Math.PI/l0)*Math.exp(-l0*s);
  const real=(p,t)=>Math.exp(-l0*t)*evN(p,t);
  const f=(z,i)=>{let t=s+z*z,up=real(u,t),vp=real(v,t);return 2*(i===0?(up*z*z+vp*s)/t:i===1?(up*s+vp*z*z)/t:vp)};
  let approx=[0,1,2].map(i=>simpson(z=>f(z,i),bound,2048)),exact=[L,PP,Q].map(p=>norm*evN(p,s));
  for(let i=0;i<3;i++){maxQuad=Math.max(maxQuad,near(approx[i],exact[i],2e-9,"projection quad"));stats.quadratureChecks++}
  // Abel inverse from projected derivative in transformed radial coordinate.
  let invs=[U,Q,T(nu,l)].map(f=>simpson(z0=>-2*Math.sqrt(Math.PI/l0)/Math.PI*Math.exp(-l0*(s+z0*z0))*evN(diff(f,l),s+z0*z0),bound,2048));
  let targets=[u,v,nu].map(p=>real(p,s));for(let i=0;i<3;i++){maxInv=Math.max(maxInv,near(invs[i],targets[i],2e-9,"inverse quad"));stats.quadratureInverseChecks++}
  if(full)raw.quad.push({model:stats.models,R:R0,approx,exact,invs,targets});
 }
}
// R^-1 boundary modes: normalized by pi/R, u=(s+eps)r^-2,v=(s-eps)r^-2.
for(let s=1;s<=12;s++)for(let e=-s+1;e<s;e++)if(e){
 const u=R(s+e),v=R(s-e),L=div(add(u,v),R(2)),PP=L,Q=v,C=mul(R(2),v);ck(same([L,PP],P([s,s]))&&C[0]!==2n*BigInt(s),"boundary null");stats.LPBoundaryWitnesses++;if(full)raw.boundary.push({s,e,u:str(u),v:str(v),L:str(L),P:str(PP),Q:str(Q),C:str(C)});
}
// A single-channel null direction h=r² exp(-lambda r²) H(r²);
// W=integral_r^inf h(t)/t dt = exp(-lambda s) polynomial.
function Wpoly(H,l){let out=Array(H.length).fill(z);for(let j=H.length-1;j>=0;j--)out[j]=div(add(at(H,j),mul(R(2*(j+1)),at(out,j+1))),mul(R(2),l));return trim(out)}
for(let l0 of [1,2,3])for(let a of [-2,-1,0,1,2])for(let b of [-1,0,1])if(a||b){
 let l=R(l0),H=P([a,b]),h=shift(H),W=Wpoly(H,l),J=shift(T(H,l)),F=minus(T(h,l),J);ck(same(T(W,l),F),"W projection");
 const dirs=[[minus(h,W),scale(W,R(-1))],[W,minus(W,h)],[h,[z]]];
 for(let i=0;i<3;i++){
  let [u,v]=dirs[i],q=T(v,l),j=shift(T(H,l)),los=minus(T(u,l),j),pr=plus(q,j),all=[los,pr,q],force=scale(plus(shift(diff(u,l)),h),R(-2));
  ck(same(all[i],[z])&&!same(force,[z]),"single channel null and force signal");stats.singleChannelWitnesses++;
  for(let R0 of [.3,1.2]){let s=R0*R0,bound=Math.sqrt(45/l0),fn=z0=>{let t=s+z0*z0,x=Math.exp(-l0*t)*evN(u,t),y=Math.exp(-l0*t)*evN(v,t);return 2*(i===0?(x*z0*z0+y*s)/t:i===1?(x*s+y*z0*z0)/t:y)};let val=simpson(fn,bound);maxSingle=Math.max(maxSingle,near(val,0,2e-9,"single null quad"));stats.singleChannelQuadratures++}
  if(full)raw.single.push({l:l0,H:show(H),channel:i,u:show(u),v:show(v),force:show(force)});
 }
}
// Finite samples: perturb both pressures by a fast Gaussian polynomial, with exact zeros of its Abel transform.
// Base nu=u=v=exp(-s/2). Force C=s(1+epsilon f), f=exp(-s/2) K(s), K=-2(H'-H).
// Bound |exp(-s/2)P(s)| by sum |coef|(2j)^j, using max at s=2j, omitting exp(-j).
function bound(P0){let b=z;for(let j=0;j<P0.length;j++){let a=at(P0,j);b=add(b,mul(a[0]<0n?neg(a):a,R(j===0?1n:BigInt(2*j)**BigInt(j))))}return b}
const grid=[R(1,4),R(1,2),R(1),R(2),R(4),R(9)];
for(let mask=1;mask<(1<<grid.length);mask++){
 let rs=grid.filter((_,i)=>mask>>i&1),G=[R(1)];for(let s of rs)G=times(G,[neg(s),R(1)]);
 let H=Ti(G,R(1)),K=scale(diff(H,R(1)),R(-2)),Kp=diff(K,R(1,2)),mass=plus(scale(K,R(3)),scale(shift(Kp),R(2))),df=plus(K,scale(Kp,R(2)));
 // epsilon strictly bounds all four positivity requirements, including confining-potential density convexity.
 let B=[H,K,mass,df].map(bound).reduce(add,z),eps=div(R(1),mul(R(4),add(R(1),B)));
 ck([H,K,mass,df].every(p=>num(mul(eps,bound(p)))<.25),"positivity bound");stats.positivityCertificates+=4;
 ck(same(T(H,R(1)),G),"finite profile construction");for(let s of rs){ck(!ev(G,s)[0],"sample exact zero");stats.finiteSampleEqualities+=3;let so=num(s),R0=Math.sqrt(so),val=simpson(z0=>2*Math.exp(-(so+z0*z0))*evN(H,so+z0*z0),Math.sqrt(49),2048);maxFinite=Math.max(maxFinite,near(val,0,1e-7,"sample quad"));stats.finiteSampleNumericChecks++}
 let probe=[R(1,3),R(2,3),R(3),R(5),R(7),R(10),R(11),R(12)].find(s=>ev(K,s)[0]);ck(probe,"force not identically zero");stats.finiteSampleForceDifferences++;stats.finiteSampleContracts++;
 if(full)raw.finite.push({samples:rs.map(str),projected:show(G),intrinsic:show(H),forcePerturb:show(K),epsilon:str(eps),bound:str(B),forceProbe:str(probe),forceCoefficient:str(ev(K,probe))});
}
const out={run:528,scope:"General spherical Jeans projected-pressure receiver; exact Gaussian polynomial fixtures, boundary and finite-sampling obstructions",stats,errors:{maxQuad,maxInv,maxSingle,maxFinite},full};
console.log(JSON.stringify(full?{...out,raw}:out));
```

## Original compact result
```json
{"run":528,"scope":"General spherical Jeans projected-pressure receiver; exact Gaussian polynomial fixtures, boundary and finite-sampling obstructions","stats":{"models":1215,"projectionIdentities":3645,"pairReconstructions":3645,"forceReconstructions":3645,"abelRoundtrips":3645,"quadratureChecks":276,"quadratureInverseChecks":276,"LPBoundaryWitnesses":132,"singleChannelWitnesses":126,"singleChannelQuadratures":252,"finiteSampleContracts":63,"finiteSampleEqualities":576,"finiteSampleForceDifferences":63,"positivityCertificates":252,"finiteSampleNumericChecks":192},"errors":{"maxQuad":4.523693179846405e-15,"maxInv":5.258973457990296e-15,"maxSingle":1.1800556145300222e-15,"maxFinite":6.112212481632363e-13},"full":false}
```
