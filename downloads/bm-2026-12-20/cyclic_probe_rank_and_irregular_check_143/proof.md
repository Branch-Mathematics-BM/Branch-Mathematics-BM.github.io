# Cyclic layout blind spots and a certified irregular thirteen-probe comparison

Run 143 | 2026-12-20 09:00 UTC | SHGD/GURF toy measurement design | exact arithmetic on frozen layouts | V1 unchanged

**Why.** The best certified single ring has a smallest squared gain of at least 0.551485 and at most 0.552622. Test whether selected off-ring layouts beat that range at the same count, and explain why some visibly symmetric choices never recover the full signal.

**Exact symmetry obstruction.** The real degree-six harmonic space has complex azimuthal modes \(m=-6,\ldots,6\). For a configuration consisting of the north pole plus \(12/s\) complete equal-azimuth orbits of length \(s\), discrete Fourier transform of the samples in each orbit folds modes into residues of \(m\) modulo \(s\). Each orbit contributes at most one equation in each residue, while the pole measures only the residue-zero mode (in fact only \(m=0\)). If \(d_r\) is the number of modes in residue \(r\), the overall rank is at most \(\sum_r\min(d_r,12/s+\mathbf 1_{r=0})\). Three four-point orbits plus a pole are singular because residue two contains \(-6,-2,2,6\) but has only three equations. One twelve-point orbit plus a pole is also singular because residue six contains both \(-6\) and \(6\) but receives only one equation. These rank obstructions hold for all allowed heights, phases and positive observation weights with those exact geometries, unlike merely finding a poorly conditioned example. The bound does not rule out full rank at orders two, three or six.

**Frozen candidate comparison.** Numerical coordinate search seeded from several initial layouts selected an irregular design close to the original ring and candidates with pole-plus-orbits of orders three and six. Freeze all reported directions as exact rational unit vectors by inverse stereographic projection: with integer coordinates \(u,v\) and scale \(Q=10^6\), the numerator vector is \((2Qu,2Qv,Q^2-u^2-v^2)\), with denominator \(Q^2+u^2+v^2\). The three listed candidates use equal weights. From the [degree-six addition theorem](https://dlmf.nist.gov/14.30), their sample-space Gram entries are \(P_6(\mathbf n_i\cdot\mathbf n_j)\); the sample-space and mode-space Grams share the squared singular values.

Round each Gram entry toward zero after multiplying by \(10^9\), using its exact rational value. The matrix perturbation in operator norm is at most \(13/10^9\). Bisect a diagonal shift at integer multiples of \(10^{-9}\), testing positive definiteness by the signs of fraction-free leading minors. Widen by the perturbation bound to get certificates on the unrounded matrices. The irregular design's least squared gain is in \([0.551741033,0.551741060]\), a small improvement over the exhibited ring at 0.5514852755. It is still inside the certified band for the best continuous ring, so it does not establish a win over that family. The rounded order-three and order-six candidates achieve about 0.439028 and 0.389475, respectively. The heuristic search is not an optimality certificate; the replay independently certifies the frozen candidates and symmetry obstruction.

**Limits.** A rotationally symmetric design can be structurally blind because of sample frequencies, not just inadequate precision. These are idealized equal-weight probe examples and exact rank arguments, not an empirical instrument design, physics inference or change to V1.

Replay: save as `replay.js` and run `node replay.js`. No downloads. Coordinates and arithmetic certificates are embedded.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
