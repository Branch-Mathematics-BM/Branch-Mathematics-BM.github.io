# Exact weighted no-alert completion under a pooled count

## Why this was run
A pooled report can specify how many missing readings are non-low without identifying those readings. A consequence check may also need the cheapest explanation compatible with that pooled total, for example to score competing sensor imputations under additive penalties. This test examines whether the alert engine can return the exact cost for every count without enumerating all completions.

## Scoped result
The input is one ordered window with pinned binary readings and missing readings. One means low; zero means non-low. A sustained low alert means at least k consecutive ones, with k a positive integer. Each missing position has a signed additive cost for becoming zero; its cost for becoming one is normalized to zero. For each exact count t of missing positions assigned zero, the result is the minimum cost among completions without an alert, or null when no such completion exists.

Add free mandatory zeros at positions 0 and n+1. A completed window has no alert exactly when every consecutive zero pair is at distance at most k, including the sentinels. A transition into zero position i therefore uses a predecessor j in [i-k,i-1], also at or after the last mandatory zero strictly before i. The latter restriction prevents skipping a mandatory zero. No transition can land on a pinned one. The initial state is zero cost at position 0 with count zero. At mandatory or terminal zero i take the minimum predecessor cost in the same count layer. At a missing zero i take the minimum predecessor cost from the previous layer and add its signed cost. Induction over position (or over count then position) gives exactness: each feasible path is one completion, and every eligible completion gives a legal path with its exact cost. Negative costs are allowed because positions only advance.

For each count, two monotone queues give the same- and previous-layer minima, as each lower endpoint is nondecreasing and each predecessor is inserted and removed at most once per queue. Time O(n(q+1)) for q missing readings and O(n(q+1)) storage as implemented; only current and previous layers are needed if witnesses are not requested. The direct exhaustive completion solver is the correctness baseline. This is a standard ordered dynamic program with sliding minima, not a novelty or timing claim. One threshold, one window, additive costs, exact pooled count, synthetic tests only. It neither imputes actual outages nor validates a physical hypothesis. Frozen V1 is unchanged.

## Replay (JavaScript)
