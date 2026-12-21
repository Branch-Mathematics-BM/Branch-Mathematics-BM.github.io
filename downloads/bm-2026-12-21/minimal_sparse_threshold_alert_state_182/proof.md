# Minimal state for selected nested alert thresholds
2026-12-21 05:00 UTC.

## Why
Run 181 preserves a histogram of capped longest runs. A receiver that asks only for selected thresholds may not need that much state. This run proves which information can be discarded while preserving every requested alert and the last bit needed for adjacent-pair constraints.

## Exact minimum
Let 1 ≤ t_1 < ... < t_J be the requested lengths. For nonempty prefixes and arbitrary future suffixes, the minimum number of reusable deterministic states is 2 + sum_i t_i. Before saturation keep (j,r), where j counts attained thresholds and r is the trailing low run. With next threshold t_(j+1), necessarily 0 ≤ r < t_(j+1). A high resets r to zero; a low increments it and, on equality with the next threshold, increments j. At saturation keep only the last bit. Current threshold results are determined by j, last bit by whether r is positive (or by the stored bit at saturation). These transitions can directly replace the states of the joint flow formulation from run 181.

For reachability when j=0, take a high followed by r lows. For 0<j<J, take t_j lows, a high, and then r lows. Both saturated last bits are reachable by t_J lows, with or without a following high. For separation, different j values or different last bits are already distinguished by the current required output. For equal unsaturated j and r<s, a suffix of t_(j+1)-s consecutive lows crosses the next threshold only from the state with trailing run s. Hence no two states in the count can share a deterministic summary that is correct for all continuations.

For thresholds {4,5}, 17 full longest-run states reduce to 11; for {2,9}, 47 reduce to 13. If every threshold through K is requested there is no reduction compared to the full model. If only final verdicts and no last bit were required, this is not a minimality claim for that different contract. An empty-prefix sentinel may be needed to initialize pair accounting; it is not counted. A fixed finite horizon may admit further layer-specific reductions.

## Independent validation
Used ordinary finite-state partition refinement on the full longest-run machine as a baseline, plus direct word scanning. Checked all 511 nonempty threshold sets from lengths 1 through 9. Compared 405,495 full-state pairs, verified 165,631 separating suffixes for compressed-state pairs, and checked 260,610 complete words across threshold sets. All matched. No speed measurement, cryptographic application, field claim, or frozen V1 change.
