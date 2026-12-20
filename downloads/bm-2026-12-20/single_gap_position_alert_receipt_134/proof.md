# One missing reading can require the full alert receipt; its location can change that

Run 134 | 2026-12-20 04:30 UTC | Passport Mathematics / adversarial verification | synthetic exact checks | V1 unchanged

**Why.** The prior result sized an exact alert summary for any independent unknowns and a known remaining horizon. A device may promise that it lost at most one reading. Test how much that single-gap promise saves, and whether knowing where the gap could be is more informative than knowing the number of gaps.

**Model.** The decision is whether a binary sequence contains \(k\ge1\) consecutive lows, with 1 meaning low. The receipt describes a prefix of length at least \(k\) with at most one missing bit, confined to the last \(d\) prefix slots. Here \(d=0\) means no omission. The receiver must report forced yes, forced no or unresolved for every continuation of length at most \(H\), including independently unrestricted partial continuations. The clipping rule uses an absorbing state \(k\) once a spell has occurred; before that, the state is the trailing one-run length.

**Raw state inventory.** The lower and upper extremal prefix completions give an ordered pair \((a,b)\). All equal pairs \((a,a)\) are realized by complete prefixes. An unequal pair requires \(a<d\) because the missing value is zero in the lower completion; if it has not already alarmed, the last low run lies after that zero. Conversely, every \(0\le a<b\le k\) with \(a<d\) is realized by \(b-a-1\) known ones, one unknown, then \(a\) known ones, padding with leading zeros. The two completions give the required trailing lengths or the absorbing upper state if \(b=k\). Consequently a single missing bit allowed anywhere among the last \(k\) positions realizes every pair that arbitrary missing bits can realize. Sparsity of missing readings alone does not shrink this worst-case summary.

**Minimum with horizon.** Set \(h=\max(0,k-H-1)\), \(g(a)=\max(0,a-h)\), and \(m=k-h+1\). Equal clipped pairs \((g(a),g(b))\) give identical answers under every allowed continuation: the only old-state effect is whether the continuation begins with enough consecutive ones to finish a partial run, with values that cannot finish within the horizon merged, and an already detected run absorbing. If one clipped endpoint differs, a deterministic leading run of the shorter required length followed by zeros separates it. Thus each attainable clipped pair needs exactly one receipt symbol. Counting the \(m\) diagonal pairs gives the minimum when \(d=0\). For \(d>0\), add
\[
\sum_{i=0}^{g(\min(d,k)-1)}(m-1-i)
\]
for the strict pairs: the smaller clipped coordinate is in the displayed range, and its upper partner can be any larger clipped coordinate.

**Example and verification.** For \(k=7\) at full horizon, an unlocated single gap still needs 36 symbols (six bits); if it can occur only at the last slot the exact minimum falls to 15 symbols (four bits). With two remaining slots these minima are ten and seven symbols respectively. Directly scanned 370,421 prefix/contract instances and 1,934,822 deterministic suffix probes across 708 contracts, with no false merges or splits. Leading-one probes suffice to separate the classes; equivalence on arbitrary partial suffixes follows from the extremal-completion proof. No field missingness model, recovered readings or timing claim.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
