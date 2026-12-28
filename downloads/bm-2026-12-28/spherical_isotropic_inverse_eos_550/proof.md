# Run 550 — Inverse isotropic material-law gate from an exact circular-speed curve
December 28, 2026 19:30 UTC. Priority 01A, mathematical foundations and physical-model audit.

## Why and scope
Runs 546 and 548 distinguished the stress tensor forced by an actual metric from the separately assumed radial and isotropic fluid laws. Now ask the opposite question: if circular-speed data were an exact smooth function of areal radius, can the material coefficient be recovered? This gives a human-readable equation for a specifically declared conditional GR receiver, tests ambiguity, and does not imply that an actual galaxy is an isotropic linear fluid. Frozen BM V1 §§2–6,9,22, canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636, supplies role/receiver contracts. Standard model comparators: Chavanis, Relativistic stars with a linear equation of state, arXiv:0707.2292 https://arxiv.org/abs/0707.2292; Nilsson & Uggla, General Relativistic Stars: Linear Equations of State, arXiv:gr-qc/0002021 https://arxiv.org/abs/gr-qc/0002021, DOI 10.1006/aphy.2000.6089. Stress components Run 546; standard static spherical model, no novelty or new gravity claimed. No observational holdout opened.

## 1. Declared model, local inverse
Use G=c=1, static spherical areal-radius metric ds²=−α(r)²dt_coord²+A(r)²dr²+r²dΩ², α,A>0. Set t=ln(r/r₀) (radial variable, not physical time), w=A⁻²>0, s=d ln α/dt with 0<s<1 for actual circular timelike geodesics, a=ds/dt, j=d²s/dt², b=dw/dt. From Run 546 under Einstein stress convention with no separate Λ:
R=8πr²ρ=1−w−b, P=8πr²p_r=(1+2s)w−1, Q=8πr²p_t=w(s²+a)+(1+s)b/2.
Impose P=Q=kR with a *single constant* 0<k<1 and nonnegative density R≥0. Isotropy and radial EOS give the two independent linear equations for b,w:
b=2[((1+2s−s²−a)w−1)]/(1+s),
b=[1+k−(1+2s+k)w]/k.
Write U=1+s,V=1+2s,J=3+s,L=a+sV,N=U+kJ,D=VN−2kL. Multiplying the equations by positive denominators and equating gives w=N/D. In unreduced form D=(1+s)(1+2s+k)+2k(1+2s−s²−a), which equals the simplified D above. N>0, so positivity and finite w iff D>0. The other quantities follow:
R=2L/D; P=Q=kR; b=2[sN−(1+k)L]/D.
Thus L≥0 is required for nonnegative density, L>0 means positive density; optional nonnegative geometric mass y=1−w requires L≤sN/k. This is local algebra under the two material assumptions, not a mass/pressure measurement from circular speed alone. The four energy conditions pass for positive k<1 isotropic nonnegative matter. If independent optical and circular measurement reconstruct w, then at R>0 the same model forces k=P/R, with derivative and isotropy gates still required. At L=0 all algebraic k labels give w=1/V,R=P=Q=0, but interval consistency requires one more derivative. w≤1 is optional, distinct from local density.

## 2. Exact differential consistency and quadratic in k
The w calculated algebraically must itself be differentiable with the required b. For s∈C², L'=j+(1+4s)a, N'=(1+k)a, D'=2aN+VN'−2kL', derivatives in t with fixed k. The computed w derivative is (N'D−ND')/D². Subtract b:
w'−b = 2G/D²,
G=kNL'−kN'L−aN²−[sN−(1+k)L]D.
Expanding with L=a+sV cancels terms to a much simpler quadratic:
G=N[sL+k H]−k(1+k)LT,
H=L'+(3s−2)L, T=a+2L=3L−sV.
Hence G=c₀+c₁k+c₂k², where c₀=UsL, c₁=UH+JsL−LT, c₂=JH−LT.
For L>0, c₀>0: not the zero polynomial, at most two real candidates. Retain only 0<k<1, D>0 and any declared mass condition. Exact local data can give no solution, one, or two. This is an algebraic gate, not a fit. Equality of w' and b is only required with k held constant; substituting an independently varying k(t) invalidates the derivative calculation.

For a full interval of C² s, a single k with D>0,L≥0,G≡0 at all points is necessary and sufficient for the declared isotropic constant EOS metric on that interval. Necessity above. Sufficiency: define w=N/D and α=α₀ exp(∫s dt); computed w' is b, yielding R,P,Q satisfying the declared stress relation by the original Einstein formulas. A=1/√w. Lapse normalization remains independent; no global regular center, boundary matching, causal propagation, or dynamical stability conclusion is implied. Real timelike circular orbits require the assumed range, and radial orbit stability is separate. The gate is not invariant under arbitrary redefinition of the areal radial coordinate.

## 3. Full-curve uniqueness in nonvacuum (proof, not a numerical pattern)
For L>0, divide the gate by kNL:
L'/L = [(1+k)T]/N − s/k −(3s−2), denote right side F_k.
If two distinct constants k₁,k₂ in (0,1) both satisfy the full curve, Fₖ₁=Fₖ₂. Because (1+k₁)/N₁−(1+k₂)/N₂=2(k₂−k₁)/(N₁N₂), cancellation gives
T=sN₁N₂/(2k₁k₂), so L=s M(s),
M(s)=[N₁N₂/(2k₁k₂)+V]/3.
Here N_i/k_i=(3+1/k_i)+(1+1/k_i)s, so M is a polynomial of degree 2, positive when s≥0. Therefore a=s[M(s)−V] and
L'/L=[M+sM'](M−V)/M
where M' in this line denotes derivative in s. If s is nonconstant on that interval, its image contains an interval, forcing the last rational expression equal to Fₖ₁(s) throughout an interval of s. Clearing nonzero denominators yields polynomial identity; evaluate its continuous extension at s=0, not an assertion of a physical circular orbit at s=0. At zero Fₖ₁(0)=2. Left side is M(0)−1=[(3+1/k₁)(3+1/k₂)−4]/6>2 since each 3+1/k_i>4. Contradiction. If s is constant on an open interval then a=j=0, w=N/D constant, so b=0. Isotropic material then has w=1/(1+2s−s²), and P/R=s/(2−s), unique. This is the standard nonzero isothermal fixed point of Run 548. If s is constant on part of the interval the same uniqueness follows there. Thus an exact nonvacuum circular curve on a connected interval under these declared assumptions admits *at most one* constant 0<k<1; existence needs the full gate. This is an identifiability result under ideal exact data, not guaranteed stable inverse recovery from noise. At any positive-density point continuity supplies a nonvacuum interval; the proof therefore applies whenever nonzero density occurs. With the same k, algebraic w unique and lapse only scale gauge remains.

Pure vacuum is different. L=0 throughout implies a=−s(1+2s), w=1/(1+2s), L'=0; G vanishes for every k (vacuum Schwarzschild interval from Run 546). A single point L=0 with L'≠0 cannot pass: G=kNL'≠0. Under the smooth phase ODE of Run 548, Z=R=0 is invariant; hence positive-density and exact vacuum solutions cannot be patched at a regular interior point with smooth same-law solution. No material coefficient is identifiable from vacuum alone.

## 4. Exact two-solution point and smooth failure of interval law
At s=1/10 take a=5821/18000, j=1857817/3600000. Then L=7981/18000 and G has two distinct admissible roots k=1/2 and 3/4. The recovered w values are 47700/49259 and 41100/41339, both below 1, so both have positive geometric mass and density. Each gives an actual local smooth isotropic phase-ODE solution with the same s,a,j and different w; the matching follows from equation 2, or independent phase differentiation. Neither one can be identified from these three local speed jets. The two phase solutions cannot have the identical full s curve by section 3.

An even stronger failure example: prescribe s(t)=1/10+(5821/18000)t+(1857817/7200000)t² around t=0. At zero the two roots above are simple; for g=G/L=N(s+k h)−k(1+k)T, h=L'/L+3s−2, partial g/partial k at k=1/2 is −11/150 and at k=3/4 is 11/150. Along the specified curve s'''=0, derivative at fixed k is
g_t=N'(s+k h)+N(a+k h')−k(1+k)T',
h'=L''/L−(L'/L)²+3a, L''=(1+4s)j+4a², T'=3L'−(1+4s)a.
Exact replay gives nonzero g_t for both roots, −6252976299/2553920000 and −51209781493/10215680000. Thus by implicit function theorem both admissible root labels vary continuously near the point (strict positive mass/density retained), but no single constant k passes throughout any open neighborhood of 0. The varying formal labels do not by themselves solve a variable equation-of-state derivative system, because k' terms have been omitted on purpose. This demonstrates failure of the pointwise-label selection approach. No claim about a physical object.

## 5. Verification and implementation
Independent forward phase system from Run 548: y=1−w, Z=R, y'=Z−y,Z'=Z[2−(1+k)s/k], s=(y+kZ)/(2w). Differentiate twice to obtain a,j from y,Z dynamics; compare original Einstein stress and inverse w,R,b. 1,291 admitted circular phase jets and 410 outside; 243 have a distinct second physical label at the local jet (136 also positive mass). 648 vacuum label controls and 648 rejected nonzero L' fixtures; 27 nonzero isothermal fixed points. 4,212 constructed two-label jets, all positive w and density; 966 both positive mass. Full-curve contradiction endpoint inequality exact for every pair. 630 general rational jets with explicit polynomial coefficients, none pass the sampled exact fixed label (not a statistical rate); smooth quadratic pointwise varying-label fixture verified. 94,613 exact rational assertions, no floating point fitting. Full ledger 6,808 main rows plus smooth fixture, 1682219 ASCII bytes; one complete JSON line and newline. Replay command node replay.js; full data node replay.js --full. Counts are exact finite synthetic checks, not observational evidence; no claim of new GR, SHGD validation, novelty, or optimized speed.

```js
// Run 550: exact static spherical isotropic constant-EOS inverse receiver.
"use strict";
const full=process.argv.includes("--full");
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const z=q(0),o=q(1),two=q(2);
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sum=(...a)=>a.reduce(add,z),prod=(...a)=>a.reduce(mul,o),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],gt=(a,b=z)=>a[0]*b[1]>b[0]*a[1],ge=(a,b=z)=>!gt(b,a),txt=a=>a[0]+"/"+a[1];
let assertions=0;function ok(v,m){assertions++;if(!v)throw Error(m)}
function stress(s,a,w,b){return {R:sub(sub(o,w),b),P:sub(prod(sum(o,mul(two,s)),w),o),Q:sum(prod(w,sum(sq(s),a)),div(prod(add(o,s),b),two))}}
function fromPhase(k,y,Z){
 let w=sub(o,y),s=div(add(y,mul(k,Z)),mul(two,w)),V=add(o,mul(two,s)),yd=sub(Z,y),g=sub(two,div(prod(add(o,k),s),k)),Zd=mul(Z,g),a=div(sum(mul(V,yd),mul(k,Zd)),mul(two,w)),ydd=sub(Zd,yd),Zdd=sub(mul(Zd,g),div(prod(Z,add(o,k),a),k)),j=div(sum(prod(q(4),a,yd),mul(V,ydd),mul(k,Zdd)),mul(two,w));
 return {s,a,j,w,b:neg(yd),y,Z};
}
function params(s,a,j,k){
 let U=add(o,s),V=add(o,mul(two,s)),L=add(a,mul(s,V)),Lp=add(j,prod(add(o,mul(q(4),s)),a)),N=sum(U,prod(k,add(U,two))),D=sub(mul(V,N),prod(two,k,L)),Np=mul(add(o,k),a);
 let G=sum(prod(k,N,Lp),neg(prod(k,Np,L)),neg(prod(a,sq(N))),neg(prod(sub(mul(s,N),mul(add(o,k),L)),D)));
 let G2=sum(prod(k,N,Lp),prod(L,N,sum(s,prod(k,sub(mul(q(3),s),two)))),neg(prod(k,add(o,k),L,add(a,mul(two,L)))));
 ok(eq(G,G2),"equivalent gate");
 return {U,V,L,Lp,N,D,Np,G}
}
function inverse(s,a,j,k){let p=params(s,a,j,k);if(!gt(p.D)||!gt(k)||!gt(o,k))return null;
 let {L,Lp,N,D,Np,G,V}=p,w=div(N,D),R=div(mul(two,L),D),b=div(mul(two,sub(mul(s,N),mul(add(o,k),L))),D),Ddot=sub(sum(prod(two,a,N),mul(V,Np)),prod(two,k,Lp)),bd=div(sub(mul(Np,D),mul(N,Ddot)),sq(D)),st=stress(s,a,w,b);
 ok(eq(st.R,R)&&eq(st.P,mul(k,R))&&eq(st.Q,st.P),"stress inverse");
 ok(eq(sub(bd,b),div(mul(two,G),sq(D))),"gate derivative");
 return {...p,w,R,b,bd,admitted:ge(R)&&eq(G,z),mass:sub(o,w)}
}
function poly(s,a,j){let c0=params(s,a,j,z).G,fp=params(s,a,j,o).G,fm=params(s,a,j,neg(o)).G,c1=div(sub(fp,fm),two),c2=sub(div(add(fp,fm),two),c0);
 const U=add(o,s),V=add(o,mul(two,s)),L=add(a,mul(s,V));ok(eq(c0,prod(U,s,L)),"constant coefficient");
 let Lp=add(j,prod(add(o,mul(q(4),s)),a)),J=add(U,two),T=add(a,mul(two,L)),H=add(Lp,prod(sub(mul(q(3),s),two),L));
 ok(eq(c1,sum(mul(U,H),prod(J,s,L),neg(mul(L,T))))&&eq(c2,sub(mul(J,H),mul(L,T))),"explicit quadratic coefficients");
 return [c0,c1,c2];
}
function evalP(c,k){return sum(c[0],mul(c[1],k),mul(c[2],sq(k)))}
function serial(a){if(Array.isArray(a)&&a.length===2&&typeof a[0]==="bigint")return txt(a);if(Array.isArray(a))return a.map(serial);if(typeof a==="object"&&a!==null)return Object.fromEntries(Object.entries(a).map(([k,v])=>[k,serial(v)]));return a}
let rows=[],vac=[],fixed=[],dual=[],reject=[],dualsInPhase=0,negativeMass=0,phaseOutside=0,phaseSecondCandidates=0,phaseDoubleAdmitted=0,phaseDoubleMass=0;
let ks=[];for(let n=2;n<=9;n++)for(let j=1;j<n;j++)if(gcd(BigInt(j),BigInt(n))===1n)ks.push(q(j,n));
for(let k of ks)for(let iy=0;iy<=6;iy++)for(let iz=1;iz<=9;iz++){
 let p=fromPhase(k,q(iy,8),q(iz,12));if(!gt(p.s)||!gt(o,p.s)){phaseOutside++;continue}
 let inv=inverse(p.s,p.a,p.j,k),st=stress(p.s,p.a,p.w,p.b);ok(inv&&inv.admitted&&eq(inv.w,p.w)&&eq(inv.R,p.Z)&&eq(inv.b,p.b),"forward inverse");ok(eq(st.R,p.Z)&&eq(st.P,mul(k,p.Z))&&eq(st.Q,st.P),"independent stress");
 let c=poly(p.s,p.a,p.j);ok(eq(evalP(c,k),z),"true root");ok(gt(c[0]),"nonvac constant term");
 let k2=!eq(c[2],z)?div(c[0],mul(c[2],k)):null,alt=null;
 if(k2&&gt(k2)&&gt(o,k2)&&!eq(k2,k)){phaseSecondCandidates++;ok(eq(evalP(c,k2),z),"second root");alt=inverse(p.s,p.a,p.j,k2);if(alt&&alt.admitted){phaseDoubleAdmitted++;if(ge(alt.mass))phaseDoubleMass++;}}
 rows.push(serial({k,...p,coeff:c,recovered:{w:inv.w,R:inv.R,b:inv.b},alternate:k2,other:alt?{w:alt.w,R:alt.R,mass:alt.mass,admitted:alt.admitted}:null}));
}
for(let i=1;i<=24;i++){let s=q(i,25),V=add(o,mul(two,s)),a=neg(mul(s,V)),j=neg(prod(add(o,mul(q(4),s)),a)); // Schwarzschild: L'=0 -> j=-(1+4s)a
 for(let k of ks){let x=inverse(s,a,j,k),c=poly(s,a,j);ok(x&&x.admitted&&eq(x.R,z)&&eq(x.w,div(o,V))&&c.every(v=>eq(v,z)),"vacuum all k");vac.push(serial({s,a,j,k,w:x.w,coeff:c}));
 let bad=inverse(s,a,add(j,q(1,17)),k);ok(bad&&!bad.admitted&&eq(bad.R,z),"zero-density nonvacuum derivative rejected");
 }}
for(let k of ks){let s=div(mul(two,k),add(o,k)),x=inverse(s,z,z,k),expected=div(s,sub(two,s)),c=poly(s,z,z);ok(x&&x.admitted&&eq(expected,k)&&gt(x.R)&&eq(x.b,z),"constant fixed");let other=eq(c[2],z)?null:div(c[0],mul(c[2],k));if(other&&gt(other)&&gt(o,other)&&!eq(other,k)){let alt=inverse(s,z,z,other);ok(!alt||!alt.admitted,"constant speed second root physical?");}fixed.push(serial({k,s,w:x.w,R:x.R,coeff:c,other}));}
 // Two positive material coefficients with equal s,a,j at one point. Derive equality on the inverse curve.
for(let i=1;i<=12;i++)for(let v=0;v<ks.length;v++)for(let u=v+1;u<ks.length;u++){
 let k1=ks[v],k2=ks[u],s=q(i,40),U=add(o,s),V=add(o,mul(two,s)),n1=sum(U,prod(k1,add(U,two))),n2=sum(U,prod(k2,add(U,two))),T=div(prod(s,n1,n2),prod(two,k1,k2)),L=div(add(T,mul(s,V)),q(3)),a=sub(L,mul(s,V));
 const F=k=>{let N=sum(U,prod(k,add(U,two)));return sum(div(prod(add(o,k),T),N),neg(div(s,k)),neg(sub(mul(q(3),s),two)))};
 let F1=F(k1),F2=F(k2);ok(eq(F1,F2),"dual equality");let j=sub(mul(L,F1),prod(add(o,mul(q(4),s)),a)),x1=inverse(s,a,j,k1),x2=inverse(s,a,j,k2),c=poly(s,a,j);ok(eq(evalP(c,k1),z)&&eq(evalP(c,k2),z),"dual roots");let admitted=!!x1&&!!x2&&x1.admitted&&x2.admitted,positiveMass=admitted&&ge(x1.mass)&&ge(x2.mass);if(admitted){dualsInPhase++;if(!positiveMass)negativeMass++;ok(!eq(x1.w,x2.w),"geometry ambiguity");}
 let A1=add(q(3),div(o,k1)),A2=add(q(3),div(o,k2)),M0=div(add(div(mul(A1,A2),two),o),q(3)),defect=sub(sub(M0,o),two);ok(gt(defect),"full curve contradiction at analytic s=0");
 dual.push(serial({s,a,j,k1,k2,L,T,coeff:c,admitted,positiveMass,w1:x1?.w??null,w2:x2?.w??null,M0,defect}));
}
 // Polynomial expansion verified on generic jets; local recovery fails for arbitrary j even when R>=0.
for(let i=1;i<=10;i++)for(let a0=-4;a0<=4;a0++)for(let j0=-3;j0<=3;j0++){
 let s=q(i,12),a=q(a0,7),j=q(j0,5),k=q((i+Math.abs(a0))%7+1,9),c=poly(s,a,j),p=params(s,a,j,k);ok(eq(evalP(c,k),p.G),"quadratic expansion");
 let x=inverse(s,a,j,k);if(x)reject.push(serial({s,a,j,k,coeff:c,w:x.w,R:x.R,G:x.G,admitted:x.admitted}));
}
// A single prescribed smooth quadratic circular curve has two locally admissible varying labels but no fixed label.
let fixture=dual.find(r=>r.s==="1/10"&&r.positiveMass&&[r.k1,r.k2].includes("1/2")&&[r.k1,r.k2].includes("3/4"));
function parse(x){let [a,b]=x.split("/");return q(a,b)}
let ss=parse(fixture.s),aa=parse(fixture.a),jj=parse(fixture.j),ll=parse(fixture.L),lp=sum(jj,prod(add(o,mul(q(4),ss)),aa)),lpp=sum(prod(add(o,mul(q(4),ss)),jj),prod(q(4),sq(aa))),hh=sum(div(lp,ll),sub(mul(q(3),ss),two)),hp=sum(div(lpp,ll),neg(sq(div(lp,ll))),mul(q(3),aa)),Tdot=sub(mul(q(3),lp),prod(add(o,mul(q(4),ss)),aa));
let varying=[];for(let k of [q(1,2),q(3,4)]){let N=sum(add(o,ss),prod(k,add(q(3),ss))),Np=mul(add(o,k),aa),dg=sum(prod(Np,sum(ss,mul(k,hh))),prod(N,sum(aa,mul(k,hp))),neg(prod(k,add(o,k),Tdot))),dk=sum(prod(add(q(3),ss),sum(ss,mul(k,hh))),mul(N,hh),neg(prod(add(o,mul(two,k)),parse(fixture.T))));
ok(!eq(dg,z)&&!eq(dk,z),"two locally varying labels, neither constant");varying.push(serial({k,dg,dk,kdot:neg(div(dg,dk))}));}
const smooth={s0:fixture.s,a0:fixture.a,j0:fixture.j,third:"0/1",initialRoots:varying};
const summary={run:550,phaseRows:rows.length,phaseOutside,phaseSecondCandidates,phaseDoubleAdmitted,phaseDoubleMass,vacuumRows:vac.length,vacuumDerivativeRejections:vac.length,fixedRows:fixed.length,dualRows:dual.length,dualBothAdmitted:dualsInPhase,dualBothPositiveMass:dualsInPhase-negativeMass,genericJets:630,genericPositiveW:reject.length,genericAdmissions:reject.filter(r=>r.admitted).length,smoothVaryingLabelRoots:varying.length,assertions,scope:"conditional static spherical GR with isotropic constant p=k rho; synthetic exact rational; not physics validation"};
console.log(JSON.stringify(full?{summary,phase:rows,vacuum:vac,fixed,dual,generic:reject,smooth}:summary));
```

```json
{
  "run": 550,
  "phaseRows": 1291,
  "phaseOutside": 410,
  "phaseSecondCandidates": 243,
  "phaseDoubleAdmitted": 243,
  "phaseDoubleMass": 136,
  "vacuumRows": 648,
  "vacuumDerivativeRejections": 648,
  "fixedRows": 27,
  "dualRows": 4212,
  "dualBothAdmitted": 4212,
  "dualBothPositiveMass": 966,
  "genericJets": 630,
  "genericPositiveW": 630,
  "genericAdmissions": 0,
  "smoothVaryingLabelRoots": 2,
  "assertions": 94613,
  "scope": "conditional static spherical GR with isotropic constant p=k rho; synthetic exact rational; not physics validation"
}
```
