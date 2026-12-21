# Shared execution state for nested sustained alerts
2026-12-21 04:30 UTC.

## Why
Run 180 demonstrated that reporting one sharp probability interval per alert threshold can give an impossible combination. This run develops a reusable state model for preserving the complete joint alert answer with a single set of shared adjacent pair totals.

## Exact model
Let K be the largest target length. Before reaching K consecutive lows, keep (m,r), where m is the longest low run so far and r is the current trailing low run, with 0 ≤ r ≤ m < K. Reading a high sets r to zero. Reading a low increments r. Update m to the larger of m and r. Once m reaches K, all target alerts have occurred; retain only the last bit in the saturated state, since the next adjacent-pair report still depends on it. The total state bound is K(K+1)/2+2 per layer, independent of word length.

Use one nonnegative flow variable for each permitted state transition at each time. Initialize from the first-slot marginal in the first table. At every layer conserve mass by state. For each reported adjacent pair, constrain the sum of the corresponding transition flows to its reported mass. A pair-table count is shared across states, not available to each state separately. The terminal histogram records the capped longest run. Summing terminal bins at or above each threshold gives the entire vector of alert probabilities.

Any law on full words supplies such a flow by adding its word masses. Conversely, a feasible state flow decomposes into paths because layers are acyclic: take a positive flow path to the final layer, subtract the minimum along it, and repeat. Each path represents a full bit word under the deterministic state update. Its mass contributes exactly its traversed edges and terminal bin, so the reconstructed law reproduces the joint answer and all tables. If flows start integral, path subtraction preserves integrality. This proves equality of unrestricted real feasible regions and, separately, equality on each common integer grid. It does not imply that a grid on which the inputs lie captures the unrestricted region.

## Replay and comparison
The integer implementation enumerates allocations grouped by state, deduplicating equivalent occupancy vectors after each table. The independent comparator enumerates complete word multisets, derives their pair observations and capped longest runs directly, then groups by observation. The two methods agreed on the entire histogram set for each of 39,134 contract/cap cases: 70,590 multiset/cap instances and 52,973 distinct histograms counted within contracts. Tested all two-unit contracts through length seven and three-unit contracts through length five, with caps 2 through the smaller of five and the word length. Run 180's six-unit input also reproduced all six four-/five-slot grid pairs and returned 16 full five-cap histograms.

The conventional comparator for unrestricted optimization is a layered linear program with side constraints. The conservation proof establishes the formulation; this replay tests grid semantics only. The per-layer state bound is not a timing benchmark or proof the set of occupancy vectors is small. No novelty, field inference, or frozen V1 change is claimed.
