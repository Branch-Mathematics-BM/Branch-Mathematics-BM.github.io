# Run 151: Exact sustained-alert transfer under separate contiguous quotas

December 20, 2026, 13:00 UTC. Finite synthetic sensor contract; frozen V1 unchanged.

## Why
Run 150 used a single trusted count of missing lows. Does pooling separate counts preserve the answer, and does its rightmost-point greedy algorithm survive per-block capacity constraints? No to both. The same execution contract still admits an exact two-extreme transfer.

## Contract and proof
Partition a completed ordered buffer into contiguous non-overlapping blocks. In block j exactly b_j missing values are low; all placements satisfying these budgets are legal. Known values are fixed. A run of k consecutive lows can cross block boundaries. Keep state r=0,…,k−1 for the trailing number of lows while no alert has occurred, and r=k as an absorbing alert state. A low increments r with a cap of k. A high resets r to zero unless r=k. Both transitions preserve order.

For each consumed prefix of the current block and each feasible used-low tally b, store the minimum and maximum attainable r. On a known reading apply its monotone transition to the two extrema. On a missing reading take the union of the high branch at tally b and low branch from tally b−1; the new minimum and maximum are the minima and maxima of the branch endpoints. An absent tally is kept absent. Inductively this gives the exact attainable endpoints, not an assertion that every intervening state is attainable. At the block boundary keep the endpoints at b_j, then reset the tally, not r. Contiguity and no other constraints make the next block legal suffixes independent of how the previous tally was met. At the end maximum=k means an alert is possible and minimum=k means an alert is forced. Costs are O(Σ length_j·(b_j+1)) time and O(1+max b_j) working entries; endpoints compress each attainable state set, not the tally space. Interleaved quotas or linked missing bits need additional state.

## Counterexamples and comparison
For [ ? | ? L ] with k=2 and exact missing-low tallies (0,1), only H L L is legal, so an alert is forced. Pooling the counts allows L H L, which avoids the alert. For [ ? | ? ? L ] with k=2 and tallies (0,1), the naive quota-aware rightmost greedy puts a high at position 2 for the first window, exhausting the second block before position 3 is required. H L H L is legal and alert-free. This refutes the naive extension, not conventional interval stabbing under its original global-budget assumptions. Standard finite-state dynamic programming and monotonicity are the mathematical comparator; brute-force replay is the verification baseline. No measured speed or field result.

## Replay
Enumerate all ternary words of lengths two through eight, every two-block split, every legal exact quota pair and alert target through n+1. Directly enumerate placements and compare both state endpoints, pooled alert classifications, and the quota-aware greedy feasibility test. Report disagreements across synthetic query contracts, not unique stations or measured readings.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
