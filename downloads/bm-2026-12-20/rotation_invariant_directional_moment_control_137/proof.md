# A rotation-invariant fourth-order test and a matched sixth-order control

Run 137 | 2026-12-20 06:00 UTC | SHGD/GURF hypothesis control | synthetic exact tensor calculations | V1 unchanged

**Why.** A single directional measurement may change if the same microscopic structure is rotated. Test an orientation-independent quantity in the directional-strand toy model, then check whether a different microscopic ensemble can fool even that quantity. This is an assumed three-dimensional orientation distribution, not a claim about real quarks.

**Invariant.** Let \(M=\mathbb E[\mathbf n^{\otimes4}]\) for unit directions, and let \(U_{ijkl}=(\delta_{ij}\delta_{kl}+\delta_{ik}\delta_{jl}+\delta_{il}\delta_{jk})/15\) be the uniform-sphere fourth moment. Its normalization follows from rotational symmetry and \(\mathbb E[n_z^4]=\frac12\int_{-1}^{1}x^4\,dx=1/5\). Squared tensor distance \(D=\|M-U\|_F^2\) is unchanged by a common rotation because the orthogonal action preserves the contraction and leaves \(U\) invariant. Since both \(M:U\) and \(U:U\) equal \(1/5\), independent copies \(\mathbf n,\mathbf m\) give
\[
D=\mathbb E[(\mathbf n\cdot\mathbf m)^4]-1/5.
\]
If the second moment is \(I/3\), then \(\mathbb E[(\mathbf n\cdot\mathbf m)^2]=1/3\). The pointwise fourth power is at most the second power, so \(0\le D\le 2/15\). The uniform sphere attains zero, and the six signed Cartesian directions with equal weights attain \(2/15\). The eight signed body diagonals with equal weights give \(D=8/135\), since the independent pair has absolute dot product 1 with probability 1/4 and 1/3 otherwise. These are different invariant values, without needing to align the axes of the two distributions.

**Matched fourth-order counterexample.** Mix the signed-axis ensemble with weight \(2/5\) and the signed-diagonal ensemble with weight \(3/5\). Both have isotropic second moment and the mixture has \(\mathbb E[n_z^4]=(2/5)(1/3)+(3/5)(1/9)=1/5\). The sign and permutation symmetries force all odd-coordinate entries to vanish, every pure fourth entry to equal \(1/5\), and every two-pair entry to equal \(1/15\) by \((n_x^2+n_y^2+n_z^2)^2=1\). Thus \(M=U\) exactly, even though the support is only fourteen directions. A higher-order distinction still exists: along a coordinate axis this mixture gives \(\mathbb E[n_z^6]=7/45\), while the uniform sphere gives \(1/7\). Since every directional sixth power is \(1/7\) on the sphere, some direction distinguishes the mixture regardless of rotation; the same direction need not be known in advance. The code does not claim an instrument actually measures this sixth-order response.

**Verification and scope.** Exact integer arithmetic matched the 81-component tensor contraction to an independent all-pairs dot-product contraction at 101 mixture weights (8,181 components and 19,796 pair contractions). The sixth component was also directly computed from the weighted axes. This is a negative control on inferring microscopic geometry from stress or fourth moments, not an internal black-hole model, gauge-invariant QCD observable, SHGD fit, or new physical law. A physical follow-up would need a justified coupling, source and observable with measurement errors and an independently fixed orientation or rotation-invariant statistic.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
