# GURF J2141: distinct rising profiles hidden by six slit responses

Nominal Dec 19, 2026 15:00 UTC. Synthetic profiles using published observing geometry; frozen V1 unchanged.

## Why
The previous development run quantified the effect of the aperture model on J2141. Test the opposite direction: can even noiseless values at these six apertures determine an arbitrary rising circular-speed profile? Use the six published exterior centers and reported error scales from SWELLS II Table 4, https://arxiv.org/html/1101.1622v2, and the fixed illustrative emissivity/seeing/slit geometry from the previous operator control. The measured velocities are not used or fitted here.

## Identifiability result
When brightness and geometry are fixed and the aperture denominator is independent of speed, the forward map from an intrinsic speed profile to six aperture means is linear. Take twelve independent compact triangular radial basis functions supported inside 2.41–5.32 arcsec, strictly inside the first and last fitted aperture centers. The exact restricted operator has a kernel of dimension at least six by rank–nullity. For any nonzero kernel perturbation, multiply it by a small enough constant and add/subtract it from a strictly rising baseline with derivative bounded below by a positive number on that support. The two profiles stay nonnegative and strictly rising and give identical six exact operator means. The proof applies to the declared speed class; imposing a low-parameter gravitating matter model or taking independent measurements can remove ambiguity. It does not refute the published mass fit.

## Numerical witness and boundary
Numerically formed the six-by-twelve response matrix (120 nodes per axis with approximate CDF aperture) and used pivoted elimination to form basis witnesses. Scaled each piecewise-linear perturbation using the minimum baseline derivative on its intervals, keeping both profiles strictly rising; inspected these candidates for separation. One pair differs by 5.42819 km/s at radius 2.83 arcsec. When projected through a denser, independently integrated Gaussian aperture kernel (240 nodes per axis plus Simpson aperture integration), the largest aperture difference was below 0.00070 km/s, compared with listed error scales of 2.0–7.5 km/s at these centers. The computational pair is approximate, distinct from the analytical existence statement. Both sensitivity matrices, perturbation coefficients and knot values are in stdout. Standard linear inverse problem counterexample; no likelihood, halo comparison, image modeling, blind score, or claim of SHGD validation.

## Program

Standalone [program](replay.js) and [raw output](result.json).

**Replay precision.** The original [V8 output](result-original-v8.json) is preserved. The primary output is a fresh Node v24.24.0 replay. The last digits of some floating-point results differ.
