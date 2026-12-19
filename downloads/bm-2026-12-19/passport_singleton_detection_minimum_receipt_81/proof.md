# Passport receiver: minimum receipt for anonymous singleton visit budgets

Nominal run 2026-12-19 02:00 UTC. Synthetic fixed cohort. Frozen V1 unchanged.

## Why
The previous run gives exact endpoints for each singleton-visit total. Now identify which initial records can share the same receipt across all possible totals up to a known horizon r. No visit detects more than one individual; visits with a detection are counted by t. Any individual may receive any of these detections, and the same individual can receive detections on different visits. The receiver asks for the entire set of attainable threshold tallies.

## Sharp equivalence
Let q be the number already at threshold. Sort positive deficits d_i ascending. Record (1) q, (2) the list P of cumulative sums of these deficits that do not exceed r, and (3) if q=0 only, C=min(r,sum_i(d_i−1)). The same receipt means exactly the same answer table for all t=0,...,r.

Upper endpoint = q plus the number of entries of P no greater than t: each new qualifier costs its own deficit, so buying the cheapest ones first maximizes their count. Unused detections can be assigned arbitrarily.

Lower endpoint = q if q>0 (assign everything to an already qualified row). If q=0, the minimum is zero through total sum_i(d_i−1), because the receiver can allocate those detections without any row crossing threshold. Above that total at least one row qualifies, and assigning every detection to one row ensures at most one does. Since one reassignment changes the tally by at most one and the space of assignments is connected, no gaps in the answer set are possible.

Conversely, the query at t=0 gives q; the upper endpoint jumps exactly at the entries of P; when q=0 the lower endpoint jumps at C+1 if C<r and never otherwise. Thus these receipts identify the exact response equivalence classes; a fixed-width implementation can encode their ranks given the attainable prefix set. No closed-form alphabet size is claimed.

Example at r=2: [2,2] and [2,3] have distinct reachable-deficit histograms but identical full answer tables. In contrast [1,2] and [1,3] have identical upper endpoints, yet two detections force one person to qualify only for [1,2]. Retaining only the upper budget staircase would lose a definite conclusion.

## Reproduction and scope
Independent exhaustive assignment oracle checked 2,781,354 words, 19,152 budget queries and 5,472 initial deficit profiles in 150 parameter settings. Both directions of the tag/equivalence relation tested, as well as all possible answers individually. Ordinary greedy budget and direct assignment enumeration are the baselines. No identity or chronology reconstruction, no attendance restrictions, and no measured compression or runtime claim for field data.

## Program

Standalone [program](replay.js) and [raw output](result.json).
