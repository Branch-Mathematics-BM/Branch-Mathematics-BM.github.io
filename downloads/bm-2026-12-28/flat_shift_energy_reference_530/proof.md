# Run 530 — Stationary Euclidean-slice shift: energy, boundary and null-stress obstruction
Dec 28 2026, 09:30 UTC. Conditional standard GR derivation plus BM/Passport receiver application. No new physical law, observational fit, or claim that a coordinate shift represents physical matter flow.

## Research reason and pinned assumptions
A rotation or time-flow proposal must be distinguishable from a coordinate description and meet a declared dynamical/source contract. Follow the frozen BM V1 §§2–6,22 for typed Branch/receiver/graft distinctions only (canonical source https://branch-mathematics-bm.github.io/branch-mathematics.html). Earlier spherical two-potential/lensing and flat-clock audits establish separate response ambiguity; this independently derives an obstruction for a stationary spatial shift, outside spherical symmetry. Classical 3+1 Einstein gravity, G=c=1, metric signature (−+++), zero cosmological constant, positive lapse N(x), Euclidean spatial slices, smooth stationary β(x). The global compact result assumes all of R³ with smooth compact support for β and no missing boundary. For the strongest result require N≡1. Stress is the Einstein effective stress, not assumed ordinary matter, and energy conditions are stipulated mathematical tests, not empirical laws. Local calculations apply wherever the metric and fields are smooth.

Standard comparison: Eric Gourgoulhon, 3+1 Formalism and Bases of Numerical Relativity, https://arxiv.org/abs/gr-qc/0703035, Hamiltonian and momentum constraints (4.65,4.66); trace evolution. José Natário, Warp drive with zero expansion, https://arxiv.org/abs/gr-qc/0110086, Theorem 1.7. Jessica Santiago, Sebastian Schuster and Matt Visser, Generic warp drives violate the null energy condition, https://arxiv.org/abs/2105.03079 (v2; Eq. 4.17 and Sec. 7.4). These are primary references consulted for the standard GR equations and existing energy-condition obstructions. The restricted stationary result here uses an integrated proof; no novelty claim, and there is no propulsion application in this audit.

## 1. Metric and expansion
ds²=−N² dt²+δ_ij(dx^i+β^i dt)(dx^j+β^j dt). Normal n=(∂_t−β·∇)/N has g(n,n)=−1 and g(n,∂_i)=0. Use K_ij=−(1/2) L_n γ_ij, so stationary γ=δ implies K_ij=(∂_iβ_j+∂_jβ_i)/(2N); denote trace K=divβ/N, q=K_ijK_ij. Normal expansion is −K, not the coordinate speed. Gauss projection of Einstein equation gives 16πρ=K²−q because spatial scalar curvature is zero, where ρ=T(n,n). Momentum projection gives 8πT(n,∂_i)=−(∂_j K_ji−∂_i K). The single density value does not determine the full stress or its signs. Let S_ij=T(∂_i,∂_j), mean p=tr S/3.

Divergence-free shifts give 16πρ=−q≤0. For β=Ω(ϱ,z)(−y,x,0), ϱ=√(x²+y²), the rigid part Ω times the skew rotation generator cancels in sym Dβ; the remaining symmetric outer product has squared norm ϱ²|∇Ω|²/2 because the tangent and gradient are orthogonal. Thus 16πρ=−ϱ²(Ω_ϱ²+Ω_z²)/(2N²). Off the axis any differential rotation with nonzero gradient forces negative normal energy. Constant Ω is a Killing shift. With constant lapse the rigid rotation is only rotating coordinates on Minkowski spacetime (change to inertial azimuth φ′=φ+Ωt and time t′=Nt), not a gravitational halo. With nonconstant lapse do NOT infer flat spacetime from K=0.

## 2. Weighted integral, arbitrary lapse
Let D_ij=∂_jβ_i and F_i=β_i ∂_jβ_j−β_j∂_jβ_i. Expansion of the divergence cancels second derivatives, yielding divF=(tr D)²−tr(D²). Also ||sym D||²=(||D||²+tr D²)/2 and |curlβ|²=||D||²−tr D² in three spatial dimensions. Consequently
16π N²ρ=div F−|curlβ|²/2.
Over a regular domain ∫16πN²ρ=∮F·dS−∫|curlβ|²/2. With smooth compact support in R³ the surface term vanishes; no constancy of N was needed. WEC implies ρ≥0, hence curlβ=0 and ρ=0 everywhere by continuity and positive N. The converse is not a general full-stress test. A compact radial β=f(r)x with f=(1−r²)^3 for r≤1 and 0 outside is C², curl zero and 16πρ=(1−r²)^5(6−30r²) for N=1 inside. It has both positive and negative energy regions even though total is zero. The analytic compact identity holds for smooth bump functions as well; the C² fixture suffices for curvature and integration.

## 3. Normal trace and stationary unit lapse
Raychaudhuri for the hypersurface-orthogonal normal (acceleration a=∇ln N) yields R_nn=n(K)−q+ΔN/N. The acceleration term must be retained when N varies. For unit lapse the normal is geodesic; n(K)=−β·∇K in the stationary case. Integration by parts gives ∫n(K)=∫K divβ=∫K², hence ∫R_nn=∫(K²−q)=16π∫ρ. Einstein trace reversal gives R_nn=4π(ρ+tr S), so ρ+p=(R_nn/(4π)+2ρ)/3. Combining,
∫(ρ+p)=2∫ρ=−(1/(16π))∫|curlβ|².
All integrals here are spatial on a fixed slice, not along a null geodesic. There is no sign conclusion from this last formula with arbitrary N, because factors and ΔN/N enter.

## 4. NEC stronger than WEC: complete proof
Suppose NEC holds everywhere. For each unit spatial u, n±u are null, so the two nonnegative contractions are ρ+uᵀSu±2T(n,u). Their pair average is ρ+uᵀSu≥0. Averaging over an orthonormal triple gives ρ+p≥0; integrating and using §3 forces curlβ=0 and ρ+p=0 everywhere. Now for every orthonormal basis the nonnegative three pair averages sum to 3(ρ+p)=0. Any u belongs to such a basis, so each pair average vanishes for every u. Both original null contractions must vanish. Hence T(n,u)=0 for all u, and uᵀSu=−ρ for all unit u, implying S=−ρ I by polarization. Thus T=−ρ g. The contracted Bianchi identity and Einstein equation imply ∇·T=0, so ∇ρ=0. On connected spacetime, ρ is constant; compact unit-lapse shift gives Minkowski metric on exterior open set and therefore ρ=0. It follows that q=K² and R_nn=0.

The normal flow dx/dt=−β(x) is complete in both time directions (globally bounded smooth compact field, bounded derivative; t is proper time along n). The equation n(K)=q=K² has unique solution K(t)=K_0/(1−K_0(t−t_0)) along each normal. If K_0 is nonzero it develops a pole in finite future or past time, contradicting globally smooth bounded K. Hence K=0 and q=0. The Euclidean Killing equation sym Dβ=0 then forces affine rigid Euclidean motions: differentiate ∂_iβ_j+∂_jβ_i=0 and add/subtract permutations to obtain ∂_i∂_jβ_k=0; thus β=a+Bx for skew B. Compact support forces a=B=0. Contradiction to any nonzero β. Conversely β=0,N=1 is Minkowski and satisfies NEC. This proves necessity and sufficiency, not an inference from examples. WEC implies NEC by continuity. Alternatively WEC alone plus §2 makes ρ=0; small boosts imply T(n,u)=0 and S PSD, so R_nn≥0. The integral vanishes and the same focusing argument applies. Standard result scope matches the restricted geometry of this audit; it does not assert all GR rotations or all gravity hypotheses violate energy conditions.

## 5. Why the response contract must retain other observables and boundaries
A local noncompact rank-one linear shift β=(a x,0,0), N=1, has K=a, q=a², ρ=0 and R_nn=−a². For a≠0 the spatial stress trace is negative; at least one pair of null directions fails NEC. Merely checking ρ≥0 can falsely admit this model, despite zero density everywhere. Full curvature and stress matter; the sign of coordinate flow alone is not a measurement.

Schwarzschild in Painlevé–Gullstrand form on r>0 has N=1 and β=±√(2M/r)e_r. Put f=±√(2M)r^(−3/2), β=fx. Strain eigenvalues (f+rf′,f,f)=(−f/2,f,f). Trace²=(3f/2)² equals squared norm 9f²/4, and direct Ricci replay confirms vacuum; the standard Schwarzschild curvature is not zero. Curl zero but F=2rf² e_r=4M/r² e_r, flux through each oriented outward sphere is 16πM. Over an annulus the two fluxes cancel, and one cannot apply a smooth all-R³ compact theorem at the singular inner point or assume the flux vanishes at infinity. The horizon is not a physical rotating surface to be matched pointwise to a planet.

BM synthesis: density, full stress, clock and trajectory are different receivers. Their equality need not imply equal future responses or lawful source. Passport must retain spatial domain, metric gauge, energy-condition type, lapse, boundary flux, and the field regularity controlling admissibility. GURF conditional response comparison is lawful within explicitly declared geometry and Einstein coupling only. SHGD or Steadman directional/temporal physical alternatives need their own dynamical equations and separately verified observational predictions; a coordinate shift is not evidence for them. Distinct framework lineage and native laws remain separate.

## 6. Independent replay and results
Runnable dependency-free JavaScript (Node program below), no external input. It constructs metric g, inverse, first and second derivatives from native stationary shift and lapse jets, then computes Christoffel symbols, differentiated connection, Ricci, scalar and Einstein tensors independently of ADM formulas. It tests Hamiltonian, normal Ricci, momentum and trace identities in 900 arbitrary deterministic jets (300 unit lapse, 600 variable local lapse jets), 625 azimuthal jets (500 strictly negative differential cases; 125 rigid checks), 21 compact radial sample jets, 48 PG exterior jets, 10 rank-one counterexamples. Periodic trigonometric fields: exact coefficient orthogonality integrals on 64 integer-amplitude contracts and independent 7³ grid quadrature, 21,952 points; verifies integral signs and normal Ricci balance. Periodicity is a verification fixture with no surface flux, not a replacement for the analytic compact-support proof. Arithmetic of local metric jets and quadrature is floating point, not exact symbolic; algebraic coefficients and integrated Fourier formulas are exact rational for integer modes. 41,640 numeric assertions, largest absolute residual 6.0796310208388604e−9 (relative tolerance as code; not a certified numerical error bound). Earlier development corrected the scaled stress-trace comparator factor; final expression is (2 n(K)+K²−3q)/3 in 8π stress units. Final compact and full output agree; full replay run twice byte-identically, 1668 records and 789205 newline-terminated bytes. The proofs, not the finite replay, establish the scoped results.

## 7. Reference registry additions
- BM-REF-130 Typed flat-slice gravity receipt: K_ij=(sym Dβ)_ij/N; ρ=((tr K)²−||K||²)/(16π). stationary Euclidean slice in Einstein gravity; N>0, differentiable β; energy density only. a density receipt discards other stress and normal curvature; the receiver must specify which energy condition and boundary it needs. Example: β=(x,0,0), N=1: ρ=0, yet R_nn=−1. Boundary: zero density is not vacuum or NEC; require full stress and boundary information. BM receiver synthesis, frozen V1 §§2–6,22; Run 530.
- BM-REF-131 Boundary-aware energy admission: 16π∫_D N²ρ=∮_∂D F·dS−(1/2)∫_D|curl β|². smooth stationary Euclidean slice; F=β divβ−(β·∇)β; domain with appropriate boundary. retain flux and domain as part of the Passport; no compact-domain inference when flux is omitted. Example: PG Schwarzschild on an annulus has nonzero equal flux on both spheres, vacuum and curl zero. Boundary: no implication for nonflat slices or omitted inner boundary. BM/Passport structural application of divergence theorem; Run 530.
- GR-REF-017 Extrinsic curvature of stationary flat slices: K_ij=(∂_iβ_j+∂_jβ_i)/(2N); K=divβ/N. ds²=−N²dt²+δ_ij(dx^i+β^i dt)(dx^j+β^j dt), N>0; sign K=−expansion. symmetric spatial derivative, not rotation velocity, determines extrinsic curvature. Example: rigid β=Ω(−y,x,0), constant N: K=0; flat spacetime. Boundary: time-dependent spatial metric contributes −∂_t γ_ij/(2N). Standard ADM, Gourgoulhon Eq. 4.63; Run 530.
- GR-REF-018 Flat-slice Hamiltonian energy: 16πρ=K²−K_ijK_ij. Einstein equations, zero cosmological constant, normal observer, flat spatial metric. density determined by expansion and strain; divergence-free shift has nonpositive density. Example: β=(−Ω y,Ω x,0) with variable Ω(ϱ,z): 16πρ=−ϱ²(Ω_ϱ²+Ω_z²)/(2N²). Boundary: not the full stress tensor; curved slices contribute spatial scalar curvature. Standard ADM Hamiltonian constraint, Gourgoulhon Eq. 4.65; Run 530.
- GR-REF-019 Weighted spatial energy divergence: 16πN²ρ=div[β divβ−(β·∇)β]−|curlβ|²/2. stationary Euclidean spatial geometry, smooth shift, arbitrary positive lapse. integration makes rotational gradients and boundary terms explicit. Example: compact support on R³: ∫16πN²ρ=−∫|curlβ|²/2 ≤0. Boundary: surface term cannot be omitted for singular or noncompact geometry. Standard divergence identity; compare Santiago, Schuster, Visser arXiv:2105.03079; Run 530.
- GR-REF-020 Normal Ricci focusing with variable lapse: R_nn=n(K)−K_ijK_ij+ΔN/N; n=(∂_t−β·∇)/N. stationary Euclidean slices; sign K=−expansion; positive lapse. trace evolution includes normal acceleration; unit lapse removes it. Example: β=(x,0,0), N=1 gives K=1 and R_nn=−1. Boundary: variable lapse cannot use geodesic unit-lapse focusing without modification. Standard Raychaudhuri/ADM trace evolution; Run 530.
- GR-REF-021 Integrated null energy trace for unit lapse: ∫(ρ+tr S/3)=2∫ρ=−(1/(16π))∫|curlβ|². stationary compact shift on R³, N=1, Einstein coupling; S spatial stress. NEC entails pointwise nonnegative mean null energy via opposite spatial directions. Example: nonzero curl forces strictly negative integrated mean null energy. Boundary: spatial integral is not an averaged null geodesic energy condition; boundary and lapse essential. Standard stress trace relation plus integration; Santiago, Schuster, Visser Eq. 4.17; Run 530.
- GR-REF-022 Compact unit-lapse stationary NEC obstruction: NEC everywhere ⇒ β≡0. smooth compact stationary β on all R³, N=1, Einstein equations, zero Λ. if integrated mean vanishes, all null contractions vanish, stress is cosmological type; conservation and exterior fix it to zero; focusing then forces zero K. Example: any smooth nonzero localized differential shift fails NEC somewhere, hence WEC. Boundary: noncompact, singular, variable lapse or non-Euclidean slices not covered. Restricted standard GR obstruction; compare Natário 2002 and Santiago et al. 2022; Run 530.
- GR-REF-023 Schwarzschild flat-slice boundary exception: β=±√(2M/r) e_r; K eigenvalues = (−f/2,f,f), f=±√(2M)r^(−3/2). r>0, N=1, M>0, Painlevé–Gullstrand slicing. K²=||K||², density and Ricci vanish while tidal spacetime curvature need not. Example: flux through sphere of F=16πM; annular outward and inward contributions cancel. Boundary: singular origin and slow decay excluded by compact smooth theorem. Standard Schwarzschild PG representation; Run 530.
Handbook edition 2.3 adds 2 structural and 7 standard reference entries to edition 2.2. Preserve prior 227 entries.

## Appendix A — standalone replay (node replay.js; node replay.js --full)
```js
// Run 530: stationary Euclidean slice, independent metric two-jet replay.
const full=process.argv.includes("--full"), rows=[];
let seed=5302026; const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed};
const val=()=>rand()%7-3, ar=(n,f)=>Array.from({length:n},(_,i)=>f(i)), sum=(n,f)=>ar(n,f).reduce((a,b)=>a+b,0);
const mat=(n,f)=>ar(n,i=>ar(n,j=>f(i,j))), dot=(a,b)=>sum(a.length,i=>a[i]*b[i]), norm=A=>sum(A.length,i=>dot(A[i],A[i]));
let checks=0,maxerr=0;
function eq(a,b,tol=1e-8){let e=Math.abs(a-b);maxerr=Math.max(maxerr,e);if(e>tol*Math.max(1,Math.abs(a),Math.abs(b)))throw Error(JSON.stringify({a,b,e}));checks++;}
function geometry(b,D,H,N,gN,hN){
 // D[i][j]=∂j beta_i; H[i][j][k]=∂j∂k beta_i.
 const d=(k,i)=>k?D[i][k-1]:0, h=(k,l,i)=>k&&l?H[i][k-1][l-1]:0;
 const dn=k=>k?gN[k-1]:0, hn=(k,l)=>k&&l?hN[k-1][l-1]:0;
 const g=mat(4,(i,j)=>i===0&&j===0?dot(b,b)-N*N:i===0?b[j-1]:j===0?b[i-1]:+(i===j));
 const gi=mat(4,(i,j)=>i===0&&j===0?-1/(N*N):i===0?b[j-1]/(N*N):j===0?b[i-1]/(N*N):+(i===j)-b[i-1]*b[j-1]/(N*N));
 const dg=ar(4,k=>mat(4,(i,j)=>i===0&&j===0?2*sum(3,l=>b[l]*d(k,l))-2*N*dn(k):i===0?d(k,j-1):j===0?d(k,i-1):0));
 const ddg=ar(4,k=>ar(4,l=>mat(4,(i,j)=>i===0&&j===0?2*sum(3,m=>d(k,m)*d(l,m)+b[m]*h(k,l,m))-2*(dn(k)*dn(l)+N*hn(k,l)):i===0?h(k,l,j-1):j===0?h(k,l,i-1):0)));
 const dgi=ar(4,k=>mat(4,(i,j)=>-sum(4,a=>sum(4,c=>gi[i][a]*dg[k][a][c]*gi[c][j]))));
 const L=(a,i,j)=>dg[i][a][j]+dg[j][a][i]-dg[a][i][j];
 const C=ar(4,a=>mat(4,(i,j)=>sum(4,u=>gi[a][u]*L(u,i,j))/2));
 const dC=ar(4,k=>ar(4,a=>mat(4,(i,j)=>sum(4,u=>dgi[k][a][u]*L(u,i,j)+gi[a][u]*(ddg[k][i][u][j]+ddg[k][j][u][i]-ddg[k][u][i][j]))/2)));
 const R=mat(4,(i,j)=>sum(4,a=>dC[a][a][i][j]-dC[j][a][i][a]+sum(4,c=>C[a][a][c]*C[c][i][j]-C[a][j][c]*C[c][i][a])));
 const scalar=sum(4,i=>dot(gi[i],R[i])), G=mat(4,(i,j)=>R[i][j]-g[i][j]*scalar/2);
 const n=[1/N,...b.map(x=>-x/N)], nn=A=>dot(n,A.map(r=>dot(r,n))), nG=G.map(r=>dot(r,n));
 const E=nn(G), Rnn=nn(R), S=ar(3,i=>G[i+1][i+1]), mix=nG.slice(1);
 const div=sum(3,i=>D[i][i]), q=norm(mat(3,(i,j)=>(D[i][j]+D[j][i])/2)), curl=ar(3,i=>D[(i+2)%3][(i+1)%3]-D[(i+1)%3][(i+2)%3]);
 const ddiv=ar(3,j=>sum(3,i=>H[i][i][j])), K=div/N, nk=-dot(b,ddiv)/(N*N)+div*dot(b,gN)/(N*N*N);
 eq(E,(div*div-q)/(2*N*N));eq(Rnn,nk-q/(N*N)+sum(3,i=>hN[i][i])/N);
 eq(Rnn,(E+sum(3,i=>S[i]))/2);
 // momentum constraint in orthonormal normal/spatial frame.
 for(let i=0;i<3;i++){
  let m=sum(3,j=>(H[j][i][j]+H[i][j][j])/(2*N)-(D[j][i]+D[i][j])*gN[j]/(2*N*N))-ddiv[i]/N+div*gN[i]/(N*N);
  eq(mix[i],-m);
 }
 const trD2=sum(3,i=>sum(3,j=>D[i][j]*D[j][i])), divF=div*div-trD2;
 eq(div*div-q,divF-dot(curl,curl)/2);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)eq(R[i][j],R[j][i]);
 return {E,Rnn,S,mix,K,nk,curl,divF,q,R,G};
}
const Z=()=>mat(3,()=>0), Z3=()=>ar(3,Z);
let jets=0,zeroEnegative=0;
for(let t=0;t<900;t++){
 const b=ar(3,val),D=mat(3,val),H=ar(3,()=>{let a=Z();for(let i=0;i<3;i++)for(let j=i;j<3;j++)a[j][i]=a[i][j]=val();return a});
 const N=t%3+1,gN=t%3?ar(3,val):[0,0,0],hN=t%3?(()=>{let a=Z();for(let i=0;i<3;i++)for(let j=i;j<3;j++)a[j][i]=a[i][j]=val();return a})():Z();
 const r=geometry(b,D,H,N,gN,hN);jets++;
 if(N===1)eq(r.E+sum(3,i=>r.S[i])/3,(2*r.nk+r.K*r.K-3*r.q)/3);
 if(full)rows.push({kind:"jet",b,D,H,N,gN,hN,...r});
}
let azimuthal=0,radial=0,pg=0,negativeRho=0;
for(let x=1;x<=5;x++)for(let z=-2;z<=2;z++)for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){
 // Ω=a+c(x²+y²+z²), evaluate at y=0; derivative from product rule.
 const p=[x,0,z],v=[0,x,0],J=[[0,-1,0],[1,0,0],[0,0,0]],om=a+c*dot(p,p),o=p.map(u=>2*c*u);
 const b=v.map(u=>u*om),D=mat(3,(i,j)=>v[i]*o[j]+om*J[i][j]),H=ar(3,i=>mat(3,(j,k)=>v[i]*2*c*+(j===k)+J[i][j]*o[k]+J[i][k]*o[j]));
 const N=1+Math.abs(a),r=geometry(b,D,H,N,[0,0,0],Z());
 eq(r.E,-x*x*(o[0]*o[0]+o[2]*o[2])/(4*N*N));eq(r.K,0);
 if(c===0) for(let i=0;i<4;i++)for(let j=0;j<4;j++)eq(r.R[i][j],0);
 else {if(!(r.E<0))throw Error("azimuthal sign");negativeRho++}
 azimuthal++;if(full)rows.push({kind:"azimuthal",p,a,c,N,E:r.E,K:r.K,R:r.R});
}
function rad(p,f,fs,fss){
 return [p.map(x=>f*x),mat(3,(i,j)=>f*+(i===j)+2*fs*p[i]*p[j]),ar(3,i=>mat(3,(j,k)=>2*fs*(+(i===j)*p[k]+ +(i===k)*p[j]+ +(j===k)*p[i])+4*fss*p[i]*p[j]*p[k]))]
}
for(let x=0;x<=20;x++){
 const p=[x/20,0,0],s=dot(p,p),f=(1-s)**3,fs=-3*(1-s)**2,fss=6*(1-s),r=geometry(...rad(p,f,fs,fss),1,[0,0,0],Z());
 eq(2*r.E,6*f*f+8*s*f*fs);eq(2*r.E,(1-s)**5*(6-30*s));radial++;
 if(full)rows.push({kind:"compact_radial",p,E:r.E,K:r.K,Rnn:r.Rnn,S:r.S});
}
for(let r of [1,2,4,8,16,32])for(let M of [1,2,4,8])for(let sign of [-1,1]){
 const p=[r,0,0],s=r*r,f=sign*Math.sqrt(2*M)*s**(-.75),res=geometry(...rad(p,f,-.75*f/s,1.3125*f/(s*s)),1,[0,0,0],Z());
 eq(res.E,0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)eq(res.R[i][j],0);pg++;
 if(full)rows.push({kind:"PG",r,M,sign,E:res.E,K:res.K,R:res.R});
}
// Rank-one derivative example beta=(x,0,0): normal rho=0, Rnn=-1.
for(let slope=-5;slope<=5;slope++)if(slope){
 const res=geometry([1,0,0],[[slope,0,0],[0,0,0],[0,0,0]],Z3(),1,[0,0,0],Z());eq(res.E,0);eq(res.Rnn,-slope*slope);
 if(!(sum(3,i=>res.S[i])<0))throw Error("missing negative stress");zeroEnegative++;
 if(full)rows.push({kind:"rank_one_counterexample",slope,E:res.E,S:res.S,Rnn:res.Rnn});
}
// Exact normalized periodic integrals by orthogonal integer Fourier amplitudes.
// Verify independently by discrete grid orthogonality (no alias for modes -2..2).
let periodic=0,points=0;
const modes=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,-1,1],[2,1,0],[0,2,-1]];
for(let t=0;t<64;t++){
 const amps=modes.map(k=>({k,a:ar(3,val),b:ar(3,val)}));
 let div2=0,strain2=0,curl2=0;
 for(const {k,a,b} of amps)for(const u of [a,b]){
  div2+=dot(u,k)**2/2;
  strain2+=norm(mat(3,(i,j)=>(u[i]*k[j]+u[j]*k[i])/2))/2;
  curl2+=sum(3,i=>(u[(i+2)%3]*k[(i+1)%3]-u[(i+1)%3]*k[(i+2)%3])**2)/2;
 }
 eq(div2-strain2,-curl2/2);
 let nd=0,ns=0,nc=0,nR=0;
 for(let i=0;i<7;i++)for(let j=0;j<7;j++)for(let l=0;l<7;l++){
  const p=[i,j,l].map(v=>v*2*Math.PI/7),b=[0,0,0],D=Z(),dd=[0,0,0];
  for(const {k,a,b:v} of amps){let q=dot(p,k),cs=Math.cos(q),sn=Math.sin(q),u=a.map((w,i)=>w*cs+v[i]*sn),du=a.map((w,i)=>-w*sn+v[i]*cs);
   for(let r=0;r<3;r++){b[r]+=u[r];dd[r]-=dot(u,k)*k[r];for(let z=0;z<3;z++)D[r][z]+=du[r]*k[z]}
  }
  let d=sum(3,i=>D[i][i]),q=norm(mat(3,(i,j)=>(D[i][j]+D[j][i])/2));nd+=d*d;ns+=q;nc+=sum(3,i=>(D[(i+2)%3][(i+1)%3]-D[(i+1)%3][(i+2)%3])**2);nR+=-dot(b,dd)-q;points++;
 }
 eq(nd/343,div2);eq(ns/343,strain2);eq(nc/343,curl2);eq(nR/343,div2-strain2);
 if(full)rows.push({kind:"periodic",amps,div2,strain2,curl2,grid:[nd/343,ns/343,nc/343,nR/343]});periodic++;
}
const result={run:530,jets,azimuthal,negativeRho,radial,pg,zeroEnegative,periodic,points,checks,maxerr,scope:"stationary Euclidean-slice GR; synthetic jets and periodic integrals, no observational fit"};
console.log(JSON.stringify(full?{result,rows}:result));
```

## Appendix B — original compact result
```json
{"run":530,"jets":900,"azimuthal":625,"negativeRho":500,"radial":21,"pg":48,"zeroEnegative":10,"periodic":64,"points":21952,"checks":41640,"maxerr":6.0796310208388604e-9,"scope":"stationary Euclidean-slice GR; synthetic jets and periodic integrals, no observational fit"}
```
