# Recovering a weighted total from conserved flow reports

Research run: 2026-12-17T00:00Z.

Why: an aggregate may survive a coarse receiver even though its contributing flows do not. Study exact receiver admission rather than estimating the hidden edges. Fixed finite directed multigraph, integral capacities and node net balances, feasible integral flows; receiver asks w·x for fixed integer edge weights. The report gives topology, capacities, balances, weight vector, and a verified feasible representative (which can be checked against the report). It does not tell the receiver the original x. Infeasible and missing-witness cases are not run through the acceptance test.

## Exact criterion and proof
At any feasible representative x, include forward residual arcs with cost w_e where x_e<cap_e and reverse residual arcs with cost -w_e where x_e>0. The receiver answer is exactly identified iff every directed residual cycle has zero cost, iff within each strongly connected component these costs are vertex-potential differences h(v)-h(u). Ignore intercomponent arcs in this check. Necessity: on a nonzero-cost simple directed cycle push one integral unit; the residual capacities allow it, balances do not change and cost changes. A forward/reverse twin of a single edge by itself cancels, so mere existence of a residual directed cycle does not suffice. Sufficiency: the signed difference between any other feasible flow and x converts into a nonnegative residual circulation; following positive edges until a cycle repeats and peeling its bottleneck decomposes it into directed cycles. If every cycle has zero cost, the answer is unchanged. For the potential equivalence, select one vertex per component and define h by a directed path from it. Different path costs would give different closed-walk costs after appending the same return path; closed walks decompose into cycles. Every residual internal edge thus has its required potential difference. Conversely potential differences telescope. This both proves representative independence and supports a compact validity certificate consisting of x and potentials plus computed SCC membership (verify membership, don't trust a supplied partition). Given the flow and using a linear graph SCC algorithm with adjacency lists, the check takes O(V+E) graph operations and arithmetic, excluding integer bit cost and finding a feasible representative. This is an application of the residual-flow optimality argument, not a novelty or timed speed claim. Running two weighted flow optimizations for min and max is a standard exact alternative and gives bounds, which this check does not.

Example: two parallel arcs of capacity one carry net one unit from A to B. Each arc alone is ambiguous, but their sum equals one. Their residual exchange cycle has cost zero for the sum and nonzero cost for either individual arc. Checking determinacy of each nonzero-weight edge separately misses the aggregate.

## Independent finite replay
Four vertices with six arcs including a parallel pair; every capacity in {1,2}; all coefficients in {-1,0,1}; enumerate all flows and group by exact balance. Primary predicate checks residual potential consistency, using tiny-fixture transitive closure to identify internal arcs. Oracle computes the actual weighted expression across every flow in the same fiber. It also checks the predicate from the first and last representatives per fiber. Across 64 profiles, 5,464 fibers and 3,983,256 fiber-objective comparisons, exact agreement. Edge-by-edge determinacy was falsely inconclusive in 297,344 cases. Counts are synthetic; no physical or economics inference. This establishes a receiver-side aggregation check with stated assumptions, rather than reconstructing true edge allocations.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
