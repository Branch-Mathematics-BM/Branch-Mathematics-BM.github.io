# Exact alarm-count intervals with rate-linked missing readings

Research run: 2026-12-17T09:00Z.

Why: the prior rate-envelope result only works for monotone outputs, while the alarm-count receiver can lose an alarm when two low runs join. Test the new boundary: fixed integer intervals and asymmetric nonnegative integer rise/drop caps on a time chain, low iff value < integer threshold, known incoming capped low-streak state, and one alarm at the kth low hour of each run. Missing slots have full stated ranges. Caps are assumptions, not inferred sensor laws.

## Gap-free theorem, including boundary state
Attainable alarm counts are exactly all integers between min and max, provided the report is feasible. The same holds when fixing the final native value and/or outgoing capped streak. Fixing final value is a singleton interval. Fixing the trailing capped streak is either impossible or enforces coordinate-wise low/not-low restrictions on a trailing suffix (and possibly the immediately preceding slot), or an all-low block if the required streak extends into the known starting streak; these restrictions just narrow the intervals.

Proof of connectivity: coordinatewise min of two feasible profiles is feasible (each directed inequality x_v≤x_u+w is preserved by taking minima). Join any two via their min. For x≤y, raise x toward y one unit at a time on a block of coordinates. Contract the strongly connected components of zero-cost directed edges; their coordinates must agree and each component is contiguous on a time chain. A deficient block that cannot be incremented due to a tight incoming inequality depends on the source of that inequality; the source must also be deficient because y is feasible. The tight dependency graph on distinct blocks is acyclic: along a cycle tight differences telescope, so nonnegative costs on the cycle are all zero, which would make the blocks one. Choose a deficient block with no prerequisite. Raising it by one stays under y and respects all inequalities by integer slack. Repeat to reach y. A block adjustment either does not change low symbols or flips a uniform contiguous block across the threshold. This joins at most two low runs into one or splits one into at most two, changing the number of runs of length ≥k by at most one. Accounting for the fixed initial low streak as virtual prefix (already credited if capped) does not change this difference bound. Therefore the count values along a path between extremizers hit every intermediate integer. With a nonlocal constraint tying disjoint slots, it can fail: profiles [0,2,0] and [2,2,2] with threshold 1, k=1 arise from equal end readings in {0,2} and center fixed at 2, giving counts {0,2}. Even if end readings may also equal 1, the only counts remain {0,2}. This is why contiguous zero-cost blocks matter.

## Dynamic-programming implementation
At each slot keep min/max alarm count for each exact current native value and capped detector streak. A new value is admissible only in its interval and within both rate inequalities from the prior value; update the streak and add 0 or 1. Exact endpoint extrema follow from the usual layered-path recurrence. The theorem makes each terminal range gap-free; the DP does not assume the two coordinatewise envelope profiles minimize/maximize this nonmonotone target. Stronger cross-time constraints need a new proof or explicit count sets. No field use or speed claim.

## Replay
Independent explicit feasible-path enumeration and alarm scanner, values 0..2, all length-three directed 0/1 rate profiles and a deterministic subset of length-four profiles, all interval boxes, k=1..3, two thresholds and all starting states. 16,416 interval/rate families, 9,604 feasible; 2,856,384 endpoint-cell checks agreed, including 267,338 feasible endpoint cells whose exact count sets had no gaps. Using just the two envelope profiles missed at least one count endpoint in 4,620 unconditioned receiver cases. These are synthetic fixture counts, not sensor statistics.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
