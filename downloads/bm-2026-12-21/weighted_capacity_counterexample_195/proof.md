# Weighted capacity breaks the one-spare-item heuristic
2026-12-21 11:30 UTC.

## Why
Run 194 gives a sharp one-slot guarantee in unit cardinality. It is tempting to replace “one slot” by the weight of the largest changing point. This run tests that claim with unequal resource weights and persistent interval multiplicities.

## Exact finite comparator
Keep common points locked and use only endpoint points. For a once-only plan, each state is its subset of completed endpoint additions/removals. The active set follows deterministically from that subset. In the acyclic subset graph, discard infeasible states; a feasible state's least attainable peak is the larger of its own weight and the minimum predecessor peak. This follows by taking the last move of any plan. The replay checks the result against independent reachability at the claimed cap and just below, and replays the actual path. The exact comparator is exponential in the number of changing points, not proposed as the large-instance implementation.

## Counterexample with a hand-checkable lower bound
Seven ordered points 0 through 6 have weights [8,9,8,9,1,1,2]. Old points are {0,2,4,5,6}; target points {1,3,4,5}; common points 4 and 5 are locked. Inclusive intervals and minimum active counts are [0,1]:1, [0,3]:2, [1,6]:4, and [3,6]:3. Endpoint weights are both 20 and the largest changing point weighs 9. Nonetheless peak 29 is impossible.

Before any new point appears, no old point can be removed. If 1 appears first, 6 must stay until 3 is added and at least one of 0 and 2 must stay because [0,3] needs two points. If 3 appears first, 0 must stay until 1 is added and at least one of 2 and 6 must stay because [1,6] needs four points. In either case just before a second new point is added, the active weight is at least 21 (the two locked points, the first new point of weight 9, and old weight at least 10). Thus its addition reaches at least 30. The plan add 3, remove 2, add 1, remove 6, remove 0 has weights 20→29→21→30→28→20 and meets every demand. With common points locked, the same first-coexistence lower bound does not rely on the once-only restriction.

## Replay and scope
Across 18,000 seeded once-only problems up to eleven points, finite bottleneck dynamic programming agreed with the fixed-capacity reachability checks. The unit-slot directional plan had strictly higher weighted peak in 9,812 cases. One sampled contract disproved the largest-changing-point heuristic; greedy witness reduction yielded the seven-point example above, verified again separately. This distinguishes unit slots from weighted staging capacity. No general weighted upper bound beyond add-all/remove-all is claimed here; no runtime, field, or frozen V1 change.
