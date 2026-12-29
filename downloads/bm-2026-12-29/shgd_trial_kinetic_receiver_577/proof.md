# Run 577 — Conditional spherical trial: phase-space consistency, curvature failure, and constructive anisotropy
December 29, 2026, 09:00 UTC. Exact conditional mathematical results and synthetic numerical diagnostics; staged.

## Why and declared native laws
Run573 derived a positive effective Newtonian density for the stationary scalar trial, not an actual material halo. A new, independent question: if we hypothesize a collisionless tracer tracking that density, can it possess a nonnegative stationary phase-space distribution in the prescribed potential? This is stronger than positivity of density or a solution of the Jeans moment equation. We check isotropy and construct a different lawful velocity law if isotropic consistency is not proven. GURF and PM specify a receiver and its assumptions; BM organizes the separate force/density/velocity-law interfaces; no new gravitational dynamics follows from those architectures.

Retain only the trial s=y(b+y)/(1+y), y=g/a0, s=GM/(a0 r²), fixed point host M, a0>0, constant 0<b<1, L=sqrt(GM/a0), r=L sqrt[(1+y)/(y(b+y))]. Define D=b+2y+y², A=(b+y)(1+y), E=A/D, K=3−2E; E is logarithmic force elasticity, not binding energy. dln y/dln r=−2E. From Run573, excess density ρ= M(1−b)y(1+y)/[2π(b+y)D r³], positive with inner r^-1 cusp, outer r^-5 tail. Define γ=−dlnρ/dlnr=N/D² with N and P below. Run570 supplies Ψ=∫_r^∞ g(t)dt, Ψ'=-g, Ψ tends to zero at infinity and diverges at the origin. Assume Newtonian nonrelativistic collisionless particles, a static prescribed spherical potential and bound orbits only. The new tracer density is chosen proportional to this effective density, not inferred from observations. No native writer of b or H, compact-to-galactic closure, spatial metric, actual material composition, rotation/transport, lensing, or observed halo confirmation. No data opened. The b=1 endpoint has zero excess and b=0 nonfinite total with different potential normalization; neither is included.

Established baseline: Baes and Camps, dynamical structure of broken power-law and double-power-law models for dark matter haloes, MNRAS 503 (2021), §2.3 https://academic.oup.com/mnras/article/503/2/2955/6158406 (Eddington inversion and radial form); Evans and An, Distribution function of the dark matter, https://arxiv.org/abs/astro-ph/0511687 and https://arxiv.org/pdf/astro-ph/0511687 (constant β=1/2 density inversion); An and Evans, A Cusp Slope—Central Anisotropy Theorem, https://arxiv.org/abs/astro-ph/0511686 (Kepler limit γ≥β+1/2). Bovy's author textbook https://galaxiesbook.org/chapters/I-04.-Equilibria-of-Collisionless-Stellar-Systems_4-The-Jeans-equations.html (spherical moment equation). These are conventional kinetic mathematics. No mathematical priority or comparative computational speed claim. Our derivations concern the stated trial only.

## 1. Exact curvature sign, a rejected sufficient condition
Set
N=5b²+(12b+4b²)y+(8+10b)y²+8y³+y⁴,
P=4b²(2−b)+8b(1+b)y+12b(1+b)y²+16by³+4y⁴.
Run573 established γ_y=−P/D³, 1<γ<5. For prime with respect to Ψ denote ρ_Ψ=γρ/(rg)>0. Differentiating its logarithm with respect to ln r, using dln(rg)/dlnr=1−2E=K−2, we get
ρ_ΨΨ = [ρ_Ψ/(rg)] S,
S=γ+K−2−dlnγ/dlnr
 = γ+1−2E−2y A P/(D²N)
 = Q/(D²N),
Q=N(N+D²−2AD)−2yAP.
No differentiation of approximate observations. Expanding yields the following exact coefficients Q=Σ_{j=0}^7 c_j y^j:
c0=20b⁴
c1=82b³+34b⁴
c2=160b²+100b³+16b⁴
c3=160b+186b²−6b³
c4=64+224b−36b²−32b³
c5=112+22b−74b²
c6=48−52b
c7=−2(1+b).
For 0<b<1, c0..c5>0 (c3≥160b+180b², c4≥64+156b, c5≥112−52b>60). c6 may have either sign. Therefore Q/y⁶ = Σ_{j=0}^5 c_j y^{j−6}+c6+c7 y strictly decreases from +∞ to −∞ as y grows. Exactly one positive root y_c(b). The curvature is strictly positive for 0<y<y_c (outer radii) and negative for y>y_c (inner radii). The proposed universal sufficient condition ρ_ΨΨ≥0 fails for EVERY 0<b<1; do not retain it. Example b=1/4 yields y_c≈16.849218085, binding energy Ψ(r(y_c))≈5.7254831427 in units sqrt(GM a0); numbers are numerical landmarks, not fitted. This sign switch does NOT by itself show an isotropic distribution is negative.

## 2. Exact isotropic inversion and partial sign result
For energy ℰ=Ψ−|v|²/2>0, an isotropic f_iso(ℰ) is related to density by ρ(Ψ)=4π√2 ∫_0^Ψ f_iso(ℰ) sqrt(Ψ−ℰ)dℰ, obtained by spherical velocity integration. Its unique Abel inversion under these smoothness/boundary conditions is
f_iso(ℰ)= [1/(√8 π²)] ∫_0^ℰ ρ_ΨΨ(ψ)/sqrt(ℰ−ψ) dψ,
because the standard boundary term ρ_Ψ(0)/sqrtℰ vanishes. In fact at large r, Ψ~GM/(b r) and ρ~C_out Ψ⁵, C_out=M(1−b)L²/(2π b³) (b/(GM))⁵. Using the exact derivative formulas, γ→5, S→4 and rg~Ψ; thus ρ_Ψ~5C_out Ψ⁴ and ρ_ΨΨ~20C_out Ψ³. This justifies the boundary condition without assuming differentiation of an unrestricted asymptotic.

Let ℰ_c=Ψ(r(y_c)). For 0<ℰ≤ℰ_c, the integrand is positive except possible endpoint zero, so f_iso strictly positive there. As ℰ→0, the limiting formula is
f_iso~[20 C_out B(4,1/2)/(√8 π²)] ℰ^(7/2),
with B(4,1/2)=32/35.
At high energy, Ψ~GM/r, rg~Ψ, ρ_Ψ→C_in=M(1−b)/(2π L² GM) from the exact derivative and γ→1. Q leading term implies S=−2(1+b)/y+O(y^-2). Since y~(GM/(a0 r²)), S=O(Ψ^-2), hence ρ_ΨΨ=O(Ψ^-3), and ∫_0^∞ρ_ΨΨ(ψ)dψ=C_in. Multiply the inversion integral by sqrtℰ: on [0,ℰ/2] its kernel sqrt(ℰ/(ℰ−ψ))≤√2 and tends to 1 pointwise; dominated convergence applies because ρ_ΨΨ absolutely integrable. On [ℰ/2,ℰ] the absolute contribution is O(ℰ^-3) sqrtℰ∫_ℰ/2^ℰ(ℰ−ψ)^-1/2 dψ=O(ℰ^-2). Thus
f_iso(ℰ)~ C_in/(√8 π² sqrtℰ)>0
as ℰ→∞, for each fixed 0<b<1. There may still be an intermediate energy interval with negative f; neither endpoint asymptotic settles it. Numerical checks below are diagnostics only, not interval certificates. The existence of an everywhere-nonnegative isotropic distribution remains open here.

## 3. A different, exactly positive kinetic completion
Let J=|r×v| be specific angular momentum (not the scale L), and take constant velocity anisotropy β_v=1/2, with proposed f(ℰ,J)=F(ℰ)/J for ℰ>0, J>0 and zero for unbound ℰ≤0. At J=0 the distribution may have an integrable singularity, values on that zero-measure velocity line immaterial for density. Spherical velocities use radial v_r and tangential magnitude v_t≥0 with d³v=2π v_t dv_t dv_r; J=r v_t. The singular factor cancels the Jacobian. In the half-disk v_r²+v_t²<2Ψ, polar angle spans π, radial magnitude u satisfies u du=−dℰ. Hence
ρ(r)=(2π²/r)∫_0^Ψ F(ℰ)dℰ.
Since rρ→0 at Ψ→0, choose
F(ℰ)=(1/(2π²)) d(rρ)/dΨ |_{Ψ=ℰ}
 = (γ−1)ρ/(2π² g) |_{r=r(ℰ)}.
The map Ψ(r) is strictly decreasing, invertible from (0,∞) onto (0,∞). γ>1 and ρ,g>0 imply F>0 at EVERY positive binding energy. The density identity then holds exactly by the fundamental theorem. Both energy and angular momentum are conserved in the stipulated stationary central potential, so this is a nonnegative time-independent solution of the collisionless equation away from the singular central point, in the ordinary weak/density sense. It has the designated radial anisotropy: in velocity half-disk after the Jacobian cancellation, angular averages of v_r² and v_t² are equal (uniform polar angle); thus <v_t²>=<v_r²>, β_v=1−<v_t²>/(2<v_r²>)=1/2. There is no net rotation. This is an exact conditional kinetic realization, not evidence that the effective excess actually consists of these particles, or that the distribution is dynamically stable.

This is also the sharp maximum constant β_v in the nonnegative separable family f=J^(-2β_v)F(ℰ), β_v<1 (velocity integrability angular condition). To see why β_v>1/2 fails, integrate using spherical velocity angle θ: ρ r^(2β_v)=C_β ∫_0^Ψ F(ℰ)(Ψ−ℰ)^(1/2−β_v)dℰ with positive finite C_β, since angular factor ∫sin^(1−2β_v)θ dθ finite for β_v<1. For any nontrivial nonnegative locally integrable F, choose a bounded energy interval of strictly positive finite integral. At large Ψ, this implies r^(2β_v)ρ≥c Ψ^(1/2−β_v). But the r^-1 cusp in Kepler potential implies r^(2β_v)ρ∼c' Ψ^(1−2β_v), and if β_v>1/2 the ratio to the lower bound tends to zero, contradiction. β_v≥1 would fail the ordinary angular integrability unless the distribution is modified as a singular measure outside this family. This elementary argument is consistent with the cited An–Evans Kepler cusp inequality; no new general cusp theorem is claimed. We have not established all β_v≤1/2 are feasible. In particular β_v=0 remains the isotropic question in §2. The actual tracer velocity law is not forced by effective mass.

## 4. Jeans receiver and exact endpoint scaling
For constant β_v, let p=ρ σ_r². Ordinary nonrotating steady spherical Jeans equation p'+2β_v p/r=−ρg. With boundary r^(2β_v)p→0 at infinity and β_v<1, solve with integrating factor:
σ_r²(r)=[∫_r^∞ t^(2β_v)ρ(t)g(t)dt]/[r^(2β_v)ρ(r)].
The tail integrand is O(t^(2β_v−7)), integrable. It is positive. This formal moment solution alone does not prove a nonnegative distribution; §3 does prove one at β_v=1/2. For a local power-law limit ρ∼C r^-γ0, g∼G M_0/r² with γ0+1−2β_v>0, evaluate the power integral: σ_r²∼GM_0/[(γ0+1−2β_v)r]. At the inner endpoint, divide the integral at a fixed small radius; the diverging local integral dominates the finite remainder since β_v<1. Outer endpoint follows by bounding tails between constants arbitrarily close to the limiting power law. Thus
inner: σ_r²∼GM/[(2−2β_v)r];
outer: σ_r²∼GM/[(6−2β_v)b r].
For β_v=0, GM/(2r) and GM/(6b r); for β_v=1/2, GM/r and GM/(5b r). Ratios to local circular squared speed rg approach respectively (1/2,1/6) or (1,1/5). Same force/density but assumed distinct velocity anisotropy laws leads to different moment predictions; isotropic moment solution is not yet a proven global kinetic completion.

Numerical implementation uses two substitutions:
w=r/t in the radial integral gives σ_r²/(rg)=∫_0^1 [ρ(r/w)/ρ(r)][g(r/w)/g(r)] w^(-2−2β_v)dw.
q=√y_t, t radius corresponding to q, r'(q)=−r/(q E), gives numerator ∫_0^√y ρ(q²) q r(q²)^(2β_v+1)/E(q²) dq with a0=1. In all numerical examples set GM=a0=L=1 and strip common M(1−b)/(2π) factor from density; ratios and signs unchanged, f values are in this rescaled normalization. Example at b=.25 and y=.5 (r=2): see raw moment groups; no measured dispersions. For Eddington use q=√y, Ψ_q=sqrt((1+q²)/(b+q²))/E, and q=T(1−z²) for T=√y_E to remove endpoint singularity. ΔΨ=(T−q) times mean Ψ_q on [q,T]. The integrand is 2 sqrt(T) ρ_ΨΨ(q) Ψ_q(q)/sqrt(mean), with appropriate endpoint limits. Compare adaptive quadratures in z and z=u². No certified quadrature error bounds; convergence comparison only.

## 5. Replay, negative evidence and next gate
Original dependency-free JS, node program.js compact or node program.js --full raw. Exact sparse BigInt polynomial multiplication compares all 20 Q coefficients and 1,330 rational sign substitutions. Analytic root uniqueness independent of finite tests. Ten b in [0.0001,0.999], 110 local derivative and positive F controls; independent finite difference curvature max relative difference 2.21e−7; positive augmented-density reconstruction max 7.28e−7. 220 Jeans pairs from two substitutions max relative discrepancy 7.24e−9; 40 asymptotic controls max relative discrepancy 7.45e−4, finite endpoints not exact limits. 110 isotropic quadrature cases all positive in both routes, maximum relative discrepancy 1.31e−5, none flagged by the declared 1e−4 discrepancy criterion. No claim of all-energy sign or proof from samples. Exact sufficient curvature condition rejected throughout domain, exact β_v=1/2 construction retained. 2,447 code assertions, 1,820 raw groups, 206,613 ASCII bytes incl newline. Saved-source compact and full replay identical. No observations opened, no SHGD physical confirmation; native source-readiness gate unchanged.

## Original program
```js
// Run 577, independent exact polynomial and dimensionless kinetic receiver replay.
const full=process.argv.includes("--full"), out=[], summary={};let checks=0;
function ok(v,m){checks++;if(!v)throw Error(m)}
const p=a=>new Map(a.map(([b,y,c])=>[b+","+y,BigInt(c)]));
function add(...a){const r=new Map;for(const A of a)for(const [k,c] of A)r.set(k,(r.get(k)||0n)+c);return new Map([...r].filter(x=>x[1]))}
function scale(a,c){return new Map([...a].map(([k,v])=>[k,v*BigInt(c)]))}
function mul(a,b){const r=new Map;for(const [k,c] of a)for(const [l,d] of b){const [i,j]=k.split(",").map(Number),[u,v]=l.split(",").map(Number),key=(i+u)+","+(j+v);r.set(key,(r.get(key)||0n)+c*d)}return new Map([...r].filter(x=>x[1]))}
const D=p([[1,0,1],[0,1,2],[0,2,1]]),A=p([[1,0,1],[1,1,1],[0,1,1],[0,2,1]]),N=p([[2,0,5],[1,1,12],[2,1,4],[0,2,8],[1,2,10],[0,3,8],[0,4,1]]),P=p([[2,0,8],[3,0,-4],[1,1,8],[2,1,8],[1,2,12],[2,2,12],[1,3,16],[0,4,4]]),Y=p([[0,1,1]]);
const Q=add(mul(N,add(N,mul(D,D),scale(mul(A,D),-2))),scale(mul(mul(Y,A),P),-2));
const expected=p([[4,0,20],[3,1,82],[4,1,34],[2,2,160],[3,2,100],[4,2,16],[2,3,186],[3,3,-6],[1,3,160],[1,4,224],[2,4,-36],[3,4,-32],[0,4,64],[0,5,112],[1,5,22],[2,5,-74],[0,6,48],[1,6,-52],[0,7,-2],[1,7,-2]]);
ok(Q.size===expected.size,"Q terms");for(const [k,c] of expected)ok(Q.get(k)===c,"Q coefficient");
function ev(a,bn,bd,yn,yd){let s=0n;for(const [k,c] of a){const [i,j]=k.split(",").map(BigInt);s+=c*bn**i*bd**(4n-i)*yn**j*yd**(7n-j)}return s}
const rec=(type,o)=>out.push({type,...o});
function coeff(b){return [20*b**4,82*b**3+34*b**4,160*b*b+100*b**3+16*b**4,160*b+186*b*b-6*b**3,64+224*b-36*b*b-32*b**3,112+22*b-74*b*b,48-52*b,-2*(1+b)]}
function qval(b,y){return coeff(b).reduceRight((s,c)=>s*y+c,0)}
for(let h=2;h<=20;h++)for(let b=1;b<h;b++)for(const [y,z] of [[1,100],[1,4],[1,1],[2,1],[10,1],[30,1],[100,1]]){
 const a=ev(Q,BigInt(b),BigInt(h),BigInt(y),BigInt(z));const n=qval(b/h,y/z);
 ok((a>0n)===(n>0)||(a===0n&&Math.abs(n)<1e-8),"Q rational sign");
 rec("polynomial",{b:[b,h],y:[y,z],integerScaledQ:String(a),numeric:n});
}
const round=x=>Number(x.toPrecision(11));
function profile(b,t){const y=t*t,D=b+2*y+y*y,A=(b+y)*(1+y),E=A/D,r=Math.sqrt((1+y)/(b+y))/t,g=y;
 const N=5*b*b+(12*b+4*b*b)*y+(8+10*b)*y*y+8*y**3+y**4,P=4*b*b*(2-b)+8*b*(1+b)*y+12*b*(1+b)*y*y+16*b*y**3+4*y**4;
 const gamma=N/(D*D),rho=y*(1+y)/((b+y)*D*r**3),z=r*g;
 const rp=gamma*rho/z,S=qval(b,y)/(D*D*N),S2=gamma+1-2*E-2*y*A*P/(D*D*N),rpp=rp*S/z;
 return {y,r,g,E,gamma,rho,rp,rpp,S,S2,psit:Math.sqrt((1+y)/(b+y))/E,fhalf:(gamma-1)*rho/g/(2*Math.PI**2)}}
function psit(b,t){const y=t*t,E=(b+y)*(1+y)/(b+2*y+y*y);return Math.sqrt((1+y)/(b+y))/E}
function simpson(f,a,b,tol=1e-9,max=19){
 const m=(a+b)/2,fa=f(a),fm=f(m),fb=f(b),s=(b-a)*(fa+4*fm+fb)/6;
 function iterate(a,b,fa,fm,fb,s,tol,d){const m=(a+b)/2,l=(a+m)/2,r=(m+b)/2,fl=f(l),fr=f(r),L=(m-a)*(fa+4*fl+fm)/6,R=(b-m)*(fm+4*fr+fb)/6,e=L+R-s;if(d===0||Math.abs(e)<=15*tol)return L+R+e/15;return iterate(a,m,fa,fl,fm,L,tol/2,d-1)+iterate(m,b,fm,fr,fb,R,tol/2,d-1)}
 return iterate(a,b,fa,fm,fb,s,tol,max)
}
function root(b,s){if(!s)return 0;const d=Math.sqrt((b-s)**2+4*s);return s<=b?2*s/(d+b-s):(s-b+d)/2}
function near(a,b,tol){return Math.abs(a-b)<=tol*Math.max(1e-30,Math.abs(a),Math.abs(b))}
const bs=[.0001,.001,.01,.05,.1,.25,.5,.75,.95,.999];
let maxJeans=0,maxCurv=0,maxHalf=0,maxDF=0,neg=0,uncertain=0,minDF=Infinity;
for(const b of bs){
 let lo=0,hi=100;for(let i=0;i<70;i++){const m=(lo+hi)/2;if(qval(b,m)>0)lo=m;else hi=m}
 const yc=(lo+hi)/2;ok(qval(b,yc*.999)>0&&qval(b,yc*1.001)<0,"root bracket");
 const Ec=simpson(t=>psit(b,t),0,Math.sqrt(yc),1e-9);rec("curvature_root",{b,yc:round(yc),Ec:round(Ec)});
 for(const y of [1e-5,1e-3,.01,.1,Math.sqrt(b),1,3,10,30,100,1e4]){
 const t=Math.sqrt(y),u=profile(b,t),v=profile(b,t*Math.exp(1e-5)),w=profile(b,t*Math.exp(-1e-5));
 const d=(v.rp-w.rp)/(2e-5*t*u.psit);
 const er=Math.abs(d-u.rpp)/Math.max(1e-30,Math.abs(d),Math.abs(u.rpp));
 maxCurv=Math.max(maxCurv,er);ok(Math.abs(u.S-u.S2)<1e-10,"chain algebra");
 ok(er<.005,"finite difference curvature");
 ok(u.fhalf>0,"half-anisotropy positive");
 // reconstruct augmented density independently via positive energy derivative.
 const half=2*Math.PI**2*t*simpson(z=>{if(!z)return 0;const a=profile(b,t*z);return a.fhalf*a.psit/(u.r*u.rho)},0,1,2e-9);
 maxHalf=Math.max(maxHalf,Math.abs(half-1));ok(Math.abs(half-1)<1e-5,"augmented density reconstruction");
 rec("local",{b,y,gamma:round(u.gamma),curvature:round(u.rpp),finiteDiff:round(d),halfF:round(u.fhalf),halfReconstruction:round(half)});
 for(const beta of [0,.5]){
 const s=y*(b+y)/(1+y);
 const I=simpson(z=>{if(!z)return 0;let a=profile(b,Math.sqrt(root(b,s*z*z)));return (a.rho/u.rho)*(a.g/u.g)*z**(-2-2*beta)},0,1,2e-10);
 const J=t*simpson(z=>{if(!z)return 0;let a=profile(b,t*z);return a.rho*a.r**(2*beta+1)*(t*z)/a.E/(u.r**(2*beta+1)*u.rho*u.g)},0,1,2e-10);
 const e=Math.abs(I-J)/Math.max(1e-30,I,J);maxJeans=Math.max(maxJeans,e);ok(e<2e-6,"Jeans routes");
 const sigma=I*u.r*u.g;ok(sigma>0,"positive pressure");
 rec("Jeans",{b,y,beta,ratio:round(I),independent:round(J),sigma:round(sigma)});
 }
 }
 // Numerical isotropic Eddington integral with t=T(1-z^2) removing singular upper endpoint.
 // Average potential derivative across [t,T], computed in scaled interval.
 for(const y of [1e-4,.01,.1,1,yc*.9,yc,yc*1.1,10,30,100,1000]){
 const T=Math.sqrt(y),u=profile(b,T),scale=u.rp/Math.sqrt(T); // positive numeric scaling only
 function integrand(z,tolerance){
 const t=T*(1-z*z);
 if(t===0)return 0;
 const a=profile(b,t);
 const mean=simpson(v=>psit(b,t+(T-t)*v),0,1,tolerance*Math.max(1,psit(b,t)),18);
 return 2*Math.sqrt(T)*a.rpp*a.psit/Math.sqrt(mean)/scale;
 }
 const I=simpson(z=>integrand(z,1e-9),0,1,1e-7,19);
 const J=simpson(v=>2*v*integrand(v*v,2e-10),0,1,3e-8,20);
 const err=Math.abs(I-J)/Math.max(1e-20,Math.abs(I),Math.abs(J));maxDF=Math.max(maxDF,err);
 const f=I*scale/(Math.sqrt(8)*Math.PI**2),f2=J*scale/(Math.sqrt(8)*Math.PI**2);
 if(I<0&&J<0)neg++;if(err>1e-4||Math.sign(I)!==Math.sign(J))uncertain++;
 ok(Number.isFinite(f)&&Number.isFinite(f2),"finite DF");
 if(y<=yc*.9)ok(I>0&&J>0,"proved low energy sign");
 minDF=Math.min(minDF,f);
 rec("isotropic",{b,y:round(y),energy:round(simpson(t=>psit(b,t),0,T,1e-9)),f:round(f),f2:round(f2),relativeDiff:round(err)});
 }
}
let maxAsym=0;
for(const b of bs)for(const side of ["outer","inner"])for(const beta of [0,.5]){
 const y=side==="outer"?b*1e-7:1e7,t=Math.sqrt(y),u=profile(b,t),s=y*(b+y)/(1+y);
 const I=simpson(z=>{if(!z)return 0;const a=profile(b,Math.sqrt(root(b,s*z*z)));return (a.rho/u.rho)*(a.g/u.g)*z**(-2-2*beta)},0,1,2e-10);
 const target=1/((side==="outer"?6:2)-2*beta),error=Math.abs(I-target)/target;
 maxAsym=Math.max(maxAsym,error);ok(error<.001,"Jeans asymptotic");
 rec("asymptotic",{b,side,beta,y,ratio:round(I),target:round(target),relativeDiff:round(error)});
}
summary.asymptotic=40;summary.maxAsym=round(maxAsym);
summary.polynomial=out.filter(x=>x.type==="polynomial").length;summary.root=bs.length;summary.local=out.filter(x=>x.type==="local").length;summary.Jeans=out.filter(x=>x.type==="Jeans").length;summary.isotropic=out.filter(x=>x.type==="isotropic").length;summary.maxCurv=round(maxCurv);summary.maxHalf=round(maxHalf);summary.maxJeans=round(maxJeans);summary.maxDF=round(maxDF);summary.negativeBoth=neg;summary.uncertain=uncertain;summary.minDF=round(minDF);
summary.roots=out.filter(x=>x.type==="curvature_root");summary.negative=out.filter(x=>x.type==="isotropic"&&x.f<0&&x.f2<0);
console.log(JSON.stringify({run:577,checks,groups:out.length,summary,...(full?{data:out}:{})}));
```

Original compact result:
```json
{"run":577,"checks":2447,"groups":1820,"summary":{"asymptotic":40,"maxAsym":0.00074441500575,"polynomial":1330,"root":10,"local":110,"Jeans":220,"isotropic":110,"maxCurv":2.2096751603e-7,"maxHalf":7.2778932858e-7,"maxJeans":7.2338159514e-9,"maxDF":0.000013089650717,"negativeBoth":0,"uncertain":0,"minDF":2.1238792486e-9,"roots":[{"type":"curvature_root","b":0.0001,"yc":26.180522222,"Ec":14.807722256},{"type":"curvature_root","b":0.001,"yc":26.137782002,"Ec":12.498869016},{"type":"curvature_root","b":0.01,"yc":25.714847128,"Ec":10.139029105},{"type":"curvature_root","b":0.05,"yc":23.928842999,"Ec":8.2980418285},{"type":"curvature_root","b":0.1,"yc":21.892605041,"Ec":7.3393988754},{"type":"curvature_root","b":0.25,"yc":16.849218085,"Ec":5.7254831427},{"type":"curvature_root","b":0.5,"yc":10.98678273,"Ec":4.1020382596},{"type":"curvature_root","b":0.75,"yc":7.2522047901,"Ec":2.9982415327},{"type":"curvature_root","b":0.95,"yc":5.3543247826,"Ec":2.3644064082},{"type":"curvature_root","b":0.999,"yc":5.0066748198,"Ec":2.2385248174}],"negative":[]}}
```
