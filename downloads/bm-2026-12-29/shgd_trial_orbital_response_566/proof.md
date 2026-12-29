# Run 566 | Native weak-field trial: orbital response and differential admission
December 29, 2026, 03:30 UTC. Derived conditional theorem; synthetic verification only.

## Why and native assumptions
The static host-independent SHGD trial used in prior runs is \(s=y(b+y)/(1+y)\), where \(y=g/a_0>0\), \(s=GM(r)/(a_0r^2)>0\), and \(b=1-H(1-\epsilon)\) in \((0,1]\). The trial is a scalar spherical force interpolation, not an established field equation; no independent writer of H, relativistic completion, or law for its perturbations is established. The question here is whether a circular speed calculation suffices for a radial perturbation receiver. Assume conventional slow test-particle motion in a prescribed, static, differentiable spherical central force \(-g(r)\mathbf e_r\) with \(g=\Phi'\) and fixed \(a_0>0\). Allow b(r) as a prescribed differentiable radial function, not a time-evolving field. M>0 differentiable locally; nondecreasing only where stated. All mass, radius and force parameters in the replay are synthetic. Use the frozen BM V1 native-law and receiver-fibre architecture (§§2–6,9,22); PM's admission and GURF's response distinction do not supply missing physical evolution.

## 1. Ordinary mechanical baseline
Per unit test-particle mass, angular momentum L=r² θdot is conserved. Radial equation rddot=L²/r³−g(r), effective potential U=Φ+L²/(2r²). At the circular radius r0, L²=r0³g(r0), Ω²=g(r0)/r0. Differentiate the radial force holding L fixed: κ²=g'(r0)+3g(r0)/r0=U''(r0). With r=r0+δ, δddot=−κ²δ+o(δ). Strictly positive gives linear radial oscillation (and a strict local effective-potential minimum); negative gives linear growing mode (local maximum), zero needs higher-order analysis. Spherical vertical perturbation has ν²=∂zz Φ(sqrt(R²+z²))|z=0=g(R)/R=Ω²; no axisymmetric non-spherical or collective field generalization follows. Thus K=κ²/Ω²=3+r g'/g. Also L_c²=r³g and dL_c²/dr=r³κ²; radial stability and increasing circular specific angular momentum square agree in this contract.

If K>0 the small-amplitude radial period is 2π/κ; the azimuthal advance tends to 2πΩ/κ, so the apsidal shift relative to 2π is 2π(1/√K−1). This is the infinitesimal-amplitude Newtonian limit, not a relativistic perihelion formula. Standard controls: g∝r^p gives K=3+p, Kepler p=−2 yields K=1, flat circular speed p=−1 gives K=2, harmonic p=1 gives K=4. Standard central-force and epicyclic comparator: Case Western Reserve University lecture, https://burro.case.edu/Academics/Astr323/Lectures/MW_Vrot_epi.pdf#page=26 ; Sussman and Wisdom, Structure and Interpretation of Classical Mechanics, Chapter 5, https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/9579/sicm_edition_2.zip/chapter005.html . These are imported mechanics, not BM inventions.

## 2. Derive the trial's force elasticity, no fitted pattern
F_b(y)=y(b+y)/(1+y), ∂y F=(b+2y+y²)/(1+y)²>0, ∂b F=y/(1+y). Let D=b+2y+y², q=r M'/M, β=r b'. Logarithmic radial derivative of s is q−2. Implicitly differentiating gives
D (r y'/y)=(q−2)(b+y)(1+y)−β(1+y).
Define E=s/(y∂yF)=(b+y)(1+y)/D=1−(1−b)y/D. Therefore
K=3+(q−2)E−β(1+y)/D.
This directly exposes the missing derivative input. Independently, multiply F=s by 1+y to obtain y²+(b−s)y−s=0; its derivative gives r y'=[(1+y)(q−2)s−βy]/(2y+b−s), identical because the positive denominator is D/(1+y). The positive root is (s−b+√((s−b)²+4s))/2; for s<b use 2s/(√((s−b)²+4s)+b−s) to avoid cancellation.

## 3. Constant b sharp elasticity and point-mass bound
For 0<b≤1, D/y=b/y+2+y≥2+2√b by (y−√b)²/y≥0. Hence E≥1−(1−b)/(2+2√b)=(1+√b)/2 and E≤1. For b<1 both ends y→0,∞ give supremum 1 (not achieved at finite positive y); minimum occurs uniquely at y=√b. For b=1 E=1 always. Constant b gives K=3+(q−2)E. If 0≤q≤2, K≥3−2E≥1; if q≥2, K≥3. Therefore any nondecreasing enclosed mass is strictly radially stable in this approximation and for this prescribed constant-b force.

For a point mass q=0, 1≤K≤2−√b; lower end is infimum for b<1, equality at both for b=1. At the upper end y=√b, s=F_b(√b)=b, so r=√(GM/(a0 b)). This gives a sharp retrograde apsidal bound 2π(1/√(2−√b)−1)≤Δϖ≤0. For b<1, finite radii produce strictly negative shifts; at the transition the maximum magnitude is attained. This is not GR or an observational prediction without independently fixing b and the actual force dynamics. No claim at a horizon.

## 4. Variable b: differential admission and exact obstruction
For all admitted r, D>0 and 1+y>0. Strict K>0 iff
β<β*=3D/(1+y)+(q−2)(b+y).
Equality gives marginal linear response, > gives unstable linear response. Since q and β are independent derivatives in this prescribed-force class, the force value at r0 cannot determine K. Explicit witness: choose dimensionless r0=1, a0=1, GM=1/4, b0=1/4, y0=1/2, q=0. Then D=3/2,E=3/4,K=3/2−β, β*=3/2. Set b(r)=b0+δ tanh[β(r−r0)/(δ r0)], 0<δ<min(b0,1−b0); smooth bounded positive b, same b0 and speed in every case, r0b'(r0)=β. β=0,3/2,2 yield K=3/2,0,−1/2 respectively. Same circular force and mass profile, opposed linear outcomes. This is a mathematical counterexample to force-value sufficiency under admitted radial b, not a claim a physical writer permits these profiles.

One continuous force and mass profile reconstruct b=s(1+y)/y−y on the domain; b outside (0,1] rejects this trial. A single point can reconstruct b at that point if a0,M,r,g independently known, but cannot reconstruct its derivative. Given q,y,b and an independent radial κ² (including sign if mathematically specified), reconstruct β=[3+(q−2)E−K]D/(1+y). This is a conditional consistency/inversion equation, not a measurement protocol for unstable systems. The extra derivative is necessary for the family containing the witness and sufficient in the specified one-point receiver contract; the scalar K itself is a task-only receipt if no other future tasks are required. At b=1 at an interior radius, differentiable b≤1 forces β=0. No arbitrary slope there. Knowledge of the full static radial profile can supply the derivative mathematically; finite noisy samples need a separately declared smoothness/error model.

## 5. Framework and comparison boundaries
SHGD trial supplies F only; the mechanics Branch supplies conserved L and acceleration; BM Tree composes force, derivative, and stability receiver; PM admission requires domain, derivative and model labels; GURF response fibre separates identical force observations with differing perturbation outcomes. Neither BM, PM nor GURF supplies a field writer or observational evidence. The one-point classical comparator uses g and g' directly and is simpler when both are known. The trial-specific derived elasticity and bound are conditional consequences, not claims of new mechanics or computational advantage. Static stability of prescribed test-particle trajectories does not imply stability of a self-consistent gravitational field, dynamical H, collective mode, rotating spacetime or accretion system. No target observations, no halo validation, no parameter fitting. The observational gate remains closed pending independent H selection and compact-to-outer closure. 

## 6. Verification and implementation
Run JavaScript below with Node, optionally --full for every fixture. Exact rational BigInt arithmetic tests the derivative against the implicit quadratic oracle, elasticity bound/equality, strict stability sign, and inverse receiver. Each of 720 trial contracts uses analytic local M∝r^q and bounded tanh b (constant when beta=0); positive root evaluated at both sides independently, central derivatives of g and radial effective force compared. Where h≥2e−5, independent Simpson potential integrals verify curvature with a looser tolerance; smaller steps intentionally exclude cancellation-sensitive potential differences. Standard power-law controls cover p=−2,−1,0,1,2. 4,419 total assertions (includes numerical checks), 450 stable, 135 marginal, 135 unstable, 180 constant cases, 4 exact transition checks, 203 total potential/power controls. Largest scaled errors as recorded. Numerical fixtures do not prove the general result; the preceding algebra does. Initial numerical threshold was tightened by reducing the differentiation step relative to tanh scale, not discarding any cases; final all cases pass. Raw JSON uses deterministic rounding to 11 significant digits for numerical values; exact rational values are strings.

```js
"use strict";
const full=process.argv.includes("--full"), rows=[], totals={exactCases:0,finiteDifferenceCases:0,stable:0,marginal:0,unstable:0,constantCases:0,peakCases:0,controls:0,assertions:0}, err={derivative:0,curvature:0};
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>R(-a[0],a[1]), sub=(a,b)=>add(a,neg(b)), mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]), div=(a,b)=>R(a[0]*b[1],a[1]*b[0]), eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], val=a=>Number(a[0])/Number(a[1]), str=a=>a[0]+"/"+a[1], sgn=a=>Math.sign(Number(a[0]));
const one=R(1),two=R(2),three=R(3),zero=R(0);
function ck(c,m){totals.assertions++;if(!c)throw Error(m)}
function root(b,s){let d=Math.sqrt((b-s)**2+4*s);return s>=b?(s-b+d)/2:2*s/(d+b-s)}
const round=x=>Number(x.toPrecision(11));
for(let k of [1,2,3,4])for(let [yn,yd] of [[1,16],[1,8],[1,4],[1,2],[3,4],[1,1],[2,1],[4,1],[8,1]])for(let qn of [0,1,2,3,4]){
  let B=R(k*k,16),t=R(k,4), Y=R(yn,yd),Q=R(qn),S=div(mul(Y,add(B,Y)),add(one,Y)),D=add(add(B,mul(two,Y)),mul(Y,Y)),E=div(mul(add(B,Y),add(one,Y)),D), crit=div(add(mul(three,D),mul(sub(Q,two),mul(add(B,Y),add(one,Y)))),add(one,Y));
  let lo=div(add(one,t),two);
  ck(sgn(sub(E,lo))>=0&&sgn(sub(one,E))>=0,"elasticity range");
  ck(eq(E,lo)===(k===4||eq(Y,t)),"peak exact");
  let K0=add(three,mul(sub(Q,two),E));ck(sgn(sub(K0,one))>=0,"constant stability");
  totals.constantCases++;
  if(qn===0){ck(sgn(sub(sub(two,t),K0))>=0,"point upper");ck(eq(K0,sub(two,t))===(k===4||eq(Y,t)),"point peak");if(eq(Y,t)){ck(eq(S,B),"s=b at transition");totals.peakCases++}}
  for(let [label,V] of k===4?[["constant",zero]]:[["constant",zero],["negative",R(-2)],["below",sub(crit,R(1,8))],["marginal",crit],["above",add(crit,R(1,8))]]){
    let K=sub(K0,div(mul(V,add(one,Y)),D)),Yprime=div(sub(mul(mul(S,sub(Q,two)),add(one,Y)),mul(V,Y)),sub(add(mul(two,Y),B),S)), independent=add(three,div(Yprime,Y));
    ck(eq(K,independent),"implicit derivative");ck(sgn(K)===sgn(sub(crit,V)),"sign gate");
    let reconstructed=sub(div(mul(S,add(one,Y)),Y),Y), betaRecovered=div(mul(sub(K0,K),D),add(one,Y));
    ck(eq(reconstructed,B)&&eq(betaRecovered,V),"inverse receiver");
    totals.exactCases++;totals[sgn(K)>0?"stable":sgn(K)<0?"unstable":"marginal"]++;
    let b=val(B),y=val(Y),s=val(S),q=val(Q),beta=val(V),d=Math.min(b,1-b)/2;
    let h=beta===0?1e-4:Math.min(1e-4,d/(1+Math.abs(beta))*2e-4);
    const bb=r=>beta===0?b:b+d*Math.tanh(beta*(r-1)/d);
    const g=r=>root(bb(r),s*r**(q-2));
    let gm=g(1-h),gp=g(1+h),g0=g(1);
    let slope=(gp-gm)/(2*h),forceDerivative=((gp-y/(1+h)**3)-(gm-y/(1-h)**3))/(2*h);
    // Independent effective potential difference: Simpson integration of g(r) on each side.
    let potPlus=h*(g0+4*g(1+h/2)+gp)/6+y/2*((1+h)**-2-1);
    let potMinus=-h*(g0+4*g(1-h/2)+gm)/6+y/2*((1-h)**-2-1);
    let curvature=(potPlus+potMinus)/(h*h);
    let ed=Math.abs(slope-val(Yprime))/(1+Math.abs(val(Yprime))),ec=Math.abs(forceDerivative-y*val(K))/(1+Math.abs(y*val(K)));
    // Potential second difference becomes ill-conditioned at tiny h: independently use fixed larger h only for modest ramp gradients.
    ck(Math.abs(g0-y)<1e-11*(1+y),"force root");
    ck(ed<3e-6&&ec<3e-6,"finite difference");
    err.derivative=Math.max(err.derivative,ed);err.curvature=Math.max(err.curvature,ec);
    if(h>=2e-5){ck(Math.abs(curvature-y*val(K))/(1+Math.abs(y*val(K)))<1e-4,"effective potential second difference");totals.controls++}
    totals.finiteDifferenceCases++;
    rows.push({kind:"trial",b:str(B),y:str(Y),s:str(S),q:qn,beta:str(V),label,E:str(E),K:str(K),threshold:str(crit),yp:str(Yprime),h:round(h),slope:round(slope),radialCurvature:round(forceDerivative),potentialCurvature:h>=2e-5?round(curvature):null,sign:sgn(K)});
  }
}
for(let p of [-2,-1,0,1,2])for(let a of [.25,1,4]){let h=1e-4,g=r=>a*r**p,F=r=>g(r)-a/r**3,finite=(F(1+h)-F(1-h))/(2*h)/a;ck(Math.abs(finite-(p+3))<1e-6,"standard power force");totals.controls++;rows.push({kind:"standard",p,a,K:p+3,finite:round(finite)})}
console.log(JSON.stringify({run:566,totals,maxScaledErrors:{derivative:round(err.derivative),curvature:round(err.curvature)},rawRows:rows.length,...(full?{rows}:{})}));
```

## Original compact output
```json
{"run":566,"totals":{"exactCases":720,"finiteDifferenceCases":720,"stable":450,"marginal":135,"unstable":135,"constantCases":180,"peakCases":4,"controls":203,"assertions":4419},"maxScaledErrors":{"derivative":2.0154347481e-8,"curvature":5.0085290412e-7},"rawRows":735}
```
