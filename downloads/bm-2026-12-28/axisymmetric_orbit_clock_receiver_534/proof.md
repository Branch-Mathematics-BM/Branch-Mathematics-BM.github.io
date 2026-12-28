# Run 534 — Equatorial orbit/clock receiver, axisymmetric metric block and radial response
Dec 28 2026, 11:30 UTC. Standard relativistic geodesic derivation, exact receiver boundaries and verification. No observational fit, new gravity law, or validation of a rotation-lock hypothesis.

## 1. Contract and sources
The owner has asked about rotation matching, clock rates and physically derived equations. This chapter asks exactly which anchored metric information is forced by orbital angular rate and proper-clock inputs, and what remains underdetermined. It continues the earlier static two-potential and flat-shift audits without conflating geometry with a source mechanism. BM frozen V1 §§2–6,22 (https://branch-mathematics-bm.github.io/branch-mathematics.html) supplies typed receiver obligations; standard GR supplies native geodesic equations. A candidate SHGD or GURF physical model must still state its own equations and be verified against independent observations and established baselines. No observed target opened.

Sources consulted: J. M. Bardeen, W. H. Press, S. A. Teukolsky, Rotating Black Holes: Locally Nonrotating Frames, Energy Extraction, and Scalar Synchrotron Radiation (1972), DOI https://doi.org/10.1086/151796, primary paper text https://the-center-of-gravity.com/documents/86/Bardeen-Press-Teukolsky_Rotating-Black-Holes-Locally-Nonrotating-Frames.pdf ; M. A. Abramowicz and W. Kluźniak, Epicyclic frequencies derived from the effective potential, https://arxiv.org/abs/astro-ph/0411709, §§3–5; Kerr radial frequency comparison Eq. (8), https://arxiv.org/pdf/1205.2838. The standard Kerr and epicyclic results are classical; the inverse receiver and exact completion gates below are worked here without claiming literature novelty.

Use geometrized units G=c=1 and signature (−+++). Stationary axisymmetric circular metric in anchored coordinates t,r,θ,φ, independent of t,φ, equatorial reflection symmetry, no mixed r or θ terms with t,φ (take radial/polar block diagonal). On equator write
ds²=A(r)dt²+2B(r)dt dφ+C(r)dφ²+D(r)dr²+g_θθ(r)dθ².
C>0,D>0,g_θθ>0, det of time–azimuth block AC−B²<0. G denotes the 2×2 matrix [[A,B],[B,C]]. We assume known C(r), e.g. use circumferential radius R=√C as coordinate where monotone. The time normalization, orientation, chosen Killing vectors and radial labeling are declared, not arbitrary. If they change, coordinate angular rate and recovered components change. In Kerr r below is Boyer–Lindquist radius, not circumferential radius. Equatorial reflection makes a geodesic initially tangent to equator remain there for smooth metric. No stress-energy or field-source restriction is added beyond geometry: an arbitrary smooth constructed block need not be a physically viable vacuum, stable matter solution, or actual galaxy.

## 2. Circular geodesic and orbit clock normalization
For a circular equatorial timelike geodesic, u^μ=(u^t,0,0,Ω u^t), Ω=dφ/dt. The radial Euler–Lagrange equation at fixed r yields
A′+2B′Ω+C′Ω²=0,
since Γ^r_{ab}=−G′_{ab}/(2D) for a,b in {t,φ}. Normalization u·u=−1 gives q=(dτ/dt)²=−A−2BΩ−CΩ²>0 with u^t=1/√q for chosen future time direction. There is no D in these two equations because D cancels in the condition for zero radial acceleration. The radial equation and q>0 ensure a circular geodesic in the stipulated equator, but not radial or vertical stability. This clock is the proper-time rate relative to normalized Killing time; it is NOT an arbitrary measured photon redshift between source and observer. Light propagation, line-of-sight velocity and receiver motion enter that problem separately.

If C′≠0, the two algebraic roots of circular condition are Ω_±=[−B′±√(B′²−A′C′)]/C′. Distinct real roots only when discriminant positive; each additionally must satisfy q_±>0 to be a timelike orbit. If C′=0 this quadratic model degenerates: with B′≠0 at most one root by linear equation; with B′=0 and A′≠0 none; with all three derivatives zero any angular rate satisfying normalization meets local radial condition. Do not interpret two algebraic solutions as two observed stable bodies.

## 3. Two-branch receiver
For distinct roots with known nonzero C′, Vieta gives B′=−C′(Ω_++Ω_-)/2 and A′=C′Ω_+Ω_-. Complete radial profiles of both roots fix derivatives of A,B; integrating on connected interval leaves one additive constant for each (unless anchored by boundary/clock constraints). For actual timelike clocks q_±=−A−2BΩ_±−CΩ_±² at same radius, subtract to obtain
B=−[q_+−q_-+C(Ω_+²−Ω_-²)]/[2(Ω_+−Ω_-)],
A=−q_+−2BΩ_+−CΩ_+².
These linear clock equations have rank 2 when rates differ; one clock equation at one radius has rank 1, even if derivatives of block are known separately. If rates become equal, determinant vanishes, so no two-root clock reconstruction. Both clocks must refer to same anchored t and radial coordinate. The difference quotient makes sensitivity to errors large as rates approach one another. If q_+>0 and C>0, recovered block determinant negative as shown in §4; the negative determinant does not itself impose the geodesic derivative compatibility when data vary across r. For two continuous branch profiles all reconstructed functions must also satisfy the radial equations and clock identities on the full interval. Do not use one arbitrary fitted component as evidence for physical synchronization.

## 4. One complete smooth branch can be sufficient, exactly when slope allows
Differentiate q=−A−2BΩ−CΩ² along the family:
q′=−(A′+2B′Ω+C′Ω²)−2(B+CΩ)Ω′=−2(B+CΩ)Ω′.
Thus if Ω′≠0, the exact continuous receiver (Ω(r),q(r),C(r)) forces
B=−q′/(2Ω′)−CΩ,
A=−q−2BΩ−CΩ².
These identities are reversible: given smooth Ω,q,C with q,C>0 and Ω′≠0, define A,B as above (regularity must suffice for geodesics/metric; take smooth). By differentiation the radial geodesic equation holds identically. Furthermore
AC−B²=−Cq−(B+CΩ)²<0,
so the reconstructed block is Lorentzian. Extend smooth positive D,g_θθ and equatorial reflection to obtain local metric geometry with circular geodesics. This proves existence in this metric class, not satisfaction of Einstein equations with specified ordinary matter or any global boundary condition.

General exact existence criterion on an interval including critical points: solve the scalar constraint q′+2(B+CΩ)Ω′=0 for a smooth B (and A algebraically). On nonzero-slope set B is uniquely given by quotient. At zero-slope set q′ must vanish, but that is not sufficient: quotient must admit a smooth extension agreeing across the set and with the constraint; if an interval of constant Ω exists its q must be constant and B otherwise free there consistent with smooth gluing. Example near x=0: Ω=x³, q=1+x²,C=(2+x)². Both derivatives vanish at0, but B=−1/(3x)−CΩ on x≠0 diverges as x→0, so no continuous A,B in this class across the point. Conversely if a valid smooth metric exists and Ω′ zero set has no interior, B determined on its dense complement and by continuity everywhere.

Exact completion fibre: for two smooth metrics with identical (Ω,q,C) and circular conditions, difference satisfies
Ω′ ΔB=0; ΔA=−2Ω ΔB.
Necessity by subtracting derivative and normalization; sufficiency by substitution or differentiating normalization. Thus uniqueness iff zero set of Ω′ has no open interval (assuming some solution exists), since any nonzero continuous ΔB is nonzero on an open interval; if there is an interval of zero slope one may add any nonzero smooth bump ΔB supported inside it, preserving all three receivers, determinant and geodesic constraint. On a constant Ω interval q constant; arbitrary B(r) gives A as above, with different zero-angular-momentum frame angular rate −B/C. This is a coordinate-anchored metric ambiguity, not simply reinterpreting the same clock in an unanchored rotating coordinate system. No equality of full geometry or source implied.

Energy and angular momentum of each timelike geodesic are E=−u_t=−(A+BΩ)/√q, L=u_φ=(B+CΩ)/√q by Killing symmetries. The identity E−ΩL=√q follows normalization. Along smooth family √q′ (meaning derivative of √q) =q′/(2√q)=−L Ω′, so differentiating E−ΩL yields E′=Ω L′. For nonzero Ω′ the L receiver equals −(√q)′/Ω′. This is a relation among different circular geodesics, not a claim of energy/angular-momentum conservation between them; E,L individually conserved along each geodesic.

## 5. Finite sampling and derivative instability
Even knowing Ω continuously does not rescue arbitrary finite samples of q. On bounded interval [1,3], Ω(r)=r/10,C=r² and baseline q0=1. Given distinct finite sample radii r_i in (1,3), let P(r)=∏_i(r−r_i), q_ε=1+εP(r) with ε≠0 small enough that q_ε>0 everywhere; e.g. |ε|≤1/(4·2^n) ensures 3/4≤q_ε≤5/4. Use the reversible construction:
B_ε=−CΩ−5εP′(r), A_ε=−q_ε−2B_εΩ−CΩ².
At all sample points q_ε=q0; Ω and C unchanged on entire interval. At every sample radius P′(r_i)≠0 because roots distinct, so B_ε differs even there. Both have positive q and valid circular condition on whole interval; actual matter constraints not stipulated. This is exact finite-data nonidentifiability, not merely an issue of noise.

Even continuous uniform-norm q error is inadequate to bound B if derivatives not controlled. On [1,3] fix Ω=r,C=r², q_n=1+sin(nr)/n for integers n≥2. Then q_n>0 and ||q_n−1||∞≤1/n. Reconstructed B_n=−CΩ−cos(nr)/2 has sup difference 1/2 for all sufficiently large n (interval contains at least one cos maximum). All metrics have negative block determinant from construction. Thus inverse is not continuous from sup-norm q data to sup-norm B within this unrestricted smooth metric class, even Ω′=1. If Ω fixed and |Ω′|≥m>0, a bound on derivative error ||δq′||∞=η yields ||δB||∞≤η/(2m) directly; near flat Ω, derivative inverse is poorly conditioned. Actual uncertain Ω and C need their own data error/regularity contract. No claim finite realistic galaxy data can recover the metric unrestrictedly.

## 6. Local velocity and horizon are distinct from orbital rate
Complete the square in time–azimuth block:
ds² block=−α² dt²+C(dφ−ω_Z dt)²,
ω_Z=−B/C, α²=(B²−AC)/C>0.
The observer moving at coordinate angular rate ω_Z has axial angular momentum zero (u_φ=0), normalized u_Z=(∂t+ω_Z∂φ)/α. Along a circular worldline, its locally measured signed azimuthal physical velocity in orthonormal frame is v=√C(Ω−ω_Z)/α; q=α²(1−v²), so |v|<1 for timelike. This follows by expanding velocity along normal and unit axial direction (∂φ/√C); no use of Euclidean tangential coordinate speed as speed relative to light. The two null circular directions at fixed r are Ω=ω_Z±α/√C (not necessarily null geodesics). Frame angular rate, particle coordinate rate, local velocity, and a horizon generator are different objects.

For Kerr mass M, spin length a with |a|≤M, Boyer–Lindquist equatorial r, exterior r>r_+=M+√(M²−a²),
A=−1+2M/r, B=−2Ma/r, C=r²+a²+2Ma²/r, D=r²/(r²−2Mr+a²).
Then AC−B²=−Δ with Δ=r²−2Mr+a², so α²=Δ/C, ω_Z=2Ma/(r C). At r=r_+, identity r_+²+a²=2Mr_+ gives ω_Z→a/(r_+²+a²)=Ω_H. With α→0 and finite C, allowed timelike circular angular-velocity interval at fixed r shrinks to horizon rate in exterior limit. Horizon generator ∂t+Ω_H∂φ is null, not a material point on a rigid rotating surface; no timelike circular orbit on the horizon follows from this. This does not require a distant planet to co-rotate with a horizon point or produce dissipative drag/spiral in a circular geodesic. Energy loss, angular-momentum transfer, matter/field coupling, or a different gravitational law must be declared and tested separately. Schwarzschild (a=0) has Ω_H=0, yet ordinary exterior circular test particles have nonzero Ω. There is no global locking inference. All coordinate rates refer to anchored t,φ.

Kerr standard geodesic signed branches:
Ω_s=s√M/(r^(3/2)+s a√M), s=±1.
Direct verification multiply radial equation by r²/(2) using A′=−2M/r², B′=2Ma/r², C′=2r−2Ma²/r², giving −M+2MaΩ+(r³−Ma²)Ω²=0, equivalent r³Ω²=M(1−aΩ)². Substitution of above Ω solves because r^(3/2)Ω=s√M(1−aΩ). On exterior domain each still requires its q>0. Signed branch label is relative to chosen orientation, not always co-/counter-rotating if a signed changes.

## 7. Radial metric remains unseen; epicyclic receiver can recover it
Circular angular and clock equations do not constrain positive D=g_rr. Thus even full recovered A,B,C and both branches can coexist with different D on an interval. Need an additional observable. For reflection-symmetric equatorial geodesics keep conserved momenta p=(-E,L) fixed at chosen orbit at r0. With G block, u^{t,φ}=G⁻¹p and normalization gives D (dr/dτ)²+V=0, V(r;p)=1+pᵀG⁻¹p. At circular orbit V=V′=0 (since derivative of inverse =−G⁻¹G′G⁻¹; radial condition). Radial geodesic equation or differentiating first integral away from turning points, then continuity, gives D r̈ +(D′/2) ṙ²+V′/2=0. Linearization about r0 with fixed E,L at leading order:
δr̈_τ+[V″/(2D)] δr=0.
Convert to coordinate t at circular u^t=1/√q; variations of u^t multiply first-order radial quantities and contribute only at higher order, so
κ_t²=q V″/(2D).
Holding p constant when differentiating V is crucial (not differentiating E,L along circular-family curves). Alternatively, at circular v=(1,Ω), v′_* =−G⁻¹ G′v, where derivative treats momenta fixed and uses unnormalized u relative to the orbit's q constant, then
κ_t²=−[vᵀG″v+2(v′_*)ᵀG′v]/(2D).
Derive via derivative of radial acceleration (uᵀG′u)/(2D), whose D′ term vanishes at circular condition. These two independent formulas are checked exactly in the replay.

If block derivatives known, q>0 and κ_t² nonzero known, D=q V″/(2κ_t²); physical D>0 requires signs agree. Doubling D halves κ_t² without changing Ω,q. Positive κ_t² is linear radial restoring stability, negative means exponential radial instability rather than real oscillation. At V″=0, κ_t²=0 for any positive D, so no D recovery. Vertical metric, off-equator derivatives, pressure or other forces, and radial stability beyond linear order require further input; this is not complete metric or source reconstruction. At fixed exact point, E,L can be varied at second order for actual energy of an oscillation; leading linear coefficient uses the circular constants. No claim of observed epicyclic data or a practical clock measurement.

Compare known Kerr
κ_t²=Ω_s²(1−6M/r+s8a√M/r^(3/2)−3a²/r²).
Substituting Kerr block and exact geodesic Ω into derivative formula gives this standard coefficient; numeric independent inverse-derivative replay confirms (signed a, s). For a=0 reduces to M/r³(1−6M/r), stable outside r>6M, radial marginal at6M, radially unstable timelike circular orbits between3M and6M. Standard GR not an SHGD prediction; no fit.

## 8. Independent implementation and evidence
Dependency-free Node replay, integer/rational BigInt jets with Taylor order 3. Construct B,C,Ω and positive q0, integrate q′=−2(B+CΩ)Ω′ at coefficient level then A; separately verify radial derivative and normalization, inverse gates, clock roots, determinant, Killing first law, local velocity/lapse, radial potential via rational inverse determinant and separate geodesic acceleration derivative. 1,400 seeded native jets plus 128 flat-rate models (64 paired constant-Ω counterexamples), 1,528 total. Finite-sample construction 60 contracts, 210 exact equal-clock samples with distinct B at each node, 1,020 positivity visits (analytic bound above), six singular ratio checks. No assumption that synthetic metrics are Einstein-vacuum or pressure-supported matter. Numeric Kerr grid checks published circular frequencies and radial coefficients via independent inverse-matrix derivatives; outside horizon, restrict branches to q>1e-11 numerical admission; values near zero excluded from declaring timelike. No claim the grid is an exhaustive domain proof, tolerance is not rigorous interval error. Inverse-noise sequence compared at explicit cos extrema; analytic proof independent.

{"run":534,"firstLaw":1528,"localSpeed":1528,"criticalChecks":6,"exact":28931,"num":2790,"maxRel":4.082845173059013e-14,"maxAbs":4.082845173059013e-14,"geodesic":1528,"oneRecovery":1109,"twoClock":1371,"twoDerivative":1528,"nonTimelike":157,"degenerate":419,"epicycle":1528,"radialAmbiguity":1503,"constantModels":64,"sourceFinite":60,"finiteReads":210,"finiteDifferences":210,"finitePositivity":1020,"kerrModels":284,"kerrBranches":456,"kerrPairs":196,"kerrReject":112,"kerrStable":296,"kerrUnstable":152,"kerrHorizon":284,"schwarz":56,"noiseExamples":5}

28,931 exact rational assertions, 2,790 floating comparisons, largest absolute and normalized residual4.08e−14 in designed grid. 1,109 nonzero one-branch derivative recoveries, 419 zero-slope cases, 1,528 two-root derivative and geodesic identities, 1,371 two-clock admitted reconstructions (157 repeated/invalid second branches), 1,528 radial coefficient, local-speed and first-law tests, 1,503 nonzero radial recovery/ambiguity tests. 284 Kerr radius/mass/spin contracts, 456 admitted branches, 112 near-null or nontimelike rejected,196 both-clock reconstructions,296 stable and152 unstable with threshold (8 near-zero radial coefficient); 284 horizon identity checks,56 Schwarzschild comparisons,5 inverse instability samples. Full 2205 rows, 648881 ASCII bytes newline-terminated, two fresh full runs identical, compact agreement. Counts are synthetic verification, not observed orbit or source validation.

## 9. Handbook additions and framework distinctions
- BM-REF-150 Two circular frequencies: derivative receipt: B′=−C′(Ω₊+Ω₋)/2; A′=C′Ω₊Ω₋. stationary axisymmetric equatorial metric, known C=g_φφ, C′≠0, distinct roots of circular geodesic condition. two signed roots determine first derivatives of time–azimuth block, not constants or radial metric. Example: Schwarzschild C=r², Ω±=±√(M/r³): B′=0,A′=−2M/r². Boundary: requires common anchored coordinates, actual timelike roots if measured; no direct spin inference from one root. BM typed receiver using standard circular geodesics; Run 534.
- BM-REF-151 Two circular clock readings: pointwise block: B=−[q₊−q₋+C(Ω₊²−Ω₋²)]/[2(Ω₊−Ω₋)]; A=−q₊−2BΩ₊−CΩ₊². q=(dτ/dt)²>0, distinct angular velocities, same radius and known C. two independent clock equations force A,B pointwise, not g_rr. Example: Ω±=±ω and q+=q− gives B=0. Boundary: not photon redshift; coincident roots lose rank; unanchored t,φ alters values. BM linear receiver identifiability; Run 534.
- BM-REF-152 Single continuous orbit-clock receiver: B=−q′/(2Ω′)−CΩ; A=−q−2BΩ−CΩ². smooth known Ω,q>0,C>0 on interval with Ω′≠0; common anchored Killing coordinates. derivatives force full time–azimuth block; reverse yields circular orbit and negative determinant. Example: Ω=r/10,q=1,C=r² ⇒ B=−r³/10,A=−1+r⁴/100. Boundary: at Ω′=0 require smooth extension, on constant intervals not unique; finite/noisy derivatives not exact. BM continuous receiver/metric construction; Run 534.
- BM-REF-153 Exact orbit-clock completion fibre: ΔB·Ω′=0; ΔA=−2ΩΔB. two smooth metrics share exact Ω,q,C and satisfy radial geodesic equation on interval. unique when zero set of Ω′ has empty interior; free smooth functions on constant-Ω intervals subject to gluing. Example: Ω constant,q constant; arbitrary B(r) changes frame rate −B/C while preserving data. Boundary: existence of smooth solution is separate; q′=0 at critical point alone insufficient. BM/GURF completion-fibre synthesis; Run 534.
- BM-REF-154 Finite sample and derivative instability: δQ=ε∏_i(r−r_i); δB=−δQ′/(2Ω′). continuous common nonconstant Ω, finite q samples, q>0 on compact interval; anchored coordinates. same Ω and sampled q can yield different frame coupling at samples; sup-norm q error alone cannot bound derivative inversion. Example: Ω=r/10, q=1+εP; at node q=1 but B changes by−5εP′; q_n=1+sin(nr)/n ⇒ nonvanishing B error. Boundary: requires actual derivative error and Ω′ lower bound for stable recovery; not empirical measurement claims. BM finite/continuous receiver distinction; Run 534.
- GR-REF-030 Equatorial circular geodesic and proper clock: A′+2B′Ω+C′Ω²=0; q=−A−2BΩ−CΩ²>0. stationary axisymmetric circular metric, reflection equator, timelike test particle, G=c=1. radial geodesic force and normalization separate, no g_rr in these equations. Example: Schwarzschild gives Ω²=M/r³,q=1−3M/r. Boundary: not sufficient for radial/vertical stability, not arbitrary accelerated orbit. Standard relativistic circular geodesics; Bardeen/Press/Teukolsky 1972; Run 534.
- GR-REF-031 Circular branch energy and angular momentum: E=−(A+BΩ)/√q; L=(B+CΩ)/√q; E−ΩL=√q; E′=Ω L′. family of smooth circular timelike geodesics with anchored Killing time and azimuth. conserved quantities on individual geodesic; derivatives along family obey first-law relation. Example: q′=−2(B+CΩ)Ω′ implies L=−(√q)′/Ω′ when Ω′≠0. Boundary: not a conservation equation between distinct physical particles or arbitrary noncircular paths. Standard Killing energy/angular momentum and circular identity; Run 534.
- GR-REF-032 Zero-angular-momentum observer local velocity: ω_Z=−B/C; α²=(B²−AC)/C; v=√C(Ω−ω_Z)/α; q=α²(1−v²). C>0, AC−B²<0, fixed time/azimuth and equatorial circular worldline. coordinate angular rate differs from locally measured speed; timelike iff |v|<1. Example: q>0 even inside possible ergoregion where A>0; ZAMO Ω=ω_Z has v=0. Boundary: not material surface rotation; horizon limit of α=0 is not timelike reference observer. Standard locally nonrotating frames, Bardeen/Press/Teukolsky; Run 534.
- GR-REF-033 Radial epicyclic coefficient and radial metric recovery: V=1+pᵀG⁻¹p; κ_t²=q V″/(2D); D=q V″/(2κ_t²) if κ_t²≠0. G=[[A,B],[B,C]], D=g_rr>0; p=(-E,L) held fixed at orbit; reflection equator, linear radial perturbation. circular data leave D free; nonzero radial frequency plus block derivatives recover D. Example: D→2D halves κ_t² at same block, Ω,q; κ_t²=0 cannot recover D. Boundary: negative κ_t² means radial instability, no real oscillation; vertical/off-equator, pressure and data noise separate. Standard effective potential, Abramowicz & Kluźniak 2004; Run 534.
- GR-REF-034 Kerr equatorial coordinate frequencies: Ω_s=s√M/(r^(3/2)+s a√M); κ_t²=Ω_s²(1−6M/r+s8a√M/r^(3/2)−3a²/r²). Kerr equatorial Boyer–Lindquist r, s=±1, exterior timelike q>0; radial sign branch. known GR comparator, differentiating block reproduces exact angular and radial coefficients. Example: a=0 gives κ_t²=(M/r³)(1−6M/r). Boundary: r is not circumferential radius for a≠0; not both branches timelike at all radii, sign not stable by itself. Standard Kerr geodesics, Bardeen et al. 1972 and arXiv:1205.2838; Run 534.
- GR-REF-035 Kerr horizon angular rate versus material orbit: r₊=M+√(M²−a²); Ω_H=a/(r₊²+a²); ω_Z→Ω_H. Kerr |a|≤M, exterior limit to Killing horizon; anchored asymptotic time. lapse→0 shrinks allowed timelike circular angular-rate interval around Ω_H; horizon generator is null. Example: a=0 gives Ω_H=0, distant timelike circular orbits still have nonzero Ω. Boundary: horizon rate is not material rotation or evidence for global synchronization/drag lock. Standard Kerr horizon and locally nonrotating frames; Run 534.
Edition 2.7 adds 5 structural and 6 standard/conditional references (277 total). BM distinguishes exact continuous, finite, derivative and radial response receivers. Passport must retain common Killing time/orientation, radius measure, timelike admission, geodesic/force assumption, uncertainties and source law. GURF uses only lawful conditional responses under supplied geometry. SHGD/Steadman proposals must derive a source and independent predictions, not identify a coordinate shift or horizon angular rate with physical surface drag. No prior physical holdout opened.

## Appendix A — standalone replay
Run node replay.js or node replay.js --full.
```js
// Run 534: exact rational equatorial orbit/clock receiver and Kerr comparison.
const full=process.argv.includes("--full"),rows=[];
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");let g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),scale=(a,c)=>mul(a,Q(c)),sum=a=>a.reduce(add,Q(0)),str=a=>a.map(String).join("/"),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let exact=0,num=0,maxRel=0,maxAbs=0;
function eq(a,b){if(cmp(a,b)!==0n)throw Error(str(a)+" != "+str(b));exact++}
function ne(a,b){let d=Math.abs(a-b),r=d/Math.max(1,Math.abs(a),Math.abs(b));maxRel=Math.max(maxRel,r);maxAbs=Math.max(maxAbs,d);if(r>3e-9)throw Error("numeric "+JSON.stringify({a,b,r}));num++}
function must(x,m){if(!x)throw Error(m)}
// Taylor coefficients to order 3, e.g. j[2]=second derivative /2.
const J=(...v)=>A(4,i=>v[i]||Q(0)),ja=(a,b)=>A(4,i=>add(a[i],b[i])),jn=a=>a.map(neg),js=(a,b)=>ja(a,jn(b)),jm=(a,b)=>A(4,i=>sum(A(i+1,k=>mul(a[k],b[i-k])))),jc=(a,c)=>a.map(x=>mul(x,c)),jd=a=>J(a[1],scale(a[2],2),scale(a[3],3)),ji=(a,c)=>J(c,a[0],div(a[1],Q(2)),div(a[2],Q(3))),jinv=a=>{let b=J(div(Q(1),a[0]));for(let i=1;i<4;i++)b[i]=neg(div(sum(A(i,k=>mul(a[k+1],b[i-k-1]))),a[0]));return b},jq=(a,b)=>jm(a,jinv(b));
const jv=a=>a.map(str);
function make(B,C,W,q0){const Qp=jc(jm(ja(B,jm(C,W)),jd(W)),Q(-2)),q=ji(Qp,q0),T=jn(ja(q,ja(jc(jm(B,W),Q(2)),jm(C,jm(W,W)))));return {T,B,C,W,q}}
function Vdot(T,B,C,w){return sum([T,scale(mul(B,w),2),mul(C,mul(w,w))])}
function dot(a,b){return sum(a.map((v,i)=>mul(v,b[i])))}
function mv(M,v){return M.map(r=>dot(r,v))}
function m2(T,B,C,i){return [[T[i],B[i]],[B[i],C[i]]]}
function inv2(M){const [[a,b],[c,d]]=M,j=sub(mul(a,d),mul(b,c));return [[div(d,j),div(neg(b),j)],[div(neg(c),j),div(a,j)]]}
let geodesic=0,oneRecovery=0,twoClock=0,twoDerivative=0,nonTimelike=0,degenerate=0,epicycle=0,radialAmbiguity=0,constantModels=0,sourceFinite=0,finiteReads=0,finiteDifferences=0,finitePositivity=0,firstLaw=0,localSpeed=0,criticalChecks=0;
function audit({T,B,C,W,q},D,label){
 const w=W[0],q0=q[0],v=[Q(1),w];must(C[0][0]>0n&&q0[0]>0n&&D[0]>0n,"timelike contract");
 eq(Vdot(T[0],B[0],C[0],w),neg(q0));eq(Vdot(T[1],B[1],C[1],w),Q(0));geodesic++;
 const det=sub(mul(T[0],C[0]),mul(B[0],B[0])),cv=add(B[0],mul(C[0],w));eq(det,neg(add(mul(C[0],q0),mul(cv,cv))));must(det[0]<0n,"signature");
 eq(q[1],scale(mul(cv,W[1]),-2));
 const ee=jn(ja(T,jm(B,W))),ll=ja(B,jm(C,W));
 eq(sub(ee[0],mul(w,ll[0])),q0);
 eq(sub(mul(q0,sub(ee[1],mul(w,ll[1]))),mul(div(q[1],Q(2)),sub(ee[0],mul(w,ll[0])))),Q(0));firstLaw++;
 const alpha2=neg(div(det,C[0])),omegaZ=neg(div(B[0],C[0])),delta=sub(w,omegaZ),v2=div(mul(C[0],mul(delta,delta)),alpha2);
 eq(q0,mul(alpha2,sub(Q(1),v2)));must(cmp(v2,Q(1))<0n&&v2[0]>=0n,"local speed");localSpeed++;
 if(W[1][0]!==0n){
  let b=sub(neg(div(q[1],scale(W[1],2))),mul(C[0],w)),a=neg(add(q0,add(scale(mul(b,w),2),mul(C[0],mul(w,w)))));
  eq(b,B[0]);eq(a,T[0]);oneRecovery++;
 }else{eq(q[1],Q(0));degenerate++}
 let w2=null,q2=null;
 if(C[1][0]){
  w2=sub(neg(div(scale(B[1],2),C[1])),w);q2=neg(Vdot(T[0],B[0],C[0],w2));eq(Vdot(T[1],B[1],C[1],w2),Q(0));
  eq(B[1],neg(div(mul(C[1],add(w,w2)),Q(2))));eq(T[1],mul(C[1],mul(w,w2)));twoDerivative++;
  if(cmp(w,w2)!==0n&&q2[0]>0n){
   let b=neg(div(add(sub(q0,q2),mul(C[0],sub(mul(w,w),mul(w2,w2)))),scale(sub(w,w2),2)));
   eq(b,B[0]);eq(neg(add(q0,add(scale(mul(b,w),2),mul(C[0],mul(w,w))))),T[0]);twoClock++;
  }else nonTimelike++;
 }
 // Effective radial potential with fixed conserved ptilde=G v; actual p=ptilde/sqrt(q).
 const G=m2(T,B,C,0),Gp=m2(T,B,C,1),Gpp=m2(T,B,C,2).map(r=>r.map(x=>scale(x,2))),p=mv(G,v),inv=inv2(G);
 const determinant=js(jm(T,C),jm(B,B)),num=ja(ja(jc(C,mul(p[0],p[0])),jc(B,scale(mul(p[0],p[1]),-2))),jc(T,mul(p[1],p[1])));
 const V=ja(J(Q(1)),jc(jq(num,determinant),div(Q(1),q0)));
 eq(V[0],Q(0));eq(V[1],Q(0));
 let k=div(mul(q0,V[2]),D),vp=mv(inv,mv(Gp,v)).map(neg),k2=neg(div(add(dot(v,mv(Gpp,v)),scale(dot(vp,mv(Gp,v)),2)),scale(D,2)));
 eq(k,k2);epicycle++;
 if(V[2][0]!==0n){eq(div(mul(q0,V[2]),k),D);eq(div(mul(q0,V[2]),scale(D,2)),div(k,Q(2)));radialAmbiguity++}
 if(full)rows.push({kind:"jet",label,T:jv(T),B:jv(B),C:jv(C),W:jv(W),q:jv(q),D:str(D),w2:w2&&str(w2),q2:q2&&str(q2),det:str(det),k:str(k),V:jv(V)});
 return {k,det};
}
let seed=5342026;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8},ri=n=>rnd()%n,rv=(d=10)=>Q(ri(9)-4,d);
for(let i=0;i<1400;i++){
 const r=2+ri(5),C=J(Q(r*r),Q(2*r),Q(1)),B=J(rv(5),rv(10),rv(20),rv(30)),W=J(rv(10),i%9?rv(10):Q(0),rv(20),rv(30)),q0=Q(1+ri(5),2),D=Q(1+ri(9),3);
 audit(make(B,C,W,q0),D,"native jet "+i);
}
for(let i=0;i<64;i++){
 const r=2+ri(5),C=J(Q(r*r),Q(2*r),Q(1)),W=J(rv(10)),q0=Q(1+ri(4)),B1=J(Q(0)),B2=J(Q(1+i,10),rv(10),rv(20));
 const u=make(B1,C,W,q0),v=make(B2,C,W,q0);audit(u,Q(1),"constant base "+i);audit(v,Q(1),"constant alternative "+i);
 for(let k=0;k<4;k++)eq(u.q[k],v.q[k]);must(cmp(u.B[0],v.B[0])!==0n,"different ZAMO");constantModels++;
}
// Exact finite samples: common Ω=r/10; Q=1+ε Π(r−r_i) on [1,3].
// Use simple rational nodes and conservative epsilon so all Q>0.
for(let n=1;n<=6;n++)for(let model=0;model<10;model++){
 const nodes=A(n,i=>Q(2*(i+1)+n+1, n+1)); // between 1 and3
 // |r-node| ≤2, hence |P|≤2^n, eps=±1/(4·2^n)
 const eps=Q(model%2?1:-1,4*(2**n)),poly=x=>nodes.reduce((p,a)=>jm(p,J(sub(x,a),Q(1))),J(Q(1)));
 for(const x of nodes){
  const C=J(mul(x,x),scale(x,2),Q(1)),W=J(div(x,Q(10)),Q(1,10)),baseQ=J(Q(1)),q=ja(baseQ,jc(poly(x),eps)),B=js(jc(jd(q),Q(-5)),jm(C,W)),T=jn(ja(q,ja(jc(jm(B,W),Q(2)),jm(C,jm(W,W)))));
  eq(q[0],Q(1));finiteReads++;
  must(cmp(B[0],neg(mul(C[0],W[0])))!==0n,"simple roots at sample");finiteDifferences++;
  eq(Vdot(T[1],B[1],C[1],W[0]),Q(0));
  if(full)rows.push({kind:"finite_sample",n,model,x:str(x),nodes:nodes.map(str),eps:str(eps),B:str(B[0]),q:str(q[0]),omega:str(W[0])});
 }
 for(let j=0;j<=16;j++){let x=Q(8+j,8),q=add(Q(1),mul(eps,poly(x)[0]));must(cmp(q,Q(3,4))>=0n&&cmp(q,Q(5,4))<=0n,"finite positivity");finitePositivity++}
 sourceFinite++;
}
// Numeric Kerr independent metric jets, direct effective-potential second derivative
// via inverse derivative, compare published Ω and epicyclic expressions.
const addN=(a,b)=>a+b,dotN=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mvN=(M,v)=>M.map(a=>dotN(a,v)),invN=G=>{let [[a,b],[c,d]]=G,D=a*d-b*c;return [[d/D,-b/D],[-c/D,a/D]]};
let kerrModels=0,kerrBranches=0,kerrPairs=0,kerrReject=0,kerrStable=0,kerrUnstable=0,kerrHorizon=0,schwarz=0;
for(const M of [.5,1,2,5])for(const spin of [-.99,-.75,-.25,0,.25,.75,.99])for(const rr of [1.05,1.5,2,2.5,3,4,5,6,8,12,20,40]){
 const a=M*spin,r=M*rr,rp=M+Math.sqrt(M*M-a*a);if(r<=rp)continue;
 const T=-1+2*M/r,B=-2*M*a/r,C=r*r+a*a+2*M*a*a/r,D=r*r/(r*r-2*M*r+a*a);
 const Tp=-2*M/r**2,Bp=2*M*a/r**2,Cp=2*r-2*M*a*a/r**2,Tpp=4*M/r**3,Bpp=-4*M*a/r**3,Cpp=2+4*M*a*a/r**3;
 const G=[[T,B],[B,C]],Gp=[[Tp,Bp],[Bp,Cp]],Gpp=[[Tpp,Bpp],[Bpp,Cpp]],inv=invN(G);
 const W=[1,-1].map(s=>s*Math.sqrt(M)/(r**1.5+s*a*Math.sqrt(M))),z=W.map(w=>-T-2*B*w-C*w*w);kerrModels++;
 ne(Bp,-Cp*(W[0]+W[1])/2);ne(Tp,Cp*W[0]*W[1]);
 if(z.every(x=>x>1e-11)){const b=-(z[0]-z[1]+C*(W[0]**2-W[1]**2))/(2*(W[0]-W[1]));ne(b,B);ne(-z[0]-2*b*W[0]-C*W[0]**2,T);kerrPairs++;}
 for(let i=0;i<2;i++){
  const s=i===0?1:-1,w=W[i],v=[1,w],q=z[i];ne(Tp+2*Bp*w+Cp*w*w,0);
  if(q<=1e-11){kerrReject++;continue;}
  const wp=-s*Math.sqrt(M)*1.5*Math.sqrt(r)/(r**1.5+s*a*Math.sqrt(M))**2,qp=-(Tp+2*Bp*w+Cp*w*w)-2*(B+C*w)*wp;
  ne(-qp/(2*wp)-C*w,B);
  const vp=mvN(inv,mvN(Gp,v)).map(x=>-x);
  const k=-(dotN(v,mvN(Gpp,v))+2*dotN(vp,mvN(Gp,v)))/(2*D);
  const ref=w*w*(1-6*M/r+s*8*a*Math.sqrt(M)/r**1.5-3*a*a/r**2);
  ne(k,ref);if(k>1e-11)kerrStable++;else if(k< -1e-11)kerrUnstable++;
  if(spin===0){ne(k,M/r**3*(1-6*M/r));schwarz++}
  if(full)rows.push({kind:"Kerr",M,spin,r,w,q,wp,qp,k,ref,zamo:-B/C,D});
  kerrBranches++;
 }
 const Ch=rp*rp+a*a+2*M*a*a/rp,Bh=-2*M*a/rp;ne(-Bh/Ch,a/(rp*rp+a*a));kerrHorizon++;
}
// Numeric stability counterexample: fixed Ω=r, Q_n=1+sin(nr)/n,
// B_n=−r²Ω−cos(nr)/2, sup Q perturb→0 while B perturb amplitude1/2.
let noiseExamples=0;
for(const n of [4,10,100,1000,10000]){
 const r=2*Math.PI*Math.ceil(n/(2*Math.PI))/n,deltaQ=Math.sin(n*r)/n,deltaB=-Math.cos(n*r)/2;
 ne(deltaQ,0);ne(deltaB,-.5);noiseExamples++;
 if(full)rows.push({kind:"inverse_noise",n,r,maxQError:1/n,deltaQ,deltaB});
}
// Isolated critical point: Ω=x³, q=1+x², C=(2+x)². q'(0)=Ω'(0)=0
// but recovered B=-1/(3x)-CΩ cannot extend continuously.
for(const d of [2,4,8,16,32,64]){
 const x=Q(1,d),C=mul(add(Q(2),x),add(Q(2),x)),w=mul(x,mul(x,x)),qp=scale(x,2),wp=scale(mul(x,x),3);
 const B=sub(neg(div(qp,scale(wp,2))),mul(C,w));eq(add(B,mul(C,w)),Q(-d,3));criticalChecks++;
 if(full)rows.push({kind:"critical_point",x:str(x),B:str(B)});
}
const result={run:534,firstLaw,localSpeed,criticalChecks,exact,num,maxRel,maxAbs,geodesic,oneRecovery,twoClock,twoDerivative,nonTimelike,degenerate,epicycle,radialAmbiguity,constantModels,sourceFinite,finiteReads,finiteDifferences,finitePositivity,kerrModels,kerrBranches,kerrPairs,kerrReject,kerrStable,kerrUnstable,kerrHorizon,schwarz,noiseExamples};
console.log(JSON.stringify(full?{result,rows}:result));
```

## Appendix B — original compact output
```json
{"run":534,"firstLaw":1528,"localSpeed":1528,"criticalChecks":6,"exact":28931,"num":2790,"maxRel":4.082845173059013e-14,"maxAbs":4.082845173059013e-14,"geodesic":1528,"oneRecovery":1109,"twoClock":1371,"twoDerivative":1528,"nonTimelike":157,"degenerate":419,"epicycle":1528,"radialAmbiguity":1503,"constantModels":64,"sourceFinite":60,"finiteReads":210,"finiteDifferences":210,"finitePositivity":1020,"kerrModels":284,"kerrBranches":456,"kerrPairs":196,"kerrReject":112,"kerrStable":296,"kerrUnstable":152,"kerrHorizon":284,"schwarz":56,"noiseExamples":5}
```
