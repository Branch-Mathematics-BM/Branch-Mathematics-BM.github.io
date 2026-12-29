# Run 562 — Weak-field dynamic response, lensing fibre, and sharp two-impact slip envelope
Date: 2026-12-29 01:30 UTC. Derived conditional result, numerically replay verified; staged not published.

## Research question and source boundary
The host-independent SHGD-first weak-field trial reviewed previously supplies a radial acceleration, not yet a relativistic spatial metric or a lens prediction. Test exactly what is missing and which independent readings could reject a specified completion, without selecting a completion or reading physical targets. The source audit Run 445 and subsequent source recovery distinguished SHGD's native physical hypothesis from AeST as a conditional comparison, and the static weak-field trial from compact flux registry labels. Here the explicitly declared candidate is mu_b(y)=(b+y)/(1+y), b=1−H(1−epsilon), y=g/a0, s=GM/(a0 r²), with 0<b≤1, a0>0, fixed spherical exterior source M>0. The source audit does not establish independent H selection, collapse writer, spatial potential or covariant completion. No claim this is the final canonical SHGD theory. No AeST charge is identified with b or H. No private source IDs or text included.

Source interfaces: frozen BM V1 §§2–6,9,22, canonical blob 595ef7739f513d3dc944f733aca4e80327222636, https://branch-mathematics-bm.github.io/branch-mathematics.html; public GURF architecture https://branch-mathematics-bm.github.io/gurf.html; PM independent authorization/evidence/receiver interface https://branch-mathematics-bm.github.io/passports.html. Established comparator: L.-H. Liu and T. Prokopec, https://arxiv.org/abs/1612.00861, equation (12) gives weak linearized deflection using sum of temporal and spatial potentials; T. Yang, S. Birrer and B. Hu, https://arxiv.org/abs/2003.03277, section 2 distinguishes the two potentials and explicitly assumes a constant slip for its test. These are ordinary weak-field constructions, not BM inventions. Run 542 treated exact optical geometry and Run 544 exact circular/optical metric reconstruction; the present receiver instead compares a specific weak dynamic law with an independent weak-lensing potential channel. No lensing or galaxy holdout data accessed.

## 1. Dynamic trial gives one potential derivative
Solve y mu_b(y)=s. This is y²+(b−s)y−s=0, whose positive solution is
y=(s−b+sqrt((s−b)²+4s))/2.
The other root is negative for s>0. Since b≤mu_b(y)≤1, s≤y≤s/b; strict bounds depend on b and finite y. For stable evaluation when s<b use y=2s/(sqrt((s−b)²+4s)+b−s). On the stated finite weak-field spherical domain, g=a0 y can be interpreted as the inward nonrelativistic acceleration of freely orbiting test bodies, g=Phi'(r); circular speed squared v_c²≈r g for slow circular orbits, subject to actual circular orbit and weak-field validity. This is not a derivation of a covariant theory. The normalization or boundary potential itself requires an anchor. If b=0, excluded in this trial contract, the far asymptotic force is different and can yield a logarithmically divergent potential; do not extend a finite weak-field interval to infinity without checking.

## 2. Lensing responds to a different channel
Use a static isotropic weak metric, in locally Euclidean radius r,
ds²=−(1+2Phi/c_light²)c_light²dt²+(1−2Psi/c_light²)dell_E²,
with |Phi|,|Psi| much smaller than c_light² throughout the relevant ray and slow-motion interval. Phi is temporal potential, Psi spatial (some literature swaps the symbols). For null paths the effective travel index to first order is n=1−(Phi+Psi)/c_light². Varying the optical path gives transverse curvature toward grad n; the inward signed bending on an unperturbed straight ray is the line integral of the transverse derivative of Phi+Psi divided by c_light², up to this first-order/Born approximation. Set W'=Phi'+Psi'. For impact R>0 and symmetric ray through the spherical interval to radius U>R, r²=R²+z², dr/dz=z/r. The inward signed accumulated angle is
alpha_U(R)=(2R/c_light²)∫_R^U W'(r)/sqrt(r²−R²) dr.
For an isolated full ray the outer endpoint is infinity provided the integral converges and the weak approximation is valid; for observed complete deflection subtract independently known outer-tail and endpoint contributions before using this finite formula. Source/observer distances, projected impact conversion, mass-sheet or lens calibration ambiguities, foreground/background contributions and actual lens geometry remain separate obligations. The formula is for signed deflection, not a direct identification with measured reduced shear.

At fixed g=Phi' the trial says nothing about Psi'. For instance Psi=0 gives W'=g; Psi=Phi gives W'=2g; Psi=−Phi gives W'=0 within the declared geometric approximation. Choose small potentials with fixed finite-domain anchors so all metrics remain weak; these are kinematically allowed metric completions in the stated menu, not asserted solutions of the same unknown field equations. They yield the same slow-body force and distinct deflections. Thus a dynamical fit cannot establish lens response, and adopting no slip would be an additional law, not a native SHGD prediction. The known no-slip weak-GR comparator requires conditions such as negligible anisotropic stress; not an unrestricted GR identity.

## 3. Ideal calibrated lens inverse
Assume the finite outer endpoint U and subtracted outer tail known. Set T=U², x=r², y=R², F(x)=W'(sqrt(x))/(2sqrt(x)), A(y)=c_light² alpha_U(sqrt(y))/(2sqrt(y)). Then
A(y)=∫_y^T F(x)/sqrt(x−y) dx.
For continuous F on a compact radial interval away from r=0, interchange the integrable kernels:
∫_z^T A(y)/sqrt(y−z) dy
= ∫_z^T F(x)[∫_z^x dy/sqrt((x−y)(y−z))] dx
= pi∫_z^T F(x) dx.
The bracket equals pi by y=z+(x−z)sin²(theta). Differentiate the right side to obtain
F(z)=−(1/pi) d/dz ∫_z^T A(y)/sqrt(y−z) dy.
Hence independent g(r) and the complete calibrated finite lens curve on the same radius interval uniquely give Psi'(r)=2r F(r²)−g(r). For g>0, derivative slip eta(r)=Psi'/g is determined. Additive potential constants remain unobserved by gradient channels. This exact inversion of the first-order forward integral is not stable under arbitrary measurement error; finite sampling alone gives infinite-dimensional ambiguities, and no claim of real telescope access or exact shear-to-deflection inversion is made.

For a finite list of k lens readings, choose k+1 linearly independent smooth bump functions supported inside a shared accessible radial interval. Linear map from their span to k deflection perturbations has nonzero kernel by rank-nullity, so some nonzero spatial-potential-gradient perturbation leaves all sampled lens readings unchanged while preserving g. Scale its amplitude small around an admissible interior baseline, yielding weak metric and derivative-slip bounds when strict margin exists. Complete ideal curve, finite measurements and noisy differentiation are distinct contracts.

## 4. Sharp single-impact bound and shared constant slip
For g>0 continuous and a fixed finite domain R≤r≤U, suppose derivative slip eta(r)=Psi'/g is constrained only by real constants eta_-≤eta(r)≤eta_+, independently at each radius. Set q=eta_+−eta_->0 and x(r)=(eta(r)−eta_-)/q∈[0,1]. Define
w_R(r)=2R g(r)/(c_light² sqrt(r²−R²)) for r>R (zero below R),
J_R=∫_R^U w_R dr,
alpha_R=(1+eta_-)J_R+q m_R, m_R=∫_R^U w_R x dr.
Since w_R≥0, 0≤m_R≤J_R, so the exact signed deflection interval is [(1+eta_-)J_R,(1+eta_+)J_R], attained by constant endpoints. If eta_+=eta_-, the interval is a fixed value without normalized division. No positivity of signed deflection is assumed unless eta_-≥−1. A shared constant eta across multiple radii instead requires alpha_R/J_R=1+eta for all J_R>0, with eta in the same interval. This is a stronger joint law than individually admissible intervals: each ray can fit a different constant while no one constant fits all.

## 5. Two-impact sharp envelope for spatially varying slip
Even allowing arbitrary measurable shared x(r)∈[0,1], independently admissible rays are not necessarily jointly feasible. Let 0<R1<R2<U. Write w_i=w_{R_i}, J_i=∫_{R_i}^U w_i. On (R1,R2), w2/w1=0. On (R2,U), ratio
rho(r)=R2/R1 sqrt((r²−R1²)/(r²−R2²))
is strictly decreasing (from infinity to positive finite value), since g cancels. Both weights are integrable, with w1 positive in the open interval and no point atoms. Define E=∫_{R1}^{R2}w1, C(t)=∫_{R2}^t w1, B(t)=∫_{R2}^t w2, C_U=C(U)=J1−E, B(U)=J2.

For fixed m=m1∈[0,J1], the exact possible interval for m2 is [lo(m),hi(m)]:
hi(m)=B(t) if 0≤m≤C_U with C(t)=m, else J2;
lo(m)=0 if 0≤m≤E, else J2−B(t) with C(t)=J1−m.
The high optimizer fills the most valuable ratio on [R2,t] first (then exclusive inner interval once the entire outer region is full). The low optimizer fills [R1,R2] first (ratio zero), then the outer tail [t,U] where ratio is smallest. Partial fill of the exclusive inner interval is feasible for any required w1 mass because x can be any constant fraction there. Boundary points may be assigned arbitrarily (zero measure). These are measurable piecewise-constant slip fields; if smoothness or derivative bound is required, thresholds can be approached under suitable slack, but this proof gives the measurable envelope, not guaranteed smooth attainment.

Proof: for fixed weighted integral m, write ∫ w2(x−x*)=∫ w1(rho−lambda)(x−x*) because ∫ w1(x−x*)=0. For maximizing threshold x*=1 where rho>lambda and 0 where rho<lambda, the integrand is nonpositive everywhere; for minimizing threshold reverse signs. Exclusive rho=0 region is the tied level. Integrals are finite, so unbounded ratio at R2 does not invalidate the weighted comparison. This constructs extrema and proves optimality without fitting either ray. Every intermediate m2 occurs by a convex mixture of the two slip fields preserving m1. Thus the two-ray receiver admits exactly that interval. In particular m1=0 forces m2=0 even though single-ray boxes might independently allow m2=J2; similarly m1=J1 forces m2=J2. A finite-emission or calibration error case needs a separate joint error model. More than two impacts requires a different moment-feasibility test; pairwise admission is not proved sufficient.

## 6. Analytic controls and implementation
For point mass g=GM/r², J_R(U)=2GM/(c_light² R) sqrt(1−R²/U²), by r=R sec(theta). Under no slip alpha=2J, recovering 4GM/(c_light²R) at infinite endpoint when assumptions hold. For finite flat-speed g=v²/r, J_R(U)=2v²/c_light² arccos(R/U), no-slip alpha=4v²/c_light² arccos(R/U); the formal infinite-limit value 2pi v²/c_light² is not a globally weak-field flat potential, so keep finite domain/tail for a physical claim. The replay sets scale GM=c_light²=1 for integrals (dimensionless numerical fixtures, not physically weak metric values) and uses finite radius controls. Multiplying g, GM and a0 by sufficiently small common factor preserves y, b and linear integral ratios and can satisfy finite-domain small-potential bounds after fixing constants; the arithmetic tests do not certify a relativistic field solution.

For point mass, use primitive F_R(t)=2/R sqrt(1−R²/t²) in units GM/c_light²=1, zero below R; C(t)=F_R1(t)−F_R1(R2), inverse F_R1^{-1}(v)=R1/sqrt(1−(R1 v/2)²). Compare joint threshold predictions with direct Simpson quadrature in theta and random piecewise slip fields. The Abel polynomial controls F(x)=a(T−x)^k have A(y)=a Beta(1/2,k+1)(T−y)^{k+1/2}; evaluate independently by substitution and numerical double integral. The program confirms candidate positive solution residual, bounds and linear slip scaling, and compares point and flat controls. Numerical assertions use stated tolerances (3e−8 default, 1e−11 on native force); full output rounded to eleven decimals for portability. No finite test proves the analytic envelope.

## 7. Four-framework interfaces and physical gate
SHGD conditional candidate contributes g only (and still missing independent H/writer). GURF response specialization distinguishes the dynamic channel, lens channel and their joint completion fibre; no-slip cannot be inferred from equality of dynamic readings. BM typed Tree/Root condition distinguishes a dynamic-only export, which fails for lens task, from a joint calibrated receiver where the mathematical inversion or sharp bounds apply. PM supplies explicit domain/provenance, gravity-versus-host hypothesis identity, impact and outer-tail/normalization calibration, independent observational obligations, and exact versus bounded output status. These are separate contributions, not a proof that all four supply a common field equation. Ordinary metric mathematics is the independent comparator. No lens data were opened, no held-out rotation data opened, no physical score; native spatial law and source H selection remain open. External comparison needs independently derived candidate predictions and prospective target eligibility before opening observational data. Negative result: dynamics does not force a unique lens prediction; even independent per-impact intervals overadmit the shared variable-slip receiver.

## Original replay program
```js
"use strict";
// Run 562: weak-field potential response, finite Abel inversion, sharp joint slip envelope.
// Deterministic synthetic inputs. Output rounded for portable numerical replay.
const rows=[],counts={assertions:0,abel:0,point:0,flat:0,joint:0,piecewise:0,falseBox:0,candidate:0,constantSlip:0};
function ok(x){counts.assertions++;if(!x)throw Error("assert "+counts.assertions);}
function near(a,b,tol=3e-8){ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)));}
let seed=562;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}
function sim(f,a,b,N=1024){if(a===b)return 0;let h=(b-a)/N,s=f(a)+f(b);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+i*h);return h*s/3;}
function rr(x){return Number(x.toFixed(11));}
function pack(x){if(typeof x==="number")return rr(x);if(Array.isArray(x))return x.map(pack);if(x&&typeof x==="object")return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,pack(v)]));return x;}
function lens(g,R,l,U){if(U<=l)return 0;let a=Math.acos(Math.min(1,R/l)),b=Math.acos(Math.min(1,R/U));return sim(t=>{let r=R/Math.cos(t);return 2*R*g(r)/Math.cos(t);},a,b);}
function point(R,U){return U<=R?0:2/R*Math.sqrt(Math.max(0,1-R*R/(U*U)));}
function fl(R,U){return U<=R?0:2*Math.acos(R/U);}
function beta(k){let b=2;for(let i=1;i<=k;i++)b*=2*i/(2*i+1);return b;}
for(let j=0;j<96;j++){let T=2+rnd(7),y=T*(1+rnd(8))/10,z=T*(1+rnd(8))/10,k=rnd(6),coef=1+rnd(5),f=x=>coef*(T-x)**k;
 let A=t=>coef*beta(k)*(T-t)**(k+0.5),first=2*sim(u=>f(y+u*u),0,Math.sqrt(T-y));
 let second=2*Math.sqrt(T-z)*sim(t=>A(z+(T-z)*Math.sin(t)**2)*Math.cos(t),0,Math.PI/2),expected=Math.PI*coef*(T-z)**(k+1)/(k+1);
 near(first,A(y));near(second,expected);counts.abel++;rows.push({kind:"abel",T,y,z,k,coef,first,analytic:A(y),second,expected});
}
for(let j=0;j<144;j++){let R=(1+rnd(12))/4,U=R*(1+(1+rnd(16))/4),eta=(rnd(9)-3)/4,base=point(R,U),flat=fl(R,U),a=lens(r=>1/r**2,R,R,U),b=lens(r=>1/r,R,R,U);
 near(a,base);near(b,flat);near(lens(r=>(1+eta)/r**2,R,R,U),(1+eta)*base);near(lens(r=>2/r,R,R,U),2*flat);
 counts.point++;counts.flat++;counts.constantSlip++;rows.push({kind:"pointFlat",R,U,eta,a,b,base,flat,slip:(1+eta)*base,noSlip:2*base,flatNoSlip:2*flat});
}
for(let j=0;j<240;j++){let R1=(2+rnd(10))/4,R2=R1+(1+rnd(12))/4,U=R2+(1+rnd(16))/4;
 const A1=point(R1,U),E=point(R1,R2),C=A1-E,A2=point(R2,U),m=A1*(1+rnd(19))/20;
 function inv1(v){let z=v*R1/2;return R1/Math.sqrt(1-z*z);}
 let tmax=m>=C?U:inv1(E+m),max=m>=C?A2:point(R2,tmax);
 let tmin=m<=E?U:inv1(A1-m+E),min=m<=E?0:A2-point(R2,tmin);
 // Correct inverse of tail mass: integral_t^U w1=m-E, so F1(t)=A1-m+E.
 near(m>=C?C+(m-C):point(R1,tmax)-E,m);
 near(m<=E?m:E+A1-point(R1,tmin),m);
 near(lens(r=>1/r**2,R2,R2,tmax),max);
 near(lens(r=>1/r**2,R2,tmin,U),min);
 ok(min<=max+1e-9);counts.joint++;
 let bounds=[R1,R2,...Array.from({length:5},(_,i)=>R2+(i+1)*(U-R2)/6),U],w=bounds.slice(1).map((q,i)=>[point(R1,q)-point(R1,bounds[i]),point(R2,q)-point(R2,bounds[i])]);
 // Independent piecewise-constant bounded slip fields.
 for(let k=0;k<6;k++){let x=w.map(()=>rnd(11)/10),M=w.reduce((s,v,i)=>s+v[0]*x[i],0),D=w.reduce((s,v,i)=>s+v[1]*x[i],0),tm=M>=C?U:inv1(E+M),tn=M<=E?U:inv1(A1-M+E),hi=M>=C?A2:point(R2,tm),lo=M<=E?0:A2-point(R2,tn);ok(D>=lo-1e-8&&D<=hi+1e-8);counts.piecewise++;rows.push({kind:"piecewise",R1,R2,U,x,M,D,lo,hi});}
 let falseBox=max<A2-1e-8||min>1e-8;if(falseBox)counts.falseBox++;
 rows.push({kind:"joint",R1,R2,U,m,A1,A2,E,C,tmax,tmin,min,max,falseBox});
}
function yval(s,b){let D=Math.sqrt((s-b)**2+4*s);return s>=b?(s-b+D)/2:2*s/(D+b-s);}
for(let j=0;j<96;j++){let b=(1+rnd(10))/10,R=(1+rnd(12))/4,U=R*(1+(1+rnd(12))/4),mass=(1+rnd(16))/4,a0=(1+rnd(8))/4,eta=rnd(9)/4;
 let g=r=>a0*yval(mass/(a0*r*r),b),q=lens(g,R,R,U),h=lens(r=>(1+eta)*g(r),R,R,U);
 for(let k=0;k<8;k++){let r=R+k*(U-R)/7,s=mass/(a0*r*r),y=g(r)/a0;near(y*(b+y)/(1+y),s,1e-11);ok(y>=s-1e-11&&y<=s/b+1e-11);}
 near(h,(1+eta)*q);ok(q>0);counts.candidate++;rows.push({kind:"candidate",b,R,U,mass,a0,eta,gR:g(R),gU:g(U),unitSlipIntegral:q,lens:h,noSlip:2*q});
}
const summary={run:562,counts,rows:rows.length,scope:"Numerical synthetic quadrature compared with analytic Abel and point-mass formulas; joint slip bounds proved analytically; no observational data or physical validation."};console.log(JSON.stringify(process.argv.includes("--full")?{summary,rows:rows.map(pack)}:summary));
```

## Original compact output
```json
{"run":562,"counts":{"assertions":5136,"abel":96,"point":144,"flat":144,"joint":240,"piecewise":1440,"falseBox":50,"candidate":96,"constantSlip":144},"rows":2016,"scope":"Numerical synthetic quadrature compared with analytic Abel and point-mass formulas; joint slip bounds proved analytically; no observational data or physical validation."}
```
Full --full output 314029 ASCII bytes including newline, 2016 rows. 5136 numerical assertions; 96 Abel controls, 144 point-mass and 144 flat controls, 240 joint contracts, 1440 piecewise shared-slip trials, 50 sampled contracts where single-impact boxes strictly overadmit at fixed m1, 96 native candidate force controls. Preserve original output; this is a synthetic and analytic audit, not observation or new gravitational law.
