# Exact adaptive read complexity for detecting a low spell at every buffer length

Run 129 | 2026-12-20 02:00 UTC | applied alert receiver / conventional decision-tree baseline | synthetic exact checks | V1 unchanged

**Why.** The preceding polynomial calculation gave a lower bound for every buffer length, but it did not guarantee a reading schedule achieving that bound. Construct a schedule that does, and compare it with a direct full-buffer answer on an exhaustive workload.

**Model and result.** A completed length-\(n\) binary buffer is available for exact random-access reads. Decide whether it contains at least \(k\ge1\) adjacent ones. Cost is worst-case deterministic reads, with zero error. Write \(n=q(k+1)+r\), \(0\le r\le k\). The exact optimal adaptive read count is \(n\) when \(r=k\), and \(q(k+1)\) otherwise. In particular a buffer shorter than \(k\) requires no reads. This is a decision question, not a request to reconstruct the spell or calculate all spell counts.

**Lower bound.** The multilinear degree is a lower bound because a tree of depth \(D\) represents the answer as a sum of accepting leaf indicators, each a product of at most \(D\) branch factors. To recall the degree calculation: the signed generating function of strings without a run of \(k\) ones is \((1-(-z)^k)/(1-(-z)^{k+1})\), by factoring into short one-runs each followed by a zero and a terminal short run. Hence the full monomial on any nonempty contiguous block is nonzero exactly for block lengths of residue zero or \(k\). Fixing every position outside a proposed monomial to zero factors the no-alarm predicate across the selected blocks, so each selected block must have an allowed length. Full support gives degree \(n\) at residues zero and \(k\). For \(1\le r<k\), using a contiguous \(q(k+1)\)-slot support attains that degree, with zero degree if \(q=0\). If a larger support omitted only \(s<r\) positions, its residue would be \(r-s\), requiring at least \(k+1-r+s\) blocks of residue \(k\). Separating them needs at least \(k-r+s>s\) omitted positions, impossible.

**Matching recursive policy.** Use one-based coordinates on the current unknown buffer. For \(n<k\) return no. If \(r=0\) or \(r=k\), read the buffer directly. Otherwise \(1\le r<k\), \(q\ge1\), and the budget is \(q(k+1)\). Read position \(k+1\).

- If that bit is zero, it separates a prefix of length \(k\) from the remainder. Check the prefix and, if necessary, recurse on the remainder \((q-1)(k+1)+r\). Worst cost is \(1+k+(q-1)(k+1)\).
- If it is one, read backwards until finding \(k\) adjacent ones (immediate yes) or the first zero, say at position \(j\). Positions before \(j\) cannot contain a length-\(k\) run and cannot affect any run to its right. There are \(k+1-j\) consecutive ones after that zero, with all bits through position \(k+1\) on this part now known.
- If \(j>r\), scan the rest of the buffer with that known consecutive-one count. At least \(j-1\ge r\) positions were never read, so the cost is at most \(n-r\).
- If \(j\le r\), seek \(j-1\) further consecutive ones to the right. If found, return yes. If interrupted by a zero on the \(i\)-th such read (\(1\le i\le j-1\)), the enclosed run is too short. Recurse after the interrupted run on length \((q-1)(k+1)+r-i\). The cost so far is \(k+2-j+i\le k+1\), and the remaining residue \(r-i\) lies below \(k\), giving a remaining budget of \((q-1)(k+1)\). The uninterrupted yes branch also takes at most \(k+1\) reads.

Recursion always shortens the unread buffer. These cases prove the claimed upper bound, matching the degree lower bound.

**Verification and limits.** Executed the explicit schedule on all 4,456,448 binary inputs across 170 window/threshold contracts through length 17, including targets one longer than the buffer. Every answer matched a direct left-to-right scanner and the largest read count in each contract matched the formula. There were savings for 78 eligible contracts, with up to seven fewer reads than a fixed schedule in the checked range. For a 17-reading buffer and target nine, the optimum is ten reads. This counts queries, not timing or sensor energy. It assumes an accessible completed buffer, so it is not a guarantee for live skipping, outages, uncertain readings, or irregular time samples. No claim of priority over published decision-tree results.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
