# Foundations: a count-only certificate for a valid overlap tree

Nominal run: 2026-12-19 04:30 UTC. Synthetic, frozen V1 unchanged.

## Why
The previous merge needs the groups containing each individual to form a connected subtree. Determine whether aggregate counts alone can certify this condition, and find the best tree if none is exact. Inputs must come from one coherent population and include the true union total independently; do not use the same tree estimate as the alleged ground truth.

## Exact result
Allow each individual a fixed positive weight. Let M be the sum of individual group weights (counting a person again in each group), W the independently known union weight, and w_uv the weight of the pairwise intersection of groups u and v. Give an allowed edge weight w_uv. For any spanning tree T,

  gap(T) = M − W − sum_(uv in T) w_uv
         = sum_person weight(person) * (components(T restricted to their memberships) − 1).

Reason: a person with k memberships contributes k to the group count, one to the union, and the number of edges of their induced forest under T to the edge count. The latter is k minus the number of components. Therefore the gap is nonnegative, and zero certifies that every person's membership is connected. A maximum-weight spanning tree (ordinary descending-edge Kruskal) minimizes this exact weighted defect over allowed spanning trees. A positive optimum excludes a valid tree under the stated edges; if edges are restricted and do not span, no spanning tree exists. Zero-weight people cannot be certified by this identity, hence the positive weights assumption. An impossible negative gap would flag violated input assumptions, not connectivity.

Ordinary unweighted group and pair counts correspond to unit weights. Without W, group and pair totals are not sufficient: three pair-only people and a model with one common person plus one private person per group both have group totals [2,2,2] and pair totals [1,1,1]. Union totals are three and four, respectively. Their best gaps are one and zero. This is a structural check for use before applying the compressed receiver merge, not a way to infer W from potentially broken overlap reports. Standard weighted tree accounting; no novelty claim.

## Implementation and independent comparison
Built aggregate weights, selected a maximum spanning tree, and directly counted per-person connected components across all labeled spanning trees for each test graph (complete graphs of size two through five). Verified the closed form and the optimum on 5,600 generated populations with positive weights and 203,000 tree comparisons. No timing measurements or field data. Kruskal over the available edge reports is the practical baseline.

## Program

Standalone [program](replay.js) and [raw output](result.json).
