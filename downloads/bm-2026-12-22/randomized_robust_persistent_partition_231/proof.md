# Randomized grouping can remove the symmetric uncertainty penalty

## Why this was run
Runs 228–230 choose one fixed deterministic grouping before learning the true law. Their robust optimum can differ substantially from the best grouping for a known law. This run tests whether choosing a random relabeling of the grouping, independently of the true law, changes that tradeoff.

## Game and exact value
The adversary fixes a categorical law pi before the grouping draw. The planner selects a distribution over fixed partitions into at most L groups. The chosen partition is shared across all simulation stages; after pi is supplied, symbol weights and per-stage conditional laws within each group adjust to preserve the stage marginals exactly. Evaluate expected joint TV over the partition draw (or equivalently the TV of its mixed joint law in this specific diagonal-target, marginal-locked contract). The uncertainty set contains the uniform n-category law; full simplex and all the symmetric boxes of run 229 do. For 1≤L≤n, T≥2, the exact minimax value is

[n−L+1 − (n−L+1)^(2−T)]/n.

An optimal strategy is to choose L−1 singleton identities uniformly among all such subsets of the n identities, then group the remaining ones. The fixed symbol count is per realized partition. This strategy requires the random partition choice to be shared; counting that extra common information against the same symbol budget would define a different problem.

## Proof
For any grouping P, its loss as a function of pi is G_P(pi)=sum_G [(sum pi_i in G)−sum pi_i^T/(sum pi_i in G)^(T−1)], with each zero-mass group contributing zero. This is concave, because mass is linear and the second term is the convex perspective from run 226. Choose any fixed size shape and relabel identities uniformly. Expected G_P is concave and invariant under every permutation of pi. Averaging all permutations of any pi gives the uniform law. Jensen therefore bounds the expected loss at pi by its expected loss at the uniform law. That gives the exact worst value because uniform is included in the uncertainty set.

For any strategy, uniform alone is a lower bound on worst-case expected loss, and every realized partition at uniform has loss at least the deterministic optimum of run 226. Choosing that optimal shape and uniformly relabeling it attains the lower bound. Its worst-case expectation is the stated formula. In this contract each mixed law has every diagonal cell at most the target diagonal mass, so the overlap is linear across partitions; this explains the equivalence between averaging the conditional TVs and computing TV after the partition is mixed out. Other contracts need not have that equality.

If a law can instead be chosen after observing the partition, this guarantee need not hold. In the full simplex, the adversary can place all mass uniformly in the largest realized group. For n=7,L=3,T=3, the best fixed grouping has worst TV 8/9, the randomized singleton-tail strategy has worst expected TV 24/35 with an independently fixed law, but its post-draw worst TV is 24/25. Randomizing therefore changes the information contract rather than disproving the fixed grouping bound.

## Verification and scope
The replay checks average losses for all small group shapes using uniform subsets of each group size, enumerates finite probability-grid laws, and compares against the analytic uniform optimum. Grid checks are finite; concavity gives the continuous guarantee. Synthetic simulation only, no novel priority, field-performance or physical assertion. Frozen V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
