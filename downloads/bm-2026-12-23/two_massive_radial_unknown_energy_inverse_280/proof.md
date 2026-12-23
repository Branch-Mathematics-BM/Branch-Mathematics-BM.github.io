# Exact two-timelike-profile inverse with unknown common clock and unknown energies
Date: 2026-12-23 06:00 UTC. Priorities: unified mathematical foundations, discovery and adversarial measurement verification.

## Why
Run 279 recovered the ideal static metric from a null profile and one massive radial profile, canceling the unknown energy and common clock scale. Is the null channel indispensable? This pass derives a distinct receiver using two massive radial trajectories with unknown but different conserved energies and identifies which independent boundary information is necessary. It remains an ideal static geometry problem, not a proposed real interior measurement.

## Contract and exact identities
Use the regular static spherical metric of runs 278–279, positive lapse N, compactness C<1, known surface compactness s and normalized surface lapse n_s=N(1)^2=1-s. Let n(x)=N(x)^2. Both measured profiles b_1(x),b_2(x) are differential coordinate-time magnitudes of radial timelike geodesics at matching known dimensionless areal radii. Each trajectory has its own constant positive specific energy E_i, E_1!=E_2 and E_i²>n throughout its measured interval. Both share one unknown constant positive clock scale lambda. These are ideal continuously resolved profiles; no turning points, drag, opacity, backreaction, angular momentum, moving geometry or unrelated clocks. Standard static geodesic equations (cf. https://doi.org/10.1007/s10714-024-03314-9 ) give b_i=lambda*sqrt(K/(1-n/E_i²)), K=1/[n*(1-C)].

Write h_i=1/E_i², z_i=b_i^(-2), A=n(1-C)/lambda², B=n²(1-C)/lambda². Then z_i=A-h_i B. The measured difference d=z_1-z_2=(h_2-h_1)B is nonzero and has constant sign. Its surface-normalized ratio is
R(x)=d(x)/d(1)=B(x)/B_s, B_s=B(1)=n_s³/lambda².
Define Y(x)=z_1(x)/R(x)-z_1(1), equivalently using channel 2. Direct substitution gives
Y(x)=B_s*(1/n(x)-1/n_s).
For any independently identified value of B_s, the inverse is
n(x)=1/(1/n_s+Y(x)/B_s),
C(x)=1-n_s*R(x)*(n_s/n(x))²,
lambda²=n_s³/B_s,
h_i=1/n_s-z_i(1)/B_s.
Hence unknown distinct energies and unknown global time calibration are not inherently fatal, but the unknown scalar B_s must be anchored. Nondegenerate profiles and positive h_i/checks of n,C remain part of the model.

### Center anchor
If profiles extend continuously to a regular center with C(0)=0, the ratio R(0) determines n(0)=n_s*sqrt(n_s*R(0)) via the positive root. Provided n(0)!=n_s,
B_s=Y(0)/(1/n(0)-1/n_s).
This supplies the missing scale, without assuming radial pressure zero or an equation of state. With regular positive-density and nonnegative-radial-pressure configurations, the radial Einstein equation generally gives an increasing lapse; these controls satisfy the nondegeneracy, but we do not assert it for arbitrary stress. If n(0)=n_s the center expression is 0/0 and does not identify B_s; in the wholly constant-lapse case the metric itself follows from R and Y=0 but the energies/clock are still not individually identified by this anchor.

### Separate surface-derivative anchor
If s>0 and boundary regularity gives zero radial pressure at the Schwarzschild matching surface, the radial field equation implies n'(1)=s. Differentiating Y at that surface from the interior gives Y'(1)=-B_s*s/n_s². Hence B_s=-n_s²*Y'(1)/s, which is another exact anchor when the continuous surface derivative is available, even when the center anchor is degenerate or observations do not reach the center. This second option adds a derivative measurement and a physical boundary condition. It is not a stability guarantee for noisy profiles, and is not applicable when those conditions or positive s are absent. No claim that surface data alone without these anchors identify B_s.

## Conditioning and checks
Both inverses can be ill-conditioned: d is a difference of two inverse squares and becomes small when energies converge or both are very large. The center formula also divides by a lapse contrast that becomes small when the central/surface lapse values approach each other. Errors in these quantities are not canceled simply because the exact expressions cancel unknown nuisance parameters.

If b_1 and b_2 lie in positive independent intervals, the difference d has exact relaxed interval [1/b1_max² -1/b2_min², 1/b1_min² -1/b2_max²] by monotonicity. If this includes zero, the two measured bounds alone cannot certify a nonzero difference; using the ratio d/d_s then lacks a certified denominator. This is a necessary conditioning check only, not a complete noisy metric inversion bound. Known energy ordering or correlated error information would alter the contract.

Test run 278's two analytic pressure profiles for five surface compactness values, three clock scales and four energy pairs (2/1, 1.1/1, 2/1.999, 20/19.99), at 33 radii. All 3,960 noiseless inversions recover the true metric using the center anchor; largest absolute compactness error about 5.1e-10 in floating arithmetic, from the near-coincident high-energy pair. For the well-separated energy pair 2/1 error stayed below 1.1e-15. The scale and individual energy estimates lose greater relative precision for close trajectories and small surface compactness; raw errors are recorded. At both center and surface assess difference sign under independent relative differential uncertainty 0.0001%, 0.01% and 0.1%: for 2/1.999 the middle band already fails to certify separation in all 60 tested center/surface boxes; for 20/19.99 even the smallest band fails in all 60. These are synthetic finite stress controls, not instrument specifications. For s=.24 and the first counterfamily, one-sided surface finite differences at steps .01,.001,.0001 approach the alternate B_s anchor; no extrapolation to arbitrary noisy differentiation.

The exact formulas follow from the stated static geodesic and boundary identities. The program uses finite floating numerical grids, not real observations or evidence for SHGD. No horizons, rotating/dragged bodies, realistic test-particle access, density-derivative stability or new gravity claim. V1 unchanged.
