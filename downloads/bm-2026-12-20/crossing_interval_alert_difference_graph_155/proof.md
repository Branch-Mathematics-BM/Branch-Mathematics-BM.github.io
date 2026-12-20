# Run 155: Exact alert decisions under crossing interval totals

December 20, 2026, 15:00 UTC. Synthetic Passport sensor contract and conventional graph comparator; frozen V1 unchanged.

## Why
General crossing group reports can require joint subset-sum state. Test whether reports covering arbitrary contiguous intervals, including crossing intervals, instead allow a polynomial exact comparator for a sustained alert.

## Proof
Let P_i count lows in the first i slots of the completed buffer. For a missing reading the adjacent difference lies between zero and one; for a known reading its difference is fixed at zero or one. An interval report L≤P_b−P_a≤U becomes edges a→b of weight U and b→a of weight −L. Each edge u→v of weight w imposes P_v−P_u≤w. The full system is feasible exactly when its graph has no negative cycle: sum constraints around any cycle to see necessity, and use shortest distances from a zero-edge super-source for sufficiency. Distances are integral; translate to P_0=0, and adjacent constraints make all recovered readings binary. If the graph is inconsistent, report inconsistent evidence, not absence of an alert.

In a consistent graph, all vertices are reachable from every vertex because the adjacent constraints are two-sided. The sharp upper bound on P_b−P_a is d(a,b): each path gives an upper bound, and the distances from a themselves realize equality. The sharp lower bound is −d(b,a). For target k, an alert is possible iff some length-k window has maximum k. A no-alert completion is possible iff the base graph remains feasible after adding edges a→a+k with weight k−1 for all length-k windows; these enforce all avoidances at once. If k exceeds the buffer length there are no such windows. Tight extrema are established separately; no claim is made that unrelated per-window extrema can all be reached together.

As implemented, all-pairs distances take cubic time in the number of buffer positions, then the alert-possible scan is linear for a single k. The no-alert branch uses ordinary Bellman–Ford, at most the number of vertices times the number of edges after adding the window bounds. Negative cycles certify inconsistent reports or impossible no-alert completions; integral potentials witness feasibility. This is standard difference-constraint machinery applied to the typed alert contract, not a BM-only algorithm or a wall-clock comparison. It requires true contiguous interval counts of the same binary variable, with integer bounds.

## Verification
Generate 12,000 deterministic synthetic contracts mixing fixed and missing readings, exact reports and ranges, and sometimes inconsistent constraints. 5,731 have crossing intervals. Independently enumerate all binary buffers, check consistency, compare 196,357 sharp interval ranges and 60,250 two-sided alert classifications, and directly verify recovered potentials. No real sensor data or field accuracy claim.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
