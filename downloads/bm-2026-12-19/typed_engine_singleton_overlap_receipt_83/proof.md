# Typed execution engine: exact union of overlapping detection summaries

Nominal run 2026-12-19 03:00 UTC. Synthetic, frozen V1 unchanged.

## Why
Disjoint merging is exact, but splitting an application into multiple groups does not guarantee that those groups have distinct people. Determine whether the same finite receipt for the actual intersection repairs the union under a single pooled budget of future singleton detections. A, B and I=A∩B refer to one common set of consistent individual deficits. Use the same threshold and horizon r on all three summaries. This does not identify or authenticate the intersection.

## Result
Each summary has a nonempty flag, qualifying tally q, the ascending positive deficits in its longest prefix affordable within r, and censored no-new-qualifier capacity C=min(r,sum(d_i−1)) only when q=0. The three compatible summaries suffice to compute the exact union summary.

The union is nonempty iff either group is nonempty. Its baseline is q_A+q_B−q_I. If this is nonzero omit C. Otherwise, if either group's C is r, the union's actual capacity is at least r by monotonicity; take r. If neither is saturated, inclusion–exclusion uses exact capacities, because the intersection's capacity is no larger than either group's, then clips the resulting sum at r.

For the affordable deficit prefix, scan positive costs d ascending. Let m=floor(remaining union budget/d). Stop at m=0. If the stored prefix of A or B contains at least m copies at cost d, the union can append exactly m and stop, without needing exact multiplicities. Otherwise both stored cost-d multiplicities are exact: the total spent on lower costs in each subgroup is at most that spent in the union, so any truncated cost-d bucket would still have retained at least m copies. The same argument gives the exact intersection multiplicity (it cannot reach m unless both groups do). Append the lesser of m and the sum of group multiplicities minus the intersection multiplicity, then reduce the remaining budget. This inductively reproduces the prefix from the full union. The simple dense histogram implementation scans at most r cost buckets. Ordinary inclusion–exclusion and integer clipping are baselines.

## Verification and boundary
219,520 exact comparisons against summaries of explicitly combined, deduplicated synthetic populations. In 34,634 of them with a nonempty stored intersection prefix, naive arithmetic on lengths of clipped prefixes alone gave the wrong length. Two size-two groups each with deficits [1,2] and intersection size one have identical group receipts. If they share the person one short, the union permits zero or one newly qualifying person after two detections. If they share the person two short, the union permits one or two. Intersection size alone is insufficient, even with known group sizes. No empirical, performance, or novelty claim; no permission or authentication claims.

## Program

Standalone [program](replay.js) and [raw output](result.json).
