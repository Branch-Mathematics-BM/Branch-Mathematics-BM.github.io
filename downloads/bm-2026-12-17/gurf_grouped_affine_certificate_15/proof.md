# GURF: rejection under one grouped calibration failure

Research run: 2026-12-17T14:30Z.

Why: A single bad sensor can invalidate several rows at once. Verify whether the six-reading certificate for one suspect row survives grouping observations by failure domain. It does not: at least seven readings can be necessary here, while six groups suffice. Proven upper bound twelve readings, not claimed sharp; exact worst case is open here.

Contract: Known x, one fixed affine calibration with gain in [1,4] and free offset, and closed row intervals. Each report belongs to exactly one known group. Deleting a group removes all of its reports; at most one group may be removed. A fit means consistency only. Not an operational or statistical guarantee, and it does not cover overlapping groups.

Proof: Form ordinary infeasible cores of at most three rows (planar Helly for the strips clipped by the gain range). Replacing each row by its group label yields a set of at most three groups per core. A group deletion repairs the original record iff its label is in every such core-label set; otherwise an ordinary core survives. To reject, choose an inclusion-minimal collection of k label sets with empty intersection. For each set there is a group label omitted there and contained in all the other sets; those k labels are distinct, so k≤4. Thus the union uses at most k+k(3−(k−1))≤6 groups. Retaining the original rows of these k cores requires at most 3k≤12 rows and gives a sound grouped rejection certificate. The six-group argument is an application of classical tolerant Helly methods (see [Kim and Lew](https://link.springer.com/article/10.1007/s00493-023-00044-5)); the row and group bounds are different because the same group label can come from different rows.

Seven-row lower witness: the printed rows are [input,lower,upper,group]. Direct group deletion rejects every option. Independent line-arrangement feasibility also rejects each group deletion. Removing any one row allows at least one group deletion to succeed, with allowed groups printed by row index. By monotonicity no subset of six or fewer can certify rejection. This disproves transfer of the single-report six-reading bound, not the six-group bound.

Verification: Direct group-deletion feasibility agreed with ordinary-core label intersection on 30,000 deterministic pseudorandom fixtures, including 20,528 grouped rejects. Certificate sizes report greedy inclusion-minimal certificates, not globally minimum counts for entire fixtures. The seven-row witness is itself inclusion-minimal. For the same rows, one-row tolerance rejected while grouped tolerance accepted in 5,728 fixtures, and never the reverse; this is a mathematical direction of containment, not a field rate. All observed numbers are synthetic. Naive cubic core enumeration is an independent logical comparator with shared exact ordinary feasibility, not an optimized grouped solver; the explicit seven-row witness additionally uses an independent ordinary arrangement oracle (critical slope endpoints and line crossings).

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
