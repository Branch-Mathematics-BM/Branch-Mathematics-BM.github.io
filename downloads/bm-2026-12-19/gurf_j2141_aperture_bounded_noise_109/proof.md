# GURF J2141: bounded measurement noise in the extra-aperture design

Nominal Dec 19, 2026 16:00 UTC. Synthetic linear sensitivity study using the 72 geometry fixtures from the prior run. Frozen V1 unchanged.

## Why
The noiseless design ranked possible extra apertures by how much they remove a hidden variation at radius 2.83 arcsec. That ranking may change when a new measurement tolerates nonzero error. Keep the old six measurements exact in the model and test a deterministic symmetric error bound on the additional scalar observation; this is neither a likelihood nor calibrated error for J2141.

## Exact worst-case formula
Use the existing response null space and coefficient ball ||v||₂<=1. Let p be the old target projected into that null space, and r the projected candidate response. Restrict |r·v|<=delta, i.e. a slab centered on the common reference prediction. If r=0 the slab does not help. Otherwise write a=|p·r|/||r|| and b=sqrt(||p||²−a²). For magnitude z along r, the best target deviation is a*z+b*sqrt(1−z²). Its maximum over 0<=z<=min(1,delta/||r||) occurs at z=min(a/||p||,delta/||r||), with the zero-target case handled directly. A witness takes the optimized component parallel to r and the rest along the perpendicular part of p. Because the set is centrally symmetric, the same nonnegative maximum is the absolute deviation bound. The formula uses only the retained before/after noiseless norms and the candidate row's null-space norm. This is standard Euclidean projection plus one-dimensional optimization.

## Results and checks
Use illustrative tolerances of 0 through 2 km/s for an input coefficient norm budget of 1 km/s; the implied uncertainty scales with this budget. At zero tolerance, the best current-width center on the trial grid was 2.00 arcsec, while a tolerance of 0.005 shifted the best to 2.70 and left 79% of initial ambiguity. At 0.02 none of the current-width rows reduced the worst case on this grid; the hypothetical narrow row at 2.70 retained about 14%. The narrow optimum shifted to 2.80 at 0.10. At tolerance 2 neither design reduced the chosen worst case. These are not estimates of what a real observation could accomplish; no exposures, signal-to-noise, correlated old errors, telescope availability, or emission-model uncertainty were fit.

For all 576 design/tolerance queries, independent numerical maximization on a 2,048-subinterval angular grid agreed within 5.7e−8 below the analytic bound. The prior stored 72 derived kernels are represented here by their sufficient norms; this run does not reuse their projection implementation. Source context is [SWELLS II](https://arxiv.org/html/1101.1622v2) Table 4, whose geometry motivated the earlier synthetic tests. No fit to galaxy data, lensing measurement, or SHGD score.

## Program

Standalone [program](replay.js) and [raw output](result.json).
