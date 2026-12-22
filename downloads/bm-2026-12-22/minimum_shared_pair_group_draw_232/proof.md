# Minimum support for a balanced random grouping draw

## Why this was run
Run 231 uses a shared randomized partition to remove the symmetric uncertainty penalty. Drawing uniformly among all singleton selections can use many possible choices. This run asks what shared choice inventory is actually required for the special case of two singleton identities.

## Exact balance criterion
Fix n≥4 categories, L=3 groups, T≥2 stages. Every partition has precisely two singleton groups and one group of size m=n−2. The law is fixed before the shared partition draw. The admissible laws include a relative open neighborhood of the uniform law, as with any symmetric box of positive half-width. Condition on the realized grouping and adjust symbol weights and conditional stage probabilities to preserve the true marginals.

Each grouping loss is concave in the law, as in run 231. At uniform, its directional gradient is zero in singleton coordinates and c=1−m^(1−T)>0 in the tail coordinates, obtained by differentiating the tail loss. Thus the expected gradient has components c times the probability of tail membership. The uniform law is a global maximum of the expected loss if those probabilities are equal, by the concave supporting-plane inequality on the simplex. Conversely unequal components admit a sufficiently small feasible transfer of mass from a lower-gradient coordinate to a higher-gradient coordinate, strictly raising expected loss. Consequently the sharp minimax value of run 231 is attained within this family exactly when every category has singleton probability 2/n. This necessity uses the neighborhood assumption; balance remains sufficient even without it.

## Minimum number of distinct grouping choices
View the two singleton identities as an unordered edge and its probability as a positive edge weight on the support graph. Every vertex needs incident weight 2/n. If n is even, n/2 disjoint edges each with weight 2/n attain the balance, and any graph covering n vertices needs at least n/2 edges.

If n is odd, every connected component must contain at least two vertices. A component of size at least three cannot have a degree-one vertex: its lone edge would carry the entire required incident weight, preventing its neighbor from having any other positive-weight incident edge. Therefore each such component contains at least as many edges as vertices. An odd total n forces an odd-size component of at least three vertices. That component uses at least its size in edges and the remaining components use at least half their vertex count. The resulting lower bound is (n+3)/2 edges. Attain it using a triangle with each edge of weight 1/n and disjoint pairs on the remaining n−3 vertices, each of weight 2/n. Total edge weight is one and every vertex degree weight is 2/n.

Thus exact choice-support size in this family is n/2 for even n and (n+3)/2 for odd n. For seven categories this is only five grouping choices instead of all 21 singleton pairs. This is a support count, not an entropy or bit-cost optimum. It does not reduce the need to share the chosen grouping or cover laws chosen after the draw.

## Verification and scope
The replay checks every smaller support graph up through nine vertices using the bipartite doubled graph. A weighted regular support yields a doubly stochastic adjacency matrix after rescaling, so Hall's condition ensures a perfect matching in the doubled graph. Conversely a matching permutation can be symmetrized with its transpose to obtain a feasible nonnegative weighting on the undirected edges. This verifies even feasibility with some zero weights on a selected graph. Small perturbations independently test the imbalance direction. No claim is made about unrestricted partitions with other shapes, other objectives, field performance, or new mathematical or physical priority. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
