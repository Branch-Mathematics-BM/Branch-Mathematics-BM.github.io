# Run 159: Minimum provider withdrawals that make an alert avoidable

December 20, 2026, 17:00 UTC. Finite synthetic Passport alert contract; frozen V1 unchanged.

## Why
Run 158 protected one sharp interval bound. A forced alert is a joint claim and need not force any particular window: with three lows among four slots, some adjacent pair is low in every legal word, but no fixed pair is low in every word. Test resilience of the whole alert rather than of a chosen witness window.

## Contract and proof
Use the consistent crossing contiguous interval reports of run 155, with each report assigned to one withdrawable provider. Keep fixed readings and binary adjacent-step constraints protected. Add the protected no-alert edges P_{i+k}−P_i≤k−1 at all positions. A report withdrawal makes the alert avoidable iff the modified graph is feasible. When a surviving negative cycle exists, any successful additional withdrawal must remove at least one provider represented on that cycle, since its edges otherwise remain an explicit contradiction. A cycle using only protected edges cannot be repaired along that branch.

Enumerate provider-deletion sets by breadth-first branching on labels from one certified negative cycle, deduplicating sets. At every unresolved set, any successful superset contains one of the chosen labels. Thus there is a branch contained in every minimum successful set until it becomes feasible. The first feasible node has minimum cardinality. Its integral potential recovers an alert-free word. If none succeeds, the alert cannot be avoided under these losses. This is exact for unit-cost providers and remains exponential in the worst case. Standard comparators are Bellman–Ford difference constraints and conflict-guided hitting-set search; the contribution here is their explicit difference between pointwise and joint alert certificates.

Independent direct baseline: for each binary word compatible with protected readings that has no alert, count distinct providers with at least one violated report. Removing exactly those providers makes that word feasible; removing any fewer cannot make that same word feasible. The minimum over words therefore supplies an independent exact answer. Base reports in the experiment were generated to admit a common word, preventing contradictory evidence from being mislabeled forced.

## Verification
Across 3,200 deterministic synthetic contracts with six providers, the graph search matched binary enumeration, checked every recovered potential, and checked all extracted cycles for closure and negative total weight. It evaluated 7,905 provider subsets versus 204,800 from enumerating all 64 per case. This is a workload count for the selected synthetic generator, not latency or a general speed guarantee. The four-slot example separately verifies that no particular alert pair must be forced. No sensor field claim.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
