# Foundation crosswalk 02: a jointly observed stochastic export is not its separate Passport margins

Research run: 2026-12-17T15:00Z.

Why: Reconcile the export, Root admission, and receiver sufficiency primitives at a dependency boundary where different receivers examine the same random realization. Can accepting or preserving every proper subset of receiver replies establish that the joint reply can be recovered? No, even if all lower-order joint laws are exact.

Source dependency: frozen Branch Mathematics V1 Canonical Foundation blob 595ef7739f513d3dc944f733aca4e80327222636, sections 2–6, distinguishes a typed export from receiver-relative Root acceptance. The deterministic predicate Passport separates applicability and acceptance. Additive model here: a declared stochastic kernel produces one realized export; receivers apply typed predicates to that same draw, with an explicitly declared status alphabet (binary in the minimal examples; one can use separate not-applicable/rejected/accepted symbols). Nothing here revises the V1 definitions or says a probability of admission is itself approval. These are law-level sufficiency statements under a specified kernel. Repeated independent draws, destructive measurements, changing kernels and field estimates are not covered.

Formalization: For each native world s the same-draw status tuple has joint law p_s on the product of n finite alphabets of sizes d_i≥2. A proposed quotient identifies worlds with the same summary tag. It is sufficient for the entire tuple iff p_s is constant on each fibre; for one specified scalar task only, equality of its expectation is enough. Equality of all leave-one-receiver-out marginals lets p_s−p_t be any feasible perturbation in the kernel of the line sums, not necessarily zero. Complete law tables are necessary to answer arbitrary event queries (point events recover them), but no claim that storing a dense table is necessary.

Exact kernel: Dimension ∏(d_i−1). In each axis pick its final symbol as pivot. Products of axis contrasts (indicator at each nonpivot symbol minus indicator at the pivot) have zero line sums and restrict to the identity on the all-nonpivot cells. Any zero-line-sum array is determined by that interior: solve a cell with at least one pivot from the corresponding zero line sum; its nonpivot alternatives have one fewer pivot. Thus the contrasts form a basis. A nonzero difference must have support at least 2^n: along one axis it needs at least two nonzero slices since their sum is zero, and each such slice is itself zero-line-sum in the remaining axes. The one-axis base needs at least two entries. The bound is sharp: one contrast product has exactly 2^n nonzero entries, and its positive and negative parts normalize to two probability laws. On a binary cube those laws are uniform even and odd parity. All proper marginals agree, but the event even parity has probabilities 1 and 0. Multiplying separate margins fabricates probability 1/2 for both; that calculation corresponds to a different sampling contract.

Baseline: Fixed-margin contingency-table kernels are established mathematics; compare [Diaconis and Sturmfels](https://statistics.stanford.edu/technical-reports/algebraic-algorithms-sampling-conditional-distributions). The takeaway is a precise prerequisite in the BM-to-Passport-to-GURF interface, not novelty for marginal kernels, and not a Markov basis or a stochastic compilation speed claim.

Verification: Exhaustively enumerate 29,630 integer-mass laws (total mass four in each tested shape, divided by four for probabilities) on five Cartesian products. Group independently by direct marginal sums, then verify all 546 colliding pairs reconstruct via the contrast basis and meet the support lower bound. Both binary and ternary fixtures attained the predicted support bound in the tested shapes. Verify the sharp normalized parity worlds through eight receivers, including the numerical effect of independent imputation. Updated crosswalk: record whether a receipt preserves a single output, proper-subset marginals, or a complete same-draw law. Do not infer joint recoverability from locally reproduced reports.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
