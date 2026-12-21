# Exact certificate refresh with replacement costs
2026-12-21 10:00 UTC.

## Why
Run 191 showed that retaining every prior point can accumulate needless cost. This follow-up lets the receiver refresh but charges explicitly for adding or withdrawing points. It asks whether exact interval coverage can still be solved without searching all subsets.

## Contract and reduction
Every point has nonnegative active cost w, addition cost a and removal cost r; all costs are separate per point. Begin with an old active set O. The new set S must hit each current interval. Some old points may be locked active; some points may be unavailable. Minimize the active cost of S, plus additions in S outside O, plus removals in O outside S. This is a one-time refresh, not a forecast or optimization over unknown future batches.

Rewrite cost as the constant sum of removal costs over O, plus a coefficient for each selected point. The coefficient is w-r for an old point and w+a for a previously inactive point. A locked unavailable point makes the contract infeasible. Otherwise include the locked points and all allowed points with strictly negative coefficients: adding such an allowed point preserves coverage and strictly improves cost. Fold them into the constant and drop covered intervals. Delete unavailable points and compress the remaining optional coordinates in their original order. Every surviving interval maps to one contiguous range on these coordinates; an empty range certifies infeasibility. The remaining coefficients are nonnegative and the run 190 interval algorithm finds their exact optimum in O(n+m), including rank and coverage checks. This transformation depends on additive, separable costs and monotone interval coverage; neither group-change costs nor a cap on simultaneous active points is modeled.

## Replay and scope
The optimized solver matched an independent direct objective evaluation over all subsets in 24,000 seeded cases: 19,981 feasible and 4,019 infeasible. In 12,246 feasible cases a point was beneficial to retain despite not being locked. In the explicit three-point case, the old set is {0,2}; requirement [1,2]; active costs [2,4,5]; removal costs [3,0,0]; addition costs zero. A fresh cover ignoring switch costs selects {1}, but its true refresh cost is 7. Keeping the old set also costs 7. Exact refresh chooses {0,1} with cost 6. This is a synthetic contract result, not a timing claim, an implementation of security enforcement, or a frozen V1 change.
