# Typed execution engine: exact detection summaries on a join tree

Nominal run: 2026-12-19 04:00 UTC. Synthetic cohorts; frozen V1 unchanged.

## Why
An arbitrary overlap system can require higher-order evidence. Test whether known structure on group membership lets the engine compute the same pooled singleton-visit result with fewer input reports. Each person has one consistent deficit across groups. Future visits have at most one detection, with total budget at most r. Use the previous exact receipt: nonempty flag, baseline qualifying tally q, longest sorted prefix of positive deficits affordable within r, and when q=0 only, capacity C clipped at r.

## Result
Suppose the groups are nodes of a known tree and each individual's membership nodes form a connected subtree. The m group receipts plus the m−1 receipts of the intersections on tree edges suffice. For any additive person weight w, its total over the union equals the sum of totals over groups minus the sum over edge intersections: each individual belonging to k group nodes appears in exactly k−1 of their edge intersections. This is ordinary running-intersection accounting.

Compute union q with this signed sum; OR the group flags. When q=0, saturation of any group C implies saturation of the union. Otherwise the group capacities are exact, all edge capacities are exact as subsets of groups, and the signed sum is exact before clipping. If q>0 no capacity is needed. For each ascending positive deficit d, let m_d be floor(global remaining budget/d). If a group prefix already shows m_d copies of d, append just m_d and stop. Otherwise, the smaller deficits spent in each group fit within the smaller-deficit spend of the union, so any truncated group bucket would have shown at least m_d copies. Thus every relevant group count, and every edge count as a subset, is exact. Apply the signed sum to these counts and take at most m_d copies, iterating until the budget is used. This reproduces the direct union receipt. Number of input reports is linear in group count under the certificate, compared with enumerating all subset intersections; no wall-clock claim.

## Boundary and verification
A tree of report channels alone does not establish the connected-membership condition. On a path A–B–C, one person in A and C only looks identical in the three individual reports and two edge reports to two distinct people, one in A and one in C. Both have deficit one: the two-detection maximum is one versus two. The missing condition is not inferable from these receipts. Replayed 140,000 exact reconstruction comparisons across 14,000 deterministic generated populations and four trees; direct baseline explicitly kept one row per person. No field or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
