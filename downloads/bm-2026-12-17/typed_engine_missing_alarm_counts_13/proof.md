# Exact alarm-count intervals under missing inputs

Research run: 2026-12-17T04:00Z.

Why: the prior run-existence receiver could fill every missing hour as low to get a sharp upper bound on longest run. That shortcut is not valid for *how many* alarms fire, because one new low hour can join two runs and suppress one alarm. Consider the preceding complete-binary detector: alarm at the kth consecutive low, once per run, known incoming capped state x. Missing symbols permit either binary value without cross-symbol completion constraints.

## Theorem and exact composition
For a specified incoming state x and optional specified outgoing state y, every integer between minimum and maximum alarm count is attainable, unless the endpoint condition is impossible. To prove it, prefix the block by x low symbols and subtract one alarm if x=k. Ordinary count is then the number of maximal low runs of length at least k. Flipping one missing symbol joins two adjacent low runs into one or splits one into two; the number of qualifying runs changes by at most one. Unconditional completions form a binary cube. Conditional completions at y also form a cube (or are empty): if y<k and y<n, enforce y trailing lows and a preceding reset; if y<k and y≥n, require all n lows and x+n=y. If y=k, require the last k symbols low when n≥k; when n<k require all symbols low and x+n≥k. Together with the original observations these are just coordinate restrictions. A path between minimizing and maximizing vertices flips one free bit at a time, so no integer count between extrema can be skipped.

Implement each block as a matrix indexed by incoming and outgoing states: an impossible cell is empty, otherwise store exact min/max. Concatenate using every compatible intermediate state y; lower bound is minimum over summands of lower bounds, upper is maximum over sums of upper bounds. Each extremum is exact because block completions independently concatenate conditioned on the shared state. The theorem ensures the envelope has no false intermediate counts for the combined block, though arbitrary nondeterministic weighted transducers can have gaps. Dropping y before composing can create incompatible joins, so unconditional extrema are only for answering the final receiver. Standard min/max path DP is the appropriate baseline for one whole pass; the block interface enables reuse, not evidence of speedup. No sensor probability or operational claim.

Example k=2, x=0, ?1?11 gives one alarm from both filling choices all-zero and all-one; filling the first missing symbol 1 and the second 0 instead gives two. Conversely, for 11?110?1 with k=2, both uniform fills give two, and filling (1,0) gives one. An empty row/cell means infeasible, not zero.

## Replay
For every ternary word through length 7, k=1..5 and every incoming state, enumerate all binary completions independently, directly scan alarm counts, check every incoming/outgoing cell and ensure every count in the claimed intervals is attainable. Also verify every split against matrix composition. 16,400 blocks; 295,200 endpoint cells, 112,592 feasible; 123,020 split checks. Both uniform imputations missed at least one true extremum in 5,095 word/threshold/incoming combinations. Synthetic counts are not real-data outage rates.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
