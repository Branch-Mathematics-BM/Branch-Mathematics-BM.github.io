# Discrete convexity of weighted interval-quota completion costs

## Why this was run
Run 213 returned the cheapest no-alert completion for each exact pooled count. This run asks whether those costs have a structure an execution engine can use to answer count tradeoff questions, and what breaks if the requirements no longer use consecutive readings.

## Result and proof
On an ordered finite set of optional positions, select t distinct points at signed additive cost. Each interval requires at least its stated integer quota. Write C(t) for the minimum cost, undefined when infeasible. If there is any feasible selection, the feasible sizes are consecutive up to the total number of positions: adding points preserves all lower quotas.

For feasible t-1 and t+1, combine two respective minimum-cost selections as a sorted multiset, preserving both copies of any common point. Alternate occurrences between two recipients. Each receives t points. No recipient gets a duplicate because equal adjacent occurrences go to different recipients. All occurrences belonging to any interval form one contiguous segment; if its quota is d then the segment contains at least 2d occurrences. Alternation gives at least d to both. Each split selection is thus feasible and the sum of their costs remains C(t-1)+C(t+1). Therefore 2C(t) is no larger than that sum. The marginal cost C(t)-C(t-1) is nondecreasing on the feasible interval.

The argument covers the single-window no-alert model after discarding intervals that already contain a pinned zero and restricting surviving intervals to the ordered missing positions. It also handles multiple no-alert windows and quotas if they refer to that same order. A separate exact pooled count constraint per overlapping subwindow is not claimed here. The result implies every feasible t minimizes C(s)+lambda*s for some count penalty lambda, with ties possible: choose negative lambda between the left and right marginal costs at t (or use a one-sided bound at an endpoint). A single penalized optimum does not necessarily identify the requested count under ties.

The interval assumption matters. Take one center point of cost 0 and three leaves of cost -1. Require at least one point from each center-leaf pair. Costs for sizes 1, 2, 3 are 0, -1, -3, violating convexity at 2. These pairs cannot all be intervals in one linear order because a point has at most two immediate neighbors. The replay independently discovers a noninterval counterexample.

## Scope
Exact finite additive result; no field data, timing, novelty, or physical claims. Exhaustive enumeration is the baseline; the alternating split is verified on seeded synthetic contracts. V1 is unchanged.

## Replay (JavaScript)
