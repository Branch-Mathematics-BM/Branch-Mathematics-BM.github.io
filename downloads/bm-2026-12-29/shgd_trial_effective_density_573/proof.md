# Run 573 — Effective spherical excess mass and density in the SHGD scalar trial
December 29, 2026, 07:00 UTC. Derived conditional theorem; synthetic verification only; staged.

## Why, source and limits
Runs566 and 570 audited circular/epicyclic and escape-energy receivers of a static point-host trial. This asks what Newtonian equivalent mass profile would reproduce that same acceleration and whether its density has forced shape or failure boundaries. The public BM native-law interface and PM/GURF receiver semantics do not create gravitational dynamics. Adopt the host-independent candidate static spherical scalar equation s=y(b+y)/(1+y), y=g/a0>0, b=1−H(1−epsilon) in (0,1], fixed point host M>0 and a0>0. Let s=GM/(a0 r²), L=sqrt(GM/a0), r>0. No independent physical writer for H, global compact-to-galactic source closure, relativistic spatial law, distribution-function equilibrium, or observed halo evidence is established. Constant b except for explicit variable-profile counterexamples. Use Newtonian spherical force-equivalent density only; do not identify it with actual material, relativistic energy density, lensing density, or proof that singularities cast halos. No observations or holdout kinematics opened.

Ordinary baseline is spherical Newtonian Gauss/Poisson law: g=GM_eff(<r)/r² and (r²g)'=4πG r²ρ_eff outside the central point. Bovy, Dynamics and Astrophysics of Galaxies, spherical force/mass relation in https://galaxiesbook.org/chapters/I-04.-Equilibria-of-Collisionless-Stellar-Systems_4-The-Jeans-equations.html ; Hernquist's original analytic spherical density model, https://articles.adsabs.harvard.edu/pdf/1990ApJ...356..359H (1990, ApJ 356,359–364), as a distinct comparator. These are conventional mathematical baselines, not invented in BM. We calculate no comparison fit.

## 1. Exact excess mass and finite normalizing mass
From the scalar force equation,
M_eff(r)=r²g/G=M (1+y)/(b+y);
M_h(r)=M_eff−M=M(1−b)/(b+y).
For constant 0<b<1, the inverse r(y)=L sqrt[(1+y)/(y(b+y))] is strictly decreasing; y decreases from infinity to zero. Thus M_h is strictly increasing in r, from 0 to M_h∞=M(1−b)/b. This normalization is a derived consequence, not an independent observed halo mass. The point host stays M; no point excess at r=0. For b=1, M_h=0 identically and ordinary Kepler is recovered; log slopes and normalized halo mass then undefined. If b=0 admitted as a singular endpoint, M_h=M/y and y~L/r at large r, so M_h~M r/L, diverging. Not a finite-mass continuation.

For constant 0<b<1, normalized excess fraction f=M_h/M_h∞=b/(b+y), in (0,1). Invert y=b(1−f)/f and
r(f)²/L² = f[f+b(1−f)]/[b²(1−f)].
At f=1/2, y=b, r_half=L sqrt[(1+b)/(2b²)]. For fixed mass/scale and b, fractions are not extra free shape parameters.

## 2. Positive radial density, exact logarithmic response
From Run566 define D=b+2y+y², E=(b+y)(1+y)/D, dln y/dln r=−2E for constant b. Hence
q_h=dln M_h/dln r = 2y E/(b+y) = 2y(1+y)/D,
ρ_h= M_h q_h/(4πr³) = M(1−b)y E/[2πr³(b+y)²].
Both positive for finite radius. Note D−y(1+y)=b+y>0 gives 0<q_h<2. Its derivative dq_h/dy=2(b+2by+y²)/D²>0; so q_h strictly decreases with r from 2 to 0. This corrects a planned exploratory conjecture that q_h might exceed 2 for small b: it mistakenly mixed the denominators D=b+2y+y² and b+2by+y². It is false and not retained. The density integrates to M_h∞ by radial fundamental theorem and endpoint limits; a finite shell integrates exactly to the difference of masses. Outside the point host this is the entire effective smooth density.

Inner r→0: y~L²/r², E→1, hence
M_h~M(1−b)r²/L²; ρ_h~M(1−b)/(2π L² r).
Outer r→∞: y~L²/(b r²), E→1, and
M_h∞−M_h = M(1−b)y/[b(b+y)] ~ M(1−b)L²/(b³r²);
ρ_h~M(1−b)L²/(2π b³r⁵).
The limits come directly from exact density, not from differentiating an unquantified asymptotic. Thus this prescribed response has inner −1 and outer −5 density slopes. Hernquist's ordinary finite mass density M_h a/[2πr(r+a)³] has inner −1, outer −4; same inner cusp is not identification, and the outer exponents are different. No empirical preference established. At b=0 separately outer rho~M/(4π L r²) (since M_h~M r/L and q_h→1); inner cusp remains, total diverges.

## 3. Density slope is strictly monotone, not merely positive
For 0<b<1 define γ=-dlnρ_h/dln r. Using ρ_h proportional to r^(-3) y(1+y)/[(b+y)D],
γ=3+2Ey[1/y+1/(1+y)−1/(b+y)−(2+2y)/D].
Write H=b+2by+y². Multiplying by D² yields
N=3D²+2HD−4y(b+y)(1+y)²
 =5b²+(12b+4b²)y+(8+10b)y²+8y³+y⁴,
γ=N/D².
The exact derivative with respect to y (not log r) is
dγ/dy=−[4b²(2−b)+8b(1+b)y+12b(1+b)y²+16b y³+4y⁴]/D³.
Every numerator term is positive for 0<b<1,y>0. Since y decreases strictly with r, γ increases strictly with radius. Limits γ→1 as y→∞, γ→5 as y→0. Consequently 1<γ<5, density strictly decreases, and each intermediate log slope is achieved at exactly one radius. For b=0, simplified γ=(8+8y+y²)/(2+y)², tending to2 rather than5 as y→0. At b=1 the formula has a formal normalized-profile limit but the actual excess is zero and slope is undefined.

## 4. Exact landmark hierarchy and excess circular speed peak
Define v_h²=GM_h/r (the additive equivalent excess squared circular speed, not an independent measured velocity). Its logarithmic slope is q_h−1, whose sign crosses exactly once because q_h decreases strictly with r. From q_h=1:
2y(1+y)=D iff y²=b.
Thus the unique maximum occurs at y_v=sqrt b, r_v=L/sqrt b, the same radius as Run566's epicyclic-ratio maximum. This corrects the exploratory queued expression for the root, which used the wrong D; only the derivation above is used. At that radius s=b,
v_c²=a0 r y=sqrt(GM a0);
v_h²=sqrt(GM a0)(1−sqrt b);
M_h/M=(1−sqrt b)/sqrt b.
The total v_c² is strictly decreasing since dln v_c²/dln r=1−2E<0 for any constant b>0. Its value at one special radius is not an asymptotic flat-rotation or galaxy-wide BTFR prediction.

At y=sqrt b, q_h=1, derivative dq_h/dy=1/(1+sqrt b). From ρ_h=M_h q_h/(4πr³), γ=3−q_h+2Ey q_h'/q_h=2+sqrt b there. Further dγ/dy=−1 there (substitute t=sqrt b into derivative numerator =D³). At y=b (half mass), γ=3−2b²(1−b)²/D(b)²<3, and y=b<sqrt b implies γ_half>2+sqrt b. So strict radial ordering for 0<b<1:
r(γ=2)<r_v<r_half<r(γ=3).
Also q_h=1 occurs exactly at the peak, not the radius where density slope is exactly two. At b→1 the limits of the landmark positions may coincide but excess mass vanishes; strict ordering is only for nonzero excess.
Example b=.25, r units L, mass M, squared velocity sqrt(GM a0): r_γ2≈0.9578988005, r_v=2, r_half≈3.1622776602, r_γ3≈3.5111529442; gamma at peak=2.5, max excess v_h²=.5, total v_c² at peak=1, total excess mass=3. These are calculated dimensionless trial values, not observed quantities.

## 5. Variable b differential admission; positive mass does not force positive density
Allow prescribed differentiable 0<b(r)≤1, point host M still fixed. beta=db/dln r. Run566 implicit differentiation gives
q_eff=dln M_eff/dln r=2 + dln y/dln r=2−2E−beta(1+y)/D.
Since M_eff>0 and outside point host dM_h/dr=dM_eff/dr, equivalent local density is nonnegative iff q_eff≥0, equivalently
beta ≤ 2(1−b)y/(1+y).
Indeed D−(b+y)(1+y)=(1−b)y. Equality gives zero density at that radius. Also q_eff=K−1, where K=κ²/Ω² from Run566. Thus nonnegative effective density forces K≥1, stronger than the mere radial test-particle stability K>0. Negative effective density can coexist with strictly stable circular perturbations. If b=1 at an interior point of an admissible differentiable profile, beta=0 necessarily (local maximum), consistent with zero excess and density there. Positive excess mass pointwise for b<1 does not imply monotone enclosed mass globally; derivative must be constrained independently. When beta exceeds the threshold the force has no equivalent everywhere-nonnegative spherical Newtonian matter distribution at that point. This does not reject every hypothetical modified-gravity law, which need not represent positive material density.

Worked witness using dimensionless r0=1,a0=1,GM=1/4,b0=1/4,y0=1/2. D=3/2,E=3/4,M_eff=2M, beta*=1/2, q_eff=1/2−beta, K=3/2−beta. Smooth profile b(r)=b0+δ tanh[(beta/δ) ln(r/r0)] with 0<δ<min(b0,1−b0) has identical b and g at r0, finite strictly allowed b everywhere, prescribed derivative beta. beta=0 gives density positive; beta=.5 zero; beta=.75 gives q_eff=−.25 yet K=.75>0; beta=1.5 gives K=0; beta=3 negative K. Same force reading admits contrary density and stability status. This is a synthetic counterexample to local sufficiency, not a physical H writer. Density sign can be checked directly by g derivative with ordinary Poisson law, so no assertion of computational advantage over standard method. Combined receiver requires derivative or a constrained profile, not just force value.

## 6. Verification
Dependency-free original JS. Dimensionless M=G=a0=L=1 for constant models; variable profiles specify s at local radius and compare normalized mass M_eff/M, scales cancel. Exact BigInt rational substitutions check slope polynomial expansion, derivative numerator identity and strict sign, q_h bounds and peak sign at 483 inputs. Analytic proofs above establish general result; finite replay checks implementation. Independent force-root, log-radius derivative of mass and density, log-y derivative of slope at 143 radius cases; 11 landmark sets, numerically locate slopes 2 and3, Simpson integrate density across finite radii and compare mass difference, inner/outer convergence controls. 210 variable profiles compare analytic sign and independent finite-difference mass derivative; endpoint Newtonian and singular controls. Initial algebraic denominator speculation corrected as stated; initial floating exact K===1 assertion at b=1 was replaced by tolerance 1e−12 (binary arithmetic, exact Kepler analytically); all same cases retained. Exact rational derivative check uses common denominator h^5. Raw numeric fields rounded to 12 significant digits; BigInt exact coefficients serialized as strings. 886 groups, 4,244 assertions, full output 156,616 ASCII bytes. No observational or general-relativistic conclusion.

## Original program
```js
// Run 573: conditional spherical trial mass, slope, and local derivative gates.
// Node.js; --full returns every numerical group. No observational data.
const full=process.argv.includes("--full"), rows=[], counts={};
function ck(v,k){if(!v)throw Error(k);counts[k]=(counts[k]||0)+1}
const rd=x=>Number(x.toPrecision(12));
function close(a,b,t,k){ck(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t*Math.max(Math.abs(a),Math.abs(b),1e-12),k)}
function force(s,b){let d=Math.sqrt((b-s)**2+4*s);return s<b?2*s/(d+b-s):(s-b+d)/2}
function quantities(b,y){let D=b+2*y+y*y,E=(b+y)*(1+y)/D,r=Math.sqrt((1+y)/(y*(b+y))),m=(1-b)/(b+y),q=2*y*(1+y)/D,rho=m*q/(4*Math.PI*r**3),N=5*b*b+(12*b+4*b*b)*y+(8+10*b)*y*y+8*y**3+y**4,gamma=N/(D*D),dGamma=-(4*b*b*(2-b)+8*b*(1+b)*y+12*b*(1+b)*y*y+16*b*y**3+4*y**4)/(D**3);return {D,E,r,m,q,rho,gamma,dGamma,vc2:r*y,vh2:m/r,K:3-2*E}}
const pick=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,rd(v)]));
// Independent exact polynomial identities by substitution on rational integer grid, common denominator h.
// Gamma numerator N degree <=4; N'D-2ND' degree <=5.
for(let h of [2n,3n,5n,7n,11n,17n,31n])for(let B=1n;B<h;B++)for(let Y of [1n,2n,3n,7n,17n,33n,101n]){
 let D=B*h+2n*Y*h+Y*Y,A=B+Y,C=h+Y,H=B*h+2n*B*Y+Y*Y;
 let N=5n*B*B*h*h+(12n*B*h+4n*B*B)*Y*h+(8n*h+10n*B)*Y*Y*h+8n*Y**3n*h+Y**4n;
 ck(N===3n*D*D+2n*H*D-4n*Y*A*C*C,"gamma expansion exact");
 ck(N>D*D&&N<5n*D*D,"gamma bounds exact");
 let Np=(12n*B*h+4n*B*B)*h+2n*(8n*h+10n*B)*Y*h+24n*Y*Y*h+4n*Y**3n;
 let Dp=2n*h+2n*Y;
 let neg=4n*B*B*(2n*h-B)*h*h+8n*B*(h+B)*Y*h*h+12n*B*(h+B)*Y*Y*h+16n*B*Y**3n*h+4n*Y**4n*h;
 // Np is physical derivative times h^3; Dp is derivative times h.
 ck(Np*D-2n*N*Dp===-neg,"gamma derivative exact");
 let qnum=2n*Y*(h+Y);ck(qnum<2n*D&&qnum>0n,"q bounds exact");ck((qnum>D)===(Y*Y>B*h),"halo peak exact sign");
 rows.push({kind:"exact",h:String(h),B:String(B),Y:String(Y),D:String(D),N:String(N),derivativeNumerator:String(Np*D-2n*N*Dp),qnum:String(qnum)});
}
let bs=[.0001,.001,.01,.05,.1,.25,.5,.75,.9,.99,.999];
for(let b of bs)for(let y of [1e-5,1e-3,.01,.1,.3,1,3,10,100,1e3,1e5,b,Math.sqrt(b)]){
 let a=quantities(b,y),s=1/(a.r*a.r),z=force(s,b);close(z,y,1e-10,"inverse force");ck(a.q>0&&a.q<2,"q positive");
 ck(a.gamma>1&&a.gamma<5&&a.dGamma<0,"slope monotone");ck(a.K>=1&&a.K<2,"constant orbit");let dt=1e-4;
 let lo=quantities(b,force(s*Math.exp(2*dt),b)),hi=quantities(b,force(s*Math.exp(-2*dt),b));
 let qnum=(Math.log(hi.m)-Math.log(lo.m))/(2*dt),gnum=-(Math.log(hi.rho)-Math.log(lo.rho))/(2*dt);
 close(a.q,qnum,3e-4,"mass derivative");close(a.gamma,gnum,1e-7,"density derivative");
 let dil=1e-4,gdn=(quantities(b,y*Math.exp(dil)).gamma-quantities(b,y*Math.exp(-dil)).gamma)/(2*dil);
 close(y*a.dGamma,gdn,1e-5,"slope derivative");
 rows.push({kind:"radius",b,y,...pick(a),qnum:rd(qnum),gnum:rd(gnum),dGammaLogNumeric:rd(gdn)});
}
for(let b of bs){let y=Math.sqrt(b),a=quantities(b,y),h=quantities(b,b);close(a.q,1,1e-12,"peak q");close(a.r,1/Math.sqrt(b),1e-12,"peak radius");close(a.gamma,2+Math.sqrt(b),1e-12,"peak slope");close(a.dGamma,-1,1e-12,"peak slope derivative");close(a.vc2,1,1e-12,"peak total speed");close(a.vh2,1-Math.sqrt(b),1e-12,"peak excess speed");close(h.m,(1-b)/(2*b),1e-12,"half mass");close(h.r,Math.sqrt((1+b)/(2*b*b)),1e-12,"half radius");ck(h.gamma>a.gamma&&h.gamma<3,"half slope order");close(h.gamma,3-2*b*b*(1-b)**2/(h.D*h.D),1e-12,"half slope identity");
 for(let factor of [.01,.1,1,10,100]){let p=quantities(b,y*factor);ck(p.vh2<=a.vh2*(1+1e-12),"halo max");if(factor!==1)ck(p.vh2<a.vh2,"unique max")}
 let root=(g)=>{let l=Math.log(b)-20,u=20;for(let j=0;j<90;j++){let m=(l+u)/2;if(quantities(b,Math.exp(m)).gamma>g)l=m;else u=m}return Math.exp((l+u)/2)};
 let y2=root(2),y3=root(3);ck(y2>Math.sqrt(b)&&y3<b,"slope radius order");
 // Independent Simpson integrate from finite radii in log r, using density rather than cumulative difference.
 let lo=quantities(b,1e5),hi=quantities(b,b*1e-5),x0=Math.log(lo.r),x1=Math.log(hi.r),n=4096,dx=(x1-x0)/n,acc=0;
 for(let j=0;j<=n;j++){let r=Math.exp(x0+j*dx),p=quantities(b,force(1/(r*r),b));let f=4*Math.PI*r**3*p.rho;acc+=(j===0||j===n?1:j%2?4:2)*f}
 let integ=acc*dx/3,target=hi.m-lo.m;close(integ,target,1e-8,"mass quadrature");
 rows.push({kind:"landmarks",b,peak:pick(a),half:pick(h),y2:rd(y2),y3:rd(y3),r2:rd(quantities(b,y2).r),r3:rd(quantities(b,y3).r),integral:rd(integ),target:rd(target)});
 for(let scale of [1e-3,1e-6,1e-9]){let inner=quantities(b,1/scale),outer=quantities(b,b*scale);
 let Mi=inner.m/((1-b)*inner.r**2),Ri=inner.rho*2*Math.PI*inner.r/(1-b),Mo=outer.m/((1-b)/b),Ro=outer.rho*2*Math.PI*b**3*outer.r**5/(1-b); // use stable deficit from y, not subtraction of large masses
 let deficit=(1-b)*(b*scale)/(b*(b+b*scale));
 let Do=deficit*b**3*outer.r**2/(1-b);
 for(let x of [Mi,Ri,Mo,Ro,Do])close(x,1,0.01+10*scale,"asymptotic control");
 rows.push({kind:"asymptotic",b,scale,Mi:rd(Mi),Ri:rd(Ri),Mo:rd(Mo),Ro:rd(Ro),Do:rd(Do)});}
}
for(let b of [.01,.05,.25,.5,.8,.95])for(let y of [.03,.1,.5,1,3])for(let f of [-1,0,.5,1,1.5,3,6]){
 let a=quantities(b,y),s=y*(b+y)/(1+y),threshold=2*y*(1-b)/(1+y),beta=f*threshold,D=a.D,E=a.E,Q=2-2*E-beta*(1+y)/D,K=Q+1;
 let sign=f<1?1:f>1?-1:0;ck(Math.abs(Q)<1e-12?sign===0:Math.sign(Q)===sign,"density gate");
 let delta=Math.min(b,1-b)/5,bt=x=>b+delta*Math.tanh(beta*x/delta),step=1e-5*Math.min(1,delta/(Math.abs(beta)+1e-12));
 let mAt=x=>{let u=force(s*Math.exp(-2*x),bt(x));return u*Math.exp(2*x)/s};let qnum=(Math.log(mAt(step))-Math.log(mAt(-step)))/(2*step);
 ck(Math.abs(qnum-Q)<=1e-6*Math.max(1,Math.abs(Q)),"variable mass derivative");rows.push({kind:"variable",b,y,f,beta:rd(beta),threshold:rd(threshold),mass:rd(1+a.m),Q:rd(Q),K:rd(K),qnum:rd(qnum),rhoSign:sign,stable:K>0});
}
for(let y of [.00001,.001,.1,1,100,10000]){let a=quantities(1,y);ck(a.m===0&&a.rho===0&&Math.abs(a.K-1)<1e-12,"Newtonian control");let z=quantities(0,y);ck(z.gamma>1&&z.gamma<2&&z.m>0,"zero b shape");rows.push({kind:"endpoint",y,kepler:pick(a),singular:pick(z)})}
const summary={run:573,groups:rows.length,assertions:counts,total:Object.values(counts).reduce((a,b)=>a+b,0),byKind:Object.fromEntries([...new Set(rows.map(r=>r.kind))].map(k=>[k,rows.filter(r=>r.kind===k).length])),witnesses:rows.filter(r=>r.kind==="landmarks"&&[.01,.25,.75].includes(r.b)),variableWitness:rows.filter(r=>r.kind==="variable"&&r.b===.25&&r.y===.5)};
console.log(JSON.stringify(full?{...summary,rows}:summary));
```

## Compact result (unedited)
```json
{"run":573,"groups":886,"assertions":{"gamma expansion exact":483,"gamma bounds exact":483,"gamma derivative exact":483,"q bounds exact":483,"halo peak exact sign":483,"inverse force":143,"q positive":143,"slope monotone":143,"constant orbit":143,"mass derivative":143,"density derivative":143,"slope derivative":143,"peak q":11,"peak radius":11,"peak slope":11,"peak slope derivative":11,"peak total speed":11,"peak excess speed":11,"half mass":11,"half radius":11,"half slope order":11,"half slope identity":11,"halo max":55,"unique max":44,"slope radius order":11,"mass quadrature":11,"asymptotic control":165,"density gate":210,"variable mass derivative":210,"Newtonian control":6,"zero b shape":6},"total":4244,"byKind":{"exact":483,"radius":143,"landmarks":11,"asymptotic":33,"variable":210,"endpoint":6},"witnesses":[{"kind":"landmarks","b":0.01,"peak":{"D":0.22,"E":0.55,"r":10,"m":9,"q":1,"rho":0.000716197243914,"gamma":2.1,"dGamma":-1,"vc2":1,"vh2":0.9,"K":1.9},"half":{"D":0.0301,"E":0.671096345515,"r":71.0633520178,"m":49.5,"q":0.671096345515,"rho":0.00000736619381523,"gamma":2.78364477213,"dGamma":-59.2690355188,"vc2":0.710633520178,"vh2":0.696561569283,"K":1.65780730897},"y2":0.402705144668,"y3":0.00713146129985,"r2":2.90515738265,"r3":90.7938875473,"integral":98.9990001099,"target":98.9990001099},{"kind":"landmarks","b":0.25,"peak":{"D":1.5,"E":0.75,"r":2,"m":1,"q":1,"rho":0.00994718394324,"gamma":2.5,"dGamma":-1,"vc2":1,"vh2":0.5,"K":1.5},"half":{"D":0.8125,"E":0.769230769231,"r":3.16227766017,"m":1.5,"q":0.769230769231,"rho":0.00290360839064,"gamma":2.89349112426,"dGamma":-2.56349567592,"vc2":0.790569415042,"vh2":0.474341649025,"K":1.46153846154},"y2":1.54515776018,"y3":0.212618747224,"r2":0.957898800475,"r3":3.5111529442,"integral":2.99996250032,"target":2.99996250032},{"kind":"landmarks","b":0.75,"peak":{"D":3.23205080757,"E":0.933012701892,"r":1.15470053838,"m":0.154700538379,"q":1,"rho":0.00799601971367,"gamma":2.86602540378,"dGamma":-1,"vc2":1,"vh2":0.133974596216,"K":1.13397459622},"half":{"D":2.8125,"E":0.933333333333,"r":1.24721912892,"m":0.166666666667,"q":0.933333333333,"rho":0.00638039216209,"gamma":2.99111111111,"dGamma":-1.1630617284,"vc2":0.935414346693,"vh2":0.133630620956,"K":1.13333333333},"y2":2.60143625064,"y3":0.742397193962,"r2":0.642711085234,"r3":1.25404525353,"integral":0.333327500052,"target":0.333327500052}],"variableWitness":[{"kind":"variable","b":0.25,"y":0.5,"f":-1,"beta":-0.5,"threshold":0.5,"mass":2,"Q":1,"K":2,"qnum":0.999999999975,"rhoSign":1,"stable":true},{"kind":"variable","b":0.25,"y":0.5,"f":0,"beta":0,"threshold":0.5,"mass":2,"Q":0.5,"K":1.5,"qnum":0.499999999992,"rhoSign":1,"stable":true},{"kind":"variable","b":0.25,"y":0.5,"f":0.5,"beta":0.25,"threshold":0.5,"mass":2,"Q":0.25,"K":1.25,"qnum":0.250000000091,"rhoSign":1,"stable":true},{"kind":"variable","b":0.25,"y":0.5,"f":1,"beta":0.5,"threshold":0.5,"mass":2,"Q":0,"K":1,"qnum":0,"rhoSign":0,"stable":true},{"kind":"variable","b":0.25,"y":0.5,"f":1.5,"beta":0.75,"threshold":0.5,"mass":2,"Q":-0.25,"K":0.75,"qnum":-0.249999999869,"rhoSign":-1,"stable":true},{"kind":"variable","b":0.25,"y":0.5,"f":3,"beta":1.5,"threshold":0.5,"mass":2,"Q":-1,"K":0,"qnum":-1.00000000031,"rhoSign":-1,"stable":false},{"kind":"variable","b":0.25,"y":0.5,"f":6,"beta":3,"threshold":0.5,"mass":2,"Q":-2.5,"K":-1.5,"qnum":-2.49999999902,"rhoSign":-1,"stable":false}]}
```
