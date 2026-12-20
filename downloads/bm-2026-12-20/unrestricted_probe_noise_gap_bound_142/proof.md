# A quantitative noise-gap bound for small directional layouts

Run 142 | 2026-12-20 08:30 UTC | SHGD/GURF toy measurement design | exact kernel comparison | V1 unchanged

**Why.** The prior probe-count bound excluded perfect balance below 28 directions, but did not say how much worse a thirteen-direction layout must be, even if every direction and weight can be chosen freely. Derive a quantitative, geometry-independent bound and compare it with the verified ring.

**Setup.** Use spherical harmonics orthonormal for uniform probability measure, with nonnegative probe weights summing to one. Let \(G_6\) be the weighted frame Gram matrix for degree six (dimension 13), and \(G_E\) the analogous matrix for the combined degrees 0, 2, 4 and 6 (dimension 28). The [spherical harmonic addition theorem](https://dlmf.nist.gov/14.30) gives kernels \(V(x)=13P_6(x)\) and \(U(x)=\sum_{l=0,2,4,6}(2l+1)P_l(x)\). The traces of these Grams are 13 and 28, respectively, for every probe design.

**Energy comparison.** For a frame with kernel \(K\) and dimension \(d\), its deviation energy \(\|G-I\|_F^2\) is the weighted double sum of \(K(\mathbf n_i\cdot\mathbf n_j)^2\) minus \(d\), since the double sum is \(\operatorname{tr}(G^2)\). Expand \(V^2\) and \(U^2\) in Legendre polynomials. Their degree-zero coefficients are 13 and 28. For each even degree from 2 through 12 the double sum of the corresponding \(P_l\) is nonnegative by the addition theorem: it is a sum of squares of weighted harmonic means divided by \(2l+1\). All those Legendre coefficients are positive, and their exact minimum ratio (coefficient for \(V^2\) over that for \(U^2\)) is \(169/1529\), attained at degree four. Therefore \(\|G_6-I\|_F^2\ge(169/1529)\|G_E-I\|_F^2\).

**Consequence.** With \(N<28\) probes, rank of \(G_E\) is at most \(N\). Its eigenvalues have sum 28, so Cauchy–Schwarz gives \(\|G_E-I\|_F^2\ge 784/N-28\). For the degree-six matrix write \(\delta=1-\lambda_{\min}(G_6)\). The shifted eigenvalues \(\lambda_i-\lambda_{\min}\) are nonnegative and sum to \(13\delta\), so their squared sum is at most \((13\delta)^2\). Re-centering implies \(\|G_6-I\|_F^2\le156\delta^2\). Together these give
\[
\lambda_{\min}(G_6)\le 1-\sqrt{\frac{169(784/N-28)}{1529\cdot156}} .
\]
For thirteen probes this is about 0.848703, so every such layout amplifies some measurement error by at least about 1.0855 in the normalized RMS metric (or is singular). The previously verified ring achieves a squared least gain about 0.551485. The interval between candidate and upper bound remains open; this proves neither ring optimality nor attainability of the upper bound. For \(N<13\) the separate rank obstruction directly gives a zero least gain.

**Verification and limits.** Exact rational polynomial integration produced all six coefficient ratios. Direct kernel double sums were compared with the Legendre energy decomposition on 186 seeded weighted layouts with budgets from thirteen to twenty-seven (numerical agreement within \(10^{-9}\)). The algebraic bound is independent of those fixtures. This is a normalized toy noise model, with no physical detector, source fit, timing claim or V1 change.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
