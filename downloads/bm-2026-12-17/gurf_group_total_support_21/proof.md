# GURF: group-count and sum receipts with known forbidden pairs

Research run: 2026-12-17T21:30Z.

Why: Assume separate alarm groups export their count distributions and a receiver records the count of both groups combined. A joint tape then has rows by group A count, columns by group B count, and antidiagonal sums by combined count. Can a known restriction on which count pairs are possible turn seemingly compatible integer receipts into a whole-record failure? Yes.

Contract: Finite integer count categories, exact same-draw integer marginal and sum receipt masses, and a declared support mask representing certified impossible pairs. Compare with the same receipt data without that mask. No claim that a physical sensor system has the specific mask. Counts of two groups are scalar summaries, not individual node statuses. Classic baseline: [Gardner and Gritzmann, Discrete Tomography: Determination of Finite Sets by X-rays](https://www.jstor.org/stable/2155510) (row, column and diagonal projections). This replay is a restricted-support example, not a new general tomography theorem.

Four-by-four verified witness: Put one half in each listed support cell of the first fixture. The exact row margins are (1,2,1,1), column margins (1,1,2,1), and sum-category margins (0,1,1,1,1,1,0). Set a=x_(0,1), b=x_(0,2), d=x_(1,1). The full support restriction makes row 0 impose a+b=1, column 1 impose a+d=1, and sum category 2 impose b+d=1. These three equations force a=b=d=1/2; hence no whole records on the declared support, independent of search. Remove the support restriction and the program prints a whole-record assignment with the same receipts. That assignment has positive mass at a pair forbidden under the actual contract. This example matters precisely because the unrestricted solver passes.

Verification: To generate synthetic integer receipt margins that have a fractional witness, enumerate the binary nullspace of all row, column and antidiagonal incidence equations modulo two; each half-filled mask then produces integer margins. Independent bounded DFS over nonnegative integer cells uses all residual line totals; no cap of one per cell is imposed. Verify any returned table directly against the margins. For 3×3, 4×4, 5×5 this enumerated 2, 16 and 512 half-filled support masks, respectively. For 4×4, 2 failed under support, and for 5×5, 70 failed under support. None of the 530 masks in this finite half-witness family produced an unrestricted failure. The latter is a null result for this restricted family, **not** a claim that unrestricted sums are always integral or that these are smallest possible restricted failures. No physical data, speed, inference, or novelty claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
