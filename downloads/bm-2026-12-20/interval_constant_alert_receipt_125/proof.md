# Two-sided continuation intervals: an exact constant-answer receipt and its boundary

Run 125 | 2026-12-20 00:00 UTC | Passport Mathematics / adversarial verification | synthetic exact checks | V1 unchanged

**Why.** When legal continuations are bounded on both sides, there may be no probe every history accepts. Test when counting the distinct answers at each probe is enough to size a fixed receipt, and when it is an arbitrarily weak bound.

**Model.** Normalize the final alert count by subtracting the contribution of runs in the continuation after the first high reading. This contribution is known to the receiver. A prefix state is valid precisely for clipped initial low lengths in a closed integer interval. The receiver is promised that its probe is legal for the source state. During encoding, the actual probe is not yet known. First restrict to states whose normalized answer is constant over their own interval.

**Exact constant-answer result.** The minimum number of symbols is the maximum number of distinct answer values that occur at any one legal initial length. Lower bound: at that probe all distinct answers must receive different symbols. For the upper bound, group intervals by answer, merging overlapping intervals of the same answer into components. Each component's union is an interval, different components of the same answer are disjoint, and the component depth at every length equals the number of distinct answers present. Color the components in order of their left endpoints, reusing a color only when its previous interval ends before the next begins. If no color can be reused, all current colors still cover the new left endpoint, so the new color is justified by depth. Give each original interval the color of its component. At a legal probe the color identifies at most one component there, hence exactly one answer. For empty inventory the test implementation reports zero symbols; all nonempty cases use the stated depth.

**Why the pointwise lower bound fails for variable answers.** Fix \(k\ge2\) and accumulated count 1. Take \(k\) realizable trailing lengths \(r=0,\ldots,k-1\), all accepting every clipped initial length from 0 through \(k\). The normalized answer for each is \(1+\mathbf 1\{L\ge k-r\}\). At any single probe there are at most two possible answers. But any two thresholds are separated by a probe legal for both, so the encoder must use \(k\) symbols. This gap does not occur because an invalid query was allowed or because different suffixes were conflated. The receipt is fixed before the query, so different probes can separate different pairs.

**Verification.** Independently enumerated conflict-graph colorings and compared them with the interval-component sweep in 12,616 constant-answer fixture inventories, including all subsets up to size five from 18 profiles. Checked 34,581 same-code pairs and separately reproduced the variable-answer gaps for thresholds two through eight. The construction uses ordinary interval coloring; it requires constant normalized answers on each interval and the legal-input promise. No timing, physical sensor result, or general graph-coloring claim.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
