# Run 152: Exact frontier for interleaved alert quotas

December 20, 2026, 13:30 UTC. Finite synthetic alert and Passport contract; frozen V1 unchanged.

## Why
Run 151 used one active tally because the quota blocks were contiguous. If the same local totals instead describe interleaved groups, determine exactly what the transferable state must track in that implementation and how large its live map can become.

## Contract and proof
A fixed ordered buffer contains known high and low readings and missing slots. Each missing slot is assigned to exactly one known group j, with U_j missing slots and a trusted exact count b_j of lows among them. Assignments otherwise vary independently; the target is whether a run of k lows has appeared. The state r is the trailing run length with an absorbing top k once an alert occurs. The high map resets to zero except at the absorbing top; the low map increments up to the top. Both are monotone.

At a prefix cut, t_j is the number of slots of group j already read. Its used-low tally is restricted to [max(0,b_j−(U_j−t_j)), min(b_j,t_j)]. Every integer in this interval has both a prefix realization and a suffix completion. Since groups partition the missing slots, any combination of such tallies is jointly feasible. Thus the exact number of live tally keys is Π_j(1+min(t_j,U_j−t_j,b_j,U_j−b_j)). Fixed tallies can be omitted; the replay specifically drops finalized groups. This count is exact for the explicit tally-map implementation, not a lower bound on every method for deciding an alert.

For each key store minimum and maximum attainable r. For each legal next bit apply the monotone transition to both endpoints, then take the minimum and maximum at the new key across incoming branches. This remains exact because suffix feasibility depends on the quota key, not the history achieving either endpoint. At the end the one remaining key gives whether an alert is possible or forced. With two branches per missing slot, a mixed-radix map and unchanged key updates for known readings, expected hash-map work is proportional to the sum of key counts over cuts (ignoring machine-word limits and separate instrumentation); peak stored endpoints are twice the peak key count. The reference code uses safe integer keys and checks the predicted number at each cut.

## Verification
Compare against enumeration of all completions for words up to length six with two missing groups, across all legal quotas and run lengths through n+1. Separately compare two orderings of 12 two-slot groups with one low each. If the first slots of all groups occur before the second slots, the map reaches 4,096 keys and an alert of length three is possible. If the two slots for each group are adjacent, the peak is two keys and three consecutive lows are impossible. These are distinct input orders, not a permissible reordering optimization. Counts are synthetic state-space comparisons, not wall-clock or field evidence. Classical comparator: dynamic programming on a grouped quota frontier and monotone automaton state; brute force supplies the independent reference. Coupled or overlapping group totals are outside this model.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
