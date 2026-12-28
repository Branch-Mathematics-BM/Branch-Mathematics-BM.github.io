# Run 519 — Sharp dominant-energy lensing frontier for a fixed spherical rotation band
Date: 2026-12-28 04:00 UTC. Priority 01A, 05, 06, 08. Synthetic conditional classical general relativity, independently derived. No physical source fit or new observational evidence. The reason for this test is that circular motion and static redshift recover only one metric potential. A proposed second response must satisfy its own field equations and boundary conditions. We ask for the strongest permitted bending, not for a profile fitted to an answer.

## Contract and native equations
Use geometrized units G=c=1, Einstein equation G_ab=8π T_ab with Λ=0; areal radius r, static diagonal metric ds²=−A(r)dt²+dr²/b(r)+r²dΩ², A,b>0. The metric is universal for test particles and photons. A fixed synthetic band r_min<r≤R has A=(r/R)^(2β)/(1+2β), 0<β<1. Beyond R use the same Schwarzschild exterior for all admissible comparisons: A=b=1−2M/r, M=βR/(1+2β). At r=R, A=b=b_R=1/(1+2β), and A′ is 2β b_R/R on both sides. All ray turning points considered are strictly within the band. No constraint on the unspecified inner core beyond compatible continuation if one is needed; sharpness is on this shell and exterior, not on a complete regular stellar solution.

Standard circular geodesics obey v_c²=rA′/(2A)=β, and static emitted/received frequency ratio is sqrt(A_e/A_r). Derive radial geodesic balance Γ^r_tt (dt/dτ)²+Γ^r_φφ (dφ/dτ)²=0; Γ^r_tt=bA′/2 and Γ^r_φφ=−br at equator. Thus angular frequency squared A′/(2r), and proper static clock rate sqrt A. These two observations leave b unspecified. In stationary real flat-slice coordinates set dt_P=dt+(u/A)dr; line element −N²dt_P²+(dr+u dt_P)²+r²dΩ² diagonalizes to the static metric precisely when N²=A/b and u²=A(1/b−1), where such a smooth shift exists. The sign of u is not observable from A,b; u is a coordinate shift and not a physical material velocity. At b=1 extra square-root smoothness is needed.

Let Φ=ln A/2 and s=r b′. Standard connection components Γ^t_tr=Φ′, Γ^r_tt=b A Φ′, Γ^r_rr=−b′/(2b), Γ^r_θθ=−br, Γ^r_φφ=−br sin²θ, Γ^θ_rθ=Γ^φ_rφ=1/r, Γ^θ_φφ=−sinθ cosθ, Γ^φ_θφ=cotθ, with lower-index symmetry. Substitution into R_ij=∂_kΓ^k_ij−∂_jΓ^k_ik+Γ^k_khΓ^h_ij−Γ^k_jhΓ^h_ik yields the diagonal Einstein stress:
8πρ=(1−b)/r²−b′/r,
8πp_r=(b−1)/r²+2bΦ′/r,
8πp_t=b(Φ″+Φ′²+Φ′/r)+(b′/2)(Φ′+1/r).
Here ρ is energy density, not rest mass density. Substitute Φ′=β/r, Φ″=−β/r² to obtain the exact scaled vector
P=8πr²(ρ,p_r,p_t)=(1−b−s, (1+2β)b−1, β²b+(1+β)s/2).
This calculation does not assume a specific fluid equation of state. As a consistency check, conservation p_r′=−(ρ+p_r)Φ′+2(p_t−p_r)/r holds by differentiating the displayed expressions (the b′ terms agree and the remaining terms equal −2p_r/r).

## Exact dominant energy gate and sharp envelope
For the static anisotropic type-I effective stress the dominant energy condition (DEC) is ρ≥|p_r| and ρ≥|p_t|. Four signs yield four upper bounds on s:
(ρ+p_r) ⇒ s≤2βb;
(ρ−p_r) ⇒ s≤2−2(1+β)b;
(ρ+p_t) ⇒ s≤2[1−(1−β²)b]/(1−β);
(ρ−p_t) ⇒ s≤2[1−(1+β²)b]/(3+β).
Nonnegative density follows from the two opposite radial signs. This is equivalence, not just necessity. On 0<b≤b_R, the second bound is no smaller than the first because (1+2β)b≤1. The third is no smaller than the fourth because its numerator is at least the fourth numerator (which is positive for b≤b_R), and 1−β<3+β. Hence exactly s≤F(b)=min(2βb, 2[1−(1+β²)b]/(3+β)) on that range. Both bounds remain necessary even outside the range.

Put x=ln(r/R)≤0. Then db/dx=s and b(0)=b_R. Define b_D(x) by db_D/dx=F(b_D), b_D(0)=b_R. Because F is Lipschitz (minimum of two affine functions), a solution of db/dx≤F(b) specified at x=0 satisfies b(x)≥b_D(x) when integrated backwards. For clarity, put t=−x; b_t≥−F(b), and compare against the equality solution by the standard scalar differential inequality: the positive part of b_D−b cannot grow from zero, by the Lipschitz bound and Grönwall. This uses only the two necessary inequalities globally; it does not wrongly assume every candidate remains below b_R.

Write d=1/(1+β²), k=2(1+β²)/(3+β), b_*=1/[(1+β)(1+2β)]. Equating the two slopes gives b_*. Starting at b_R>b_*, the tangential bound is active and integration gives
b_D(r)=d+(b_R−d)(r/R)^(−k), for r_*≤r≤R,
where
r_*/R=[(d−b_R)/(d−b_*)]^(1/k)=[(2−β)(1+β)/(3+β)]^(1/k).
For r≤r_*, radial bound active, giving b_D(r)=b_*(r/r_*)^(2β). The ratio inside the power is strictly between 0 and 1 for 0<β<1. The slopes match at r_* by definition; b_D is positive and at most b_R, so the two omitted inequalities hold. It is an attainable sharp pointwise minimum within the declared DEC class, not merely a weak bound. At the outer part p_t=ρ; inner part p_r=−ρ. In particular, not all source models can realize it. At the crossover both saturate. b_D stays above A at each r<R: s/b≤2β everywhere, strict on the positive-length outer interval; integration backward from equality b_R gives ln b_D(r)−ln A(r)>0. In the limit β→0+, r_*/R→(2/3)^(3/2)≈0.544331. This limit does not assert nonzero stress at β=0.

At R the induced metric is diag(−A,R²,R² sin²θ), and the extrinsic curvature with outward normal sqrt(b)∂_r has K_tt=−sqrt(b)A′/2, K_θθ=R sqrt(b), K_φφ=R sqrt(b)sin²θ. Both match the exterior values; no distributional surface stress is required by the junction condition. b′ may jump, and density may jump; p_r vanishes at R. There is no singular layer at r_* since b and b′ are continuous and A smooth. This is not a claim of microscopic matter realizability, regularity at r=0, dynamical stability, or a particular history of halo formation.

## Sharp bending bound and counterexamples
From conserved E=A dt/dλ and L=r² dφ/dλ, a null ray with turning point r0 has impact h=L/E=r0/sqrt(A(r0)). Its total deflection is
α[A,b]=2∫_{r0}^∞ h sqrt(A/b)/(r² sqrt(1−A h²/r²)) dr−π.
A/r² strictly decreases on the band for β<1 and on the exterior r≥R>3M. Thus the square root is real for r>r0 and turning singularity is integrable. Since h,A and ray domain are fixed, the integrand increases strictly as b decreases. For any admissible DEC metric α≤α[A,b_D], attained at b_D. This is a stronger bound than radial NEC alone b≥A, which admits the unit-lapse b=A. The unit-lapse stress has 8πr²ρ=1−(1+2β)A, p_r=−ρ, 8πr²p_t=β(1+2β)A. It fails DEC when r/R>(1+β)^(−1/(2β)), including arbitrarily close to R. The cluster branch b=b_R on the band, identical vacuum outside, satisfies DEC: 8πr²ρ=2β/(1+2β), p_r=0, p_t=βρ/2. Thus the two lawful metrics b_D and b_R share exactly the full specified rotation/clock response but have strictly different bending for each r0<R. Even DEC and the exterior do not fix the missing response. The clock-only b=1 everywhere is a mathematical comparator, not the specified common vacuum exterior.

Worked example, synthetic V=200 km/s, r0/R=.10: clock-only ~1.353654625e−6 rad; cluster ~2.707308952e−6; sharp DEC ~4.907439609e−6; unit-lapse ~5.046685084e−6. The DEC upper endpoint is about 1.813 times the cluster bending, and below the unit-lapse endpoint. These are numerical quadratures, not measured galaxy data. The constrained maximum is a property of these fixed A, exterior, energy condition and ray contract, not an actual prediction without a source selection law.

## Framework separation
BM receiver equivalence: the receipt (A, normalization, exterior) does not determine the lensing response; explicit two admissible completions establish that result, with no universal bit count for continuous functions. GURF can express a sharp completion envelope from the native positive transfer integral and lawful stress. Passport must retain the field-equation/energy-class, band/turning domain, normalization, boundary and target definition and cannot certify a unique target with only circular/clock data. SHGD still lacks an independently established native writer selecting the actual second metric potential, physical stress, and causal history. Do not infer any physical flow from coordinate shift or identify the conditional bound with a new gravity law. Classical comparison: Matt Visser, static spherical Einstein matter and redshift, https://arxiv.org/abs/hep-th/9203057 (primary paper metadata and abstract checked); general flat-slice synchronization reference Herrero and Morales-Lladosa, CQG 27 175007 DOI 10.1088/0264-9381/27/17/175007 (bibliographic comparison, DOI page unavailable here). All proof steps supplied independently above. No priority-08 observational target opened.

## Reproducibility
All integer gate operations stay exactly within safe integer range. 192,150 four-sign DEC checks and 192,150 radial NEC checks, 1,650 inside-range active-gate contracts, 5,940 independently evaluated metric-jet curvature tensors (floating arithmetic, including arbitrary b″ and normalization A), 198 frontier/independent RK4 comparisons, 44 unit-lapse DEC failures, 33 boundary/crossover checks, 77 four-branch synthetic null integral comparisons (composite Simpson with turning point flattening, split at both junctions). Max curvature, RK4 and refinement errors are in JSON. Numerical error is not certified; proof gives the exact bound. Full output contains 9,365 records, 2,198,164 bytes including trailing newline; two full executions byte-identical. Exact gate records store all accepted integer s indices in each declared grid; nonaccepted ones are reconstructible by complement. No external inputs beyond declared synthetic parameters. The full deterministic replay is reconstructed by node replay.js --full; node replay.js produces compact result. Raw arrays can be gzip compressed losslessly by publisher.
## Runnable program
```js
// Run 519. Synthetic static spherical GR contract, G=c=R=1.
// node replay.js [--full]; no external data or dependencies.
const full=process.argv.includes('--full'), rec=[];
function assert(c,m){if(!c)throw Error(m)}
let jet=0,dec=0,radial=0,active=0,unitFail=0,checks=0,match=0,maxCurv=0,maxOde=0,maxQuad=0;
function stress(be,b,s){return [1-b-s,(1+2*be)*b-1,be*be*b+(1+be)*s/2]}
function bound(be,b){return Math.min(2*be*b,2*(1-(1+be*be)*b)/(3+be))}
function allBound(be,b){return Math.min(bound(be,b),2-2*(1+be)*b,2*(1-(1-be*be)*b)/(1-be))}
function frontier(be,r){
 const br=1/(1+2*be),bs=br/(1+be),k=2*(1+be*be)/(3+be),
 gap=be*(2-be)/((1+be*be)*(1+2*be)),rc=Math.exp(Math.log((2-be)*(1+be)/(3+be))/k);
 let b,s;
 if(r>=rc){b=br-gap*Math.expm1(-k*Math.log(r));s=k*gap*Math.exp(-k*Math.log(r))}
 else{b=bs*Math.exp(2*be*Math.log(r/rc));s=2*be*b}
 return {b,s,rc,br,bs,k,gap}
}
// Exact integer DEC gate: stress in common denominator 2*q*q*n*l.
// Independent comparison to the cleared four derivative inequalities.
for(let q=2;q<=15;q++)for(let p=1;p<q;p++)for(let m=1;m<=30;m++){
 let n=30,l=15, row={p,q,m,n,accepted:[],active:null};
 const rho0=2*q*q*l*(n-m),pr=2*q*l*((q+2*p)*m-q*n),
 pt0=2*p*p*m*l,ptk=q*(q+p)*n;
 const inside=(q+2*p)*m<=q*n;
 if(inside){
  // compare two candidate fractions s <= 2*p*m/(q*n), etc.
  const x=2*p*m*(3*q+p),y=2*(q*q*n-(q*q+p*p)*m);
  row.active=x<y?'radial':x>y?'tangent':'both';
  active++;
  assert(2*p*m<=2*q*n-2*(q+p)*m,'radial redundant');
  assert((q*q*n-(q*q-p*p)*m)*(3*q+p)>=(q*q*n-(q*q+p*p)*m)*(q-p),'tangent redundant');
 }
 for(let k=-30;k<=30;k++){
  const rho=rho0-2*q*q*n*k,pt=pt0+ptk*k;
  const a=rho>=Math.abs(pr)&&rho>=Math.abs(pt);
  const f1=q*n*k<=2*p*m*l,
    f2=q*n*k<=2*(q*n-(q+p)*m)*l,
    f3=q*(q-p)*n*k<=2*(q*q*n-(q*q-p*p)*m)*l,
    f4=q*(3*q+p)*n*k<=2*(q*q*n-(q*q+p*p)*m)*l;
  assert(a===(f1&&f2&&f3&&f4),'exact DEC four signs');dec++;
  assert((rho+pr>=0)===f1,'NEC sign');radial++;
  if(inside)assert(a===(f1&&f4),'active reduction');
  if(a)row.accepted.push(k);
 }
 if(full)rec.push({type:'exact_gate',...row});
}
// Independent local curvature from metric jet, direct derivative of Christoffels
// at r=1, theta=pi/2; scalar g diagonal, general B'' varied.
const z4=()=>Array.from({length:4},()=>Array(4).fill(0));
function curvature(be,b,s,t,A){
 const g=[-A,1/b,1,1], dg=[z4(),z4(),z4(),z4()], dd=Array.from({length:4},()=>[z4(),z4(),z4(),z4()]);
 dg[1][0][0]=-2*be*A; dg[1][1][1]=-s/(b*b);dg[1][2][2]=dg[1][3][3]=2;
 dd[1][1][0][0]=-2*be*(2*be-1)*A;dd[1][1][1][1]=2*s*s/(b*b*b)-t/(b*b);
 dd[1][1][2][2]=dd[1][1][3][3]=2;dd[2][2][3][3]=-2;
 const G=Array.from({length:4},z4),D=Array.from({length:4},()=>Array.from({length:4},z4));
 for(let a=0;a<4;a++)for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const v=dg[i][a][j]+dg[j][a][i]-dg[a][i][j];G[a][i][j]=v/(2*g[a]);
  for(let k=0;k<4;k++)D[k][a][i][j]=(dd[k][i][a][j]+dd[k][j][a][i]-dd[k][a][i][j])/(2*g[a])-dg[k][a][a]*v/(2*g[a]*g[a]);
 }
 const Ric=z4();
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   Ric[i][j]+=D[k][k][i][j]-D[j][k][i][k];
   for(let h=0;h<4;h++)Ric[i][j]+=G[k][k][h]*G[h][i][j]-G[k][j][h]*G[h][i][k];
 }
 const scalar=Ric.reduce((a,row,i)=>a+row[i]/g[i],0),E=Ric.map((row,i)=>row[i]/g[i]-scalar/2);
 return {stress:[-E[0],E[1],E[2]],angular:E[3],off:Math.max(...Ric.flatMap((row,i)=>row.map((v,j)=>i===j?0:Math.abs(v))))};
}
for(let p=1;p<10;p++)for(let m=1;m<=10;m++)for(let k=-5;k<=5;k++)for(const t of [-.5,0,.7])for(const A of [.5,1.3]){
 const be=p/10,b=m/10,s=k/5,a=curvature(be,b,s,t,A),ex=stress(be,b,s);
 let e=Math.max(a.off,Math.abs(a.angular-ex[2]),...a.stress.map((v,i)=>Math.abs(v-ex[i])));
 assert(e<1e-10,'direct curvature');jet++;maxCurv=Math.max(maxCurv,e);
 if(full)rec.push({type:'curvature_jet',be,b,s,t,A,observed:a,expected:ex,max_error:e});
}
// Independent RK4 integration of maximum permitted slope in log radius.
function ode(be,r,steps){let b=1/(1+2*be),h=Math.log(r)/steps;
 for(let i=0;i<steps;i++){let k1=allBound(be,b),k2=allBound(be,b+h*k1/2),k3=allBound(be,b+h*k2/2),k4=allBound(be,b+h*k3);b+=h*(k1+2*k2+2*k3+k4)/6}
 return b;
}
// Independent composite Simpson integration; flatten turning point using z=1-u^2.
// Split at outer and internal transition; stabilized subtract-flat integrand.
function angle(be,r0,branch,N){
 let br=1/(1+2*be),lnA0=2*be*Math.log(r0)-Math.log1p(2*be),m=be*br,rc=frontier(be,1).rc;
 const f=u=>{
  let z=1-u*u,inside=z>=r0,logA=inside?lnA0-2*be*Math.log1p(-u*u):Math.log1p(-2*m*z/r0);
  const L=inside?-2*be*Math.log1p(-u*u):logA-lnA0;
  const d=u===0?-2*be:-z*z*Math.expm1(L)/(u*u),shape=1+z;
  let lB=0;
  if(branch==='unit')lB=-logA;
  else if(branch==='cluster')lB=inside?Math.log1p(2*be):-logA;
  else if(branch==='DEC')lB=inside?-Math.log(frontier(be,r0/z).b):-logA;
  let x=Math.expm1(L+lB),y=d/shape;
  return 2/Math.sqrt(shape)*(x-y)/(Math.sqrt(1+y)*(Math.sqrt(1+x)+Math.sqrt(1+y)));
 };
 const points=[0,Math.sqrt(1-r0),1];
 if(r0<rc)points.push(Math.sqrt(1-r0/rc));points.sort((a,b)=>a-b);
 let val=0;
 for(let i=1;i<points.length;i++){let a=points[i-1],b=points[i],h=(b-a)/N,S=f(a)+f(b);for(let j=1;j<N;j++)S+=(j%2?4:2)*f(a+h*j);val+=h*S/3}
 return 2*val;
}
const rows=[],summary=[];
const betas=[(200000/299792458)**2,.0001,.001,.01,.05,.1,.25,.5,.75,.9,.99];
for(const be of betas){
 const o=frontier(be,1),{rc,br,bs}=o,ej=frontier(be,rc);
 assert(Math.abs(ej.b-bs)<1e-13&&Math.abs(ej.s-2*be*bs)<1e-13,'crossing');
 assert(Math.abs(o.b-br)<1e-13,'boundary b');match+=3;
 const rset=[.001,.005,.01,.025,.05,.1,.2,.3,.4,.5,.6,.75,.9,.99,rc,rc*.99,rc*1.01,1].filter(r=>r<=1);
 for(const r of rset){
 let {b,s}=frontier(be,r),a=br*r**(2*be),st=stress(be,b,s),u=stress(be,a,2*be*a),ref=ode(be,r,4096),err=Math.abs(ref-b);
 assert(b>0&&b<=br+1e-14&&b>=a-1e-14,'ordering');
 assert(st[0]+1e-13>=Math.max(Math.abs(st[1]),Math.abs(st[2])),'frontier DEC');
 assert(Math.abs(s-allBound(be,b))<1e-13,'active slope');
 assert(err<2e-7,'RK4 independent');maxOde=Math.max(maxOde,err);
 const uf=u[0]+1e-13<Math.max(Math.abs(u[1]),Math.abs(u[2]));
 if(uf)unitFail++;
 assert(uf===(r>Math.exp(-Math.log1p(be)/(2*be))), 'unit threshold');
 checks++;
 if(full)rec.push({type:'frontier',be,r,b,s,A:a,stress:st,unit_stress:u,unit_fail:uf,rk4:ref,rk4_error:err});
 }
 summary.push({beta:be,crossover:rc,unit_dec_threshold:Math.exp(-Math.log1p(be)/(2*be))});
 for(const r of [.05,.1,.25,.5,.75,.9,.99]){
  const branches=['clock','cluster','DEC','unit'];
  const coarse=branches.map(br=>angle(be,r,br,2048)),fine=branches.map(br=>angle(be,r,br,8192)),err=Math.max(...fine.map((v,i)=>Math.abs(v-coarse[i])));
  assert(fine.every((x,i)=>i===0?x>0:x>fine[i-1]),'lensing strict order');
  assert(err<2e-5,'refinement');maxQuad=Math.max(maxQuad,err);
  rows.push({beta:be,r0:r,clock:fine[0],cluster:fine[1],DEC:fine[2],unit:fine[3],refinement:err});
  if(full)rec.push({type:'lensing',beta:be,r0:r,coarse,fine,refinement:err});
 }
}
const result={exact_DEC_checks:dec,radial_NEC_checks:radial,active_gate_contracts:active,curvature_jets:jet,max_curvature_error:maxCurv,frontier_checks:checks,unit_DEC_failures:unitFail,matching_checks:match,max_rk4_error:maxOde,lensing_rows:rows.length,max_quadrature_refinement:maxQuad,crossovers:summary,worked:rows.find(r=>r.beta===betas[0]&&r.r0===.1)};
if(full)console.log(JSON.stringify({result,records:rec}));else console.log(JSON.stringify(result));
```
## Original compact result
```json
{"exact_DEC_checks":192150,"radial_NEC_checks":192150,"active_gate_contracts":1650,"curvature_jets":5940,"max_curvature_error":1.1102230246251565e-15,"frontier_checks":198,"unit_DEC_failures":44,"matching_checks":33,"max_rk4_error":3.1444236658906277e-9,"lensing_rows":77,"max_quadrature_refinement":2.5236914780180086e-9,"crossovers":[{"beta":4.4506002242144735e-7,"crossover":0.5443310654028107,"unit_dec_threshold":0.6065307271982544},{"beta":0.0001,"crossover":0.5443336259865315,"unit_dec_threshold":0.6065458221578347},{"beta":0.001,"crossover":0.5443566952140526,"unit_dec_threshold":0.6066822102952888},{"beta":0.01,"crossover":0.5445795961570028,"unit_dec_threshold":0.6080388246889497},{"beta":0.05,"crossover":0.5454028648856619,"unit_dec_threshold":0.6139132535407593},{"beta":0.1,"crossover":0.54606416997293,"unit_dec_threshold":0.6209213230591552},{"beta":0.25,"crossover":0.5458082935788324,"unit_dec_threshold":0.64},{"beta":0.5,"crossover":0.5387164823739072,"unit_dec_threshold":0.6666666666666666},{"beta":0.75,"crossover":0.5237211981383232,"unit_dec_threshold":0.6886120754786371},{"beta":0.9,"crossover":0.5106539208800436,"unit_dec_threshold":0.7000626189351555},{"beta":0.99,"crossover":0.5011418353423022,"unit_dec_threshold":0.7064218159862199}],"worked":{"beta":4.4506002242144735e-7,"r0":0.1,"clock":0.0000013536546247873963,"cluster":0.00000270730895165243,"DEC":0.000004907439608776045,"unit":0.000005046685084171285,"refinement":9.012430558785756e-19}}
```
