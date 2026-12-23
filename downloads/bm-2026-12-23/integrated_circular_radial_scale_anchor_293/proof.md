# Derivative-free integrated orbital scale anchor
Date: 2026-12-23 12:30 UTC. Priorities: mathematical discovery, adversarial verification and standard GR comparison.

## Why
Run 292 identified the radial inverse's missing clock/energy scale using one or two independent ideal circular-frequency measurements, but required differentiating radial-profile data. Differentiating noisy observations can amplify error. This pass derives a distinct integral receiver that uses only radial profile values at interval endpoints plus an independently supplied integrated circular-frequency profile. It does not assert an actual measurement method, and it tests numerical conditioning rather than assuming integration eliminates it.

## Contract
Use the standard static spherical metric, ideal radial and circular geodesics, known normalized surface n_s=1-s>0, dimensionless radius x and time, common radial-clock scale lambda and unknown angular-clock scale gamma from runs 280–292. The radial profiles give a=n_s Y and R; the unknown q=1/B_s>0 satisfies
n(x)=n_s/(1+a(x)*q), C(x)=1-n_s R(x)*(1+a(x)*q)^2, lambda²=n_s³*q.
Only endpoint radial profile values are needed here, not a' from numerical differentiation. Assume the underlying lapse is smooth enough for the fundamental theorem of calculus, has n'>0 on the measured annulus, and supports the declared ideal circular timelike geodesics there (0<x n'<2n). Assume all relevant endpoint a values are nonnegative, ordered from larger to smaller as radius increases; this is consistent with a nondecreasing lapse below the surface lapse. The theorem is conditional on these assumptions; existence and stability of actual orbits are not inferred from endpoint values.

The separate angular observations supply positive integrals I_(x,y)=integral_x^y t*w(t)^2 dt, where t is a dimensionless radius variable, not coordinate time, and w is the circular-geodesic angular frequency in the angular clock. This means an integral over a family of ideal circular orbits at known radii, not a single orbit moving radially. With coordinate Omega²=n'/(2x) and w=Omega/gamma (run 292), it follows that
I_(x,y)=(n(y)-n(x))/(2 gamma²).
This is the standard static geodesic identity integrated over radius. No rotating or dynamical spacetime, independent clock drift, or drag is included.

## One interval if clocks are shared
Write a=a(x), b=a(y), with a>b>=0, and let J=I_(x,y). Substitution gives
J=n_s*q*(a-b)/(2 gamma²*(1+a*q)*(1+b*q)).
When gamma=lambda, gamma²=n_s³*q, so
2 n_s² J=(a-b)/[(1+a*q)*(1+b*q)].
The right side is strictly decreasing in q>0. Thus an exact positive J in the admissible range 0<2 n_s² J<a-b identifies q uniquely by
a*b*q²+(a+b)*q+1-(a-b)/(2 n_s² J)=0.
If b=0 (e.g. the interval ends at the surface), the equation is linear. For numerical calculation with a+b>0, set t=(a-b)/(2 n_s² J)-1 and use q=2t/(a+b+sqrt((a+b)^2+4ab*t)); this avoids subtracting nearly equal square roots when the quadratic coefficient is small. Still verify q>0 and radial/metric/energy restrictions. Since only endpoint radial values are used, this avoids direct differentiation in the radial measurement channel. It does not remove the need for angular observations distributed over the interval.

With exact a,b and a certified interval for J, the same monotonic inverse yields the sharp angular-only candidate interval for q by intersecting J with its open attainable range and inverting endpoints. General positively correlated measurement errors may require a different joint bound.

## Two adjacent integrals if clocks are independent
Let x_0<x_1<x_2 and a_0>a_1>a_2>=0. Let I=I_(x0,x1), J=I_(x1,x2) with the same unknown angular multiplier gamma for both. Define
rho=[I/(a_0-a_1)]/[J/(a_1-a_2)].
The common clock and adjacent shared factors cancel:
rho=(1+a_2*q)/(1+a_0*q).
Since a_0>a_2, this function is strictly decreasing on q>0, and
q=(1-rho)/(a_0*rho-a_2), gamma²=n_s*q*(a_0-a_1)/(2 I*(1+a_0*q)*(1+a_1*q)).
Thus two adjacent interval integrals at three endpoint radial values determine both previously uncalibrated multipliers without radial derivatives. Require a_2/a_0<rho<1, and positive q and gamma²; if an observed ratio is outside this open domain it is incompatible with the asserted endpoint ordering and model. A vanishing a contrast supplies no nonzero difference signal and the receiver cannot divide by it. The end radius may be the surface, a_2=0. The surface alone remains degenerate in run 292.

More generally each interval's measured integral must agree with the reconstructed lapse difference divided by a single 2 gamma², offering a cross-interval consistency check. If gamma varies between intervals, cancellation fails. A nonadjacent pair of intervals need not have the simple common-factor cancellation, and uniqueness for arbitrary interval choices is not assumed.

For independent positive box bounds [I_lo,I_hi], [J_lo,J_hi] and exact a_i, the exact ratio range is
[(I_lo/(a_0-a_1))/(J_hi/(a_1-a_2)), (I_hi/(a_0-a_1))/(J_lo/(a_1-a_2))].
Intersect with (a_2/a_0,1); inverse endpoints give the sharp angular-integral-only q interval, with open limits zero or infinity if the intersection approaches domain boundaries. Other radial data constraints can remove those limits. An integral can itself be certified without relying on a pointwise quadrature heuristic: for each subinterval [l,h] of known nonnegative bounds w_lo²<=w²<=w_hi² holding EVERYWHERE on the subinterval, integrate x times these bounds to obtain [(h²-l²) w_lo²/2,(h²-l²) w_hi²/2], sum them over a partition. Point sampling alone does not establish these everywhere bounds.

## Reproduction, quadrature and conditioning
Use the same 90 analytic static synthetic families as run 292: two run 278 shapes, five surface compactness values .005,.02,.06,.24,1/3, three distinct-energy pairs 2/1,1.1/1,2/1.999, three radial clock multipliers .5,1,3. Compute endpoint a from the two measured z profiles, not from the true q. Supply exact-form angular integrals calculated as lapse differences and independently estimate them using composite Simpson quadrature of the simulated circular-frequency integrand. Same-clock intervals (.2,.8),(.7,1),(.7,.701); separate-clock triplets (.2,.5,.8),(.2,.6,1),(.7,.701,.702), with angular clock factors .25,1,4.

270 same-clock and 810 separate-clock inverse checks pass within disclosed numerical tolerances (relative <.001 and <.01 respectively; analytic formulas are exact). 270 metric checks pass with worst absolute error 4.71e-8. Maximum same-clock relative q error 1.394e-5; separate-clock max relative q error 0.008649 (0.865%), angular-clock squared error 0.008616. A tighter preliminary test failed for weak contrasts; the measured worst case was s=.005, near-equal radial energies 2 and 1.999, lambda=3, gamma=.25, and adjacent radii .7,.701,.702: q≈9.136361 true versus 9.057343 recovered in ordinary double precision. This demonstrates cancellation in the endpoint differences, not an exact mathematical ambiguity. The split contrast and near-coincident energies are deliberately difficult controls.

For Simpson estimates with 8,32,128 subdivisions per interval, maximum relative integral errors were 2.095e-5,8.162e-8,3.188e-10 respectively. The maximum separate-clock q error nevertheless remained near 0.865% at all three resolutions, because the endpoint radial contrast dominates the numerical calculation. Refinement alone does not repair that loss. These are observed finite approximation errors for smooth fixtures, not certified quadrature error bounds or a claim that the same resolution works for arbitrary data. All anchors remained positive in these tests.

3,240 independent relative integral boxes with widths 1e-6,1e-4,1e-3,1e-2 contain their computed nominal q in the angular-only inverse; 270 boxes allow no finite upper bound and 918 allow an infimum of zero. No combined radial-noise bound is claimed. The analytic formula gives the exact ratio inversion under its inputs, whereas finite floating checks are not a proof of uniformly good conditioning.

Example s=.24, first shape, energies 2/1, lambda=1, gamma=4, x=.2,.5,.8: a≈.1304174592,.090972,.0339351552, I≈.00136287390315, J≈.00237272315135. Exact-form receiver gives q≈2.27802886718, gamma²≈16. This is an integral implementation of standard circular-geodesic physics, with no actual measurements, new field laws, singularity-halo confirmation, or claim of general superiority. Frozen V1 unchanged.
