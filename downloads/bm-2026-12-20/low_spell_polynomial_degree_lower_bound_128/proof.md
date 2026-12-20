# Exact polynomial lower bound for adaptive low-spell detection

Run 128 | 2026-12-20 01:30 UTC | applied alert receiver / decision-tree baseline | synthetic exact checks | V1 unchanged

**Why.** Adaptive reading from a completed buffer can beat a fixed schedule, but the small minimax table did not establish when savings are impossible on longer arbitrary buffers. Derive the degree of the exact Boolean answer as a general lower bound, and extend the closed-form adaptive calculation to the first window without a common core.

**Model.** A completed binary buffer of length \(n\) is available for random-access reads, with 1 meaning low. Decide whether any run has at least \(k\) ones. Reads are deterministic, exact, and zero-error. The multilinear polynomial of the Boolean function is unique on the binary cube. Any depth-\(D\) decision tree yields a polynomial of degree at most \(D\) by summing products of branch factors over accepting leaves.

**Full monomial.** For nonempty length \(j\), the coefficient using every variable is nonzero precisely when the signed sum of no-alarm input strings, with weight \((-1)^{\#\text{ones}}\), is nonzero. This follows from the alternating sum for the top coefficient; the signed sum over all strings vanishes. Write every no-alarm string uniquely as a sequence of blocks of fewer than \(k\) ones followed by a zero, then a final short one-run. Its signed length generating function is
\[
\frac{\sum_{i=0}^{k-1}(-z)^i}{1-z\sum_{i=0}^{k-1}(-z)^i}
=\frac{1-(-z)^k}{1-(-z)^{k+1}}.
\]
The full coefficient is therefore nonzero just for lengths congruent to 0 or \(k\) modulo \(k+1\).

**Degree.** A monomial supported on a nonempty position set is the full monomial after fixing all other positions to zero. The supported positions split into contiguous blocks; the no-alarm function factors over these blocks, so a support has nonzero coefficient exactly when every block's length has residue 0 or \(k\) modulo \(k+1\). If \(n\) itself has one of the allowed residues, the degree is \(n\). Otherwise write \(n=q(k+1)+r\) with \(1\le r<k\). A contiguous support of length \(q(k+1)\) supplies degree at least that large (degree zero when \(q=0\)). Any larger support omits some \(s<r\) positions. Its total size has residue \(r-s>0\), which requires at least \(k+1-r+s\) blocks of residue \(k\), since each contributes minus one modulo \(k+1\). Separating them takes at least \(k-r+s>s\) omitted positions, a contradiction. Thus the degree is exactly \(q(k+1)\) in this case. The residues with degree \(n\) force \(n\) reads in the worst case; other residues give a lower bound, not in themselves an upper bound.

**Exact adaptive cost at \(n=2k\).** Read the two central bits. Both high means no qualifying run. For a mixed pair only the half omitting the high central bit can qualify, so read at most its \(k-1\) other positions. If both are low and \(k\ge2\), seek \(k-2\) more consecutive lows in the adjacent outward runs, probing left until a high bit or enough lows, then right only as needed; this takes at most \(k-1\) additional reads. For \(k=1\) the central pair already is the entire input. In all cases at most \(k+1\) reads suffice, matching the degree.

**Verification.** Direct Boolean-table Möbius transforms checked 136 degree formulas, through length 16. An independent signed automaton recurrence checked 1,818 generating-function coefficients. The explicit two-central-read policy matched full-buffer answers on all 21,844 inputs at lengths two through fourteen, even lengths only. This is a completed-buffer mathematical baseline, not a live sampling guarantee or a novelty claim about general decision-tree complexity.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
