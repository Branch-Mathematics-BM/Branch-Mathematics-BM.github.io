# Exact receipt size for two-sided intervals that expose each alert transition

Run 126 | 2026-12-20 00:30 UTC | Passport Mathematics / typed alert receiver | synthetic exact checks | V1 unchanged

**Why.** The preceding run showed that at most two answers per query can still require many receipt codes. Find an exact replacement for that inadequate bound when each prefix's legal continuation interval exposes both sides of its own transition.

**Model.** Work at a fixed emitted alarm count \(p\), fixed alarm threshold \(k\), and known legality promise. The receiver is told the continuation, whose initial low run has clipped length \(L\in\{0,\ldots,k\}\). Each history has a threshold \(t=k-r\in\{1,\ldots,k\}\), where \(r\) is its trailing length before the continuation. The normalized answer, after subtracting the contribution known from the remainder of the continuation, is \(p+\mathbf 1\{L\ge t\}\). Legal lengths form a closed integer interval \([\ell,h]\) that exposes the transition: it contains both \(t-1\) and \(t\). The receipt is fixed before the receiver sees the query.

**Exact result.** The minimum number of symbols equals the maximum number of distinct transition thresholds whose legal intervals contain one common length. States at the same threshold agree wherever both are legal. For two distinct thresholds \(t<u\), their answers differ exactly on \([t,u-1]\). If their legal intervals \([\ell,h]\) and \([m,n]\) overlap, choose length \(L=\max(t,m)\). This lies in both intervals: \(h\ge t\) by exposure and \(h\ge m\) by overlap, \(n\ge u>t\), and \(\ell<t\). It also satisfies \(L\le u-1\) because \(m\le u-1\). Therefore distinct thresholds conflict exactly when their legal intervals overlap. All intervals of one threshold contain the same two lengths, so replacing their union by its enclosing interval introduces no gap. Now color the merged intervals by sweeping their left endpoints and reusing any color whose earlier interval strictly ended. This attains the maximum overlap depth, since a freshly required color is justified by all current colors overlapping the new left endpoint. At a length of maximum depth, select one original interval per distinct threshold covering that length. Those originals pairwise conflict, although the separating query can differ from pair to pair. Thus the same depth is a lower bound on the original receipt size. No minimum is lost by merging.

**Boundary.** For threshold values 1 and 2 with both legal intervals equal to \([2,3]\), all legal normalized answers coincide. Nominal threshold depth is two, but one code suffices. The exposure requirement matters. A varying accumulated count can offset a step, so the fixed-\(p\) proof does not cover that extension.

**Verification.** Compared with independent exhaustive coloring of conflict graphs constructed by concatenating actual prefix and continuation words. The exact symbol count matched all 26,452 inventories; checked 240,812 pairs. In 19,487 inventories the optimum exceeded the maximum number of answers to one fixed probe. Includes all inventories through five distinct profiles for thresholds one through four and seeded inventories through threshold thirteen. This is standard interval coloring applied to a specific receiver, not a claim about arbitrary step responses, runtime gain, or empirical sensor behavior.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
