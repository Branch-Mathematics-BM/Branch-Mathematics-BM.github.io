# One sixth-order probe can miss a directional mixture that differs from a sphere

Run 138 | 2026-12-20 06:30 UTC | SHGD/GURF hypothesis control | synthetic exact checks | V1 unchanged

**Why.** A fourteen-direction toy mixture matches the uniform sphere through fourth order but differs in its sixth-order tensor. That does not imply a single sixth-order reading can distinguish them if the laboratory does not know the mixture's orientation. Find the exact response range and a blind direction.

**Model.** The mixture gives total weight \(2/5\) to the six signed coordinate axes and \(3/5\) to the eight signed cube diagonals, uniformly within each. For a unit probe \(\mathbf v\), let \(x=v_x^2,y=v_y^2,z=v_z^2\), with \(x+y+z=1\), and let \(e_2=xy+xz+yz,e_3=xyz\). The toy receiver reports \(F(\mathbf v)=\mathbb E[(\mathbf n\cdot\mathbf v)^6]\). For the uniform sphere the value is \(1/7\), obtained by integrating the sixth power of its uniformly distributed projection on \([-1,1]\). This toy response is not assumed to be a physical QCD or gravity observable.

**Exact range.** Expanding the axis and sign-symmetric diagonal contributions gives
\[
F=\frac{7}{45}\sum x^3 +\frac13\sum_{i\ne j}x_i^2x_j+2xyz
=\frac{7}{45}-\frac{2}{15}e_2+\frac{22}{15}e_3 .
\]
On a boundary edge, \(e_3=0\) and \(e_2\in[0,1/4]\), so the extrema there are \(11/90\) and \(7/45\). At an interior stationary point, subtracting any two partial derivatives gives the difference of those coordinates times \((-2+22\times\text{remaining coordinate})/15\), up to sign. The coordinates cannot be pairwise distinct because that would force every coordinate to be \(1/11\). If all are equal the response is \(67/405\). If exactly two are equal, the repeated coordinate must be \(1/11\), giving \(787/5445\) at the permutations of \((1,1,9)/11\). Comparing these exact candidates, the full range is \([11/90,67/405]\), achieved at a face diagonal and a body diagonal respectively.

**Blind orientation.** On an edge of the squared-coordinate simplex, set \(xy=2/21\) and \(z=0\), for example take \(x=(1+\sqrt{13/21})/2\), \(y=1-x\). Then \(F=1/7\) exactly. For any one laboratory probe direction, the mixture can be rotated so that the probe sees this value. No single such scalar probe can guarantee separation under unknown orientation, even at perfect precision. This does not assert that a chosen set of two or more probes is also blind.

**Verification.** Compared the closed formula with an independent weighted fourteen-direction sum using exact integer cross-products on 15,624 probe directions, checking both bounds and signs relative to the sphere. The analytic irrational blind direction is proved by substitution, not claimed to occur in the integer-direction grid. No fitted data, detector model, astrophysical inference, or change to V1.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
