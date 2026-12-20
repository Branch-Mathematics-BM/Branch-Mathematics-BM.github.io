# Run 150: Exact alert receipt from the total of missing low readings

December 20, 2026, 12:30 UTC. Finite synthetic sensor contract; frozen V1 unchanged.

## Why
Earlier tests left missing values unspecified. A separate counter might report how many unobserved readings were low without saying when. Test precisely when that aggregate can rule in or rule out a sustained alert.

## Contract and proof
A completed length-n buffer marks each slot as known high, known low, or missing. An alert means at least k consecutive lows for k≥1. There are U missing slots, and a trusted external total b says exactly how many were low (0≤b≤U). Otherwise any placement is allowed. The task is whether an alert is possible and whether no alert is possible.

Let A be the smallest count of missing positions among length-k windows with no known high; A=∞ if none. An alert is possible iff b≥A: a successful completion forces such a window, while filling a minimizing window low and padding the other missing lows anywhere realizes any legal b≥A.

Let B be the minimum number of missing positions that must be filled high to hit every length-k window lacking a known high. An empty list of windows gives B=0; a window with no missing position gives B=∞. A no-alert completion exists iff U-b≥B: a valid completion hits every live window, and adding highs anywhere preserves no alert. On the ordered list of missing positions, each nonempty constraint is an interval. Scan by physical right endpoint, and when an uncovered interval appears, pick its rightmost allowed position. The selected witness intervals are disjoint on the missing-position list: each next uncovered interval starts after the last selected point, and that point was the rightmost allowed position of the previous witness. Any hitting set needs at least one per witness, and the greedy set hits all. Prefix counts and a last-missing prefix implement this in O(n) time and O(n) auxiliary storage as written.

The receipt (U,A,B) yields the whole two-sided budget response, including ambiguity. For fixed U the two finite thresholds, with sentinels for impossible sides, are recoverable by querying all b; equal responses are equivalent to equal thresholds. This is scoped to alert existence in a completed window. It does not recover locations, count alerts, guarantee an online skip, or handle linked missing bits or separate regional budgets.

## Verification and comparison
Independent direct enumeration computed the longest run for every completion of every ternary word through length nine. Compared every legal budget and k through n+1 against the proof-driven interval-stabbing engine. The conventional baseline is standard greedy interval stabbing; the branch receipt uses its optimum and the independent minimum-cost alert witness. No speed claim. Among the synthetic tests, 201,993 budget queries resolved a case that stayed ambiguous without the aggregate. With eight missing slots and a target of two, a low pair is impossible below two lows, ambiguous for two through four, and forced at five or more. This is not an observational estimate or watering guidance.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
