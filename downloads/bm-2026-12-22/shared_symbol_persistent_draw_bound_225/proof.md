# Persistent categorical output with a limited shared simulation symbol

## Why this was run
Runs 223–224 quantified the loss when simulation stages resample independently. A shared Passport symbol could restore some dependence even if stages must be conditionally independent within the symbol. Determine a sharp family of bounds and distinguish where the generic bound is not exact.

## Contract and bound
The target repeats one categorical draw with probabilities pi_i across T≥2 stages. A replacement draws one shared symbol z from at most L categories with probabilities w_z. Conditional on z, stages are independent, with arbitrary categorical distributions p_(t,z,i). The target's diagonal overlap is sum_i min(pi_i,sum_z w_z product_t p_(t,z,i)). Write x_i for the T-th root of each overlap term. Subadditivity of the root and generalized Holder give

sum_i x_i ≤ sum_z w_z^(1/T) sum_i product_t p_(t,z,i)^(1/T) ≤ sum_z w_z^(1/T) ≤ L^(1-1/T).

Also x_i≤pi_i^(1/T). Fill descending caps pi_i^(1/T) greedily up to the stated budget, stopping if there are no more caps. The sorted-prefix and hinge-integral argument of run 224 bounds sum_i x_i^T above by sum_i g_i^T for the greedy vector g. Consequently TV≥1-sum_i g_i^T. This is a lower bound, not generally an exact formula.

For a uniform target with n=L k^T, choose L disjoint groups of k outcomes each, ignore the other outcomes, and draw equally among L shared symbols. Within each symbol every stage independently draws uniformly in its own group. Each covered diagonal has probability 1/(L k^T)=1/n and Lk such diagonals exist. The overlap 1/k^(T-1) attains the bound exactly. If L≥n, simply assign one symbol per possible outcome and repeat it deterministically. Exact zero loss requires at least as many symbols as positive outcomes: a nonnegative mixture cannot cancel off-diagonal mass, so each positive-weight component must itself be a deterministic shared outcome.

## A strict boundary
For n=3, L=2, T=2 the generic lower TV is about 0.265986. Attaining it would require equality in the greedy convex bound, so the sorted roots must be (1/sqrt(3),1/sqrt(3),sqrt(2)-2/sqrt(3)). Equality in the summed root budget forces equal symbol weights, no overlapping positive diagonal components, no clipping, and normalized identical conditional stage laws in each component by Cauchy–Schwarz. Therefore the roots must partition into two groups each totaling 1/sqrt(2). None of the subsets of these three numbers has that sum. Compactness of the finite probability simplices implies the bound is strictly below the actual minimum TV. One feasible design has TV about 0.276142, using weight 1/3 on the first outcome and 2/3 on an independent two-category product with conditional probability 1/sqrt(2) for the second. The exact optimum in this case is not established here.

## Verification and scope
Random finite mixtures check the inequality and 96 structured controls check attainment. These are synthetic categorical simulation laws, not timing or deployment tests, a novelty claim, or a new physical law. V1 is unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
