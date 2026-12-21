# Sharp cost of append-only alert certificates
2026-12-21 09:30 UTC.

## Why
The prior joint cover can be recomputed when another alert receiver joins. Some contracts instead promise never to withdraw previously selected certificate points. This run separates the exact incremental task from recomputing the best joint cover, and checks how much retention can cost.

## Contract and result
A fixed finite edge set has fixed nonnegative costs. New interval batches accumulate. Selected points cover the intervals they touch; once committed, a point cannot be removed. At each arrival minimize the cost of the new points conditional on commitments. Discard newly arrived intervals already hit by retained points, then solve the residual interval cover exactly. No retained point lies inside any residual interval, so residual optimum costs are genuinely new; conversely every viable extension covers that residual. Thus this greedy-in-time policy is exactly optimal for each conditional extension, not an offline optimum for the full stream.

Let OPT_r be the unconstrained optimum for requests through batch r, with batch 1 counted. The cumulative paid weight after r minimum-cost extensions is at most r·OPT_r. For each step i≤r, the final offline optimum also covers the residual at i. Its total cost therefore bounds the optimal additional cost at that step. Summing establishes the bound even when OPT_r is zero. After just one update the factor is two. Over unbounded arrivals the policy has no constant ratio, even for nested intervals with all unique local optima.

For tightness use r edges indexed 0 through r-1, weights M+i, and successive singleton batches containing interval [i,r-1], for i from 0 through r-1. Every new interval excludes all previously retained points and uniquely prefers its left endpoint. The cumulative cost is rM+r(r-1)/2. The offline optimum selects only the last edge at cost M+r-1. Their ratio tends to r as M grows. With permission to replace the active certificate, the exact joint solver can instead recompute on all accumulated intervals; that is a different receiver contract. These are raw certificate costs before any probability clipping, not a claim that actual risk multiplies.

## Replay
Across 10,000 seeded streams and 40,155 batch arrivals, optimized residual covers and full recomputation matched constrained and unconstrained exhaustive baselines. The retention cost was strictly above fresh optimum at 5,632 arrivals. At 100 nested arrivals the retained cost is 10,004,950 versus 100,099 offline. The exact per-stage tests, construction parameters and raw aggregates are below. No timing, novelty, or frozen V1 change is claimed.
