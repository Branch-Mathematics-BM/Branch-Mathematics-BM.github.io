# GURF J2141: candidate extra aperture and a specified hidden point

Nominal Dec 19, 2026 15:30 UTC. Synthetic design sensitivity using published J2141 aperture locations. Frozen V1 unchanged.

## Why
Six slits do not identify arbitrary inner-profile structure. Test which *single extra noiseless scalar measurement* reduces uncertainty for a concrete target, intrinsic speed at 2.83 arcsec, not for the whole profile. Use the twelve local radial hats, fixed illustrative brightness, and six existing synthetic response kernels from the prior run at the exterior centers of [SWELLS II](https://arxiv.org/html/1101.1622v2), Table 4. Do not fit published gas velocities.

## Exact design rule in the declared coefficient model
Let P project orthogonally onto the existing response null space. For the target coefficient row q, the maximum absolute hidden variation over perturbations u satisfying old responses zero and ||u||₂<=1 is ||Pq||. With an added response row a, if Pa is nonzero, the remaining squared worst-case variation is ||Pq||²−((Pq)·(Pa))²/||Pa||²; subtract the component along Pa. If Pa is zero, the new row adds no information. This is exact by projection and Cauchy–Schwarz, for this finite basis and declared Euclidean coefficient metric. It does not assume the hypothetical row is measured, achieve it at arbitrary precision, or impose the earlier monotonicity restrictions; changing metric or model class changes the ranking.

## Numerical check
Sweep 36 centers from 2.0 through 5.5 arcsec in steps of 0.1 for each of two designs: current geometry (seeing 0.60, bin 0.593, slit 1 arcsec), and hypothetical sharper/narrower (0.20, 0.20, 0.25 arcsec). The old target residual norm is 0.79995. The best additional old-geometry center on this grid is 2.0 arcsec, remaining norm 0.26798, but its added observation has only 0.00627 norm on the old null space, making the idealized gain especially sensitive to noise. The hypothetical narrow design's best grid center is 2.70 arcsec, remaining norm 0.02830, with null-space response norm 0.18386. These are modeled geometry comparisons, not telescope settings recommendations, logistics, or evidence that either observation exists.

Two aperture quadratures (160 and 320 nodes per axis with distinct aperture integration) agreed on remaining norms to within 0.00221 across all 72 rows. Directly projecting against the added row with recomputed orthonormal basis independently checked the update identity within 7e−15 for computed kernels. No likelihood, halo comparison, observational fit, or SHGD claim; ordinary linear design is the baseline.

## Program

Standalone [program](replay.js) and [raw output](result.json).

**Replay precision.** The original [V8 output](result-original-v8.json) is preserved. The primary output is a fresh Node v24.24.0 replay. The last digits of some floating-point results differ.
