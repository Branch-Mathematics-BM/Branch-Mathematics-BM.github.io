# An exact shared budget for conditional discrepancies
Run 2026-12-18 20:30 UTC. Replay revision 70.1. All input synthetic.

## Why
Bounding each conditional discrepancy separately may falsely suggest that both can be large in the same pair of models. For a partition by reported categories, test which proposed vector of conditional discrepancies is jointly attainable at a fixed global error.

## Exact criterion
Let P and Q have category masses a_i and b_i for a common exhaustive partition, all positive, with each list summing to one. Set m_i=min(a_i,b_i), M_i=max(a_i,b_i). Suppose the desired conditional TV in category i is d_i∈[0,1], and set t_i=1−d_i. Given global TV ε, the requested combination exists on a sufficiently rich finite carrier exactly when

sum_i m_i t_i ≤ 1−ε ≤ sum_i min(m_i,M_i t_i).

Use the standard overlap representation of total variation, as in [Levin and Peres](https://www.cs.cmu.edu/~15859n/RelatedWork/MarkovChains-MixingTimes.pdf). For a category, scaling both normalized laws by masses between m_i and M_i puts unconditional overlap of that category between m_i t_i and M_i t_i. It also cannot exceed m_i, proving necessity. For the lower value, let the two normalized laws share mass t_i on one atom and put their remaining mass on two different atoms. For the upper value, put all of the smaller-mass normalized law on a single atom and put t_i of the other normalized law there; the conditional overlap stays t_i and the unnormalized overlap is min(m_i,M_i t_i). Mixing the two constructions on disjoint labeled subblocks of the same category gives every overlap between those limits while preserving normalized TV, since supports of the constructions are disjoint. Independent category choices yield every total in the summed interval, proving sufficiency. The formula for compatible positive categories does not assign a conditional distance to a category with zero mass in either law. Carrier restrictions or overlapping evidence sets can change the criterion.

In equal-mass categories the interval collapses to one value; global TV is the category-mass-weighted sum of the conditional TVs. For two equal half-mass categories and global TV 0.1, each category can individually reach conditional TV 0.2. They cannot both do so: that would require global TV 0.2 exactly. With unequal masses the same simple weighted sum is not generally exact.

## Replay
Independently compute TV on direct six-atom pairs and compare the algebraic group and joint bounds. There were 923,665 candidate pairs, of which 273,061 met the positive-mass condition. Verified 50,000 exact constructions at interval endpoints and interpolated overlaps. Integer weights and cross products keep all checks exact for the supplied fixtures. No observed risk, new performance advantage, or change to frozen V1.

[Replay program](replay.js) · [Recorded output](result.json)
