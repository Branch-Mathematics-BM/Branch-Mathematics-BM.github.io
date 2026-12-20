# Exact adaptive reading cost for detecting one long low spell

Run 127 | 2026-12-20 01:00 UTC | applied alert receiver / external-method baseline | synthetic exact checks | V1 unchanged

**Why.** A real sensor replay can catch all long spells in its archive without guaranteeing that a later schedule will catch all of them. Isolate the zero-error computational question: how many readings are forced when the input is arbitrary, but a completed window can be queried adaptively?

**Model.** A fixed completed window contains \(n\) binary readings in chronological order, 1 meaning low. Querying any position reveals its bit exactly. The task is to decide whether there is a run of at least \(k\) consecutive ones, not to recover the window or count every run. Cost is worst-case reads by a deterministic, zero-error algorithm. Random access to the completed buffer is assumed; this is not an online sensor policy.

**Fixed and adaptive baselines.** A fixed reading set must include every position for \(1\le k\le n\): for each position choose a length-\(k\) block containing it, set that block to ones and everything else to zero, and toggle just the chosen bit. One input has a qualifying run and the other does not. For an adaptive strategy, at a partial reading the answer is forced yes if the unknowns filled with zeros still yield a run, and forced no if the unknowns filled with ones cannot yield a run. In every other state the exact remaining worst-case cost is one plus the minimum over unqueried positions of the larger of the two child costs. This is ordinary finite decision-tree minimax.

**Exact closed form in the common-core regime.** For \(k<n\le2k-1\), the minimum adaptive worst-case cost is \(k+1\). All length-\(k\) blocks share a central core of length \(2k-n\), and the left and right flanks each have \(n-k\) positions. Read the core; any zero rules out a spell. If the core is low, one needs \(n-k\) low readings in the two outward runs adjacent to the core, collectively. Read the left flank outward until reaching its end or the first zero. If it ends all low, the answer is yes. Otherwise, after \(a\) adjacent left lows and their stopping zero, inspect at most \(n-k-a\) positions outward on the right. The total is at most \((2k-n)+(n-k+1)=k+1\). For the lower bound, set all positions outside the union of two adjacent length-\(k\) blocks to zero. The function on their \(k+1\) positions is the product of the \(k-1\) common bits times the Boolean OR of the two endpoints. Its unique multilinear polynomial has a nonzero monomial of degree \(k+1\). A deterministic decision tree of depth \(d\) gives a polynomial of degree at most \(d\) by summing products of branch factors over accepting leaves, so fewer reads are impossible. When \(n=k\), all \(k\) reads are necessary.

**Verification and limits.** Exhaustive minimax computed 66 finite contracts through \(n=11\). An independent solver pruned explicit lists of all completions and matched all 21 short contracts through \(n=6\). A standard multilinear degree calculation equaled the minimax value on all 66; no claim is made that degree equals depth outside these tested contracts. For an 11-reading buffer with a six-low target, the adaptive optimum is seven reads vs. 11 fixed. No timing, physics, irrigation advice, or claim that readings skipped in real time can be recovered after the fact.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
