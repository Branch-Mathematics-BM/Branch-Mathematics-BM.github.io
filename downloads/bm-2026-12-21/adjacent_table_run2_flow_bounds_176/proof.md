# Exact flow bounds for an adjacent-pair alert on any chain

December 21, 2026, 02:00 UTC. Finite stochastic receiver contract; frozen V1 unchanged.

## Why
Run 175 gives an exact four-slot case. Extend to arbitrary length without assuming the pairwise report defines a Markov law. Distinguish sharp bounds from the single value returned by a Markov completion.

## Contract and construction
Assume consistent adjacent binary pair tables and a first-slot marginal, all stated as exact probabilities. The event is any occurrence of two consecutive lows. Put two unalerted nodes (current bit 0 or 1) at each layer. The source feeds the first marginal. Each non-11 edge leads to its next unalerted node and has capacity equal to its pair-table entry. Each 11 edge instead feeds the sink with the same capacity, recording the first alert at that layer. Unalerted mass surviving the last reading also feeds the sink. Route the full unit mass and minimize or maximize flow through the alert exit edges, by unit or negative unit costs on those edges.

Every compatible law induces an admissible flow by separating first-alert transitions from paths still unalerted. Conversely, at each original pair-table entry assign its used flow to unalerted prefixes (those on 11 turn alerted in the next layer), and assign the table's complement to already alerted prefixes. The complement's outgoing mass at any current-bit node equals its reported marginal minus unalerted mass there, and its incoming complement plus first-alert flow gives exactly the same residual by table consistency and conservation. Allocate each current-status subgroup's prefixes across its prescribed outgoing masses. This inductively constructs a full law with the reported tables and the same first-alert mass. Thus min/max costs are sharp, with ordinary min-cost flow as the comparator. Integer-scaled tables yield integral flow optima; the complement allocation can preserve those integral units. A chosen Markov completion is a feasible comparison, not forced by the data. For longer sustained-run targets the unalerted state includes run length and different states can share one pair-report capacity; the single-node-per-bit flow proof does not cover that.

## Verification
Independently enumerate equally weighted multisets at denominators two and three through six slots. Compare exact alert extrema in 20,336 adjacent-table contracts. A five-slot example has sharp range 1/2 to 1; its Markov completion gives 3/4. No field observations, measured hazard, or speed claim.
