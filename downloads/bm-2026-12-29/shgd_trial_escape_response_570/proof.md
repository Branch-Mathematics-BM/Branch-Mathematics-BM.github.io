# Run 570 | Spherical trial force: escape response, unique peak, and exterior ambiguity
December 29, 2026, 05:30 UTC. Derived conditional result and synthetic replay.

## Why, assumptions and source lock
Run 566 derived a local circular/radial response for the static trial s=y(b+y)/(1+y). Here test whether that same local reading determines a global escape-energy receiver. Use frozen BM V1 §§2–6,9,22, coefficient/receiver-fibre architecture; PM admissibility and GURF response specialization do not create a gravitational field. Let GM>0 be a fixed point-host parameter, a0>0, r>0, s=GM/(a0 r²), y=g/a0 and 0<b≤1. The candidate scalar interpolation has b=1−H(1−epsilon); no independent native writer of H, relativistic completion or proof that this is the physical force law is established. Assume prescribed static inward spherical acceleration −g(r)e_r and ordinary nonrelativistic test-particle mechanics, no time-dependent transport or collective self-gravity. Treat b as constant except in the explicit exterior-profile section. No observed data, held-out velocities, or fit. This is not escape from an event horizon.

## 1. Ordinary mechanical receiver
The central potential per unit mass satisfies Phi'=g. If ∫_r^∞g(t)dt converges use Phi(∞)=0, set Ψ(r)=−Phi(r)=∫_r^∞g(t)dt. By radial work-energy a zero-energy outward launch has v_esc²=2Ψ, the threshold for reaching arbitrarily large radius; v_c²=r g by circular centripetal force. This threshold is for the stated static potential with radial outward launch, not a claim that arbitrary trajectories cross other barriers or that relativistic escape is Newtonian. Standard mechanical Hamiltonian in polar coordinates H=p_r²/(2m)+p_phi²/(2mr²)+V(r) and energy conservation: Sussman and Wisdom, Structure and Interpretation of Classical Mechanics, Chapter 5, https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/9579/sicm_edition_2.zip/chapter005.html (Eq. 5.11 and 5.202). Ordinary mechanics, not invented by BM.

Define R=Ψ/(rg)=v_esc²/(2v_c²). From Ψ'=-g,
dR/dln r= -1−(1+dln g/dln r)R.
If circular epicycle is defined by Run 566 K=κ²/Ω²=3+dln g/dln r, then dR/dln r=(2−K)R−1. This identity holds for differentiable positive prescribed g and convergent tail, even without the trial and with variable b. At a stationary R, K<2 and R=1/(2−K); it is not an automatic peak without additional hypotheses. Local K alone determines only this differential relation, not the integration constant encoded by the exterior.

## 2. Exact constant-b escape integral
Write L=sqrt(GM/a0), r(y)=L sqrt[(1+y)/(y(b+y))]. The map y→r is strictly decreasing. For b>0, as y→0, r(y)~L/(sqrt b sqrt y); as y→∞ r(y)~L/sqrt y. Thus outer g~GM/(b r²) and the tail is integrable. Substitute t=r(u) in Ψ, integrate by parts (u r(u)→0 at u=0):
Ψ=a0[∫_0^y r(u)du−y r(y)].
In dimensionless form,
R(b,y)=2∫_0^1 A(b,y,z)dz−1,
A=sqrt[(1+y z²)(b+y)/((b+y z²)(1+y))].
The substitution u=y z² removed the integrable endpoint. Independent radius substitution w=r/t yields
R=∫_0^1 root_b(s w²)/(y w²) dw,
where root_b is the positive solution of u²+(b−s')u−s'=0; at w=0 the continuous integrand limit is s/(b y). Both formulas have distinct computational routes. Stable positive root: if s'≤b, use 2s'/(sqrt[(b−s')²+4s']+b−s'); otherwise use (s'−b+sqrt[(b−s')²+4s'])/2.

If b=1, A=1, R=1 exactly, Ψ=GM/r and v_esc=√2 v_c (Kepler control). For 0<b<1, A²−1=(1−b)y(1−z²)/[(b+y z²)(1+y)]>0 for z<1; therefore R>1 for every finite radius. For fixed b>0, A≤1/sqrt(b) and A→1 as y→0, and as y→∞ at every z>0. Dominated convergence gives R→1 at both ends. High and low acceleration both become Kepler-like for constant positive b, with different normalization GM vs GM/b.

## 3. A unique interior peak, derived not fitted
From Run 566, E=dln y/dln s=(b+y)(1+y)/(b+2y+y²)=1−(1−b)y/(b+2y+y²). Let h=1/(2E−1)=(b+2y+y²)/(b+2by+y²). For 0<b<1, E_min=(1+sqrt b)/2>1/2 at y=sqrt b, since b/y+y≥2sqrt b. Therefore
dR/dln y=(1−1/(2E))(h−R),
h=1+2(1−b)y/(b+2by+y²).
Differentiate h: dh/dy=2(1−b)(b−y²)/(b+2by+y²)². h increases strictly to 1/sqrt b at y=sqrt b, decreases strictly thereafter, tends to 1 at either end.

To prove uniqueness, use x=ln y, c(x)=1−1/(2E)>0, W=h−R. Then W'+cW=h' (derivative in x), W→0 as x→−∞. For x≤ln sqrt b, h'≥0 and positive on every earlier interval; integrating factor with initial point x0→−∞ proves W>0 (c≥sqrt b/(1+sqrt b)>0; boundary term vanishes). Thus R strictly increases through y=sqrt b. On descending side h'<0; at any W=0, W'=h'<0, and multiplying by the integrating factor shows W can cross zero at most once there. If no crossing then R nondecreasing for all y, contradicting R>1 and R→1 at infinity. Hence unique y_peak>sqrt b; R rises then falls, and
1<R_peak=h(b,y_peak)<1/sqrt b.
At the peak r_peak=L/sqrt(s_peak) lies strictly interior to (smaller than) r_transition=L/sqrt b because s(sqrt b)=b and s increases. This is distinct from the local epicyclic maximum from Run 566: K=3−2E, and R_peak=1/(2−K_peak). No extra empirical fit is introduced. For b=1 R=1 everywhere, no strict peak. At b=1 the upper/lower bounds collapse; peak proof requires b<1.

Example b=1/4: numerical y_peak≈1.930348273, certified 1.927935336<y_peak<1.932761207, R_peak≈1.585969870, ratio r_peak/r_transition≈0.417204374. The strict sign endpoints are BigInt-certified Riemann sums, not confidence intervals. Example b=1/10000: y_peak≈0.313566198 while sqrt b=0.01; peak ratio R≈7.367064020; r_peak/r_transition≈0.036544961. These values are dimensionless trial outputs, not galaxy predictions.

## 4. Monotonicity, inverse and singular b=0 boundary
For fixed y>0 and 0≤z<1, ∂_b ln A²=1/(b+y)−1/(b+y z²)<0, so R strictly decreases with b. It also decreases with b at fixed physical r (fixed s), but this must be proved separately: implicit differentiation gives
∂_b ln root_b(s)=−(1+y)/(b+2y+y²).
At fixed b the right side is strictly increasing with y (derivative=(2+2y+y²−b)/(b+2y+y²)²>0). For 0<w<1, root_b(s w²)<root_b(s); the derivative with respect to b of ln[root_b(s w²)/root_b(s)] is therefore negative. The radius integral proves the fixed-s strict result. This also means the actual Ψ at fixed r decreases with b because g decreases pointwise, not just its normalized ratio.

At b↓0, fixed positive y, A→sqrt[(1+yz²)/(1+y)]/z for z>0, which has divergent integral; monotone convergence implies R→∞. At fixed s>0, the radius-integrand limit similarly behaves like sqrt(s)/(root_0(s) w) as w→0, hence diverges. In the b=0 force itself, root_0(s')~sqrt(s') for s'→0; g~sqrt(GM a0)/r so no finite zero-energy escape-to-infinity normalization. This is a singular limit; finite b can retain large R, and b=0 does not merely mean a small finite renormalized mass. A finite outer boundary would change the problem.

By continuity and strict monotonicity, for fixed y>0 (or separately fixed s>0), the constant-b model maps (0,1] bijectively onto [1,∞) in decreasing order. A measured exact ratio <1 rejects that contract. If a0 and local g are known, y-known R uniquely gives b and then s=y(b+y)/(1+y) yields GM=a0 r²s; alternatively known GM fixes s and local g already fixes b=s(1+y)/y−y, making escape an independent consistency test. These inversions are only conditional on the global constant-b and static point-host assumptions, not an observational test or universal identifiability claim.

## 5. Exterior ambiguity and sharp envelope under varying b
For b(r′) prescribed in [b_lo,b_hi]⊂(0,1], differentiating the scalar trial gives ∂_b y<0 at fixed s′. Hence Ψ_{b_hi}(r)≤Ψ_profile(r)≤Ψ_{b_lo}(r) by pointwise integration. Without a fixed local value the endpoints are attained by constant profiles. With fixed local y both sides may be divided by r g_local for valid bounds; endpoint profiles need not match local y, so not claiming attained bounds under all smoothness/local constraints. If arbitrary smooth rapid transitions beyond r are allowed and only local value is fixed, endpoint energies can be approached by transitions in shrinking exterior neighborhoods (dominated by integrable b_lo force). With a whole local annulus fixed the front integral is fixed and tighter bounds apply to the remaining tail.

For a rigorous counterexample take b0∈(0,1), δ>0 with [b0−δ,b0+δ]⊂(0,1]. For t=r′/r≥1 put f(t)=0 for t≤2 and exp[−1/(t−2)²] for t>2; f is smooth and tends to 1. Profiles b±(r′)=b0±δ f(t) agree identically on [r,2r] and can coincide in an open neighborhood inside r too. Every local derivative and circular/epicyclic observable at r matches, yet their escape energies are strictly ordered Ψ_plus<Ψ_constant<Ψ_minus (positive-measure exterior pointwise strict force difference). The same local force and all local derivatives still cannot write the global receiver. Numeric example s=1, b0=.4, δ=.2, y≈1.344030651: constant ratio R≈1.351073399; plus profile≈1.197489245, minus≈1.684171500. Constant-extreme bounds divided by same local g are about 1.067846311 and 1.862132761. This demonstrates underdetermination, not physical evidence for either profile. BM's receiver must include a declared global exterior law or an independently constrained escape response. No native H writer, external field, actual source registry closure, or observed data added.

## 6. Verification and rigorous peak brackets
The original dependency-free JS computes positive-root radius integral and independently transformed y integral using adaptive Simpson, analytic differentiation under the integral and finite differences. Numerical tolerances are diagnostics, not proof; derivative finite-difference tolerance is 1e-5 rather than an overly tight initial 2e-7 (a b=.001,y=100 difference of about 3.32e-7 exceeded the initial numerical tolerance). Analytic differentiated-integrand vs ODE uses 2e-8 relative-or-absolute scaled check. Endpoints at large finite y are convergence controls (not values exactly at infinity). Numerical inversion used 42 bisections. Nonrelativistic radius baseline from work-energy; no empirical fitting.

Peak signs instead are certified with rational arithmetic: take b=B/D,y=Y/W,z=i/n. A² has numerator (W n²+Y i²)(BW+YD), denominator (BW n²+YD i²)(W+Y). It decreases in z for b<1. Scale S0=10^12; integer square root of floor(A² S0²) gives q with q/S0≤A<(q+1)/S0. Right-sum floors and left-sum upper bounds therefore rigorously bracket the integral. Convert to R interval (2 sum−n S0)/(n S0), compare with h rational numerator BW²+2YDW+Y²D, denominator BW²+2BYW+Y²D through exact cross multiplication. R<h left of peak, R>h right, after initial y>sqrt b. Initial candidate intervals chosen by floating quadrature but certified independently using monotone rational bounds, tightened with exact quarter-point signs; all final brackets include exact numerator/denominator and endpoint values in full results. Display N is last attempted resolution; each exact endpoint stores its own denominator. 10 certified peak brackets, 29 tightening steps, 165 independent integral comparisons, 165 differentiated-integrand and finite-difference pairs, 165 fixed-y and 165 fixed-s monotonicity checks, 165 rotation-escape relations, 20 smooth exterior profile cases, 20 inversions, 43 limiting controls, 1,614 assertions total; 584 raw groups. No universal claim rests on quadrature.

```js
"use strict";
let checks=0;function ck(b,m){checks++;if(!b)throw Error(m);}
const close=(a,b,e=2e-8)=>Math.abs(a-b)<=e*Math.max(1,Math.abs(a),Math.abs(b));
function E(b,y){return (b+y)*(1+y)/(b+2*y+y*y);}
function h(b,y){return (b+2*y+y*y)/(b+2*b*y+y*y);}
function s(b,y){return y*(b+y)/(1+y);}
function root(b,s){if(s===0)return 0;let d=Math.hypot(b-s,2*Math.sqrt(s));return s<=b?2*s/(d+b-s):(s-b+d)/2;}
function rootRatio(b,s){return s===0?1/b:root(b,s)/s;}
function simpson(f,tol=2e-11){let calls=0;const ff=x=>{calls++;return f(x);};const S=(a,b,fa,fm,fb)=>(b-a)*(fa+4*fm+fb)/6;
 function go(a,b,fa,fm,fb,S0,eps,depth){let c=(a+b)/2,fl=ff((a+c)/2),fr=ff((c+b)/2),L=S(a,c,fa,fl,fm),R=S(c,b,fm,fr,fb),diff=L+R-S0;
 if(Math.abs(diff)<=15*eps)return L+R+diff/15;
 if(depth===0)throw Error("quadrature unresolved");
 return go(a,c,fa,fl,fm,L,eps/2,depth-1)+go(c,b,fm,fr,fb,R,eps/2,depth-1);}
 let fa=ff(0),fm=ff(.5),fb=ff(1);let value=go(0,1,fa,fm,fb,S(0,1,fa,fm,fb),tol,40);return {value,calls};}
function rz(b,y){let z=simpson(w=>Math.sqrt((1+y*w*w)*(b+y)/((b+y*w*w)*(1+y))));return {value:2*z.value-1,calls:z.calls};}
function rw(b,y){let S=s(b,y),z=simpson(w=>S/y*rootRatio(b,S*w*w));return z;}
function vary(bfunc,S,y){return simpson(w=>S/y*rootRatio(bfunc(w),S*w*w));}
const scale=1000000000000n;
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let nx=(x+n/x)>>1n;if(nx>=x)return x;x=nx;}}
function bracket(B,D,Y,W,N){let n=BigInt(N),nn=n*n,L=0n,U=0n;
 for(let a=0;a<=N;a++){let ii=BigInt(a)**2n, num=(W*nn+Y*ii)*(B*W+Y*D),den=(B*W*nn+Y*D*ii)*(W+Y);
 let q=isqrt(num*scale*scale/den);
 if(a>0)L+=q;if(a<N)U+=q+1n;}
 let den=n*scale;return {lo:2n*L-den,hi:2n*U-den,den};}
function signBracket(B,D,Y,W,N){let z=bracket(B,D,Y,W,N),hn=B*W*W+2n*Y*D*W+Y*Y*D,hd=B*W*W+2n*B*Y*W+Y*Y*D;
 let sign=z.hi*hd<hn*z.den?-1:z.lo*hd>hn*z.den?1:0;return {...z,hn,hd,sign};}
const rows=[],stats={integralPairs:0,derivativeChecks:0,monotoneY:0,monotoneS:0,exactPeakEndpoints:0,exactPeakBisectionSteps:0,variableProfiles:0,rotationEscapeChecks:0,inversions:0,limitChecks:0};
const bs=[.0001,.001,.01,.025,.1,.25,.5,.75,.95,.999,1];
const ys=[.000001,.00001,.0001,.001,.01,.03,.1,.3,1,3,10,30,100,1000,10000];
for(let b of bs)for(let y of ys){
 let A=rz(b,y),B=rw(b,y),R=A.value,e=E(b,y),K=3-2*e,H=h(b,y),S=s(b,y);
 ck(close(R,B.value),"two integrals");stats.integralPairs++;
 ck(close(root(b,S),y,1e-12),"root");
 ck(R>=1-1e-10&&R<=1/Math.sqrt(b)+1e-10,"bounds");
 if(b===1)ck(close(R,1,1e-11),"Newton");
 else ck(R>1,"strict");
 ck(close(H,1/(2-K),1e-10),"orbital relation");stats.rotationEscapeChecks++;
 let d=1e-4,fd=(rz(b,y*Math.exp(d)).value-rz(b,y*Math.exp(-d)).value)/(2*d),
 expected=(1-1/(2*e))*(H-R);let analytic=simpson(w=>{let t=y*w*w;return Math.sqrt((1+t)*(b+y)/((b+t)*(1+y)))*(t/(1+t)+y/(b+y)-t/(b+t)-y/(1+y));}).value;ck(close(analytic,expected,2e-8),"analytic ODE "+JSON.stringify({b,y,analytic,expected}));ck(close(fd,expected,1e-5),"FD ODE "+JSON.stringify({b,y,fd,expected}));stats.derivativeChecks++;
 rows.push({kind:"constant-force",b,y,s:S,rOverK:1/Math.sqrt(S),E:e,K,Rz:A,Rradius:B,h:H,fd,analytic,expected});
}
for(let y of ys){let prev=Infinity;for(let b of bs){let R=rz(b,y).value;ck(R<prev,"fixed y strict b");prev=R;stats.monotoneY++;rows.push({kind:"fixed-y",b,y,R});}}
for(let S of ys){let prev=Infinity;for(let b of bs){let y=root(b,S),R=rw(b,y).value;ck(R<prev,"fixed s strict b");prev=R;stats.monotoneS++;rows.push({kind:"fixed-s",b,S,y,R});}}
for(let [B,D] of [[1n,10000n],[1n,1000n],[1n,100n],[1n,40n],[1n,10n],[1n,4n],[1n,2n],[3n,4n],[19n,20n],[999n,1000n]]){
 let b=Number(B)/Number(D),l=Math.log(Math.sqrt(b)),u=10;
 for(let i=0;i<55;i++){let m=(l+u)/2,y=Math.exp(m);if(rz(b,y).value<h(b,y))l=m;else u=m;}
 let approx=Math.exp((l+u)/2),W=1000000000n,Ylo=BigInt(Math.floor(approx*.99*Number(W))),Yhi=BigInt(Math.ceil(approx*1.01*Number(W)));
 let N=1024,A,C;for(;;){A=signBracket(B,D,Ylo,W,N);C=signBracket(B,D,Yhi,W,N);if(A.sign===-1&&C.sign===1)break;N*=2;if(N>131072)throw Error("uncertified peak");}
 ck(Ylo*Ylo*D>B*W*W,"peak at higher force");ck(A.sign===-1&&C.sign===1,"peak certified");stats.exactPeakEndpoints+=2;
 // Tighten with exact sign tests alone after the initial bracket.
 let steps=[];for(let i=0;i<5;i++){let Y1=(3n*Ylo+Yhi)/4n,Y2=(Ylo+3n*Yhi)/4n;let Q=signBracket(B,D,Y1,W,N),P=signBracket(B,D,Y2,W,N);if(Q.sign===-1&&P.sign===1){steps.push({Y1,Q,Y2,P,N});stats.exactPeakBisectionSteps++;Ylo=Y1;Yhi=Y2;A=Q;C=P;}else if(Q.sign===1){steps.push({Y1,Q,N});stats.exactPeakBisectionSteps++;Yhi=Y1;C=Q;}else if(P.sign===-1){steps.push({Y2,P,N});stats.exactPeakBisectionSteps++;Ylo=Y2;A=P;}else{N*=2;if(N>65536)break;}}
 ck(A.sign===-1&&C.sign===1&&Ylo<Yhi,"tightened peak");let R=rz(b,approx).value;
 rows.push({kind:"exact-peak",B,D,b,W,Ylo,Yhi,N,lo:A,hi:C,steps,approx,approxR:R,rPeakOverTransition:Math.sqrt(b/s(b,approx)),hAtApprox:h(b,approx)});
}
for(let S of [.01,.1,1,10,100])for(let b0 of [.2,.4,.6,.8]){
 let y=root(b0,S),delta=Math.min(b0,1-b0)*.5;
 const profile=(dir,w)=>{if(w>=.5)return b0;if(w===0)return b0+dir*delta;let t=1/w;return b0+dir*delta*Math.exp(-1/(t-2)**2);};
 let R0=rw(b0,y).value,L=vary(w=>profile(1,w),S,y),U=vary(w=>profile(-1,w),S,y);
 let lo=(root(b0+delta,S)/y)*rw(b0+delta,root(b0+delta,S)).value,hi=(root(b0-delta,S)/y)*rw(b0-delta,root(b0-delta,S)).value;
 ck(lo<L.value&&L.value<R0&&R0<U.value&&U.value<hi,"same local different exterior");
 ck(profile(1,1)===profile(-1,1)&&profile(1,.5)===b0,"same local");stats.variableProfiles++;
 rows.push({kind:"variable-exterior",S,b0,y,delta,R0,lowerProfile:L,upperProfile:U,constantLower:lo,constantUpper:hi});
}
for(let y of [.03,.3,1,3,30]){
 let prev=0;for(let b of [1,.1,.01,.001,.0001,.000001,.00000001]){
 let R=rz(b,y).value;ck(R>prev,"small b monotonic");prev=R;stats.limitChecks++;rows.push({kind:"zero-b-limit",y,b,R});}
 for(let b0 of [.013,.11,.37,.88]){let target=rz(b0,y).value,lo=.0001,hi=1;
 for(let j=0;j<42;j++){let m=(lo+hi)/2;if(rz(m,y).value>target)lo=m;else hi=m;}
 let got=(lo+hi)/2;ck(close(got,b0,1e-10),"unique inverse");stats.inversions++;rows.push({kind:"inverse",y,b0,target,got});}
}
for(let b of [.01,.25,.75,1]){let lo=rz(b,1e-10).value,hi=rz(b,1e10).value;ck(close(lo,1,1e-7)&&close(hi,1,1e-3),"endpoints "+JSON.stringify({b,lo,hi}));stats.limitChecks+=2;rows.push({kind:"endpoint",b,lo,hi});}
let summary={run:570,domain:"conditional static positive point host, prescribed weak-field trial force",stats,checks,rawGroups:rows.length,peakRows:rows.filter(r=>r.kind==="exact-peak").map(({b,approx,approxR,rPeakOverTransition,Ylo,Yhi,W,N})=>({b,approx,approxR,rPeakOverTransition,Ylo,Yhi,W,N})),example:rows.find(r=>r.kind==="variable-exterior"&&r.S===1&&r.b0===.4)};
const json=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v);
console.log(json(process.argv.includes("--full")?{summary,rows}:summary));
```

## Original compact output
```json
{"run":570,"domain":"conditional static positive point host, prescribed weak-field trial force","stats":{"integralPairs":165,"derivativeChecks":165,"monotoneY":165,"monotoneS":165,"exactPeakEndpoints":20,"exactPeakBisectionSteps":29,"variableProfiles":20,"rotationEscapeChecks":165,"inversions":20,"limitChecks":43},"checks":1614,"rawGroups":584,"peakRows":[{"b":0.0001,"approx":0.3135661975847062,"approxR":7.367064020052938,"rPeakOverTransition":0.03654496098874915,"Ylo":"312782281","Yhi":"314350112","W":"1000000000","N":8192},{"b":0.001,"approx":0.44892972749347504,"approxR":5.409065529740156,"rPeakOverTransition":0.08469585075596402,"Ylo":"448368564","Yhi":"449490888","W":"1000000000","N":4096},{"b":0.01,"approx":0.7276384006353319,"approxR":3.600536031478356,"rPeakOverTransition":0.17941008843203293,"Ylo":"726728852","Yhi":"728547948","W":"1000000000","N":4096},{"b":0.025,"approx":0.9231031283444149,"approxR":2.949637966209071,"rPeakOverTransition":0.23437883451898187,"Ylo":"921949249","Yhi":"924257007","W":"1000000000","N":4096},{"b":0.1,"approx":1.403510887711282,"approxR":2.074780363363241,"rPeakOverTransition":0.3374907430583202,"Ylo":"1401756497","Yhi":"1405265275","W":"1000000000","N":4096},{"b":0.25,"approx":1.9303482731950217,"approxR":1.5859698699137814,"rPeakOverTransition":0.41720437429625506,"Ylo":"1927935336","Yhi":"1932761207","W":"1000000000","N":4096},{"b":0.5,"approx":2.512366892787291,"approxR":1.2694413803709734,"rPeakOverTransition":0.4817142300909791,"Ylo":"2509226432","Yhi":"2515507350","W":"1000000000","N":4096},{"b":0.75,"approx":2.956795314595963,"approxR":1.1061470090904262,"rPeakOverTransition":0.5203463238489978,"Ylo":"2953099319","Yhi":"2960491307","W":"1000000000","N":4096},{"b":0.95,"approx":3.2606902284756503,"approxR":1.0183417597103506,"rPeakOverTransition":0.5429631621809321,"Ylo":"3256614364","Yhi":"3264766090","W":"1000000000","N":4096},{"b":0.999,"approx":3.330158168832199,"approxR":1.0003553569397665,"rPeakOverTransition":0.5477728046174554,"Ylo":"3325995470","Yhi":"3334320866","W":"1000000000","N":4096}],"example":{"kind":"variable-exterior","S":1,"b0":0.4,"y":1.3440306508910551,"delta":0.2,"R0":1.351073399304107,"lowerProfile":{"value":1.1974892449266639,"calls":805},"upperProfile":{"value":1.6841715002803737,"calls":1065},"constantLower":1.0678463111517815,"constantUpper":1.8621327612832306}}
```
