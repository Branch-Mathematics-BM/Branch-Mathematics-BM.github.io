# The smallest exact buffer-alert receipt for a bounded remaining horizon

Run 133 | 2026-12-20 04:00 UTC | Passport Mathematics / typed alert receiver | synthetic exact checks | V1 unchanged

**Why.** Two extremal trailing counters preserve a Boolean alert decision after discarding earlier buffers. When only a few readings remain, many distinct counters cannot lead to different answers. Determine how many receipt symbols are actually necessary, not merely sufficient.

**Contract.** Binary readings use 1 for low. Decide whether any run reaches length \(k\ge1\). A partial history or continuation can contain question marks, independently unrestricted and with no shared aliases. The receiver must distinguish forced yes, forced no, and unresolved for every partial continuation of length at most \(H\). There is no obligation to reconstruct history or count spells. Assume the prefix inventory is unrestricted and includes length-\(k\) partial histories.

**Minimum.** For either extremal completion of the prefix, let \(r\) denote the trailing low length if no alarm has occurred, and \(r=k\) if an alarm has already occurred. States are updated by the ordinary capped trailing-run automaton with \(k\) absorbing. A scalar state can be replaced by the clipped deficit \(\min(k-r,H+1)\). Indeed, only an initial run of continuation ones can join the old trailing run. Deficits larger than \(H\) cannot be met by that initial run; any later run is independent of the old state. Deficit zero denotes an already observed alarm. Conversely two different clipped deficits are separated by a deterministic suffix of ones of length equal to the smaller deficit, which is at most \(H\). An exact-length-\(H\) probe works as well: pad with zeros after those ones.

For the lower completion (all previous unknowns high) and the upper completion (all previous unknowns low), the pair of scalar answers is exactly the possible Boolean answer description. These two scalar tests apply to the corresponding least and greatest completions of the continuation. Thus equal pairs of clipped deficits are equivalent even on partial continuations. If one coordinate differs, its separating deterministic suffix changes the Boolean endpoint; the forced-yes/forced-no/unresolved response determines both endpoints, so the pair cannot be merged. Every ordered pair with lower state \(a\le b\) upper state is realizable: use \(b-a\) unknowns followed by \(a\) ones and pad with leading zeros to length \(k\). When \(b=k\) the upper completion reaches a spell; when \(a=k\) both do. Therefore, writing \(s=\min(k+1,H+2)\), the exact minimum number of receipt symbols is \(s(s+1)/2\). The fixed bit width is its base-two logarithm rounded up.

**Example and verification.** For \(k=7\), the full pair has 36 classes, requiring six bits. With two future slots, the minimum is ten classes (four bits). With no slots left, only three final responses are possible. Verified realizability via 3,279 actual ternary prefixes, and compared complete answer signatures under every exact-horizon ternary suffix across 42 contracts and 476,018 probes using independent string scans. The candidate grouping had neither false merges nor unnecessary separations. The result relies on independent completion freedom, a known horizon and an unrestricted inventory. It does not claim those bit savings for a smaller fixed prefix inventory, linked gaps, or real hardware.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
