# Missing scale anchor and disconnected finite optical consistency region
Date: 2026-12-23 11:30 UTC. Priorities: mathematical foundations, adversarial measurement verification and scoped GR inverse comparison.

## Why
Run 280 showed that two continuously measured massive radial profiles with unknown energies and common clock scale need one independent anchor to recover the static metric. Ask whether extra massive profiles with their own unknown energies identify that missing scale, and whether necessary simple physical inequalities can produce a disconnected region of still-allowed scales. We restrict to ideal finite sampled static spherical geometry; no black hole interior access, actual measurements or new gravity law.

## Contract and exact multi-channel receiver
Use the static spherical metric and standard radial timelike geodesic identities of run 280, with known normalized surface lapse squared n_s=1-s>0 and surface compactness s. At measured areal radii x, let n=N²>0 and compactness C<1; each massive channel has distinct unknown conserved reciprocal squared energy h_i=1/E_i²>0, with h_i*n<1 and one common unknown clock multiplier lambda>0. Let z_i=b_i^(-2)>0, where b_i is the measured magnitude of differential coordinate travel time. Then
z_i=A-h_i B,
A=n(1-C)/lambda², B=n²(1-C)/lambda².
This is ordinary static geodesic kinematics under the ideal measurement model, not a claim that such particle profiles can be obtained inside opaque matter. The surface is among sampled radii; the regular-center and surface-derivative anchors of run 280 are NOT supplied.

Pick any two distinct channels with z_1s != z_2s. Define R(x)=(z_1(x)-z_2(x))/(z_1s-z_2s). Necessarily R>0. Define Y(x)=z_1(x)/R(x)-z_1s. Every other channel must satisfy exactly z_i(x)=R(x)*(z_is+Y(x)). This is a cross-channel consistency check requiring only the measured profiles. At the surface R=1,Y=0. A pair with identical surface values cannot be used as the reference pair; identical energies in this model give identical noiseless profiles. Require the given distinct energies via distinct surface z values.

Let q=1/B_s>0; put D(x)=n_s R(x) and a(x)=n_s Y(x). Then for any candidate q,
n(x)=n_s/(1+a(x)*q),
C(x)=1-D(x)*(1+a(x)*q)^2,
lambda²=n_s³*q,
h_i=1/n_s-z_is*q.
These formulas follow from run 280. Conversely for these candidate values the forward equation gives z_i=R(z_is+Y), since B=R/q and z_i=B*(1/n-h_i). Thus once cross-channel compatibility is verified, adding any finite number of otherwise uncalibrated channels supplies more upper restrictions h_i>0 on q, but does not itself give an extra scalar equation pinning it. It can exclude some q or even the entire allowable region; it does not guarantee identification. This argument concerns finite exact data and necessary samplewise inequalities; a regular full metric could impose additional information.

## Physical filter with exact algebraic reconstruction
Require at each sampled radius x:
n>0 (equivalently 1+a*q>0), 0<=C<1 (equivalently D>0 and D*(1+a*q)^2<=1 once n>0), and h_i>0 (equivalently q<1/(n_s*z_is) for every channel). Since measured z_i>0 and reconstructed B>0, the forward relation automatically implies h_i*n<1. Thus these are strict/non-strict inequalities of degree at most two in q. In fact the metric inequality can be simplified to 0<1+a*q<=1/sqrt(D). Without further filters that feasible scale set is an interval, perhaps empty.

As a separate necessary finite-sample physical filter impose nonnegative and nondecreasing enclosed mass. For increasing sampled radii x, mass in units of R_surface/2 (geometric units G=c=1) is x*C(x), so nondecreasing mass requires for each adjacent pair x_i<x_j:
F_ij(q)=(x_j-x_i)+x_i*D_i*(1+a_i*q)^2-x_j*D_j*(1+a_j*q)^2 >=0.
This is a quadratic inequality. Monotonic enclosed mass is necessary for nonnegative density in the usual static spherical Einstein model; checking only sampled radii is not sufficient to certify a smooth metric, pressure, density profile, stability, energy conditions, equation of state, or regular center. One may also impose monotonically increasing lapse as a samplewise constraint: since q>0 and both denominators positive, a_i>=a_j is exactly n_i<=n_j. This adds no scale equation once the measured a sequence has that order.

The exact finite feasible q set under these stated sample checks is the intersection of all strict and weak degree-at-most-two inequalities. Isolate their real roots, test each endpoint for the applicable strictness and one point in every open cell, and take the exact resulting union. Rational data permit exact algebraic comparisons. No convex-hull shortcut is licensed: positivity of a quadratic can hold on separated pieces and subsequent constraints need not reconnect them. This is an exact finite algebraic method, not a bound on the derivative of noisy observations.

## Explicit disconnected scale counterexample
Choose n_s=7/10, s=3/10, and finite measurements at x=1/4,2/5,1. Specify the dimensionless D and a pairs exactly:
- x=1/4: D=48/1000, a=3.
- x=2/5: D=368/1000, a=1/2.
- x=1: D=7/10, a=0.
Choose three surface values z_1s=1/n_s, z_2s=1/n_s-1/10, z_3s=1/n_s-1/5. Generate ideal exact channel data by z_i(x)=(D/n_s)*(z_is+a/n_s); this satisfies all measured cross-channel identities. The energy and metric positivity restrictions admit exactly 0<q<1. Throughout this interval the sample lapse increases outward, C is nonnegative and strictly below 1, and the interior xC values are below the fixed surface value 3/10. The inner-to-middle mass condition, however, is the quadratic
2500*F_(1/4,2/5)(q) = 37 - 188*q + 178*q² >= 0.
Its two roots are (94±15*sqrt(10))/178. Therefore the full stated finite-sample feasibility region is precisely
(0,(94-15*sqrt(10))/178] union [(94+15*sqrt(10))/178,1).
The endpoints nearest the middle are approximately .2616058152 and .7945739601. Choosing their convex hull would permit scales near .5 that violate nondecreasing mass, even though every channel reproduces the data and the separate pointwise metric bounds pass. Each admissible q gives identical three sampled profiles but different n,C, clock and energies. This is not a construction of two global physical spacetime solutions. In particular no EOS, regular center, intervening sample-free radial monotonicity or full stress-energy constraints have been proved. The example refutes convexity of the declared finite necessary receiver only.

## Verification
Use the exact counterexample and 2,000 seeded rational three-radius fixtures with fixed n_s=.7, a descending to zero and positive D. Three reference surface channels as above. For each fixture test all q=i/200, i=1..199, by exact BigInt metric and mass inequalities, comparing to the independently formed quadratic-coefficient receiver and floating root/cell classification away from numerically near-zero polynomial values. All 398,199 rational q comparisons agree (1,194,597 metric-point and 796,398 adjacent mass checks). No tested point fell in the excluded near-zero band. 13,677 floating root/cell evaluations were performed; two fixtures including the analytic counterexample yield a disconnected allowed scale union in that numerical implementation. For all pointwise metric-compatible q, 1,096,182 synthetic three-channel forward values agree with the same supplied z profiles, maximum floating difference approximately 1.23e-13. The replay uses numerical quadratic roots, with exact rational grid checks; only the analytic construction and root-isolation prescription are exact over the continuum, not every numeric fixture's reported boundary.

The core geodesic identities and boundary assumptions are standard static GR as in run 280 (see its source and derivation). No new field equations, violation of relativity, physical observations, SHGD validation, or novel general semialgebraic theory claimed. Frozen V1 unchanged.
