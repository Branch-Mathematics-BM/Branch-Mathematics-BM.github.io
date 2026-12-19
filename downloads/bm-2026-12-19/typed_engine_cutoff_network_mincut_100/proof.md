# Typed execution engine: exact cutoff-network extrema by a minimum cut

Nominal run: 2026-12-19 11:30 UTC. Synthetic; frozen V1 unchanged.

## Why
Connectivity can determine when every total between two extrema occurs, but it does not compute those extrema on a general inequality network. Test exact optimization of a separable score, including nonmonotone per-window alarm counts, over bounded integer cutoff ranks with signed difference constraints. At fixed window cutoff, choose the local lower alarm endpoint when minimizing or upper endpoint when maximizing; choices are disjoint across reset windows. The general test also uses arbitrary integer tables.

## Construction
Normalize individual bands to 0..U_i by subtracting their lower bounds and shifting each edge constant accordingly. Make a node (i,t) for x_i>=t at each t=1..U_i. Imply lower thresholds from higher ones; a closed set of chosen nodes therefore encodes one unique schedule. For x_v<=x_u+c impose (v,t)→(u,t−c), for every t=0..U_v. Rank zero is always true (the source); a consequent above U_u points to the sink (always false); a nonpositive consequent is automatic. If a schedule breaks an original inequality, the implication at t=x_v exposes it, including when x_v=0. Conversely legal schedules satisfy every implication.

For unary objective f_i(t), weight (i,t) by f_i(t)−f_i(t−1), so selected weights telescope to objective minus the sum of baseline values f_i(0). Connect source to positive weights and negative weights to sink, using their magnitudes as capacities. Give all implications capacity 1+sum of absolute finite weights. If some closed schedule exists, the minimum source–sink cut is cheaper than any implication. Its value is the sum of all positive weights minus the weight selected by its source side. Thus the optimal score and a witnessing schedule are exact. A minimum cut at or above the large capacity signals infeasibility. Negate the objective for the minimum. The network is polynomial in the explicit unary table size and implication-edge count; a compact enormous rank range is a different input contract.

These extrema do not give the full set without an extra contiguity result. Two cutoffs constrained equal, each contributing zero or one, produce exactly {0,2}. Standard maximum-weight closure via minimum cut is the baseline, not a new flow theorem.

## Verification
Edmonds–Karp reference solver compared against exhaustive assignment enumeration on 7,200 generated bounded networks with signed constraints and nonmonotone unary tables. 225,568 schedules tried, 34,295 legal, 4,255 feasible networks. Both attained extremal witnesses and infeasibility agreed. 3,309 feasible synthetic cases had holes in objective values. No timing, empirical deployment, or novelty claim; the tables are intentionally arbitrary, not a frequency estimate for sensor alerts.

## Program

Standalone [program](replay.js) and [raw output](result.json).
