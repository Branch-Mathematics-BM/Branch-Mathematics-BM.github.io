# Run 499 — Four-link heat-bath gap via proper-subset Gram comparison
Date: 2026-12-27 18:30 UTC. Priorities 01, 03, 04, 05, 06. Actual regulated finite SU(2) square plus separate finite abelian comparison. No continuum or physical gravity claim.

## Why
Run 496 obtained the exact conditional two-link heat-bath gap 1-rho and a four-link lower bound 1-3rho, with an all-coupling upper bound 2-sqrt(1+3rho^2). The lower estimate loses positivity while the actual finite-chain gap remains positive. Investigate whether the exact three-link independent marginals give stronger information than isolated pair inequalities, and compare with a genuinely solvable full-chain model rather than restricting to class functions.

## Setting and earlier results
Use the four unit SU(2) links g_1,...,g_4, U=g_1 g_2 g_3 g_4, and H=-sum Delta_i-beta cos(theta). Its positive class ground function f solves -4 Delta f-beta cos(theta) f=E(beta) f. The probability measure mu has density w(U)=f(U)^2/normalization relative to product normalized Haar nu. The density is smooth and strictly positive. Work with beta>=0; a central sign flip covers negative beta. Each three-link marginal is exactly product Haar by integrating the missing link. P_i is conditional expectation given the other three coordinates, and L=sum_i(I-P_i)=4I-sum_i P_i is the rate-one-per-link nonnegative heat-bath generator. Constants form its kernel. Work on the mean-zero subspace of L2(mu).

For each fixed pair of remaining links, conditional two-link marginals are Haar and the maximal correlation of centered separate-variable functions is rho=sup_{n>=1}|b_n|, with b_n the normalized central character coefficient of w. Run 496 analytically proved rho=b_1=-E'(beta) strictly increases from zero to one. Its prior full-square bounds were
  max{1-3rho,[f(pi)/f(0)]^2} <= lambda_full <= 2-sqrt(1+3rho^2).
The density bound is positive at every finite beta. The upper bound is from an explicit fundamental single-link/complementary-triple invariant block, not a known exact SU(2) gap. These results and their primary harmonic-analysis/maximal-correlation context are in the previous replay. For classical collapsed Gibbs comparison see Liu, https://www2.stat.duke.edu/~scs/Courses/Stat376/Papers/ConvergeRates/GibbsSampling/LiuCollapsing1994.pdf . The subset decomposition used next is the elementary tensor decomposition of product L2 (constants plus mean-zero on each factor); it need not be unique under the full dependent four-link measure.

## Proper-subset Gram comparison
For every nonempty proper subset S of {1,2,3,4} let H_S be the Hilbert space of functions depending only on those links, separately centered under Haar in each coordinate of S. Its norm in L2(mu) equals its ordinary product Haar norm because each proper subset has independent product marginal. Within any fixed triple, tensor-decompose the Haar L2 space into constants and all H_S with S contained in that triple, obtaining an orthogonal direct sum. Therefore, on the mean-zero subspace,
  P_i=sum_(S: i not in S, S nonempty) J_S J_S*,
where J_S is the isometric inclusion of H_S into L2(mu). In particular sum_i P_i = T T*, where T maps the external Hilbert direct sum of 14 spaces to the dependent L2 space and
  T((F_S))=sum_S sqrt(d_S) J_S F_S, d_S=4-|S|.
We do not assume all 14 spaces are mutually orthogonal under mu.

The diagonal of T*T is d_S I. For S!=T with union not all four links, the product marginal on the union and separate centering give <J_S F,J_T G>=0 (integrate a coordinate in the symmetric difference). For S union T equal to all four, both S\T and T\S are nonempty because the subsets are proper. Choose i in S\T and j in T\S; condition on the other two links. F depends on i and the fixed links but not on j, and G depends on j and the fixed links but not on i. Both are centered under their single conditional Haar marginals because of their original separate centering. The conditional maximal correlation bound gives absolute conditional inner product <=rho times the product of their conditional L2 norms. Integrate over the fixed rest and use Cauchy-Schwarz to obtain
  |<J_S F,J_T G>| <= rho ||F|| ||G||.
This works even for interleaved subsets on the noncommutative group: only a fixed-rest two-link correlation is invoked, not a false commutation of group factors. Conditional identities hold almost everywhere by product integration; equivalence of measures permits the usual Hilbert-space extension.

Consequently the norm of T*T is bounded by the Perron root of the scalar symmetric nonnegative 14x14 comparison matrix C:
  C_SS=d_S,
  C_ST=rho sqrt(d_S d_T) if S!=T and S union T={1,2,3,4},
  C_ST=0 otherwise.
Indeed its quadratic form evaluated on the vector (||F_S||) bounds ||T F||^2. C is invariant under permutations of the four link labels, so a nonnegative maximizing eigenvector can be averaged over permutations to give a nonzero invariant maximizing eigenvector. Equivalently the largest eigenvalue is the top eigenvalue of the symmetric restriction to vectors constant by subset size, using normalized layer indicators (4 singleton,6 pair,4 triple subsets). For size 1 the only off-size partner is its complementary triple. For size 2 there is one complementary pair and two triples whose union with it is all four; each triple has three such pairs. For size 3 there are three other triples. Thus the reduced matrix is
  B(r)=[[3,0,sqrt(3)r],
        [0,2+2r,sqrt(12)r],
        [sqrt(3)r,sqrt(12)r,1+3r]].
Since ||TT*||=||T*T||, the new rigorous finite-square lower bound is
  lambda_full >= max{[f(pi)/f(0)]^2,1-3rho,4-lambda_max(B(rho))}.
It depends on exact product margins and does not transfer to a general lattice without proving analogous subset properties.

## Sharp certificate threshold and weak-coupling order
For r=rho in [0,1), positivity of 4I-B is equivalent to positive definiteness. The first diagonal is 1 and the second 2-2r>0. The last Schur complement is
  3-3r-3r^2-12r^2/(2-2r).
Multiplying by the positive 1-r yields 3(1+r)(r^2-3r+1). Therefore the new subset certificate is positive exactly when
  r < r_*=(3-sqrt(5))/2 = 0.381966...
rather than r<1/3 in the earlier pair certificate. At equality only this lower bound becomes zero. Strict monotonicity of the actual rho(beta) gives a single coupling threshold. The exact rational character-tail checks below enclose it at beta in (11.33280560,11.33280561), compared with the earlier pair certificate threshold between 9 and 10. The full heat-bath gap does not close there.

For 0<r<r_* the new subset certificate strictly beats 1-3r. Test positive definiteness of (3+3r)I-B: first two diagonal entries 3r and 1+r are positive; last Schur complement is 2-r-12r^2/(1+r)=(2+r-13r^2)/(1+r). The numerator is positive throughout [0,r_*] (its positive root is (1+sqrt(105))/26 greater than r_*). Hence lambda_max(B)<3+3r. Improvement over the density lower bound is a separate comparison, not automatic.

The largest eigenvalue of B is simple near r=0, and can be written 3+delta. The Schur equation is
  delta=3r^2/[2+delta-3r-12r^2/(1+delta-2r)].
This gives delta=(3/2)r^2+(9/4)r^3+O(r^4) by substitution near zero. The explicit upper bound from Run 496 has expansion 2-sqrt(1+3r^2)=1-(3/2)r^2+O(r^4). The two bounds therefore establish the actual weak-correlation asymptotic
  lambda_full=1-(3/2)rho^2+O(rho^3) as rho tends to zero,
with no assumption that the two-function invariant block gives the exact SU(2) gap. This quadratic order is a substantive sharpened result: the earlier 1-3rho estimate could not establish it.

## Exact independent comparison: finite abelian four-link chain
Take any finite abelian group with uniform Haar, density w(g_1+...+g_4)>0 depending on the total, and let r=max of the absolute nontrivial Fourier coefficients. The same rate-one P_i are used. Product characters indexed by k=(k_1,k_2,k_3,k_4) have inner product zero unless the labels differ by a common shift t in the dual group; when they do, it is the Fourier coefficient b_t (up to conjugation convention). This follows directly by using four independent Haar sums with w expanded in characters. Partition the indices into common-shift orbits. The orbit of all equal indices contains the constant character and other characters with no zero labels; on it sum P_i has only the constant eigenvalue 4 and zeros.

In every other orbit there are at most four indices having a zero coordinate, one for each distinct label of the orbit. Let d_j be the number of zeros for such an index. These numbers partition 4 and each is at most 3. For a fixed i the characters with k_i=0 are orthonormal (three-link Haar marginal), and form the range of P_i. Hence the nonzero spectrum of sum P_i in an orbit is that of the weighted Gram matrix
  G_jj=d_j, G_jl=sqrt(d_j d_l)*b_(label difference).
A scalar comparison bounds this by the Perron root of
  (1-r)diag(d_j)+r sqrt(d)sqrt(d)^T.
For 0<r<1 its greatest root is characterized by
  r sum_j d_j/(lambda-(1-r)d_j)=1
above the top diagonal of the first term, by the rank-one update identity. For a fixed lambda above 3(1-r), the summand x/(lambda-(1-r)x) is increasing and convex on [0,3]. The ordered partition (3,1,0,0) majorizes every permissible partition; the sum is maximized there (or compare the four possible partitions individually). At its greatest eigenvalue lambda_*=2+sqrt(1+3r^2), the sum times r is exactly one; all other partition roots are no larger. For r=0 the largest possible d_j is 3 and the same formula holds. For positive w, r<1. Since all-equal orbit has no additional positive mean-zero eigenvalue, lambda_max(sum P_i off constants)<=lambda_*.

Conversely choose a nontrivial character attaining |b_t|=r, and orbit of (t,0,0,0). Its (3,1) Gram matrix has diagonal 3,1 and offdiagonal magnitude sqrt(3)r, attaining lambda_*. Thus the exact full finite abelian gap is
  lambda_full=2-sqrt(1+3r^2).
This is a complete all-mode result for that comparison model, including signed or complex Fourier coefficients. It is not transferred to SU(2), where nonabelian matrix coefficients and shared representation couplings are different. The fact that the generic subset estimate is not always tight motivates keeping the better abelian baseline.

## Implementation and independent checks
Reused the exact ground energy Schur complement bisection and outward-rounded coefficient ratio recursion from Run 496, diagonal 4n(n+2), offdiagonal -beta/2. With scaled a0=1, nonnegative character coefficients, cutoff M=22 and tail ratio r_tail, the fundamental coefficient is the ratio of 2 sum_(j>=0) a_j a_(j+1) to 2 sum_j a_j^2. The geometric omitted-tail bounds from Run 496 enclose it without a finite eigenmode approximation; the analytic dominance there controls all other harmonics. The same bounded alternating central sums give the strictly positive density comparison. The replay includes exact original coefficient intervals, energy brackets, tail bounds and raw evaluations at each sampled beta and each threshold bisection step.

For B, positive definiteness of xI-B is decided with exact rational leading minors, using squared offdiagonal values 3r^2 and 12r^2. Bisection yields the top eigenvalue on a 10^-12 rational grid. An independent 14x14 exact rational LDL test of xI-C uses positive diagonal congruence by sqrt(d) to avoid irrational square roots: diagonal d_S(x-d_S), offdiagonal -r d_S d_T for full unions. Its outcomes match the 3x3 bracket at both ends for both rho interval endpoints and on 90 extra scalar cases. In the positive threshold range independent rational PD checks certify strict improvement over the old pair lower estimate. 28 rational beta threshold decisions use the sign of r^2-3r+1 at both exact enclosure endpoints.

The finite abelian tests specify symmetric rational Fourier coefficient tables (constant one, various positive and signed coefficients), verify strictly positive density by finite trigonometric evaluation, and construct every common-shift block directly for cyclic groups of order 2 through 8. Exact rational LDL with the same congruence checks that each block lies strictly below a rational enclosure of the radical upper root. Check all four integer partitions separately at 99 values of r. Numerical symmetric Jacobi eigensolution of every orbit independently recovers the predicted top. Direct coordinate conditional matrices for group sizes 2 through 5 confirm the first two trace powers and verify the explicit maximizing eigenfunction by its full matrix residual (maximum 4.45e-15). A first attempt used 400 power iterations and demanded convergence to within 2e-6; this failed for near-degenerate blocks. We retain the power iteration as a Rayleigh quotient lower estimate (largest deficit about 0.00394) instead of falsely claiming convergence, and replace that convergence test with the direct invariant eigenfunction residual. All rigorous PSD and exact algebra checks are independent of numerical power convergence. The cyclic fixtures are not a numerical discretization of SU(2).

## Results
20 sampled actual couplings from 0 to 100 plus 28 threshold points; 8,352 exact ground inertia counts; 256 independent 14x14 comparisons, 57 positive-definiteness checks, 396 partition checks. The new subset certificate is positive at 14 sampled couplings (including beta=0), strictly improves 1-3rho at 15 samples and improves the combined old lower bound at 13. At beta=3 the interval improves from [0.6320853565,0.9776886996] to [0.968534963558,0.9776886996]; the upper endpoints shown are numerical renderings of the rigorous radical with the lower rho endpoint. At beta=10 lower improves from 0.0405581872 to 0.182266134955. At beta=11 it improves from 0.0301575849 to 0.044102174499. At beta=11.5 the subset bound fails, while the density certificate stays positive. At beta=100 the original density lower remains the best of these lower bounds. Neither failed positive certificate implies gap closure. Four small-rho numerical evaluations are consistent with the proved quadratic order. Exact abelian comparator: 35 finite contracts,6,440 nonconstant orbit blocks/6,440 exact PSD checks,40 direct trace comparisons,8,000 direct numerical iteration steps; the analytical exact full gap agrees on every sampled cyclic model. All verified checks pass. Full 60 records,612,337 ASCII bytes excluding final newline; two full replays byte-identical.

## Scope
This sharpens the actual original-link fixed-square heat-bath lower bound and fixes its leading weak-correlation order; the exact full SU(2) spectrum remains open. The finite abelian result is exact within its separately stated model. These are established tensor decomposition, conditional maximal correlation, Gram comparisons and rank-one algebra applied to a regulated problem, not a novelty or general BM speed claim. The true ground-state diffusion gap is a different operator; the conditional diffusion bound can multiply the positive heat-bath lower bound as in Run 496, but the heat-bath gap tending to zero or its lower certificate failing does not establish a physical mass gap closure. No claim about arbitrary lattice volume, spacing, continuum, SHGD gravity, or empirical data.
