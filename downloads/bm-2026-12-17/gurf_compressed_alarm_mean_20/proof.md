# GURF: compressed exact alarm-mean bounds without expanding the tape

Research run: 2026-12-17T21:00Z.

Why: The previous alarm-mean proof used M unit rows to check exact realizability. That is impractical when M is a compact encoded count. Derive equally sharp answers from sorted prefixes without materializing rows.

Contract: n simultaneous binary flags, integral mass M, marginal boxes [L_i,U_i], tail boxes, and unknown dependence. Inputs within [0,M] and logically separate. Means returned as mass numerators; divide by M if reporting expected flag count. Keep feasibility separate from identification of the actual count law.

Exact upper family: Denote the tightened nonincreasing upper tail vector by A and its k-prefix sum by F(k). Feasibility of sensor lowers is exactly sum of the k largest L_i ≤ F(k) for every k, from the earlier capacitated bipartite cut theorem. If this fails, return the violating subset size and demand/capacity. For the maximum total under upper bounds U, the same network min cut is min over sensor subsets S of F(|S|)+sum_{i outside S} U_i. For a fixed cardinality choose the largest U_i for S, so a scan after sorting computes the bound exactly. The achievable minimum is sum(L). Lower bounds do not reduce the upper-constrained maximum once they are feasible: run a feasible flow saturating L, then increase those terminal capacities to U and augment to the new maximum without ever leaving the sink on a path. Every terminal-edge flow stays at least L. This proves the compressed formula by the same classical cut argument [Ford and Fulkerson](https://www.cs.yale.edu/homes/lans/readings/routing/ford-max_flow-1956.pdf), not a novel general flow algorithm.

Two-sided reduction: Reverse and complement the tightened lower tail bounds and complement each sensor interval, using the same upper formula on absence flags. Reflect the absence-total interval about nM and intersect. Earlier water-fill and left-fill proof gives a common real completion for every mean in the intersection and a whole tape for each integral mean numerator; the two maxima need not use the same tape. This compressed implementation computes endpoints and one-sided cut checks in O(n log n) comparisons and O(n) running-sum arithmetic operations, with dependence on the bit length of counts, not looping over M. It does not output all M tape rows. A compressed flow witness could instead group rows by capacity, but was not necessary to compute endpoints here.

Verification: Exact interval verdicts agreed with independently expanded augmenting-path networks on 18,000 synthetic box-pair cases (up to seven flags); 5,748 feasible, and at least one upper prefix cut minimized a one-sided maximum in 6,639. BigInt stress case has M=4×10^24, with exact mean numerators 2×10^24 and 7×10^24, checked against scale multiplication of a small independently verified instance. No wall-clock or real-sensor claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
