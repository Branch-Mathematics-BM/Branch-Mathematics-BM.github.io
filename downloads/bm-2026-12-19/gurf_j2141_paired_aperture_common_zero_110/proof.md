# GURF J2141: paired slit contrasts with unknown common velocity offset

Nominal Dec 19, 2026 16:30 UTC. Synthetic, frozen V1 unchanged.

## Why
A precise slit measurement can still have an uncertain velocity zero point. Test how an unconstrained shared additive offset changes what one or two new measurements can say about speed at 2.83 arcsec. Old six aperture responses are treated as exact, as in the previous design tests. Published centers and source geometry motivate the model, not a fit to [SWELLS II](https://arxiv.org/html/1101.1622v2) observed velocities.

## Reduction
Write extra modeled responses as a_i·v+mu+e_i, with arbitrary common mu and |e_i|<=epsilon, relative to same reference observations. One extra row is completely uninformative about v: choose mu to cancel it. For two extra rows the intervals of compatible mu overlap iff |(a_1−a_2)·v|<=2epsilon, a single slab on the difference response. Explicit witness mu=−(a_1+a_2)·v/2. Correlation matters: with separately unrestricted offsets even the difference is unconstrained; with a known offset, the earlier individual slab applies. For more than two rows shared feasibility is equivalent to all intervals intersecting, or every pair of row responses differing by at most 2epsilon under equal tolerances. No probability law used.

Use the standard single-slab projection formula restricted to the existing response null space and the unit Euclidean coefficient ball in km/s. Compare 78 pairs of thirteen modeled centers per geometry (current and narrower hypothetical) and five illustrative residual tolerances. Build the maximizing coefficient witness and check it against the old responses, new pair and common offset explicitly.

## Results
All 780 cases passed witness checks. Two numerical aperture grids (120/240 per axis with different aperture integration) differed by at most 0.03370 in remaining target norm across the full set; some noise-free pairs with weak contrasts are numerically sensitive. On the finer grid at epsilon=0.02 km/s, current-geometry pairs had no improvement on the unit-ball bound, while the best narrower synthetic pair on this grid retained about 20% of the old ambiguity. At epsilon=0.2 the narrow benefit nearly vanished. These are conditional synthetic numbers, not calibrated error estimates, observing recommendations, or evidence that the hypothetical apertures exist. No real slit comparison, SHGD score, mass fit, or physics conclusion. Rows rounded to eight decimals after numerical checks.

## Program

Standalone [program](replay.js) and [raw output](result.json).

**Replay precision.** The original [V8 output](result-original-v8.json) is preserved. The primary output is a fresh Node v24.24.0 replay. A few last digits differ, and three numerically tied choices of the illustrative aperture pair change representative metadata. The minimum remaining bound and the reported conclusions are unchanged; individual tied representatives are not robust.
