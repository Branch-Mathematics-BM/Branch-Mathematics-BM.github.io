# Run 518 — Static clock-rate gravity: exact curvature, energy and response completeness
2026-12-28 03:30 UTC. Priorities 01A, 05, 06, 08 and 07. Status: verified conditional mathematics; no new physical law or observation fit.

## Why
A physical scalar clock-rate candidate must reproduce more than clock redshifts and slow-body acceleration. In the deliberately restricted static metric with flat Euclidean spatial slices and zero shift, independently derive all curvature and stress entries, then ask whether a nontrivial isolated exterior can satisfy even the null energy condition (NEC), not just vacuum or dominant energy condition (DEC). Also derive exactly which directional responses make the local stress receiver sufficient. This advances a physical boundary rather than relabeling existing GR as Branch Mathematics.

## Native law and coordinate convention
Let x^0=ct, N(x)>0 be C², and
ds²=−N²(dx⁰)²+δ_ij dx^i dx^j.
Use signature −+++ and R^a_{bμν}=∂_μ Γ^a_{νb}−∂_ν Γ^a_{μb}+Γ^a_{μl}Γ^l_{νb}−Γ^a_{νl}Γ^l_{μb}. Einstein equation G=κ T, κ=8πG_N/c⁴>0, zero cosmological constant. N dimensionless, x length, curvature inverse length squared. Write g_i=∂_i N, H_ij=∂_i∂_j N, L=tr H=ΔN. The only nonzero Christoffels are Γ⁰_{0i}=Γ⁰_{i0}=g_i/N and Γ^i_{00}=N g_i. Differentiate and multiply: the products g_i g_j cancel in curvature. R⁰_{i0j}=−H_ij/N; R^i_{0j0}=N H_ij, antisymmetric in final two indices; all other entries zero. Lowering the first index gives R_{0i0j}=N H_ij. Thus
R_00=N L; R_0i=0; R_ij=−H_ij/N; R=−2L/N.
G_00=G_0i=0; G_ij=(L δ_ij−H_ij)/N.
Riemann squared =4||H||_F²/N² (nonnegative; only the two-time-index terms survive). The gradient alone can be nonzero without curvature. Vacuum implies H=0, hence N=a+b·x on a connected open domain, locally flat. If the domain contains an entire exterior and N→1 as |x|→∞, N=1 there (and throughout a connected vacuum domain). These are ordinary GR deductions, not a quantum-gravity claim.

## Stress, DEC and sharp NEC criterion
Static orthonormal observer n=(1/N,0,0,0) sees energy density ρ=T(n,n)=0 and zero momentum flux. Spatial stress P=(L I−H)/(κ N)=M/(κ N), M symmetric. In a principal spatial frame, DEC requires |p_i|≤ρ, so every p_i=0 and H=0. NEC requires T(k,k)≥0 for every null k=(|w|/N,w); equivalently wᵀM w≥0 for every w. This is precisely M positive semidefinite, or each pair of Hessian eigenvalues having nonnegative sum. For a real symmetric 3×3 matrix the seven nonempty principal minors criterion is equivalent to e₁,e₂,e₃≥0, since det(tI+M)=t³+e₁t²+e₂t+e₃ is positive for all t>0 if these coefficients are nonnegative; a negative eigenvalue would supply a positive root. Merely ΔN≥0 (trace) or testing three coordinate axes is insufficient. Example M=I and M'=I+2(E₁₂+E₂₁) have same coordinate-direction responses but M' has negative value on w=(1,−1,0). The inverse H=(tr M/2) I−M shows both can occur as local Hessians of positive local lapses, not necessarily global isolated solutions. NEC is weaker than DEC locally: H=I gives M=2I yet nonzero stresses at zero density.

## New conditional strengthening: isolated exterior under NEC
Let D contain the exterior of some compact K⊂R³ and N>0 C² there with limit N→1 in all directions at spatial infinity. Suppose the NEC holds throughout that exterior. For any affine two-plane P entirely avoiding K, with unit normal w, its intrinsic planar Laplacian of N equals Δ_P N = ΔN−wᵀH w = wᵀM w≥0. Restriction to P is a C² subharmonic function tending to 1 at infinity. Proof of constancy without assuming any source distribution: for a circular mean m_P(R) about any chosen point, the planar divergence theorem yields 2πR m'_P(R)=∫_{disk R} Δ_P N dA≥0. If Δ_P N is positive anywhere in the plane, continuity gives a positive disk integral. All larger disks about that center have at least this same positive integral, hence m'_P(R)≥ε/(2πR). Integration gives logarithmic divergence, contradicting m_P→1. Thus Δ_P N=0 everywhere. A harmonic function tending to 1 at infinity is identically 1 by the maximum principle on expanding disks. Any point outside the convex hull of K lies on a plane strictly separating it from K (or simply use the plane through x normal to x outside a ball containing K). It follows N=1 at every such exterior point, with flat curvature there. No spherical symmetry or DEC required. This is a scoped consequence of the clock-only ansatz and classical planar subharmonicity; no claim of first discovery. If NEC is violated, convergence fails, shift/spatial geometry changes, Einstein coupling is replaced, or the plane intersects the excluded region, that proof does not apply. It does not assert flatness at arbitrary points inside the convex hull or rule out a nontrivial Rindler chart lacking isolated asymptotics.

## Spherical worked boundary and finite-shell limit
For N=N(r), r>0, H=N″ e_r e_rᵀ+(N′/r)(I−e_r e_rᵀ). Thus κ N p_r=2 N′/r, κ N p_t=N″+N′/r. NEC iff N′≥0 and (rN′)'≥0. If both hold on [r,R], r N′(r)≥0 and
N(R)−N(r)=∫_r^R N′(s)ds ≥ r N′(r) ln(R/r).
Equality on a finite shell iff sN′(s) constant there (e.g. a+b ln s with b≥0 and positive N on the shell). If N tends to 1 and NEC holds for all larger radii, a positive rN′ would make N diverge logarithmically, hence N′=0 throughout that radial exterior. For N=1−a/r^p, a,p>0 with N>0, κ N p_r=2ap/r^(p+2)>0 while κ N p_t=−ap²/r^(p+2)<0. In particular p=1 has ΔN=0 yet tangential NEC fails: harmonic clock lapse is not vacuum. Conversely a finite-shell ln r lapse is allowed by NEC in that shell but cannot be extended to infinity unchanged. No energy-condition inference about general SHGD, nonstatic metrics, or exotic matter.

## What the receiver must preserve
A response contract requesting every null-direction stress q(w)=N G(k,k)=wᵀM w can use six real numbers in a fixed Cartesian frame: q(e₁), q(e₂), q(e₃), q(e₁+e₂), q(e₁+e₃), q(e₂+e₃). Nonunit w here is an unnormalized null direction, not a velocity; use k as above. M_ii=q(e_i); 2M_ij=q(e_i+e_j)−q(e_i)−q(e_j). The six numbers reconstruct the symmetric M and H; local NEC is exactly PSD. Fewer than six fixed linear readings on unrestricted Sym(3) have a nonzero kernel, so cannot determine all directional stresses. Indeed any missed nonzero symmetric perturbation Q gives identical readings to M=0; choose the sign of Q to have a negative quadratic direction, hence even exact NEC acceptance cannot be inferred from fewer fixed linear readings on the unrestricted carrier. With known symmetry or inequality constraints the class may be smaller. N must still be retained to unscale physical stress, and gradient g to compute acceleration. No bit width follows for these real values without a resolution/finite codebook. Merely three axis readings fail even when same trace is known. This is ordinary polarization, linear algebra and the BM receiver-equivalence rule, not a separate gravity mechanism. GURF can describe distinct responses on completion fibres; Passport must retain units, coupling, metric ansatz, direction normalization, domain and independent tests; SHGD would require its own native field equation and writer. No one of these labels provides the missing dynamics.

## Clock and light boundary: independent comparator
Static frequency ratio ν_r/ν_e=N_e/N_r follows from conserved Killing energy. Initial physical acceleration of a released static body relative to static observers is −c²∇ ln N, and weak N=1+Φ/c² yields −∇Φ. Flat spatial scales and universal metric null paths give optical index 1/N; to first order for Φ=−GM/r, ray bending =2GM/(bc²) versus GR's 4GM/(bc²), same Newtonian mass. This clock-only ansatz has PPN γ=0, incompatible with the primary Cassini result γ−1=(2.1±2.3)×10⁻⁵. The native equations are constrained; doubling lapse potential would change slow-body response. The prior matched-lapse bending/epicycle computation is separate; this run does not claim a new replay of its quadrature. Flat slices with nonzero shift are entirely different: Schwarzschild Painlevé–Gullstrand has lapse 1 and radial coordinate shift √(2GM/r), but static clocks rate √(1−2GM/(rc²)). No physical radial transport inferred. Classical sources: Gourgoulhon, 3+1 Formalism and Bases of Numerical Relativity, https://arxiv.org/abs/gr-qc/0703035 ; Bertotti, Iess and Tortora, Nature 425 (2003), https://www.nature.com/articles/nature01997 . Hamilton and Lisle, https://arxiv.org/abs/gr-qc/0411060 for flat-slice coordinate context. Source comparator only; no newly fitted data.

## Independent executable verification
The replay builds the diagonal metric derivatives at every admissible synthetic jet, builds scaled Christoffels and derivative arrays directly using the inverse metric derivative, constructs the full Riemann, contracts independently to Ricci and Einstein, verifies quadratic invariant, and checks the PSD criterion by minors and characteristic coefficients. Integer-scaled test quantities remain exactly representable on the declared bounded grid. The finite direction grid is a cross-check, not the proof of NEC. Test 15,625 symmetric integer Hessians (six independent entries −2..2), varied N and gradient with integer values; 1,000,000 connection entries, 4,000,000 Riemann entries, 250,000 Ricci and 250,000 Einstein entries, 15,625 Kretschmann and exact NEC checks, 1,937,500 directional checks, 31,250 receiver reconstruction checks. 1,360 pass NEC, only the zero Hessian passes DEC/vacuum in this finite grid; 3,890 false coordinate-only admissions and 7,640 false trace-only admissions. 486 independently oriented spherical Hessians and 1,944 radial checks. Power signs 12 cases. The analytic exterior theorem is a proof; the local enumeration does not itself test global existence. Both compact and full executions matched byte for byte on the same engine; full output 16,111 rows (15,625 jets +486 radial) and 3438554 ASCII bytes incl newline. Run node replay.js or node replay.js --full. No external observations, user data, or fitted parameters. The original raw ledgers should remain intact.

## Replay
```js
'use strict';
// Run 518. Synthetic local lapse jets; x0=ct. All arithmetic is integer and safe.
const full=process.argv.includes("--full"), rows=[], radial=[], totals={jets:0,connection_entries:0,riemann_entries:0,ricci_entries:0,einstein_entries:0,kretschmann_checks:0,nec_checks:0,direction_checks:0,coordinate_false:0,trace_false:0,receiver_checks:0,nec_pass:0,vacuum:0,dec_pass:0,radial_checks:0};
function ck(b,msg){if(!b)throw Error(msg)}
const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0);
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,v,j)=>s+(-1)**j*v*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);
const q=(M,w)=>w.reduce((s,a,i)=>s+a*w.reduce((t,b,j)=>t+M[i][j]*b,0),0);
const dirs=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if(x||y||z)dirs.push([x,y,z]);
const samples=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1]];
function audit(N,g,H,detail){
 const lap=tr(H), M=mat(3,(i,j)=>(i===j?lap:0)-H[i][j]);
 // A=N Gamma; B_d=N^2 partial_d Gamma, from direct metric derivatives.
 const A=Array.from({length:4},()=>mat(4,()=>0));
 const B=Array.from({length:4},()=>Array.from({length:4},()=>mat(4,()=>0)));
 const metric=[-N*N,1,1,1];
 const dg=(d,i,j)=>d&&i===0&&j===0?-2*N*g[d-1]:0;
 const ddg=(d,e,i,j)=>d&&e&&i===0&&j===0?-2*(g[d-1]*g[e-1]+N*H[d-1][e-1]):0;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
  const num=dg(b,a,c)+dg(c,a,b)-dg(a,b,c);
  A[a][b][c]=N*num/(2*metric[a]);
  const expected=a===0&&((b===0)!==(c===0))?g[Math.max(b,c)-1]:a>0&&b===0&&c===0?N*N*g[a-1]:0;
  ck(A[a][b][c]===expected,'connection');totals.connection_entries++;
  for(let d=1;d<4;d++){
   const dn=ddg(d,b,a,c)+ddg(d,c,a,b)-ddg(d,a,b,c);
   B[d][a][b][c]=N*N*(dn*metric[a]-num*dg(d,a,a))/(2*metric[a]*metric[a]);
   ck(Number.isInteger(B[d][a][b][c]),'integer derivative');
  }
 }
 const R=mat(4,()=>0);let Kscaled=0;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let mu=0;mu<4;mu++)for(let nu=0;nu<4;nu++){
  let v=B[mu][a][nu][b]-B[nu][a][mu][b];
  for(let l=0;l<4;l++)v+=A[a][mu][l]*A[l][nu][b]-A[a][nu][l]*A[l][mu][b];
  let e=0;
  if(a===0&&b>0){if(mu===0&&nu>0)e=-N*H[b-1][nu-1];if(nu===0&&mu>0)e=N*H[b-1][mu-1]}
  if(a>0&&b===0){if(nu===0&&mu>0)e=N**3*H[a-1][mu-1];if(mu===0&&nu>0)e=-(N**3)*H[a-1][nu-1]}
  ck(v===e,'Riemann');totals.riemann_entries++;
  if(a===mu)R[b][nu]+=v;
  // R^a_bmunu scaled N^2; contraction times N^2.
  if(v)Kscaled+=v*v*metric[a]/(metric[b]*metric[mu]*metric[nu]*N*N);
 }
 ck(Kscaled===4*H.flat().reduce((s,x)=>s+x*x,0),'Kretschmann');totals.kretschmann_checks++;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const e=i===0&&j===0?N**3*lap:i&&j?-N*H[i-1][j-1]:0;ck(R[i][j]===e,'Ricci');totals.ricci_entries++}
 const scalarN=R.reduce((s,r,i)=>s+r[i]/metric[i],0)/N;
 ck(scalarN===-2*lap,'scalar');
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 const G=R[i][j]-(i===j?metric[i]*scalarN*N/2:0);
 ck(G===(i&&j?N*M[i-1][j-1]:0),'Einstein');totals.einstein_entries++}
 const minors=[];for(let s=1;s<8;s++){const ix=[0,1,2].filter(i=>s>>i&1);minors.push(det(ix.map(i=>ix.map(j=>M[i][j]))))}
 const nec=minors.every(x=>x>=0), e2=M[0][0]*M[1][1]+M[0][0]*M[2][2]+M[1][1]*M[2][2]-M[0][1]**2-M[0][2]**2-M[1][2]**2;
 ck(nec===(tr(M)>=0&&e2>=0&&det(M)>=0),'PSD characteristic');
 totals.nec_checks++;
 const directional=dirs.map(w=>q(M,w));
 if(nec)ck(directional.every(v=>v>=0),'direction PSD');
 totals.direction_checks+=dirs.length;
 const D=samples.map(w=>q(M,w)), recovered=mat(3,(i,j)=>i===j?D[i]:0);
 for(const [k,i,j] of [[3,0,1],[4,0,2],[5,1,2]])recovered[i][j]=recovered[j][i]=(D[k]-D[i]-D[j])/2;
 ck(JSON.stringify(recovered)===JSON.stringify(M),'six directions');
 ck(H.every((r,i)=>r.every((v,j)=>v===(i===j?tr(recovered)/2:0)-recovered[i][j])),'recover Hess');
 totals.receiver_checks+=2;
 const zero=H.flat().every(x=>x===0), dec=M.flat().every(x=>x===0);ck(zero===dec,'DEC');
 totals.jets++;totals.nec_pass+=+nec;totals.vacuum+=+zero;totals.dec_pass+=+dec;
 totals.coordinate_false+=+(D.slice(0,3).every(x=>x>=0)&&!nec);totals.trace_false+=+(lap>=0&&!nec);
 if(full||detail)rows.push({N,g,H,lap,M,minors,nec,dec,K_times_N2:Kscaled,six:D,min_integer_direction:Math.min(...directional)});
}
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++)for(let e=-2;e<=2;e++)for(let f=-2;f<=2;f++){
 const N=1+(totals.jets%3),g=[(totals.jets%5)-2,(Math.floor(totals.jets/5)%5)-2,(Math.floor(totals.jets/25)%5)-2];
 audit(N,g,[[a,d,e],[d,b,f],[e,f,c]],a===1&&b===1&&c===1&&d===2&&e===0&&f===0);
}
// Spherical Hessian at points r=integer with coordinate axes and rational 3-4-5 orientation.
// Scale radial derivative values to avoid fractional Hessian: H=25 ht I+(hr-ht) w w^T.
for(let hr=-4;hr<=4;hr++)for(let ht=-4;ht<=4;ht++)for(const w of [[5,0,0],[0,5,0],[0,0,5],[3,4,0],[0,3,4],[4,0,3]]){
 const H=mat(3,(i,j)=>(i===j?25*ht:0)+(hr-ht)*w[i]*w[j]), lap=tr(H), M=mat(3,(i,j)=>(i===j?lap:0)-H[i][j]);
 const rad=2*ht*25,tan=(hr+ht)*25;
 ck(q(M,w)===25*rad,'radial pressure');ck(tr(M)===rad+2*tan,'tangential pressure');ck(det(M)===rad*tan*tan,'eigenproduct');
 const test=rad>=0&&tan>=0;let psd=true;for(let s=1;s<8;s++){const ix=[0,1,2].filter(i=>s>>i&1);if(det(ix.map(i=>ix.map(j=>M[i][j])))<0)psd=false}
 ck(test===psd,'radial NEC');totals.radial_checks+=4;
 if(full)radial.push({hr,ht,w,H,M,rad,tan,nec:test});
}
// Five linear directional samples cannot determine all six entries. For the coordinate-only receiver, M=I and M=I+2(E12+E21) have equal diagonal, opposite NEC.
const example={good:[[1,0,0],[0,1,0],[0,0,1]],bad:[[1,2,0],[2,1,0],[0,0,1]],witness:[1,-1,0]};
ck(q(example.good,example.witness)>0&&q(example.bad,example.witness)<0,'coordinate witness');
// Asymptotic power lapse N=1-a/r^p, a>0,p>0: multiply N'/r and N''+N'/r by r^(p+2)/a.
const powers=[];for(let p=1;p<=12;p++){const radial=2*p,tangent=-p*p;ck(radial>0&&tangent<0,'power signs');powers.push({p,scaledRadial:radial,scaledTangential:tangent})}
const result={run:518,scope:'synthetic C2 local lapse jets, static Euclidean spatial metric, zero shift, Einstein tensor',totals,powers,example,rows,radial};
console.log(JSON.stringify(result));
```

## Raw compact output
```json
{"run":518,"scope":"synthetic C2 local lapse jets, static Euclidean spatial metric, zero shift, Einstein tensor","totals":{"jets":15625,"connection_entries":1000000,"riemann_entries":4000000,"ricci_entries":250000,"einstein_entries":250000,"kretschmann_checks":15625,"nec_checks":15625,"direction_checks":1937500,"coordinate_false":3890,"trace_false":7640,"receiver_checks":31250,"nec_pass":1360,"vacuum":1,"dec_pass":1,"radial_checks":1944},"powers":[{"p":1,"scaledRadial":2,"scaledTangential":-1},{"p":2,"scaledRadial":4,"scaledTangential":-4},{"p":3,"scaledRadial":6,"scaledTangential":-9},{"p":4,"scaledRadial":8,"scaledTangential":-16},{"p":5,"scaledRadial":10,"scaledTangential":-25},{"p":6,"scaledRadial":12,"scaledTangential":-36},{"p":7,"scaledRadial":14,"scaledTangential":-49},{"p":8,"scaledRadial":16,"scaledTangential":-64},{"p":9,"scaledRadial":18,"scaledTangential":-81},{"p":10,"scaledRadial":20,"scaledTangential":-100},{"p":11,"scaledRadial":22,"scaledTangential":-121},{"p":12,"scaledRadial":24,"scaledTangential":-144}],"example":{"good":[[1,0,0],[0,1,0],[0,0,1]],"bad":[[1,2,0],[2,1,0],[0,0,1]],"witness":[1,-1,0]},"rows":[{"N":2,"g":[0,0,2],"H":[[1,2,0],[2,1,0],[0,0,1]],"lap":3,"M":[[2,-2,0],[-2,2,0],[0,0,2]],"minors":[2,2,0,2,4,4,0],"nec":true,"dec":false,"K_times_N2":44,"six":[2,2,2,0,4,4],"min_integer_direction":0}],"radial":[]}
```
