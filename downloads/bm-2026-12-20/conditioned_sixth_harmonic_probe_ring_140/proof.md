# A better-conditioned thirteen-probe ring for sixth-order directional residuals

Run 140 | 2026-12-20 07:30 UTC | SHGD/GURF toy measurement design | exact interval bounds | V1 unchanged

**Why.** Thirteen probes on one latitude recover the sixth-order residual when the fourth-order tensors match. Exact recovery alone does not tell us which latitude is robust to measurement error. Compare rings at the same probe count and certify how close the new ring is to the best ring under one declared noise norm.

**Metric.** Put thirteen evenly spaced azimuths on a ring of height \(z\) on the unit sphere. Use the real degree-six spherical harmonic basis orthonormal under uniform probability measure on the sphere, and use the root-mean-square norm over the thirteen observed values. This basis and its normalizations are covered by [NIST DLMF §14.30](https://dlmf.nist.gov/14.30). The evenly spaced probes make mode columns exactly orthogonal. For order \(m=0,\ldots,6\), with \(t=z^2\), its squared singular gain is
\[
G_m(t)=13\frac{(6-m)!}{(6+m)!}(1-t)^m\left[P_6^{(m)}(\sqrt t)\right]^2.
\]
For \(m>0\) the two real modes have the same gain: the factor of two in the real harmonic normalization cancels their half-sized mean-square azimuth weights. The smallest gain squared \(g(t)=\min_m G_m(t)\) determines the inverse noise factor \(1/\sqrt{g(t)}\): the error in unit-sphere RMS after inversion is bounded by this factor times the probe RMS error, with equality for a weakest mode.

**Bounded optimization.** Each \(G_m\) is a rational polynomial in \(t\); the differing derivative parity disappears on squaring. Evaluate all seven exactly at 10,001 rational grid points in \([0,1]\). The best grid candidate is \(t=171/10000\), giving \(z\approx0.130767\) and \(g\approx0.55148528\). To bound the maximum between grid points, use interval Horner arithmetic with rational endpoints separately on each polynomial and interval. The minimum of the seven upper bounds is an upper bound on \(g\) throughout that interval. Taking the largest of the 10,000 interval upper bounds proves the globally best ring has \(g\) between 0.551485 and 0.552622 (rounded outward), without asserting the best grid point is the exact continuous maximizer.

The original ring \(z=1/2\) has weakest squared gain about 0.03514767 and worst-case inverse amplification about 5.334 in the stated norm. The candidate's amplification is about 1.347, nearly four times smaller at the same probe count. The equator is not a substitute: odd azimuthal modes vanish there. This comparison covers rings with thirteen equal-azimuth probes and a normalized isotropic output metric; it does not optimize over all three-dimensional probe geometries.

**Limits.** The computation uses no detector data and does not imply that an actual astrophysical instrument exposes a sixth-order directional response. The norm calculation assumes equal weighting of probe errors; correlated or unequal measurement errors require their own design and comparison. No new physics or V1 change.

Replay: save as `replay.js` and run `node replay.js`. No downloads. Exact comparisons precede decimal summaries.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
