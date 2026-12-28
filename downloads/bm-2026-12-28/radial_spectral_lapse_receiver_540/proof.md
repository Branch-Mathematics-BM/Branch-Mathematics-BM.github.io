# Run 540 — Radial emitter spectral receiver with unknown static-spherical lapse
Date: 2026-12-28 14:30 UTC. Priority 01A, standard physical mathematics, exact receiver contracts and adversarial verification. Extends Runs 536 and 538. Frozen BM V1 unchanged. No observational fit, new gravity law, or SHGD validation.

## Why investigate
Spectral data at infinity can mix local emitter motion, geometry and clock lapse. Run 538 assumes local photon directions known, which distant impact parameters do not supply independently of lapse and radius. Derive the exact conditional inverse and its ambiguities without assuming Schwarzschild or any particular gravity field equation.

## 1. Standard null/observer equation
Static spherical metric ds²=−α(r)²dt²+D(r)dr²+r²dΩ² in a region α>0,D>0, t normalized at static infinity; r areal radius. Pick one emitting event in local static frame; radially moving emitter U=(γ,γv,0,0), |v|<1, γ=(1−v²)^−1/2. For photon of conserved E=−p_t>0 and total angular momentum magnitude L≥0, impact b=L/E≥0. Photon local static energy E/α and tangential momentum magnitude L/r. Its signed local radial direction μ=s√(1−α² b²/r²) with s∈{−1,+1}, including tangency μ=0 with either sign. Need actual arrival at normalized infinity; a local direction does not prove an escaping geodesic. Photon energy in emitter frame (E/α)γ(1−v μ). Thus calibrated ratio g=ν∞/ν_em=α/[γ(1−v μ)], reciprocal z=1/g>0. All equations assume the same r, α and signed v for these identified rays, not an unresolved spatial mixture.

Define A=γ/α>0, B=γv/α, H=A²−B²=1/α², κ=α²/r²=1/(H r²)>0, C=B²κ. Then
z_i=A−B s_i√(1−κ b_i²).
Squaring gives (A−z_i)²=B²−C b_i², equivalently
2 A z_i−H−C b_i²=z_i².
The last equation is linear in A,H,C. All ranks and residuals must be tested, but squared consistency is not sufficient: signs, physical norm, and local impact constraints remain.

## 2. Exact physical admission of a candidate
Write x_i=b_i²≥0 and D_B=A²−H. Necessary A>0,H>0,D_B≥0,C≥0. If moving D_B>0, finite r>0 requires C>0. Recover
α=1/√H, |v|=√D_B/A, κ=C/D_B, r²=D_B/(H C).
The division by H in the radius formula is essential; the earlier queue's informal H D_B/C expression was incorrect. If independently known radius r, require D_B=r² H C. For each i require D_B−C x_i≥0 and (A−z_i)²=D_B−C x_i, and one common sign σ_B∈{−1,+1} satisfying sign(A−z_i)=σ_B s_i whenever radicand>0 and s_i known. At tangency radicand zero requires A=z_i but gives no sign information. Unknown s_i can be filled consistently with a chosen common σ_B from each nonzero difference. If all s_i unknown, simultaneous sign reversal v→−v,s_i→−s_i is invisible. For D_B=C=0 (rest), A=√H,z_i=A, r²≥max_i x_i/H if r known, otherwise choose any positive radius satisfying bound. D_B>0,C=0 or D_B=0,C>0 is inadmissible for finite positive α,r. These conditions suffice locally: construct α,r,v and signed directions, the squared equation plus common sign exactly recovers unsquared values. They do not prove a globally allowed ray path or field source.

A simple independent necessary gate: z_i≥b_i/r for known r, from transverse photon momentum in emitter frame unchanged by radial boost, L/r≤(E/α)γ(1−v μ)=E z_i. This is sharp on a single reading when α free: v=0 and α=1/z_i, local angle exists exactly when b_i/r≤z_i. Positive data mandatory.

## 3. Rank three, uniqueness and common calibration
Use rows (2z_i,−1,−b_i²), RHS z_i². Consistency iff augmented rank equals rank. A moving physical solution with three distinct z_i has C>0, and x_i=(2Az_i−H−z_i²)/C, a genuine quadratic function of z_i with nonzero quadratic coefficient. Vandermonde independence of 1,z,z² at three distinct z makes design rank three; unique A,H,C, then α,|v|,r and sign if at least one non-tangent signed ray. Extra readings test exact residuals and physical admission. If C=0 rest has all z equal, cannot reach rank three. Constant z alone does not imply rest if impact and signs give inadequate directions.

Let measured reciprocal values z̃_i=k z_i, k>0 unknown common. Rank-three coefficients transform Ã=k A,H̃=k²H,C̃=k²C, D̃_B=k²D_B. Thus v²=D_B/A² and κ=C/D_B invariant; α̃=α/k and r̃²=r²/k². Without independent absolute radius or lapse, neither r nor α are individually recovered, even with many exact readings. With independent areal radius r and moving rank-three calibrated up to common k, obtain k=r/r̃ with r̃>0, then α=k α̃ and v from the invariant. This is an algebraic identifiability result assuming impact b has absolute units and ray geometry is correct; independent per-ray scales destroy it.

## 4. Two distinct reciprocal values
Suppose rank two after linear consistency and at least two distinct z. Solve affine line (A,H,C)=P+t V by ordinary elimination. If r known, impose polynomial
P_2(t)=A(t)²−H(t)−r² H(t)C(t)=0.
Degree≤2, with candidate roots filtered by Section2. This polynomial cannot be identically zero for distinct z. If x values differ, C=constant·(A−m), m=(z1+z2)/2; at A=m, C=0,H=z1z2, giving P_2=(z1−z2)²/4>0. If x same, A=m fixed and H+C x=z1z2. If x>0 vary H along line, quadratic coefficient nonzero; if x=0 then H=z1z2>0 fixed, vary C, linear coefficient −r²H nonzero. Therefore at most two coefficient triples; sign uncertainty can add v signs, not distinct lapse/speed magnitudes. Quadratic roots are checked exactly in Q(√Δ) using sign of a+b√Δ: for opposite signs compare a² with b²Δ. No root existence inferred from rounding.

Example: r=5,b=4, opposite known local signs, z_+=13/15,z_−=37/15. A=5/3. One solution α=1,v=4/5, B=4/3, local μ=±3/5. Second α=3/4,v=3/5, B=1, local μ=±4/5. Both give identical reciprocal spectra, same radius and impacts; both are locally kinematically admissible. They need not both occur in the same predetermined global metric or actual ray-transfer problem. For same impact x=b² and opposite rays, putting m=A and δ=(z_−−z_+)/2 leads to H²−(A²+x/r²−δ²)H+A²x/r²=0, exactly the pair above. Do not assume one calibration root because one physically plausible velocity was found.

Unknown r in distinct-z rank two: D_B=(A−z_i)²+C x_i from squared equations, so C>0 implies D_B>0 (if all zero then all z=A, contradiction); A>0,H>0,C>0 and sign gate suffice, with r² derived. Exact allowed affine parameter set found by cut points where A,H,C,A−z_i vanish. Evaluate each point and sample interior of each open interval (and exterior rays); all relevant signs constant on intervals, squared equations hold throughout, and nonnegative radicand equals a square. Thus exact feasibility, not a grid approximation. A point-only feasible set is possible under sign constraints; no universal continuum claim. The executable records admitted parameter cells by samples/physical values, not a claim samples are all completions.

## 5. Rank one and constant reciprocal cases
Rank one means all (x_i,z_i) equal, with possibly different supplied signs. For known r, existence iff z>0, x≥0, z²r²≥x: necessity by transverse bound; sufficiency uses rest. For unknown r choose r²≥x/z² and positive. This is an existence gate, not uniqueness; full coefficient fibre at known r obtained by H>0 with H≥k_0=x/r² and
(k_0/H)A²−2zA+z²+H−k_0=0.
For k_0=0, A=(z²+H)/(2z); for k_0>0,
A=(H/k_0)[z±√((1−k_0/H)(z²−k_0))].
Check A>0,D_B≥0 and Section2 sign gates, then C=D_B/(H r²). At tangency H=k_0, A=z; the coincident roots are handled once. If rank two with all z equal and at least two different x, linear subtraction forces C=0, hence rest, H=z² and A=z; radius/lapse angle gate as above. A static zero-velocity source cannot identify r unless independent geometry provides it. Same z and same impact with opposite signs may force rest or exactly tangency; don't mistake that for a general unique result.

## 6. Source comparison and boundaries
Standard local impact relation and static/comoving transformation: arXiv:astro-ph/0012201v2 equations 33–37, https://arxiv.org/abs/astro-ph/0012201 ; Yoshino, Takahashi and Nakao, “How does a collapsing star look?” (2019), equations 43–47, https://arxiv.org/abs/1908.04223 . Their model-specific geometry/collapse dynamics are not assumed here. BM synthesis is rank, exact candidate gates, completion and calibration fibers; standard SR/GR contractions are not a BM invention. Passport verifies declared observations; GURF separates ambiguity. No SHGD equation introduced. Feasible local solutions do not imply actual escaping rays, metric radial derivatives, surface dynamics, global matter content, event horizon or gravity-law confirmation. No held-out data opened.

## 7. Replay
Standalone Node.js program uses exact BigInt rational linear elimination, quadratic surd field for root sign tests and squared physical gates; forward input fixtures generated independently using rational γ=(1+t²)/(1−t²), γv=2t/(1−t²), Pythagorean local direction cosines. Arbitrary contract tests include sign unknown, inconsistent rows, physical transverse bound, rank-one controls, exact synthetic two-root ambiguity, common-scale consistency. Numerical forward reconstruction is secondary and may lose precision at tangency (observed max normalized residual ~1.71e−8); exact polynomial/sign proof controls admission. The generated experiments do not assert the rays actually reach infinity. Full output includes data per contract and compact summary; node replay.js, node replay.js --full. 2741 data rows, 649,815 ASCII bytes. 
Results: 2,741 contracts, 738 generated, ranks 475/648/1618; 1,298 feasible and 1,443 rejected; 949 inconsistent. 288 exact rank-three recoveries, 427 rank-one gates, 120 constant z distinct-impact cases, 171 quadratic / 24 linear known-radius cases, 125 rational and 190 irrational quadratic roots, 73 contracts with multiple admitted known-radius coefficient triples. 3318 tested coefficients, 1108 admitted (counts across sampled cells/roots), 134 sign rejections, 319 sign-ambiguous admitted candidates. 738 true-model checks, 56 rank-one polynomial comparisons, 576 scale comparisons, 5673 exact physical row gates, 2437 source angle comparisons, 5388 numerical checks; max relative normalized 1.7071424829318005e-8. Finite replays verify but do not replace the preceding derivations.

## Replay program
```js
// Run540: exact radial spectral receiver. BigInt rationals and quadratic surd sign gates.
const full=process.argv.includes("--full"),stats={contracts:0,generated:0,rank:[0,0,0,0],inconsistent:0,nonpositive:0,knownRadius:0,unknownRadius:0,feasible:0,rejected:0,rankThreeRecovery:0,rest:0,moving:0,rankOne:0,constantDistinctB:0,quadratics:0,linearPoly:0,noReal:0,rationalRoots:0,irrationalRoots:0,candidates:0,admitted:0,multiple:0,signRejected:0,signUnknown:0,truthChecks:0,scaleChecks:0,rankOnePolynomialChecks:0,physicalChecks:0,sourceAngleChecks:0,numericChecks:0,maxRel:0};
const ck=(p,m)=>{if(!p)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]},Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),sg=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sg(sub(a,b)),eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0])/Number(a[1]),str=a=>a[1]===1n?String(a[0]):a.join("/");
function rref(A,b){let R=A.map((a,i)=>[...a,b[i]]),p=[],r=0;for(let j=0;j<3;j++){let k=R.findIndex((a,i)=>i>=r&&sg(a[j]));if(k<0)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(t=>div(t,v));for(let i=0;i<R.length;i++)if(i!==r&&sg(R[i][j])){let c=R[i][j];R[i]=R[i].map((t,l)=>sub(t,mul(c,R[r][l])))}p.push(j);r++}let bad=R.slice(r).some(a=>sg(a[3])),x=[Z,Z,Z];p.forEach((j,i)=>x[j]=R[i][3]);let K=[0,1,2].filter(j=>!p.includes(j)).map(j=>{let v=[Z,Z,Z];v[j]=O;p.forEach((k,i)=>v[k]=neg(R[i][j]));return v});return {r,bad,x,K}}
function isqrt(n){ck(n>=0n,"sqrt negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtQ(a){if(sg(a)<0)return null;let x=isqrt(a[0]),y=isqrt(a[1]);return x*x===a[0]&&y*y===a[1]?Q(x,y):null}
function field(D){const val=a=>[a,Z],plus=(x,y)=>[add(x[0],y[0]),add(x[1],y[1])],minus=(x,y)=>[sub(x[0],y[0]),sub(x[1],y[1])],times=(x,y)=>[add(mul(x[0],y[0]),mul(D,mul(x[1],y[1]))),add(mul(x[0],y[1]),mul(x[1],y[0]))],sign=x=>{let a=sg(x[0]),b=sg(x[1]);if(!b||!sg(D))return a;if(!a||a===b)return b;let d=cmp(sq(x[0]),mul(D,sq(x[1])));return d===0?0:d>0?a:b},approx=x=>num(x[0])+num(x[1])*Math.sqrt(num(D)),repr=x=>[str(x[0]),str(x[1]),str(D)];return {val,plus,minus,times,sign,approx,repr}}
function linear(obs){return rref(obs.map(a=>[mul(Q(2),a.z),Q(-1),neg(a.x)]),obs.map(a=>sq(a.z)))}
function admit(V,D,obs,r2){let f=field(D),[A,H,C]=V,S=f.minus(f.times(A,A),H),F=f.sign,rest=F(S)===0&&F(C)===0;if(F(A)<=0||F(H)<=0||F(S)<0||F(C)<0||!rest&&(!F(S)||!F(C)))return {ok:false,why:"structural"};if(r2&&F(f.minus(S,f.times(f.val(r2),f.times(H,C)))))return {ok:false,why:"radius"};
 let signs=[-1,1];for(let {x,z,s} of obs){let az=f.minus(A,f.val(z)),rad=f.minus(S,f.times(C,f.val(x)));if(F(rad)<0||F(f.minus(f.times(az,az),rad)))return {ok:false,why:"squared"};if(rest){if(F(az)||r2&&F(f.minus(f.times(H,f.val(r2)),f.val(x)))<0)return {ok:false,why:"rest-angle"}}
 else if(F(az)&&s!==0)signs=signs.filter(b=>b*s===F(az));stats.physicalChecks++}
 if(!rest&&!signs.length){stats.signRejected++;return {ok:false,why:"sign"}}
 if(rest)signs=[0];else if(signs.length===2)stats.signUnknown++;
 let a=f.approx(A),h=f.approx(H),c=f.approx(C),b2=Math.max(0,a*a-h),R2=rest?(r2?num(r2):null):b2/(h*c),alpha=1/Math.sqrt(h),vel=rest?0:Math.sqrt(b2)/a;
 if(obs.length&&a>0&&h>0&&(!rest&&c>0||rest)){for(let ob of obs){let n=rest?0:Math.sqrt(Math.max(0,1-c*num(ob.x)/b2)),b=signs[0]*Math.sqrt(b2),s=ob.s||Math.sign((a-num(ob.z))*b)||1,zz=a-b*s*n,err=Math.abs(zz-num(ob.z))/Math.max(1,Math.abs(num(ob.z)));if(Number.isFinite(err)){ck(err<2e-6,"numerical forward residual");stats.numericChecks++;stats.maxRel=Math.max(stats.maxRel,err)}}}
 return {ok:true,rest,signs,alpha,vel,R2,V:V.map(f.repr)}
}
function run(obs,r2,tag,truth=null){
 stats.contracts++;if(truth)stats.generated++;if(r2)stats.knownRadius++;else stats.unknownRadius++;let R=linear(obs),rank=R.r;stats.rank[rank]++;let row={tag,obs:obs.map(a=>[str(a.x),str(a.z),a.s]),r2:r2?str(r2):null,rank};if(R.bad){stats.inconsistent++;stats.rejected++;row.result="inconsistent";ck(!truth,"generated inconsistency");if(full)console.log(JSON.stringify(row));return row}
 if(obs.some(a=>sg(a.z)<=0||sg(a.x)<0)){stats.nonpositive++;stats.rejected++;row.result="nonpositive";ck(!truth,"generated positivity");if(full)console.log(JSON.stringify(row));return row}
 if(r2&&obs.some(a=>cmp(mul(r2,sq(a.z)),a.x)<0)){stats.rejected++;row.result="transverse-bound";ck(!truth,"generated transverse");if(full)console.log(JSON.stringify(row));return row}
 const f=field(Z),out=[];let parameterCaseFeasible=false;
 function take(V,D){stats.candidates++;let a=admit(V,D,obs,r2);if(a.ok){stats.admitted++;if(a.rest)stats.rest++;else stats.moving++;out.push(a)}}
 if(rank===3){take(R.x.map(f.val),Z);if(truth){ck(out.length===1&&R.x.every((x,i)=>eq(x,truth.V[i])),"rank3 recovery");stats.rankThreeRecovery++}}
 else if(rank===1){stats.rankOne++;let z=obs[0].z,x=obs[0].x; // identical (x,z) pairs; rest need not pass at known r but tangent construction always works after transverse bound.
  if(r2&&cmp(mul(sq(z),r2),x)<0){}else{parameterCaseFeasible=true;row.single={minRadius2:str(div(x,sq(z))),note:"existence gate; not a uniqueness claim"}}
 }else if(obs.every(a=>eq(a.z,obs[0].z))){stats.constantDistinctB++;let z=obs[0].z;take([z,sq(z),Z].map(f.val),Z)}
 else if(r2){let [a,h,c]=R.x,[u,v,w]=R.K[0],p2=sub(sq(u),mul(r2,mul(v,w))),p1=sub(sub(mul(Q(2),mul(a,u)),v),mul(r2,add(mul(h,w),mul(v,c)))),p0=sub(sub(sq(a),h),mul(r2,mul(h,c)));row.poly=[p2,p1,p0].map(str);
  if(!sg(p2)){stats.linearPoly++;ck(sg(p1)||sg(p0),"identically zero distinct z polynomial");if(sg(p1)){let t=div(neg(p0),p1);take(R.x.map((x,i)=>f.val(add(x,mul(R.K[0][i],t)))),Z)}}
  else{stats.quadratics++;let D=sub(sq(p1),mul(Q(4),mul(p2,p0)));if(sg(D)<0)stats.noReal++;else{let root=sqrtQ(D),base=div(neg(p1),mul(Q(2),p2)),d=div(O,mul(Q(2),p2));for(let sign of sg(D)?[-1,1]:[1]){let coef=mul(Q(sign),d);if(root){stats.rationalRoots++;let t=add(base,mul(coef,root));take(R.x.map((x,i)=>f.val(add(x,mul(R.K[0][i],t)))),Z)}else{stats.irrationalRoots++;take(R.x.map((x,i)=>[add(x,mul(R.K[0][i],base)),mul(R.K[0][i],coef)]),D)}}}}
 }else{
  // Distinct z and rank2, unknown r: physical affine parameter domain derived in proof.
  // A−z sign constraints linear; D = (A−z)^2+C*x when squared holds.
  // exact breakpoints of A,H,C,A-z along line, then test open intervals/points.
  let [a,h,c]=R.x,[u,v,w]=R.K[0],cuts=[];for(let [m,k] of [[a,u],[h,v],[c,w],...obs.map(o=>[sub(a,o.z),u])])if(sg(k))cuts.push(div(neg(m),k));
  cuts=cuts.sort(cmp).filter((x,i,L)=>!i||!eq(x,L[i-1]));let test=cuts.slice();if(!cuts.length)test.push(Z);else{test.push(sub(cuts[0],O),add(cuts.at(-1),O));for(let i=1;i<cuts.length;i++)test.push(div(add(cuts[i-1],cuts[i]),Q(2)))}
  for(let t of test){let v=R.x.map((x,i)=>f.val(add(x,mul(R.K[0][i],t))));take(v,Z)}
  row.cuts=cuts.map(str);row.sampledParameterCells=true;parameterCaseFeasible=out.length>0;
 }
 let ok=parameterCaseFeasible||out.length>0;if(ok)stats.feasible++;else stats.rejected++;if(rank===2&&r2&&out.length>1)stats.multiple++;row.result=ok?"feasible":"rejected";row.candidates=out;row.parameterCaseFeasible=parameterCaseFeasible;
 if(truth){ck(ok,"generated receiver rejected");let tv=truth.V.map(f.val);ck(admit(tv,Z,obs,r2).ok,"truth forward physical gate");stats.truthChecks++;if(rank===1&&r2){let [A,H,C]=truth.V,k=div(obs[0].x,r2),z=obs[0].z;ck(eq(add(sub(mul(div(k,H),sq(A)),mul(Q(2),mul(A,z))),add(sq(z),sub(H,k))),Z),"rank-one polynomial");stats.rankOnePolynomialChecks++}if(rank===2&&r2&&!obs.every(a=>eq(a.z,obs[0].z)))ck(out.some(a=>a.V.every((x,i)=>x[0]===str(truth.V[i])&&x[1]==="0")),"known truth root absent");if(rank===3){for(let scale of [Q(2),Q(3,5)]){let z2=obs.map(a=>({...a,z:mul(a.z,scale)})),L=linear(z2),expect=[mul(truth.V[0],scale),mul(truth.V[1],sq(scale)),mul(truth.V[2],sq(scale))];ck(!L.bad&&L.x.every((x,i)=>eq(x,expect[i])),"calibration scaling");let [a,h,c]=truth.V,[aa,hh,cc]=L.x,rr=div(sub(sq(a),h),mul(h,c)),rr2=div(sub(sq(aa),hh),mul(hh,cc));ck(eq(rr2,div(rr,sq(scale)))&&eq(div(sub(sq(a),h),sq(a)),div(sub(sq(aa),hh),sq(aa))),"scale radius velocity");stats.scaleChecks++}}}
 if(full)console.log(JSON.stringify(row));return row;
}
const angles=[[O,Z,1],[Q(3,5),Q(4,5),1],[Q(4,5),Q(3,5),1],[Z,O,1],[Q(3,5),Q(4,5),-1],[Q(4,5),Q(3,5),-1],[O,Z,-1]];
function fixture(alpha,r,t,ix,signs=true){let gam=div(add(O,sq(t)),sub(O,sq(t))),gv=div(mul(Q(2),t),sub(O,sq(t))),A=div(gam,alpha),B=div(gv,alpha),H=div(O,sq(alpha)),C=div(sq(B),mul(H,sq(r)));let obs=ix.map(i=>{let [n,sn,s]=angles[i];ck(eq(add(sq(n),sq(sn)),O),"angle");let x=sq(div(mul(r,sn),alpha)),z=sub(A,mul(B,mul(Q(s),n)));ck(eq(sub(sq(sub(A,z)),sub(sq(B),mul(C,x))),Z),"source angle");stats.sourceAngleChecks++;return {x,z,s:signs?s:0}});return {obs,V:[A,H,C]}}
let ex=fixture(O,Q(5),Q(1,2),[1,4]);let rr=run(ex.obs,Q(25),"explicit-two-known-radius",ex);ck(rr.candidates.length===2,"two branches");run(ex.obs,null,"explicit-two-unknown-radius",ex);let sx=fixture(O,Q(5),Q(1,2),[0,1,2]);let bad=sx.obs.map(o=>({...o}));bad[1].s=-bad[1].s;ck(run(bad,Q(25),"explicit-wrong-sign").result==="rejected","square-only false accept");run([{x:Q(1),z:Z,s:1}],Q(25),"nonpositive-control");run([{x:Q(9),z:Q(1),s:1}],Q(4),"transverse-control");
for(let alpha of [Q(1,2),Q(3,4),O,Q(3,2)])for(let r of [Q(2),Q(5)])for(let t of [Z,Q(1,4),Q(1,2),Q(-1,3)])for(let ix of [[0],[0,6],[1,4],[1,2],[0,1,2],[0,1,4],[1,3,6],[1,1,4],[0,1,2,3,4,5,6]]){let f=fixture(alpha,r,t,ix);run(f.obs,sq(r),"generated-known",f);run(f.obs,null,"generated-unknown",f);if(ix.length>=3){let a=f.obs.map(o=>({...o,s:0}));run(a,null,"unknown-sign",f)}}
let seed=540;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
for(let i=0;i<1600;i++){let n=1+rnd(5),obs=Array.from({length:n},()=>({x:Q(rnd(17),4),z:Q(rnd(20)+1,5),s:rnd(3)-1}));run(obs,i%2?Q(1+rnd(20),4):null,"arbitrary");}
for(let i=0;i<400;i++){let r=Q(2+rnd(9),2),a=Q(1+rnd(7),4),t=Q(rnd(7)-3,5),f=fixture(a,r,t,[0,1,2,4]);let obs=f.obs.map(o=>({...o}));obs[rnd(obs.length)].z=add(obs[rnd(obs.length)].z,Q(1,7));run(obs,sq(r),"altered")}
console.log(JSON.stringify({run:540,stats}));

```

## Compact result
```json
{"run":540,"stats":{"contracts":2741,"generated":738,"rank":[0,475,648,1618],"inconsistent":949,"nonpositive":1,"knownRadius":1492,"unknownRadius":1249,"feasible":1298,"rejected":1443,"rankThreeRecovery":288,"rest":120,"moving":988,"rankOne":427,"constantDistinctB":120,"quadratics":171,"linearPoly":24,"noReal":0,"rationalRoots":125,"irrationalRoots":190,"candidates":3318,"admitted":1108,"multiple":73,"signRejected":134,"signUnknown":319,"truthChecks":738,"scaleChecks":576,"rankOnePolynomialChecks":56,"physicalChecks":5673,"sourceAngleChecks":2437,"numericChecks":5388,"maxRel":1.7071424829318005e-8}}
```
