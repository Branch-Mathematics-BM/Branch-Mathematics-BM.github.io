# Passport receiver: sharp schedule ranges among optimal cutoff scores

Nominal run: 2026-12-19 12:30 UTC. Synthetic; frozen V1 unchanged.

## Why
An exact extrema solver can return a witnessing cutoff schedule, without implying those cutoff ranks are determined by the optimal score. Find which ranks are forced across all optimum schedules under signed difference constraints, even when scoring is flat over vast rank ranges. Use the prior sparse threshold implication graph, whose nodes are only nonzero score changes.

## Method and proof
After a maximum flow, minimum-cut source sets are exactly sets containing the source, excluding the sink, with no residual arc leaving the set. A residual path from the source forces its nodes selected; a residual path to the sink forces its nodes excluded. Thus the set reachable from the source is the smallest minimum-cut source set, and the complement of the vertices that can reach the sink is the largest. All intermediate minimum cuts are between them; not every intermediate set is necessarily admissible.

To recover the coordinatewise least actual optimizer, propagate the original lower bounds plus the smallest cut's selected thresholds along shortest paths as lower cones, and take their coordinatewise maximum. Every optimal schedule must satisfy these lower bounds. The cone reconstruction attains the same score and respects all thresholds excluded by that cut, so the least vector itself is optimal.

For the coordinatewise greatest optimizer, turn thresholds excluded by the largest cut into upper bounds x_i<=t−1. Combine with original upper limits. Let U_i be these tightened bounds. Along any edge path i→j, x_j<=U_i+D(i,j), so the greatest feasible vector under these upper constraints is y_j=min_i(U_i+D(i,j)), by the shortest-path triangle inequalities. This vector is at least any realizing schedule for the largest cut, so it still satisfies all lower bounds and selected thresholds; by construction it cannot cross excluded thresholds. It attains the same optimum, and upper-bounds all optimal schedules. This yields sharp per-coordinate extremes plus two simultaneously attaining schedules. It does not license every intermediate rank or combination: disjoint plateaus with the same score can leave gaps even in one coordinate. A rule “must x_i>=q?” is answered exactly by comparing q with the least/greatest rank, not by one solver witness.

Example: one rank ranges from zero to a billion; objective rises to five at rank 10 and drops back to zero at rank 20. The two sparse graph nodes suffice to return the sharp optimum plateau endpoints 10 and 19, not just one chosen solution at 10.

## Verification
Compared both directions of optimization with exhaustive schedules on 7,200 signed networks: 510,534 trials, 87,450 legal schedules, 4,603 feasible networks. Both coordinatewise optimum vectors agreed with the extrema over all optimal schedules. Nonunique optima occurred in 3,428 direction/network pairs. Standard residual minimum-cut structure and shortest-path propagation are baselines. No runtime, empirical or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
