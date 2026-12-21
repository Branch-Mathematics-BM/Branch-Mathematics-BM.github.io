# Optimal deterministic Passport groups need not be contiguous
2026-12-21 19:00 UTC.

## Why
Even after choosing deterministic encoding, an implementation might sort the private masses and restrict decoder groups to contiguous segments for easier optimization. This run tests whether that restriction is valid under the shared-background contract.

## General lower bound and tractable group slice
For a group of k targets with private masses alpha_i, one decoder with total private mass t must put at least max(0,t-delta) on the private support of any chosen target j to stay within TV delta. The total mass available to the other k-1 private supports is therefore at most delta. Each needs at least alpha_i-delta, giving delta≥sum_{i≠j}alpha_i/k. Taking j with smallest mass is strongest. When delta is no greater than the group's minimum mass and the group's mass range is at most delta, run 208's best total-mass test uses t equal to the minimum mass, and the same inequality becomes sufficient. In this regime it is an exact group feasibility criterion.

## Strict counterexample
Six contexts have sorted private masses (0.7,0.7,0.7,0.7,0.8,0.8). With two deterministic symbols, two mixed triples (0.7,0.7,0.8) attain uniform joint TV 1/2. Each decoder can use common mass 0.3 and masses 0.2,0.2,0.3 on its three distinct private supports. No lower error is possible: any group of at least four needs at least 3·0.7/4=0.525 by the general lower bound, and if both groups have size three then at least one includes a 0.8 and needs at least (0.8+0.7)/3=0.5.

For two contiguous groups, the only split with both sizes three puts both 0.8 masses together and requires at least 1.6/3, greater than 0.525. Every other split has a group of at least four, also requiring at least 0.525. The split with four 0.7 targets and two 0.8 targets attains 0.525: use common mass 0.3 plus 0.175 on each of the first group's private supports, and common mass 0.2 plus 0.4 on each of the second group's. Thus the sorted-contiguous restriction raises the exact optimum from 1/2 to 21/40. The statement concerns deterministic assignments only.

## Replay
An exhaustive subset-grouping dynamic program and a restricted contiguous dynamic program compared 4,500 seeded tolerance cases; the contiguous rule required more decoder groups in three. Independently checked 48,792 groups within the specified simplified-criterion regime. Exact threshold checks for the counterexample are included along with a concrete decoder. These are synthetic decision tests, not a timing benchmark or a frozen V1 change.
