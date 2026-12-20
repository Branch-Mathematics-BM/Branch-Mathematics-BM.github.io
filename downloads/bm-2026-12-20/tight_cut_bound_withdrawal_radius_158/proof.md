# Run 158: Exact withdrawal tolerance for a cached bound

December 20, 2026, 16:30 UTC. Finite synthetic Passport interval contract; frozen V1 unchanged.

## Why
Run 157 certified survival for a named batch of withdrawals. Before knowing which evidence is lost, determine how many independent bound-edge withdrawals the old sharp value can tolerate. Test what fails when losses are coupled by provider.

## Proof
For a fixed source s and target t, retain only edges tight for the exact old distance row from s. By run 157, the old bound fails precisely when surviving tight edges no longer connect s to t. If each withdrawable bound edge is a separate unit and protected edges cannot be withdrawn, assign capacity one to each withdrawable edge and capacity m+1 to protected edges, with m the number of withdrawable edges in the original graph. When max flow is at most m, its value equals the smallest count of withdrawals that can change this bound by max-flow/min-cut. When max flow reaches m+1, no allowed subset can break the bound. In the finite case, a bound with cut size c survives any batch of fewer than c edge withdrawals; a cut of size c is a witness that this guarantee is sharp. For the pair of upper and lower interval bounds, take the smaller of the separate withdrawal numbers for s→t and t→s to guarantee preserving both. This is about exact old bounds, not the eventual size of any change.

If one provider withdrawal removes several edges, the unit-edge result does not count providers. Two distinct duplicate reports can each support an upper bound of zero for one binary slot. Their two eligible edges require two separate withdrawals to loosen it, but one common provider loss may remove both. Preserve evidence identity and the allowed failure unit; do not infer independence from identical numbers or from independently addressable edges. This experiment enumerates small provider subsets, not a general efficient solve for coupled losses.

## Verification
Compare the standard max-flow calculation on tight edges with full graph recomputation under all nonempty subsets of eight synthetic optional edge withdrawals and the corresponding four two-edge provider groups. Across 450 contracts and 9,736 ordered bounds, 303 ordered bounds had a strictly smaller provider-loss radius. Distinct upper/lower edges of one report must be grouped if the contract withdraws the report as a single unit. Counts are synthetic checks, not study data, likelihoods, or latency claims.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
