# Chronological zero-error alerting cannot skip an undecided reading

Run 130 | 2026-12-20 02:30 UTC | applied alert receiver / adversarial verification | synthetic exact checks | V1 unchanged

**Why.** A completed buffer allows exact adaptive detection with fewer reads than a fixed schedule. Test whether that benefit survives if the device can read only in chronological order and cannot revisit skipped observations. This is a different contract and does not inherit the completed-buffer result.

**Model.** A length-\(n\) trace of arbitrary binary readings arrives in order. A 1 is low. At each position the receiver may read the bit, skip it irrevocably, or stop and report. It has no other information about unread bits. The task is to decide whether the full trace contains at least \(k\) consecutive low readings with zero error. Assume \(1\le k\le n\), or return no without reads if \(k>n\).

**Local necessity and inputwise optimum.** Before the first skipped bit the receiver has a fully read prefix. If a qualifying run already occurred, the answer is yes. Otherwise let \(r<k\) be the length of its trailing low run and \(m\) be the remaining number of positions, including the next bit. If \(r+m<k\), the answer is no. In all other cases the next bit is pivotal: give the two possible inputs the same read prefix, the same \(k-r-1\) ones after the next bit, and zeros for the rest. Setting the next bit to one finishes a qualifying run, while setting it to zero breaks the old tail and leaves a shorter run. If the receiver skips that bit, all later observed readings agree on these two inputs, so it must err on one. The same pair prevents an early answer. Therefore no correct strategy skips a position before the answer is forced, and a sequential scan that stops as soon as the answer is forced is optimal on every trace, not only in the worst case. A prefix of \(n-k\) zeros followed by \(k-1\) ones keeps the answer undecided until the last bit; the worst case is exactly \(n\) reads.

**Comparison.** In a 16-reading window with an eight-low target, chronological zero-error detection must sometimes read all 16. The previous random-access result for an already completed buffer gives a worst-case optimum of nine. That advantage cannot be applied to missing or irrevocably skipped real-time observations. The comparison is number of reads, not wall-clock efficiency. Real systems that permit deferred reads of buffered values fall under a different model.

**Verification.** Checked the force-or-pivotal classification on 425,880 finite prefixes, including 15,480 explicit paired witnesses; compared against all completions for 8,148 short prefixes. Verified the direct chronological policy on 2,097,152 full inputs across 152 finite contracts, using an independent shifted-bit run predicate. The raw output includes exact mean read counts under a hypothetical fair independent bit model for selected short contracts only; these are not field rates or risk estimates. No timing, sensor deployment, irrigation guidance, or V1 change.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
