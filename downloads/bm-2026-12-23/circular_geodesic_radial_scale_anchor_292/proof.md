# Circular-geodesic anchor for the missing radial-profile scale
Date: 2026-12-23 12:00 UTC. Priorities: unified foundations, adversarial optical measurement verification and standard GR comparison.

## Why
Run 291 established a common scale ambiguity for any number of ideal massive radial profiles with unknown energies and an uncalibrated clock. Seek independent information that genuinely identifies the missing scale without assuming a regular-center observation or zero surface pressure. Distinguish a genuinely independent orbital-frequency measurement from more radial channels, and identify when the new measurement itself becomes ineffective.

## Contract
Use the same static, spherical metric and normalized surface lapse n_s=1-s>0 as runs 279–291. Work in dimensionless areal radius x=r/R_surface and dimensionless coordinate time t in units R_surface/c; the radius normalization and surface compactness are known. Let n=N² and C be compactness. Ideal massive radial profiles are measured with common unknown positive multiplier lambda on coordinate time, and unknown distinct energies. From the exact radial profiles define R,Y as in run 280 and a=n_s Y, q=1/B_s. Assume these profiles are continuously differentiable where an orbital anchor is used and their derivatives are known there; not merely finite samples. Then n=n_s/(1+a*q), C=1-n_s R(1+a*q)^2, lambda²=n_s³*q and h_i=1/n_s-z_is*q. Require q>0, positive lapse, C<1 and admissible geodesic energies. No frame dragging, spin, drag, backreaction or nongeodesic rotation.

An additional channel observes a circular timelike geodesic at a known x>0, measuring dimensionless angular frequency magnitude w=|dphi/dt_meas|. The positive angular clock multiplier gamma maps dimensionless coordinate t to t_meas, so w=Omega/gamma. Require existence of a circular timelike geodesic, but do not assume it is stable. Its static radial geodesic equation for constant x is
(n'/2)*(dt/dtau)^2 - x*(dphi/dtau)^2=0,
after cancellation of the positive common radial metric factor. Thus Omega²=n'/(2x)>0, and timelike normalization requires 0<x*n'<2n. This is the ordinary radial circular-geodesic condition, not a new rotation law. For example, see the static limit of the general spherical geodesic treatment in [The evolutions of the innermost stable circular orbits in dynamical spacetimes](https://link.springer.com/article/10.1140/epjc/s10052-021-09623-6), and the explicit static metric derivative relation in [Black Hole Images as Tests of General Relativity: Effects of Spacetime Geometry](https://iopscience.iop.org/article/10.3847/1538-4357/aca58a). The expressions below are derived directly from these standard equations and the run 280 inverse.

## One orbit with shared clock
Differentiate n:
n'=-n_s*q*a'/(1+a*q)^2.
If the angular and radial channels actually share a clock multiplier (gamma=lambda), then
w²=-a'/(2*x*n_s²*(1+a*q)^2).
For a valid positive frequency a'<0. Because 1+a*q>0,
q=[sqrt(-a'/(2*x*n_s²*w²))-1]/a
whenever a!=0. Verify q>0 and all radial/metric/energy/circular-timelike conditions. This identifies the missing scale and hence all other parameters of the radial inverse. No unknown particle energy from the circular orbit is needed.

At a=0 the measured orbital frequency is fixed by a' and n_s alone and is independent of q. In particular at the matching surface a(1)=0 by construction; the same-clock frequency there cannot identify the radial clock scale even with perfect angular data. It can test the compatibility of the radial derivative. A separately stated zero surface radial pressure condition may anchor q via run 280, but that is different information and is not assumed here. At points with a'=0 a nonzero circular frequency cannot fit this contract.

## Two orbits with an independent common angular clock
If gamma is unknown and different from lambda, then one orbit gives
w_i²=-n_s*q*a_i'/(2*x_i*gamma²*(1+a_i*q)^2).
Without an independently calibrated gamma it gives only a relation, not identification of q. However, with two allowed circular observations sharing the same angular clock, let
u_i=sqrt(-a_i'/x_i)/w_i = k*(1+a_i*q),
k=sqrt(2*gamma²/(n_s*q))>0.
If a_1!=a_2 then solve the two linear equations in k and k*q:
q=(u_2-u_1)/(a_2*u_1-a_1*u_2),
k=u_1/(1+a_1*q),
gamma²=k²*n_s*q/2.
The radial clock follows from lambda²=n_s³*q. For consistent data the denominator is nonzero because it equals k*(a_2-a_1). These two orbits fix both scales even if the radial and angular clocks are uncalibrated relative to each other. If a_1=a_2 the two equations are redundant, or contradictory if the supplied u values differ. One of the two observations may be at the surface; it fixes k there but still requires the second interior contrast. More than two observations must lie on the same positive-intercept affine line u versus a, supplying a useful overdetermined compatibility check. If each observation has a separate unrestricted gamma_i, the ratio cancellation is unavailable.

Circular timelike existence checking uses x*n'<2n at every orbital anchor; merely observing a formal positive frequency is not sufficient. The formulas are not a claim of stable trajectories, experimental practicality, or direct access to interiors.

## Sharp partial uncertainty receipt for angular frequencies
Suppose a_1>a_2>=0 and their measured a,a' and radii are exact for this uncertainty subproblem, while positive angular-frequency magnitudes have independent intervals. Then rho=u_2/u_1 is positive and can be bounded exactly by interval division (u_i=sqrt(-a_i'/x_i)/w_i, monotone decreasing in w_i). Any compatible q has
rho=(1+a_2*q)/(1+a_1*q), with a_2/a_1<rho<1, hence q=(1-rho)/(a_1*rho-a_2).
This is strictly decreasing as a function of rho on that domain. Intersect the measured ratio interval with the open admissible domain. If empty, the observations cannot satisfy the two-orbit model. Otherwise its inverse image is an exact interval for q relative to the angular constraints, with correct open/closed endpoint inclusion: if the lower allowed ratio tends to a_2/a_1, there is no finite upper bound from these measurements alone; if the upper allowed ratio tends to 1, the lower infimum is zero. Each admissible ratio can be realized inside the independent positive angular-frequency boxes, and then gamma is obtained as above. Other radial metric/energy restrictions can further shrink this interval. This is a scoped uncertainty result, not a joint bound for noisy radial derivatives, radii, correlated clock errors or actual orbital instruments.

## Reproduction and conditioning
Use the analytic run 278 pressure-dependent static controls (two smooth compactness shapes, n=(1-s)^2/(1-C)), five surface compactness values .005,.02,.06,.24,1/3, three energy pairs 2/1,1.1/1,2/1.999, three radial clock multipliers .5,1,3. All 90 families have valid ideal radial and selected circular timelike trajectories within the stated kinematic contract. Compute a and a' from the two radial z profiles and their analytic derivatives, not by substituting the true q into the inverse.

All 540 shared-clock interior anchors, 540 recovered-metric checks, 90 surface invariance checks and 1,080 two-orbit separate-clock anchors agree. Angular clocks .25,1,4 and radii pairs (.2,.8),(.4,.6),(.7,1),(.7,.7001) deliberately include small contrast. Largest relative errors in the two-orbit q and angular clock squared are about 8.47e-8 and 8.44e-8, occurring with close radial energies and/or close radii in floating arithmetic. Shared-clock maximum relative scale error about 9.14e-11; worst reconstructed n/C error 7.19e-13. Two exact anchors become ill-conditioned as radial energy separation or orbital a contrast goes to zero. This is not evidence that all precision losses can be cured by additional channels.

Stress 3,240 independent angular frequency boxes of relative widths 1e-6,1e-4,1e-3 with radial data treated exact. All contain the noiseless reconstructed q under the ratio inverse; 270 produce no finite angular-only upper bound, all in the near-radius pair, and 702 allow q approaching zero. Angular-only uncertainty is considered before other radial physical restrictions. Counts are synthetic stress controls, not a measurement accuracy or deployment statement.

Example s=.24, first compactness profile, E1=2,E2=1, lambda=1, gamma=4: true q=1/.76³≈2.27802886718. Two orbits at x=.2,.8 give a_1≈.1304174592, a_2≈.0339351552, rho≈.8305524898; recovered q≈2.27802886718 and gamma²≈16. A single orbit at the surface cannot supply q by itself. No actual observations, gravity modification, singularity-halo evidence, or new general inverse theory claimed. Frozen V1 unchanged.
