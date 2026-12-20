# Which alert ambiguities survive when one missing slot can only be in a known sparse set?

Run 135 | 2026-12-20 05:00 UTC | Passport Mathematics / typed alert receiver | synthetic exact checks | V1 unchanged

**Why.** Restricting a single gap to the most recent slots shrinks the summary, but an old gap might determine whether a qualifying spell already happened. Derive the exact inventory for an arbitrary set of possible gap slots and distinguish uncertainty about the trailing spell from uncertainty about a completed one.

**Contract.** Fix a prefix length \(n\ge k\), with 1 meaning low and the alert defined by a run of at least \(k\) ones. There is at most one missing value. Its permitted offsets \(S\subseteq\{0,\dots,n-1\}\) count how many readings follow the slot; offset zero is the last position. The receiver must return forced yes, forced no, or unresolved for all allowed partial continuations of length at most \(H\). Those continuations have independently unrestricted unknowns. For the prefix, \((a,b)\) is the ordered pair of extreme automaton states, using \(k\) as an absorbing detected state and other states as trailing low lengths.

**Exact inventory.** All diagonal pairs are possible. For any \(0\le a<b\le k\) the pair is possible exactly if:
1. \(a\in S\); or
2. \(b=k\), \(a\le n-k-1\), and some \(j\in S\) is larger than \(a\).

For case 1, place the missing bit immediately before \(a\) terminal ones, with \(b-a-1\) known ones immediately before that gap and zeros before this block. If \(b<k\), the upper completion has not detected a spell; differing trailing lengths imply the gap belongs to the upper trailing spell and the lower trailing length exactly equals the count after the gap. The same offset works for \(b=k\) by letting that block reach length \(k\). For the remaining possibility \(b=k\) and gap offset strictly greater than \(a\), the upper completion must have a length-\(k\) spell containing the gap. If there were no separating zero between that gap and the final \(a\) ones, the lower trailing run would be longer than \(a\). Hence the earlier spell must fit before the separator, requiring \(n-a-1\ge k\). Conversely, when the inequality and offset condition hold, take any length-\(k\) interval containing that gap entirely within the first \(n-a-1\) positions. Fill that interval with ones except the missing bit, leave a separating zero, and use \(a\) known terminal ones. The upper completion alarms and the lower one does not. An offset below \(a\) cannot produce an unequal pair because the lower completion has the gap set to zero.

**Receipt size.** Project the raw inventory by mapping each state \(r\) to \(\max(0,r-\max(0,k-H-1))\), then count distinct pairs. The map merges exactly deficits too large to finish within the horizon. Two different projected pairs differ on a deterministic suffix with enough leading ones to distinguish the corresponding endpoint. Therefore the projected count is the exact minimum under the declared contract. An old gap with offset at least \(k\) contributes no unequal pair of pending runs, but can still leave the already-detected flag uncertain. For \(n=7,k=4,S=\{6\}\), the extra pairs are \((0,4),(1,4),(2,4)\) and no others.

**Verification.** Cross-checked every sparse mask of allowed single-gap positions for \(k=1\) through 6 and \(n=k\) through \(k+3\): 1,890 inventories and 28,917 realized pairs. Independent direct scanning of prefix and suffix bits checked 372,608 distinguishing-response probes across the horizon variants. This is not an empirical missingness model, and it does not claim that an old gap is a new sensor event.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
