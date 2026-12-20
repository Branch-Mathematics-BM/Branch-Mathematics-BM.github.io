# An exact two-block buffering benchmark for low-spell alerts

Run 131 | 2026-12-20 03:00 UTC | applied alert receiver / adversarial verification | synthetic exact checks | V1 unchanged

**Why.** Full random access and immediate irrevocable chronological decisions have different worst-case read costs. Test a simple middle case: two consecutive buffers whose contents can be queried out of order within each buffer, but the first is discarded when the second is opened. The result quantifies how much boundary placement matters, even without missing data.

**Model and result.** There are \(2k\) bits, \(k\ge2\), and the goal is a nondestructive, deterministic, zero-error decision whether some \(k\) consecutive bits are 1. The first buffer has length \(b\), with \(1\le b<2k\). Once the second buffer is opened, all queried first-buffer values may be remembered, but no unread first-buffer value can be retrieved. The optimal worst-case cost is \(k+1+b\) for \(b<k\), and \(k+1\) for \(b\ge k\).

**Short first buffer: upper and lower bounds.** Read all \(b\) first-buffer bits and retain them. Then simulate a \(k+1\)-read full-random-access algorithm using the retained values when needed. Such an algorithm reads the two central bits: both zero rules out a spell; a mixed pair leaves only one possible length-\(k\) block; two ones require \(k-2\) further neighboring ones, found by scanning outward to the left and then to the right, spending at most one extra read on the first stopping zero. This gives the stated upper bound.

For the lower bound, answer first-buffer probes as though it consisted of a zero followed by \(b-1\) ones. Every bit must be read before leaving: changing any one of these bits changes the trailing-one length, and a common continuation consisting of exactly enough leading ones for the larger trailing length, followed by zeroes, distinguishes the two prefixes. Neither prefix by itself can contain a length-\(k\) spell. Thus any exact algorithm spends \(b\) reads in this buffer. If \(b\le k-2\), restrict the first bit of the second buffer to zero; its remaining \(2k-b-1\ge k+1\) bits contain an unconstrained search for a low spell, so its decision tree has depth at least \(k+1\). Specifically, fixing all but two adjacent length-\(k\) candidate blocks to zero leaves the AND of their \(k-1\) common bits times the OR of their endpoints, a function of multilinear degree \(k+1\). If \(b=k-1\), the second buffer has \(k+1\) bits. Its predicate is \(x_2(x_1\lor x_3x_4\cdots x_{k+1})\): crossing the boundary needs the first two bits low, and the only remaining possibility is the last \(k\) bits low. This polynomial again has degree \(k+1\). Degree lower-bounds deterministic decision-tree depth, proving the required second-buffer cost.

**Balanced or longer first buffer.** Scan the first logical half backwards until the first zero or all \(k\) are ones. In the latter case a spell is found. Otherwise, if \(r\) trailing ones were found, query the second logical half forward until a zero or \(k-r\) leading ones. Since the first half did not itself qualify, its crossing run or an all-one second half are the only possibilities. At most \(r+1+k-r=k+1\) readings are needed. The second logical scan never moves backwards, so the same policy works when the physical boundary is after the midpoint. The unrestricted degree lower bound \(k+1\) still applies.

**Verification and limits.** An independent exact two-stage minimax agreed with the formula for all 35 partitions through \(k=6\). The explicit policies agreed with a direct chronological scanner on 269,424 inputs and partition choices through \(k=7\). The cost increases with the first-buffer length below the midpoint, peaking at \(b=k-1\): the optimum is the entire \(2k\)-bit buffer, yet moving the boundary one position to the right drops the optimum to \(k+1\). This is a synthetic probe-count result, not a timing, energy, or live deployment claim.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
