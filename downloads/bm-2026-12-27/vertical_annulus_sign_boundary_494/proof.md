# Run 494 — Exact vertical-geometry sign boundaries for axisymmetric Newtonian source rings
Date: 2026-12-27 16:00 UTC. Priorities 01, 04, 05, 06, 08. Independent source documentation and conditional Newtonian mathematical result; no held-out rotation data.

## Why
Runs 485 and 489 established that spherical enclosed mass and thin annular mass intervals need not identify the in-plane Newtonian force, even when the respective mass profiles are known exactly. The thin annulus result itself has a hidden geometric assumption: actual galaxies have finite thickness. Determine whether an exterior annulus is guaranteed to pull outward in the evaluation plane when its projected mass is known but vertical structure is not. Derive exact sign boundaries and reproduce them independently in two geometrically distinct experiments. Keep the observational gate closed unless independent source inputs and a native prediction are genuinely fixed.

## Independent optical and H I source metadata
The official DESI Legacy Imaging Surveys DR10 documentation https://www.legacysurvey.org/dr10/catalogs/ identifies source-level fitted morphology, half-light radius shape_r, ellipticity components shape_e1/e2 and their individual inverse variances, Sersic index, multiband fluxes and aperture fluxes. These are optical photometry/morphology fields, not rotation-curve fits. https://www.legacysurvey.org/dr10/description/ explains that the Tractor fits individual exposures and selects from competing morphology models. The image products documentation https://www.legacysurvey.org/dr10/files/ identifies calibrated image stacks, model images and inverse-variance arrays; optical image fluxes are calibrated in the AB system, WISE images use Vega, and coadds are resampled. Coadd inverse variance alone is not a full covariance of the resampled data. The official WALLABY DR2 https://wallaby-survey.org/data/data-pilot-survey-dr2/ lists separate integrated intensity (moment 0), velocity (moment 1), dispersion (moment 2), channel-count and other image products, standard 30 arcsec and selected higher-resolution 12 arcsec products. Source-product selection and masks are not independent of source detection. These are primary survey format descriptions; no individual source photometric, spectral or velocity arrays were opened in this run.

A prospective strictly separated source pipeline could start from the frozen identity roster, make an optical-only source match using coordinates and imaging morphology/quality flags, fit radial light with PSF and masking, and use a separately declared distance, photometric mass-to-light prescription, axis ratio-to-inclination assumptions and H I intensity conversion including beam and mask uncertainty. Retrieve only optical source files and H I moment 0 and its channel count/uncertainty metadata, not moment 1/2, target cubes, or fitted kinematic disk geometry. A projected surface-density map is not a three-dimensional density or a vector force. Deprojection depends on inclination, intrinsic thickness and vertical mass distribution; stellar population gradients, gas corrections, distance covariance and non-axisymmetry matter. None of these nuisance rules or independent per-source force profiles have yet been frozen and validated. The 229 provisional WALLABY identities after prior exclusions are not a verified holdout; no target fields were queried, no new named target snippets surfaced, no physical prediction scored. Separate the native SHGD spherical candidate from its non-spherical extension and from the AeST comparison. Independent H/writer, formation and compact-to-galactic closure remain open. The theorem below provides a concrete reason that projected maps alone are insufficient, not a replacement observational model.

## Geometry and sign conventions
Take a uniform circular ring of mass m>0 and cylindrical radius A>0 at elevation z above the evaluation plane (or a symmetric pair at ±z with total mass m, giving the same radial force). Evaluate at radius r>0 in that plane; positive g denotes inward acceleration. G is Newton's constant. Scale x=r/A, w=z²/A² and C=cos φ under uniform angle φ. Then
  A² g/(Gm) = E[(x−C)(1+x²+w−2xC)^(-3/2)].
For x<1, denominators are positive for all w≥0. For x>1, numerator is strictly positive, so every elevated interior ring remains inward; amplitude can decrease to arbitrarily small as z grows. At x=1,w>0 the numerator is nonnegative and positive on a set of positive measure. The singular coplanar case x=1,w=0 is excluded. The calculation concerns a radial force, not circular speed if other force components or nonstationary dynamics are present.

At the center r→0, Taylor expansion of the force integrand gives
  lim_(r→0) g/r = Gm(2z²−A²)/(2(A²+z²)^(5/2)).
One may differentiate under the integral since the source is separated from the center. The thin ring contributes outward central force; sufficiently elevated rings contribute inward force. The exact infinitesimal sign flips at z²=A²/2. For a finite radius, the critical height is different.

## Unique exact sign threshold for a fixed projected annulus
Fix 0<x<1 and define a positive weighted mean
  M_x(w)=E[C D^(-3/2)] / E[D^(-3/2)], D=1+x²+w−2xC.
Force sign is the sign of x−M_x(w). Differentiation under the integral gives
  M_x'(w)=−(3/2) Cov_w(C,1/D)<0,
where Cov_w is covariance in the normalized measure proportional to D^(-3/2). Strict positivity of the covariance follows by taking two independent draws C,C' and using 2 Cov(C,f(C))=E[(C−C')(f(C)−f(C'))]>0 for strictly increasing f(C)=1/D and the nondegenerate angle law. As w→∞ the normalized weighting tends to uniform, so M_x(w)→0. At w=0 the exact thin exterior-ring expansion in Run 485 gives strictly negative inward force, i.e. M_x(0)>x. Therefore there is a unique w_*(x)>0 such that g is zero, negative below it, positive above it. The *sign* is monotone through this threshold; we do not assert that the force magnitude itself is monotone in height.

There is a convenient positive-series characterization and exact bracket. Define y=2x/(1+x²+w)∈(0,1), u=y². The absolutely convergent expansion of (1−y C)^(-3/2) and standard even cosine moments give
  F(x,w)=sum_(j≥0) A_j u^j [x−y (4j+3)/(4j+4)],
  A_0=1, A_(j+1)/A_j=(4j+3)(4j+5)/[16(j+1)²].
The actual normalized force equals F/(1+x²+w)^(3/2); hence the sign is exact. The weighted mean M_x(w)/y is a strictly positive weighted average of (4j+3)/(4j+4), strictly between 3/4 and 1. At the root x/y=(1+x²+w_*)/2. Thus
  max(0,1/2−x²) < w_*(x) < 1−x².
The strict lower holds even when 1/2−x²≤0 by the preceding existence proof. In particular as x approaches 1 the necessary elevation tends to zero; no fixed positive vertical thickness can guarantee uniform thin exterior-ring outward sign down to arbitrarily small radial separation. Near x=0 the expansion of that mean is 3/4+(15/128)u+O(u²); implicit substitution into w_*=2M_x/y−1−x² gives w_*(x)=1/2−(7/12)x²+O(x⁴). The expansion is local and not used to extrapolate a sign over the full domain.

For a symmetric vertical mass profile at the same projected ring radius, the force is a nonnegative mass-weighted average of ring forces. If all its w lie strictly below w_*(x), the total is outward; if all lie strictly above, it is inward. Mixed support needs actual weights, not a sign assigned from a mean thickness alone. The face-on projected mass map of a thin coplanar ring and two equally weighted elevated rings at ±z is exactly identical. Choosing w=1−x² gives strictly inward force for the elevated pair, whereas w=0 gives strictly outward force. This is an explicit opposite-force counterexample using the same face-on projected density and total mass, even with reflection symmetry. Smooth approximations preserve a strict sign when support varies in small separated neighborhoods. No claim is made that these deliberately simple mass configurations are actual stable galactic equilibria or realistic measured thicknesses.

## Same spherical radius, independent angular allocation sign threshold
A second geometry keeps the *spherical* source radius s=sqrt(A²+z²) fixed, not the projected annulus. Let t=r/s in (0,1), q=z²/s²∈[0,1], so A=s sqrt(1−q). A ring at q=0 is coplanar, at q=1 is the polar point or symmetric polar pair. Both share the same spherical radial mass profile, as do all intermediate allocations. Put v=4t²(1−q)/(1+t²)²∈[0,1). Expand the ring potential
  Φ=−Gm/s * (1+t²)^(-1/2) sum_(j≥0) B_j v^j,
  B_0=1, B_(j+1)/B_j=(4j+1)(4j+3)/[16(j+1)²].
By differentiation in t with q fixed (the source geometry is held fixed),
  s²g/(Gm)= [1/(t(1+t²)^(3/2))] sum_(j≥0) B_j v^j [(2j+1)t²−2j].
The coefficient factor is t²−2j(1−t²), a strictly decreasing affine function of j, positive at j=0 and ultimately negative. Let J be the largest j with nonnegative coefficient. Dividing the series by v^J on v>0 makes each positive term with index below J nonincreasing, the index J term constant, and every negative term above J strictly decreasing. Thus the quotient is strictly decreasing wherever the series converges. At q=1 (v=0) the force is inward; at q=0 (the largest v) the separated thin exterior ring is outward. Since v strictly decreases with q, this proves a unique q_*(t)∈(0,1) with outward force below and inward above. For t²≤2/3 all nonconstant coefficients are nonpositive, so even the unscaled sign polynomial is strictly decreasing in v; for larger t the quotient proof, not a global component monotonicity assumption, establishes uniqueness. Also q_*(t)<1−t² follows because if sqrt(1−q)≤t the force numerator t−sqrt(1−q)C is nonnegative pointwise and strictly positive on a set of positive measure. Hence q_*→0 as t approaches 1. A spherical shell at the same radius has exactly zero interior acceleration. Identical spherical enclosure is therefore compatible with negative, zero, and positive radial accelerations.

For small t the Legendre expansion of the spherical ring potential uses even coefficients P_(2j)(0)P_(2j)(sqrt(q)); the leading normalized force divided by t is P_2(sqrt(q)) and the t² term is −4P_4(0)P_4(sqrt(q)). At q=1/3 the latter is 7/12. The nonzero q derivative of P_2 is 3/2, so the implicit root is q_*(t)=1/3−(7/18)t²+O(t⁴). This is consistent with the fixed-projected-radius central expansion but the two thresholds refer to different families of source geometries. Standard Newtonian integration and binomial expansions suffice; no new gravity or general mass-profile inversion is claimed.

## Rigorous finite sign replay
All sign tests for fixed projected radius use rational x and w, exact y and u, and exact recurrence coefficients. With scale D=10²⁶, every recurrence term A_j u^j has an integer lower floor and upper ceiling. Multiplication by its signed rational bracket factor reverses interval endpoints when negative; sums are exact integer intervals. The ratio A_(j+1)/A_j<1, so the omitted terms from the next term onward are bounded in absolute scaled units by 2 times the upper next term divided by 1−u, since |x−y(4j+3)/(4j+4)|≤x+y<2. Accept a sign only when the entire outward interval excludes zero. For the spherical series B_(j+1)/B_j<1 as well; the absolute coefficient factor at index j is at most 2j+1, and summing this affine geometric tail gives the bound starting at the first omitted index k:
  upperTerm_k * [(2k+1)/(1−v)+2v/(1−v)^2].
Tail bounds rounded up. The program preserves the exact integer lower/upper certificate and term count for each sign call. Exact bisection of the unique root on the 10^(-8) w or q grid produces outward brackets, using the proven analytic endpoint signs. No floating-point sign result enters the exact bisection.

Selected fixed projected radii, exact critical w=z²/A² brackets:
| x=r/A | w lower | w upper |
|---:|---:|---:|
| 0.001 | 0.49999941 | 0.49999942 |
| 0.100 | 0.49417131 | 0.49417132 |
| 0.500 | 0.35732252 | 0.35732253 |
| 0.800 | 0.15137504 | 0.15137505 |
| 0.900 | 0.07169171 | 0.07169172 |
| 0.990 | 0.00528799 | 0.00528800 |
For x=.99 the critical elevation is about 0.07272 times the projected ring radius. No physical thickness inferred.

Selected fixed spherical radii, exact critical q=z²/s² brackets:
| t=r/s | q lower | q upper |
|---:|---:|---:|
| 0.01 | 0.33329444 | 0.33329445 |
| 0.50 | 0.23896179 | 0.23896180 |
| 0.90 | 0.05044799 | 0.05044800 |
| 0.99 | 0.00407584 | 0.00407585 |

## Verification and disposition
34 projected-radius roots, 900 rigorous rational sign calls, 123,982 term steps (max 3,618 terms per certificate), 844 bisection steps and 56 analytic endpoint checks. All 34 same-projection opposite-force fixtures reproduced independently by direct angular quadrature. 418 projected-force/mean/central quadratures, including ten central limits, seven local expansion comparisons and monotone weighted mean samples. Additional 77 fixed-spherical-radius angular fixtures, 14 exact spherical roots (373 sign calls, 97,550 term steps), 28 direct quadratures of spherical root endpoints; total 8,568,832 angular quadrature nodes. Every final sign bracket checked with direct midpoint angle integration at 16,384 nodes; it is an independent floating-point sanity check, not a rigorous quadrature bound. Full 1,408 records, 288,898 ASCII bytes including newline, repeated exactly; all underlying inputs are generated rational fixtures, not galaxy observations. For an AI-first source-force receiver retain the geometry type, independent vertical support/weights and radial evaluation separation; reject conversion of projection or enclosed mass to a unique force in their absence. A non-spherical solution of the candidate SHGD field equation and independent observational inputs remain necessary. No target velocities opened, no model scored, no new physical validation.

## Replay
Run node replay.js or node replay.js --full.
