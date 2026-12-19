# GURF receiver: exact detection bounds with some visits linked

Nominal run: 2026-12-19 00:00 UTC. No change to frozen V1.

## Why
If the first visits are matched to individuals and later visits provide only totals, determine what evidence that partial linkage adds to the number seen at least k times. A known closed cohort has n individuals, initial linked counts a_i, and later binary visit totals c_j. Attendance has no additional constraints; no independence is assumed.

## Exact endpoint tests
Define FIT(d,b) for exact demands d_i and capacities b_j on the other side of a complete bipartite graph with unit edge capacities. It holds iff for each p the sum of the p largest demands is at most sum_j min(b_j,p). This is the ordinary integral flow cut criterion: fix p demand vertices on the source side, then each capacity vertex contributes the cheaper of p crossing edges or its sink capacity to the cut. The p largest demands are worst.

At least t individuals qualify iff FIT applies to the t deficits max(0,k-a_i) for the largest t initial counts, with later visit totals as capacities. Each choice with t qualified rows induces such feasible demand (drop their surplus detections). Choosing the largest initial counts minimizes the sorted deficits; the assignment problem has no row-specific constraints. After satisfying the deficits, fill each column to its exact total using open cells independently, which cannot undo eligibility.

At most t qualify iff the smallest n-t initial counts are all below k and FIT applies to demands max(0,c_j-t) per visit with capacities k-1-a_i on these n-t rows. Any proposed n-t nonqualifying individuals have these necessary forced demands. The smallest initial counts give the largest capacities, so if some selection works, this one works. For sufficiency, route the excess and fill the remaining min(c_j,t) detections in the t unrestricted rows, independently per visit.

Scan t=0 through n for the two extrema. Every intermediate integer is attainable: swapping a detection between two rows within a column connects the admissible later matrices, and each move changes the qualifying tally by at most one. Monotone feasibility also permits binary searches if needed; no speed advantage was measured.

## Checks and example
The independent oracle enumerated 739,926 binary later matrices with initial counts in {0,1,2}; 157,938 threshold queries across 33,111 model/initial-count/visit-margin fixtures agreed. Four individuals, three visit counts [2,2,1], threshold two: unlinked total permits one or two. If the first two visits saw the same pair, exactly two qualify. If they saw disjoint pairs, exactly one qualifies. This distinguishes where matching information changes the decision, not a claim of arbitrary recovery. Ordinary flow cuts are the theoretical baseline; direct enumeration is the check. No observed data or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
