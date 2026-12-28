# Run 532 — Weighted energy moments and square-integrable Euclidean-slice shift obstruction
Dec 28 2026, 10:30 UTC. Conditional Einstein-gravity identity and mathematical receiver construction. No physical measurement, proposed source validation, novelty claim, or propulsion application.

## 1. Why this derivation is needed
Run 530 proved a zero-net energy condition for a smooth compact spatial shift; it used full NEC or WEC and a unit lapse to complete a global triviality argument. The question is whether a stronger conclusion is forced by the normal density alone, without assuming unit lapse, and which measurements witness it. This chapter derives the weighted integral before any numerical replay. BM V1 §§2–6,22 (https://branch-mathematics-bm.github.io/branch-mathematics.html) pin the receiver and information obligation; ordinary GR and Euclidean calculus supply the native equations. Do not ascribe those existing equations to BM or infer SHGD from them.

Standard source: Eric Gourgoulhon, 3+1 Formalism and Bases of Numerical Relativity, https://arxiv.org/abs/gr-qc/0703035, Eq. 4.65. Comparison: Jessica Santiago, Sebastian Schuster and Matt Visser, Generic warp drives violate the null energy condition, https://arxiv.org/abs/2105.03079 v2, Eqs. 7.16–7.17 (unweighted divergence and net density). José Natário https://arxiv.org/abs/gr-qc/0110086, Theorem 1.7, has a distinct full-energy-condition argument. The weighted test, exact covariance cone and receiver derivations below are independently worked in this restricted geometry, without claiming literature novelty. Do not conflate a localized shift with physical motion or with a general gravitational field.

## 2. Native local geometry and unweighted identity
Use G=c=1, signature (−+++), Einstein equation without cosmological constant. Metric ds²=−N²dt²+δ_ij(dx^i+β^i dt)(dx^j+β^j dt), with positive lapse N; Euclidean spatial metric fixed in these coordinates. Although most prior examples were stationary, the Hamiltonian constraint below is per slice and does not use ∂tβ or ∂tN when γ=δ and ∂tγ=0. For each declared slice let β be smooth in space (C² sufficient for classical formulas used here). Normal n=(∂t−β·∇)/N, K_ij=(∂jβ_i+∂iβ_j)/(2N). Write D_ij=∂jβ_i, ω=curlβ, θ=divβ, K trace=θ/N, ρ=T(n,n), and
h=16π N²ρ=θ²−||sym D||².
This is a scaled normal energy density, not ADM mass, not an invariant energy of a matter source, and not an averaged null-geodesic condition. Sign of h is sign of ρ because lapse positive.

F=β θ−Dβ; div F=θ²−tr(D²) by expansion and cancellation of mixed derivatives. ||sym D||²=(||D||²+tr D²)/2, |ω|²=||D||²−tr D². Therefore h=divF−|ω|²/2. For smooth compact shift on R³, ∫h=−∫|ω|²/2. If h≥0 everywhere, then h=0 and ω=0 by continuity. This first result cannot alone infer β=0 from h=0.

## 3. Exact weighted identity, including boundary and curl
Let ψ be any smooth scalar test, Ω a regular spatial domain, ν outward Euclidean unit normal, and A=D−Dᵀ. Smooth integrals over bounded domains have no convergence issue. Integration of h gives ∫ψh=∮ψ F·ν−∫∇ψ·(βθ−Dβ)−(1/2)∫ψ|ω|².
For the θ term use integration by parts:
−∫ψ_i β_i ∂jβ_j = −∮(∇ψ·β)(β·ν) + ∫ψ_ij β_iβ_j + ∫∇ψ·Dβ.
Since Dᵀβ=∇|β|²/2, 2Dβ=∇|β|²+2Aβ. Integrating the gradient of |β|² yields
B_ψ=ψ F−(∇ψ·β)β+|β|²∇ψ,
∫_Ω ψh=∮_∂Ω B_ψ·ν+∫_Ω (Hessψ−Δψ I)[β,β]+2∫_Ω ∇ψ·Aβ−(1/2)∫_Ω ψ|ω|².
This formula includes all surface contributions. If β is compact and Ω includes its support, boundary terms vanish for every smooth ψ; for noncompact field they also vanish if ψ has compact support in Ω. No assumption of symmetry for general formula.

For curl-free shift A=0, ω=0, this reduces to
∫ψh=∫(Hessψ−Δψ I)[β,β]
with zero boundary. In three dimensions convex ψ has Hessψ−Δψ I negative semidefinite (its eigenvalues are minus sums of the other two Hessian eigenvalues). Affine ψ have zero volume integrand, so for compact curl-free shift ∫h=0 and all ∫x_i h=0. For ψ=|x−a|², Hessψ=2I, Δψ=6, so
∫|x−a|² h=−4∫|β|².
For ψ=(u·(x−a))², obtain −2∫(|u|²|β|²−(u·β)²). Unit u gives −2∫|β×u|².

Combined with §2, any h≥0 on all R³ and compact β forces curl0, h0, then squared-norm integral0, hence β=0. This is stronger than the Run 530 unit-lapse WEC argument: just normal density nonnegative suffices for compact shift, at ANY positive lapse and any fixed time slice of the stipulated spatial metric. Crucially this does not yet prove lapse constant or spacetime vacuum. A nonzero compact shift with curl necessarily has negative net h; a nonzero irrotational compact shift has zero net h but strictly negative quadratic moment and so h both positive and negative somewhere.

Quantitative necessary negative-part bounds: for h_-=max(0,−h), ∫h_-≥(1/2)∫|ω|² by the unweighted identity. If curl-free and support inside radius R about a, then R²∫h_-≥∫|x−a|²h_-≥4∫|β|². The latter follows by dropping the nonnegative weighted positive part in the exact signed moment. Neither bound asserts an optimal constant, practical energy budget, nor an invariant mass.

## 4. Stronger theorem on L² shifts (no global derivative decay hypothesis)
Let smooth β on all R³ satisfy ∫|β|²<∞; no global Dβ integrability assumed. N is smooth positive; h as above is locally continuous. Suppose h≥0 everywhere. Choose nonnegative smooth cutoff χ, 0≤χ≤1, equal1 on unit ball, zero outside radius2, and χ_R(x)=χ(x/R). For ψ=χ_R² the compact-test identity (§3) gives
∫χ_R² h+(1/2)∫χ_R² |ω|² = ∫(Hess(χ_R²)−Δ(χ_R²)I)[β,β]+4∫χ_R ∇χ_R·Aβ.
In 3D A is a skew matrix corresponding to curl up to sign, hence |Aβ|≤|ω||β|. Young inequality 4ab≤a²/4+16b² with a=χ_R|ω| and b=|∇χ_R||β| implies
∫χ_R² h+(1/4)∫χ_R²|ω|² ≤ C R^(−2)∫_{R≤|x|≤2R}|β|².
C depends only on chosen cutoff derivatives; Hess and Laplacian scale R^-2, supported in annulus. RHS→0 as R→∞ by L². For each fixed ball, χ_R=1 eventually, left terms nonnegative, so ∫h and ∫|ω|² on that ball zero. Continuity implies h=0, ω=0 globally. Now test ψ_R=|x|² χ_R. Its Hessian and Laplacian are uniformly bounded (on annulus r≤2R the factors r/R and r²/R² remain bounded). Pointwise they converge to 2I and6 respectively. By dominated convergence against |β|², the already-zero ∫ψ_R h equals a volume integral converging to −4∫|β|². Hence β=0.

This proves h≥0 ⇒ β=0 for smooth square-integrable shifts on all R³ without relying on asymptotic derivative control, lapse bounds, global normal flow, or full energy conditions. Sufficient example β=O(r^−p), p>3/2 is square-integrable outside a ball; smooth interior completes the hypothesis. The critical p=3/2 case is not included by decay bound alone, nor are unbounded/singular spatial domains or nonflat/evolving γ. We do not claim the converse full energy condition; β=0 implies h=0 for all N. The proof does not imply a ban on every possible noncompact shift whose derivative happens to be integrable. Cutoff argument is analytic, not inferred from finite compact samples.

## 5. Exact covariance cone and BM linear receipt dimension
For compact irrotational β define M=∫ββᵀ d³x and Q_ij=∫x_ix_j h d³x. They are symmetric 3×3 tensors. Applying §3 to monomial x_i x_j yields Q=2M−2tr(M)I; trQ=−4trM; hence M=Q/2−tr(Q)I/4. Because zero and first moments of h vanish, translation of origin does not change Q. Full spatial energy field still contains much more information than this covariance; different β, including opposite β, can have same h and Q.

M is PSD by construction. If M has a null eigenvector v≠0 then ∫(v·β)²=0, so v·β=0 identically by continuity. With D symmetric, ∂_v β=Dv=Dᵀv=∇(v·β)=0; β is constant along every line in direction v. Compact support forces β=0 on every such line. Thus any nonzero compact curl-free β yields M positive definite (not merely semidefinite). Conversely take any desired SPD matrix M_target, choose any nonconstant smooth compact radial potential φ0 whose gradient covariance is cI for c>0 by rotational invariance. Let L=M_target^{1/2} be SPD, and define φ(x)=a φ0(Lx), β=∇φ with a²=det L/c. Then changing variable z=Lx yields M=(a² c/det L)Lᵀ L=M_target. Zero realized by β=0. This is a statement about realizability of moment tensors by coordinate fields, not satisfaction of a full matter law, WEC or observed gravity. In fact every nonzero such field violates normal density somewhere by §3.

Exact Q-admission cone is Q/2−trQ I/4 ∈ {0}∪Sym^{++}_3. Each nonzero permitted Q is negative definite: uᵀQ u=−2∫(|u|²|β|²−(u·β)²)<0 for u≠0, or use eigenvalues M positive. Negative definite alone is insufficient: Q=diag(−10,−1,−1) gives M=diag(−2,5/2,5/2) invalid. Singular nonzero covariance may occur in limits or noncompact settings, but not in exact compact scope.

If receiver needs entire M, six independent scalar linear measurements of Q are necessary and sufficient. Sufficiency q(u)=uᵀQ u, readings q(e_i)=Q_ii plus q(e_i+e_j)=Q_ii+Q_jj+2Q_ij for i<j; solve off-diagonals and then M by inverse. Necessity for fixed linear readings: Sym3 is six-dimensional, any fewer give a nonzero linear kernel; allowed cone contains an open subset because SPD and the linear map invertible, so an interior allowed Q and a sufficiently small nonzero perturbation along kernel share all readings but have different M. Explicit five-read failure omitting e2+e3 mixed direction: M=2I±(E23+E32) both SPD (eigenvalues1,2,3), same five other Q readings, different last one. This is a forced rank under specified receiver, not a bit-width claim for arbitrary continuous/discontinuous encoding or restricted source symmetry.

## 6. Boundary exception and static lapse
For curl-free radial β=u(r)e_r on an annulus a≤r≤R, F=(2u²/r)e_r (trace of radial derivative minus directional derivative), hence h=2(ru²)'/r². Weighted ψ=r² surface correction terms −(∇ψ·β)β+|β|²∇ψ cancel by parallel radial directions. Thus
(1/4π)∫_shell h=2[ru²]_a^R,
(1/4π)∫_shell r²h=2[r³u²]_a^R−4∫_a^R r²u²dr.
Schwarzschild PG radial square u²=2M_BH/r (mass symbol distinct from matrix M): h=0 away from singular origin, unweighted sphere flux 16πM_BH balances annular normals; weighted boundary 16πM_BH(R²−a²) cancels the volume −16πM_BH(R²−a²). Nonzero shift is physically just a particular chart of the standard gravitational solution, with curvature outside as usual. This does not satisfy all-space smooth L² hypotheses. On an annulus or with omitted flux, applying compact identity is wrong.

Now suppose β=0 and stationary N>0 globally bounded above on R³. The zero-shift flat-slice result (Run 518) derived ρ=0, T(n,e_i)=0, 8π S=(ΔN I−Hess N)/N. Full NEC iff that matrix PSD, equivalent WEC here. For an arbitrary plane with normal unit u, Δ_plane N=ΔN−uᵀHess N u≥0. The restriction is a smooth subharmonic bounded-above function on all R². If somewhere its Laplacian is positive, total integral over sufficiently large disks centered there exceeds a positive constant, forcing circular mean derivative ≥const/r by divergence theorem, hence mean unbounded logarithmically. Contradiction; thus harmonic everywhere. Since N>0 and bounded above, harmonic Liouville makes restriction constant. All pairs of points lie on a plane, so N constant, spacetime Minkowski after time change. Without bounded lapse, N=1+|x|² gives Hess=2I, ΔN=6, matrix=4I positive, ρ=0, S positive and curvature nonzero. Thus neither nonnegative density alone nor vanishing shift implies zero curvature. This last stationary conclusion requires NEC or equivalently WEC in the zero-shift setting, distinct from the normal-density test.

## 7. Implementation and verification
Dependency-free Node replay. Exact rational BigInt polynomial integrations over cube [−1,1]^3, separable products, term-by-term monomial antiderivatives; no external inputs. Compact potentials φ=(1−x²)^q(1−y²)^q(1−z²)^q times small integer polynomial sums, q≥4, zero extension gives C² shift; compact arbitrary β uses q≥3. These fixtures have sufficient regularity for identities, not claimed C∞. Open cube fields deliberately retain boundary terms. Compute scaled Hamiltonian h independently from div² and both squared and cross derivative terms, compare with weighted identity via separately differentiated products, covariance, curl and faces. All rational equality tests exact. For radial shells, verify with independent power integrals and logarithmic special cases; these are floating-point comparisons only, not exact quadrature bounds. Algebraic cone fixtures form 625 SPD matrices L Lᵀ and test six-direction reconstruction, invalid negative-definite target and explicit five-read failure. No real-world inputs.

{"run":532,"coneChecks":625,"invalidNegative":1,"missingDirection":1,"gradients":32,"general":16,"open":24,"moments":2520,"virialChecks":608,"unweighted":48,"directional":384,"nonzeroM":30,"shells":351,"pg":27,"logCases":54,"checks":14149,"products":1036833,"radError":5.960464477539063e-8,"scope":"exact rational compact and bounded-domain polynomial integrals; radial shells numerical"}

72 polynomial fields (32 compact gradients, 16 compact general, 24 open cube); 2,520 exact weighted tests for monomials total degree≤4, 608 covariance inversion/virial tests, 48 compact unweighted, 384 directional moment tests, 30 nonzero compact-gradient SPD determinants, 625 six-receipt matrix fixtures, 1 invalid negative Q and 1 missing-direction witness; 351 radial shells incl 27 PG and 54 logarithm cases. 14,149 equality assertions total, 1,036,833 separable product integral operations, max observed radial residual 5.96e−8 with relative tolerances. Compact and --full summaries agree; two full runs byte identical, 1049 records and 558269 newline-terminated ASCII bytes. Final output corrects an instrumentation-only mismatch during development by calculating curl integrals identically for compact/full modes; no mathematical assertion was suppressed. Analytic proofs establish global conclusions; finite tests confirm the implementation, not observational predictions.

## 8. Reference additions and framework limits
- BM-REF-139 Two-stage compact shift admission: h=16πN²ρ; ∫h=−(1/2)∫|ω|²; if ω=0, ∫|x−a|²h=−4∫|β|². Euclidean spatial slices, smooth compact shift, arbitrary positive lapse; h from Einstein Hamiltonian. normal density nonnegative forces both integrals nonnegative, then β=0; no full pressure reading needed to reject a nonzero compact shift. Example: curl-free localized β≠0 has zero total h but negative second moment. Boundary: not a statement about all GR, Schwarzschild noncompact boundaries or curved slices. BM/Passport application of standard Hamiltonian and weighted divergence; Run 532.
- BM-REF-140 Quadratic moment receipt inversion: Q_ij=∫x_i x_j h; M_ij=∫β_iβ_j; Q=2M−2tr(M)I; M=Q/2−tr(Q)I/4. curl-free compact shift, 3D, Euclidean slices, h=16πN²ρ. six weighted energy moments determine entire integrated shift covariance, not pointwise shift. Example: Q=diag(−4,−4,−4) gives M=I. Boundary: unweighted physical energy ρ differs when N variable; boundaries/curl need extra terms. BM target receipt, standard tensor moment integral; Run 532.
- BM-REF-141 Exact integrated moment cone: M∈{0}∪Sym⁺⁺_3; Q/2−tr(Q)I/4∈{0}∪Sym⁺⁺_3. smooth compact curl-free β on R³; h as above; Sym⁺⁺ positive definite. nonzero compact gradient cannot have vanishing directional covariance; scaled radial potential realizes each positive definite matrix. Example: Q=diag(−10,−1,−1) is negative definite but M_11=−2, impossible. Boundary: constant or noncompact shift, singular matrices from limits, curl/boundary beyond scope; covariance realizability isn't full matter realizability. BM/Passport exact moment receiver, linear algebra + smooth compact construction; Run 532.
- BM-REF-142 Six directional quadratic receipts: q(e_i)=Q_ii; q(e_i+e_j)=Q_ii+Q_jj+2Q_ij. q(u)=∫(u·x)²h; curl-free compact geometry; fixed linear scalar receipts. six independent linear readings necessary and sufficient on the open moment cone; fewer leave kernel ambiguity. Example: M=2I±(E_23+E_32) gives same five readings without last mixed direction. Boundary: does not rule out nonlinear/discontinuous encodings or extra native symmetry. BM forced linear receiver dimension, V1 §§2–6,22; Run 532.
- GR-REF-024 General weighted flat-slice energy identity: ∫ψh=∫(Hessψ−Δψ I)[β,β]+2∫∇ψ·(D−Dᵀ)β−(1/2)∫ψ|ω|²+∮B_ψ·ν. D_ij=∂jβ_i, ω=curlβ, h=(divβ)²−||symD||², B_ψ=ψF−(∇ψ·β)β+|β|²∇ψ, F=β divβ−Dβ; smooth domain. shows necessary flux and antisymmetric derivative correction; no boundary term for compact shift or compact test. Example: ψ=1 gives Hamiltonian divergence identity of Run 530. Boundary: cannot discard flux on finite boundary or curl terms for general shift. Standard integration by parts/ADM combination, Run 532.
- GR-REF-025 Irrotational weighted moment identity: ∫ψh=∫(Hessψ−Δψ I)[β,β]. smooth compact curl-free β or compactly supported test ψ, no boundary term. weighted source moments equal velocity-gradient covariance contraction; for convex ψ nonpositive. Example: ψ=(u·x)² gives −2∫(|u|²|β|²−(u·β)²). Boundary: requires curl-free condition; sign not general for nonconvex ψ. Classical divergence and tensor integration by parts; Run 532.
- GR-REF-026 Square-integrable shift obstruction: β∈L²(R³), h≥0 ⇒ β=0. smooth local shift on full R³, flat spatial metric fixed in time, positive lapse; zero Λ Einstein. cutoff χ_R² forces curl and h to vanish, quadratic cutoff then forces ∫β²=0; no derivative decay assumption. Example: any smooth compact field, or |β|=O(r^−p), p>3/2, falls in L². Boundary: no claim for noncompact non-L² shifts, singular origin or nonflat slices. Conditional ADM-based virial proof, Run 532; no novelty claim.
- GR-REF-027 Negative weighted density lower bounds: ∫h_-≥(1/2)∫|ω|²; if curl0 and support in radius R, ∫h_-≥4∫|β|²/R². smooth compact β, h_- = max(0,−h), Euclidean volume; R>0. net and weighted spatial integrals force negative normal-density region in any nonzero compact shift. Example: curl-free β has equal h positive and negative integrals yet nonzero negative part. Boundary: not ADM mass, physical energy budget or null-line averaged energy; no universal sharp constant asserted. Standard integral bounds using Run 532 virial identity.
- GR-REF-028 Radial boundary virial: (1/4π)∫_shell r² h=2[r³u²]_a^R−4∫_a^R r²u² dr. β=u(r)e_r, smooth on annulus a>0; h=16πN²ρ; curl0. PG vacuum h0 has nonzero flux exactly balancing bulk covariance. Example: u²=2M/r: boundary16πM(R²−a²) balances −16πM(R²−a²) before 4π scaling. Boundary: cannot apply compact all-space result to excised origin or slow decay. Classical radial integration by parts; Run 532.
- GR-REF-029 Bounded lapse flat-clock rigidity: β=0, NEC ⇔ ΔN I−Hess N⪰0; N>0 globally bounded above ⇒ N constant. stationary zero shift on all R³; Einstein coupling, Euclidean spatial metric. restriction to every affine plane subharmonic and bounded, hence harmonic constant; full metric Minkowski after time normalization. Example: N=1+|x|² unbounded gives ρ=0 and positive isotropic stresses, WEC but nonflat spacetime. Boundary: not from density alone, not valid on excluded domain or without bounded lapse; Run 518 precedent. Standard plane Liouville and flat-lapse Einstein tensor; Runs 518,532.
Handbook edition 2.5: 4 structural and 6 standard/conditional entries added, 256 cumulative. Passport retains lapse, physical versus scaled density, boundary, clock/source domain, energy condition and whether full tensor recovery is required. GURF response comparisons are conditional on declared laws. No native SHGD dynamics or Steadman alternative physical proof. Derive their own coupling before testing observations; do not force a fit.

## Appendix A — executable replay
Run node replay.js or node replay.js --full.
```js
// Run 532: exact polynomial moment and boundary identities for Euclidean-slice shifts.
const full=process.argv.includes("--full"),rows=[];
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),zeros=()=>[0,0,0],gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),scale=(a,c)=>Q(a[0]*BigInt(c),a[1]),sum=x=>x.reduce(add,Q(0)),str=a=>a.map(String).join("/"),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let checks=0;function eq(a,b){if(cmp(a,b)!==0n)throw Error(str(a)+" != "+str(b));checks++}
const polyMul=(p,q)=>{let o=A(p.length+q.length-1,()=>0n);for(let i=0;i<p.length;i++)if(p[i])for(let j=0;j<q.length;j++)if(q[j])o[i+j]+=p[i]*q[j];return o};
const diff=p=>p.length<=1?[0n]:p.slice(1).map((v,i)=>v*BigInt(i+1));
const base=q=>{let p=[1n];for(let i=0;i<q;i++)p=polyMul(p,[1n,0n,-1n]);return p};
const mono=k=>[...A(k,()=>0n),1n];
const term=(p,c=1n)=>({p,c:BigInt(c)});
function D(f,j){return f.map(t=>term(t.p.map((v,i)=>i===j?diff(v):v),t.c))}
const plus=(...f)=>f.flat(),times=(f,k)=>f.map(t=>term(t.p,t.c*BigInt(k)));
const shift=(f,e)=>f.map(t=>term(t.p.map((p,i)=>polyMul(p,mono(e[i]))),t.c));
function i1(p,q,k,side){
 const x=polyMul(p,q);if(side!==undefined)return Q(x.reduce((s,v,i)=>s+v*(side===-1&&(i+k)%2?-1n:1n),0n));
 let r=Q(0);for(let i=0;i<x.length;i++)if(x[i]&&(i+k)%2===0)r=add(r,Q(2n*x[i],BigInt(i+k+1)));return r;
}
let products=0;const memo=new Map();
function cross1(p,q,k,side){const key=p.join(",")+";"+q.join(",")+";"+k+";"+side;if(!memo.has(key))memo.set(key,i1(p,q,k,side));return memo.get(key)}
function inn(f,g,e=zeros(),face=-1,side=1){let r=Q(0);for(const x of f)for(const y of g){let t=Q(x.c*y.c);for(let i=0;i<3&&t[0];i++)t=mul(t,cross1(x.p[i],y.p[i],e[i],i===face?side:undefined));r=add(r,t);products++;}return r}
const axis=i=>A(3,j=>+(i===j)),plusE=(a,b)=>a.map((v,i)=>v+b[i]),lower=(a,i)=>a.map((v,j)=>v-+(j===i));
function setup(B){const M=A(3,i=>A(3,j=>D(B[i],j))),div=plus(...A(3,i=>M[i][i]));return {B,M,div}}
function energy(s,e){
 let z=inn(s.div,s.div,e),h=Q(0);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)h=add(h,add(inn(s.M[i][j],s.M[i][j],e),inn(s.M[i][j],s.M[j][i],e)));
 return sub(z,mul(h,Q(1,2)));
}
function curl2(s,e){let r=Q(0);for(let i=0;i<3;i++)for(let j=0;j<i;j++){const f=plus(s.M[i][j],times(s.M[j][i],-1));r=add(r,inn(f,f,e))}return r}
function weighted(s,e,includeFaces){
 let bulk=Q(0),mixed=Q(0),boundary=Q(0);
 // Integral Hessian(psi)[B,B] - Laplacian(psi)|B|², for psi=x^e.
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const c=e[i]*(e[j]-+(i===j));if(c){const l=lower(lower(e,i),j);bulk=add(bulk,scale(inn(s.B[i],s.B[j],l),c));if(i===j)for(let k=0;k<3;k++)bulk=sub(bulk,scale(inn(s.B[k],s.B[k],l),c))}
  if(e[i])mixed=add(mixed,scale(inn(plus(s.M[i][j],times(s.M[j][i],-1)),s.B[j],lower(e,i)),2*e[i]));
 }
 if(includeFaces)for(let i=0;i<3;i++)for(let side of [-1,1]){
  // psi F_i - (grad psi · B)B_i + |B|²∂i psi, times outward normal.
  let f=inn(s.B[i],s.div,e,i,side);
  for(let j=0;j<3;j++){
   f=sub(f,inn(s.M[i][j],s.B[j],e,i,side));
   if(e[j])f=sub(f,scale(inn(s.B[j],s.B[i],lower(e,j),i,side),e[j]));
   if(e[i])f=add(f,scale(inn(s.B[j],s.B[j],lower(e,i),i,side),e[i]));
  }
  boundary=add(boundary,scale(f,side));
 }
 return {bulk,mixed,boundary,total:sub(add(add(bulk,mixed),boundary),mul(curl2(s,e),Q(1,2)))};
}
const exps=[];for(let i=0;i<=4;i++)for(let j=0;j<=4-i;j++)for(let k=0;k<=4-i-j;k++)exps.push([i,j,k]);
let seed=5322026;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>10},ri=n=>rnd()%n;
function fixture(q,n){const f=[];for(let k=0;k<n;k++)f.push(term(A(3,()=>polyMul(base(q),mono(ri(3)))),ri(7)-3));return f}
let gradients=0,general=0,open=0,moments=0,virialChecks=0,unweighted=0,directional=0,nonzeroM=0;
function run(B,gradient,closed,label,descriptor){
 const s=setup(B),values=[];
 for(const e of exps){
  const h=energy(s,e),w=weighted(s,e,!closed);eq(h,w.total);
  if(gradient){eq(w.mixed,Q(0));eq(curl2(s,e),Q(0));if(closed)eq(h,w.bulk)}
  if(e.every(v=>!v)&&closed){eq(h,mul(curl2(s,e),Q(-1,2)));unweighted++}
  const curl=curl2(s,e);if(full)values.push({e,h:str(h),bulk:str(w.bulk),mixed:str(w.mixed),boundary:str(w.boundary),curl2:str(curl)});moments++;
 }
 const Cov=A(3,i=>A(3,j=>inn(B[i],B[j]))),tr=sum(A(3,i=>Cov[i][i]));
 if(gradient&&closed){
  const M=A(3,i=>A(3,j=>energy(s,plusE(axis(i),axis(j))))),trM=sum(A(3,i=>M[i][i]));
  eq(trM,scale(tr,-4));virialChecks++;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   eq(M[i][j],sub(scale(Cov[i][j],2),i===j?scale(tr,2):Q(0)));
   eq(Cov[i][j],sub(mul(M[i][j],Q(1,2)),i===j?mul(trM,Q(1,4)):Q(0)));virialChecks+=2;
  }
  const det=add(sub(mul(Cov[0][0],sub(mul(Cov[1][1],Cov[2][2]),mul(Cov[1][2],Cov[2][1]))),mul(Cov[0][1],sub(mul(Cov[1][0],Cov[2][2]),mul(Cov[1][2],Cov[2][0])))),mul(Cov[0][2],sub(mul(Cov[1][0],Cov[2][1]),mul(Cov[1][1],Cov[2][0]))));
  if(tr[0]>0n){if(det[0]<=0n)throw Error("strict covariance");nonzeroM++}else eq(det,Q(0));
  for(let q=0;q<12;q++){const u=A(3,()=>ri(7)-3),u2=u.reduce((s,x)=>s+x*x,0);
   const mq=sum(A(3,i=>sum(A(3,j=>scale(M[i][j],u[i]*u[j]))))),cq=sum(A(3,i=>sum(A(3,j=>scale(Cov[i][j],u[i]*u[j])))));
   eq(mq,scale(sub(cq,scale(tr,u2)),2));if(u2&&tr[0]>0n&&mq[0]>=0n)throw Error("directional strict");directional++;
  }
 }
 if(gradient&&closed)gradients++;else if(closed)general++;else open++;
 if(full)rows.push({label,descriptor,gradient,closed,B:B.map(f=>f.map(t=>({c:String(t.c),p:t.p.map(v=>v.map(String))}))),Cov:Cov.map(r=>r.map(str)),tr:str(tr),values});
}
for(let t=0;t<32;t++){const phi=fixture(4+(t%2),1+t%3);run(A(3,i=>D(phi,i)),true,true,"compact gradient "+t,{q:4+t%2})}
for(let t=0;t<16;t++)run(A(3,()=>fixture(3+t%2,1+t%2)),false,true,"compact arbitrary "+t,{q:3+t%2});
for(let t=0;t<12;t++){const phi=fixture(0,1+t%3);run(A(3,i=>D(phi,i)),true,false,"open cube gradient "+t,{q:0})}
for(let t=0;t<12;t++)run(A(3,()=>fixture(0,1+t%3)),false,false,"open cube arbitrary "+t,{q:0});
// Radial shell, all expressions scaled by 4π. u=A r^(s/2); f=2(s+1)A² r^(s-2).
let shells=0,logCases=0,pg=0,radError=0;
function re(a,b){let d=Math.abs(a-b);radError=Math.max(radError,d);if(d>1e-10*Math.max(1,Math.abs(a),Math.abs(b)))throw Error("radial check");checks++}
for(let s=-6;s<=6;s++)for(let c of [1,2,5])for(let lo of [1,2,3])for(let hi of [4,5,8]){
 const integral=k=>k===-1?Math.log(hi/lo):(hi**(k+1)-lo**(k+1))/(k+1);
 const H0=2*(s+1)*c*integral(s),H2=2*(s+1)*c*integral(s+2),b0=2*c*(hi**(s+1)-lo**(s+1)),b2=2*c*(hi**(s+3)-lo**(s+3)),M=c*integral(s+2);
 re(H0,b0);re(H2,b2-4*M);if(s===-1){re(H0,0);re(H2,0);pg++}if(s===-1||s===-3)logCases++;shells++;
 if(full)rows.push({kind:"radial_shell",s,c,lo,hi,H0,H2,b0,b2,M});
}
// Algebraic moment cone and six directional measurement reconstruction.
let coneChecks=0,invalidNegative=0,missingDirection=0;
function form(M){const t=sum(A(3,i=>M[i][i]));return A(3,i=>A(3,j=>sub(scale(M[i][j],2),i===j?scale(t,2):Q(0))))}
function recover(P){const t=sum(A(3,i=>P[i][i]));return A(3,i=>A(3,j=>sub(mul(P[i][j],Q(1,2)),i===j?mul(t,Q(1,4)):Q(0))))}
function receipt(P){const r=A(3,i=>P[i][i]);for(let i=0;i<3;i++)for(let j=0;j<i;j++)r.push(add(add(P[i][i],P[j][j]),scale(P[i][j],2)));return r}
function readSix(r){let P=A(3,i=>A(3,j=>i===j?r[i]:Q(0))),k=3;for(let i=0;i<3;i++)for(let j=0;j<i;j++)P[i][j]=P[j][i]=mul(sub(sub(r[k++],P[i][i]),P[j][j]),Q(1,2));return P}
for(let t=0;t<625;t++){const L=A(3,i=>A(3,j=>i<j?0:i===j?1+ri(5):ri(9)-4)),M=A(3,i=>A(3,j=>Q(A(3,k=>L[i][k]*L[j][k]).reduce((a,b)=>a+b,0)))),P=form(M),r=receipt(P),V=recover(readSix(r));
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)eq(V[i][j],M[i][j]);coneChecks++;
 if(full)rows.push({kind:"moment_cone",L,M:M.map(a=>a.map(str)),P:P.map(a=>a.map(str)),receipt:r.map(str)});
}
const bad=A(3,i=>A(3,j=>Q(i===j?(i===0?-10:-1):0))),badM=recover(bad);
eq(badM[0][0],Q(-2));invalidNegative++;
const variants=[-1,1].map(s=>A(3,i=>A(3,j=>Q(i===j?2:((i===1&&j===2)||(i===2&&j===1))?s:0))));
const receipts=variants.map(M=>receipt(form(M)));
for(let i=0;i<5;i++)eq(receipts[0][i],receipts[1][i]);if(cmp(receipts[0][5],receipts[1][5])===0n)throw Error("missing direction");missingDirection++;
if(full)rows.push({kind:"moment_cone_counterexamples",bad:bad.map(a=>a.map(str)),badM:badM.map(a=>a.map(str)),variants:variants.map(M=>M.map(a=>a.map(str))),receipts:receipts.map(r=>r.map(str))});
const result={run:532,coneChecks,invalidNegative,missingDirection,gradients,general,open,moments,virialChecks,unweighted,directional,nonzeroM,shells,pg,logCases,checks,products,radError,scope:"exact rational compact and bounded-domain polynomial integrals; radial shells numerical"};
console.log(JSON.stringify(full?{result,rows}:result));
```

## Appendix B — original compact output
```json
{"run":532,"coneChecks":625,"invalidNegative":1,"missingDirection":1,"gradients":32,"general":16,"open":24,"moments":2520,"virialChecks":608,"unweighted":48,"directional":384,"nonzeroM":30,"shells":351,"pg":27,"logCases":54,"checks":14149,"products":1036833,"radError":5.960464477539063e-8,"scope":"exact rational compact and bounded-domain polynomial integrals; radial shells numerical"}
```
