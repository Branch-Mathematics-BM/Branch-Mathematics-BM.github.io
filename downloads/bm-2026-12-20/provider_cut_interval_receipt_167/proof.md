# Run 167: Provider-cut tolerance for fixed interval receipts

December 20, 2026, 21:30 UTC. Exact finite sensor receipt design; frozen V1 unchanged.

## Why
The report-count guarantees in runs 164–166 separate report units. If a provider supplies many intervals, its loss can erase several at once. Determine the right distance and a sharp small example for that contract.

## Proof
Assign each effective prefix edge one provider label. Keep known readings and initial block counts trusted. Treat one provider transcript as the ordered tuple of all extra reports it returns. Across all base fibers, the minimum distance in provider coordinates equals the minimum number of distinct labels on a nontrivial graph cut. For any prefix difference, compare its unequal-value classes: every edge crossing the cut around a non-root class changes that provider's tuple. Conversely the indicator of either cut side not containing the root is a realizable difference of two hidden words with identical base evidence, as in run 165. Exactly the providers on that cut have different tuples. The same transcript-distance argument therefore requires provider cut size at least 2e+s+1 to handle e arbitrary wrong provider tuples and s identified lost providers. This is a full identity claim; finer alert-only designs need not satisfy it. Independent edge capacities or the minimum number of distinct providers incident to any vertex are not enough.

For N effective vertices, p named providers, and tolerance of any f<p provider erasures, every p−f survivor set needs at least N−1 edges. Summing over survivor sets counts each original edge the same number of times and gives m≥ceil[p(N−1)/(p−f)]. The number of edges is also at least ceil[N(f+1)/2] by singleton cuts. These are lower bounds, not universally tight. For N=5 and p=3, f=1 the first bound is six. The exhibited six distinct edges split as three provider pairs; retaining any two gives a spanning tree. This beats naively storing a full four-edge tree twice if comparing total report instances, but consumes a third provider. A separate graph gives every vertex two or more incident providers yet has a cut bearing only one provider.

## Verification
Enumerate 18,900 labeled designs with two distinct edges per provider and all six effective edges distinct in the five-vertex graph. Compare one attaining design against every within-fiber binary pair and every single-provider erasure for the two-block six-hidden-slot example. Standard comparators: graph cuts counted in labels, group-distance separation, and network connectivity. No real provider availability, independence, or measured service cost is claimed.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
