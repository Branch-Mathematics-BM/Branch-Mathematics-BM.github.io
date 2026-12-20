# Run 160: Minimum-cost versus fewest provider withdrawals

December 20, 2026, 17:30 UTC. Finite synthetic Passport alert contract; frozen V1 unchanged.

## Why
Run 159 assumed all provider losses were equivalent. Test if minimizing the number of lost providers also finds the cheapest way to make a forced alert avoidable when loss costs differ.

## Proof
Keep the same consistent interval-report graph, protected binary and known-reading constraints, and protected no-alert edges. Give each withdrawable provider a fixed nonnegative additive cost. A negative cycle in the surviving graph forces any feasible deletion superset to remove at least one provider from that cycle. Branch on those providers; if a cycle has only protected edges, discard the branch. Use an open set ordered by cumulative cost, with repeated deletion sets deduplicated. Every minimum-cost feasible set has a path of subsets in this search: at each infeasible subset the certified cycle supplies a branch inside that set. Costs are nondecreasing along this path, including zero-cost edges, so the first feasible set removed from the queue is cost-optimal. The subset is a feasibility witness, alongside its integral potential. Worst-case subset count remains exponential. Provider costs represent a specified mathematical model, not measured likelihood, money, or an independence assumption.

For a concrete distinction, take positions 1–5 with position 3 fixed high and target two consecutive lows. Provider A of cost 9 says positions 1 and 4 are low; provider B of cost 1 says position 2 is low; provider C of cost 1 says position 5 is low. All reports together force two low pairs. Removing A alone allows a no-alert word, so one loss suffices by count; keeping A and withdrawing B and C costs only 2. No cheaper choice exists because each pair needs one report withdrawn. Correlated losses beyond the explicit provider bundles and nonlinear joint costs are outside this proof.

## Verification and baseline
Independently enumerate all binary no-alert words and charge the sum of distinct provider costs whose reports each word violates. This is exact because those and only those provider losses are required for that word. Compare both cost and count objectives on 3,000 deterministic synthetic contracts, including zero costs, plus the explicit example. In ten synthetic contracts the optimum cost was strictly below the best cost among all minimum-count choices. Standard comparison: uniform-cost search, Bellman–Ford cycle witnesses, and exhaustive word checks. No wall-clock or domain-performance claim.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
