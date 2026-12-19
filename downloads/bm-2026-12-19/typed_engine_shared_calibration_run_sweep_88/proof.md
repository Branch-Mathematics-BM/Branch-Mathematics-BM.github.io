# Typed execution engine: exact alarm counts under shared calibration uncertainty

Nominal run: 2026-12-19 05:30 UTC. Synthetic numeric sequences, frozen V1 unchanged.

## Why
Earlier missing-reading runs treated uncertainty per slot or imposed separate risk contracts. Test known readings under one shared, bounded additive calibration bias. The receiver needs to count contiguous low spells of length at least k, one alarm per maximal spell, and must not replace common calibration with independent slot choices. For fixed threshold T, condition x_i+b<=T is equivalent to x_i<=theta=T−b, so the attainable effective cutoffs lie in one interval. No probability or independence assumption.

## Exact algorithm
Sweep cutoffs in ascending reading order. When a reading becomes low, activate that position on the time path, merge it into each adjacent active component, and maintain the number of connected low components of size at least k. For each union, subtract the indicator from each old component and add the indicator for the combined size. Activating a singleton contributes immediately when k=1. Each active component is exactly a maximal low spell. Commit the tally only after the entire equal-value batch, because no legal shared cutoff can activate just a proper subset of tied readings. The inactive state yields zero below the minimum; the inclusive threshold uses the completed batch at equality.

For [L,U], inspect the tally at L and every distinct breakpoint in (L,U]. This yields the complete finite attainable set, with min/max as a convenient enclosure. Do not assume intervening integer counts are attainable. Example: [0,2,0], k=1 and cutoff in [−1,0] produces {0,2}, not 1. Example for nonmonotonicity: [0,0,2,0,0], k=2, interval [−1,2]. Endpoints give zero and one, but cutoff zero gives two (the middle reading later joins both spells). Thus endpoint evaluation alone is unsound for maximal-spell counts.

Sort n readings and apply a disjoint-set structure during neighbor merges, with O(n log n) time and O(n) memory for the whole step trace. The ordinary baseline re-scans the series at each distinct cutoff (O(nD) for D distinct cutoffs); no wall-clock claim. This does not apply to independently drifting biases, a changing threshold schedule, or unknown recorded values without an additional model.

## Verification
Exhaustively tested all 9,840 length-one-through-eight ternary series, all spell lengths including one above series length, and bounded cutoff intervals with integer boundaries (-1 through 3). Ordinary direct scan compared at 418,260 cutoffs and 1,254,780 interval-extrema queries. Agreement in every case. Standard offline component sweep; no novelty or empirical claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
