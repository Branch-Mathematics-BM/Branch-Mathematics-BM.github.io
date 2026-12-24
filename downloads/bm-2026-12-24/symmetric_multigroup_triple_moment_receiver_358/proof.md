# Run 358: Exact symmetric multi-group survival law receiver through third moments

## Why
Run 357 showed that even all pairwise survival probabilities can leave a shared-law success event nonidentified for two exchangeable groups. Here we test a stronger symmetry contract with multiple equal-sized groups, then supply triplet frequencies as additional evidence. The aim is a compact exact receiver and a concrete example where even the entire third-order survival table cannot determine the shared-law event.

## Model
There are G≥3 groups each with d≥2 labeled readings, n=Gd. Exactly k≥1 surviving IDs are selected, k≤n. The survivor-subset distribution is invariant not only under permutations within each group, but also under permutations of whole groups (with any fixed labeling correspondence). The intervals of the readings can differ arbitrarily; the symmetry concerns only the survivor-selection distribution. Each reading is a nonempty closed interval of allowable values of a single shared scalar law. Success means the survivor intervals have a common point.

Let J_g denote the count in group g. Use the histogram h=(h_0,...,h_d), h_j=#groups with J_g=j, sum h_j=G, sum j h_j=k. Permutations of groups and within-group IDs act transitively on subsets with the same h. Therefore any invariant law is uniquely represented by arbitrary probability weights over feasible histograms, with uniform subsets conditional on each histogram. The number of subsets in histogram h is

N_h = G! / (prod_j h_j!) * prod_j binom(d,j)^(h_j).

This is not the same as simply assuming the count histogram itself is uniform.

## Theorem 1: Exact success coefficient receiver
Sort the n readings on nondecreasing upper endpoint, breaking ties by original ID. A successful subset has a unique earliest selected ID i, and its minimum upper endpoint u_i is contained in every selected interval. Let c_{ig} count later IDs in group g with lower endpoint ≤u_i, and let f_i be the group containing i. Form the polynomial in formal variables z_0,...,z_d

P_i(z) = prod_{g=1}^G [sum_{j=0}^d binom(c_{ig}, j−1_{g=f_i}) z_j].

Impossible binomial arguments give zero. The coefficient of prod_j z_j^(h_j) in P_i counts subsets with histogram h whose first selected ID is i: the selected count in the forced group includes i, and all other chosen IDs must contain u_i. Summing this coefficient over i counts all successes exactly once. Thus g_h=C_h/N_h is the exact success probability conditional on h, where C_h is that summed coefficient. The polynomial may be evaluated by a sparse histogram DP one group at a time; its states are partial count histograms. At most binom(G+d,d) histogram states exist at any one group depth; each transition has at most d+1 options. The replay uses direct O(n²) scans for c_{ig} and O(n G (d+1) binom(G+d,d)) coefficient operations as a loose bound, excluding arbitrary-precision bit costs. This can be far smaller than searching binom(n,k) subsets when d is fixed, but no general speed superiority is claimed. The program independently enumerates survivor subsets for small cases and checks the coefficient and denominator counts.

## Theorem 2: Marginal, pairwise, and triplet evidence reduces to two scalar moments
Define S(h)=sum j² h_j and T(h)=sum j³ h_j, with m=E[S], t=E[T]. Under the symmetry contract, every individual survival probability is k/n. A same-group pair has probability (m−k)/(G d(d−1)); a cross-group pair has probability (k²−m)/(G(G−1)d²). These identities follow by summing the count of ordered distinct survivor pairs within and across groups. Hence all pairwise evidence is equivalent to m, subject to table consistency and feasibility.

For ordered triples of distinct IDs there are three types: all in one group, two in one group and one in another (the two positions fixed), and three different groups. Their expected counts are respectively

A=t−3m+2k,
B=(k+1)m−t−k²,
C=k(k−1)(k−2)−A−3B.

Indeed A=E[sum_g J_g(J_g−1)(J_g−2)], B=E[sum_g J_g(J_g−1)(k−J_g)], and these categories partition all ordered distinct survivor triples, with three possible position choices for the paired group. Divide A by G d(d−1)(d−2), B by G(G−1)d²(d−1), C by G(G−1)(G−2)d³, respectively, to obtain the corresponding triplet probabilities. If a category is impossible its denominator is zero and the category is absent, not a division by zero. For d=2, T=3S−2k, so the missing all-same category introduces no additional freedom. For d≥3 the all-same table determines t given m. Thus all pairwise and triplet evidence is equivalent to (m,t) after symmetry and consistency checks.

## Theorem 3: Sharp envelope
Using only pairwise evidence, solve for nonnegative histogram weights w_h with sum w_h=1 and sum w_h S(h)=m. With triplet evidence add sum w_h T(h)=t. Minimize/maximize sum w_h g_h. Each feasible weight vector defines a genuine symmetric survivor law, so the linear program is exact. It is infeasible if no such vector exists.

At a vertex at most two weights are positive with pairwise evidence and three with triplet evidence: if the active columns of the equality matrix are linearly dependent, a nonzero null vector permits a sufficiently small positive and negative perturbation, contradicting extremality. Linear objectives attain extrema on vertices. Enumerate singletons, pairs of linearly independent columns, and (for triple evidence) triples with nonzero determinant in (S,T) coordinates; solve the one- or two-dimensional linear equations and retain only nonnegative weights satisfying every equality. Degenerate supports with dependent columns need not be enumerated because a smaller independent support reaches the same optimum. All rational inputs are handled exactly in the replay. This is a specialized moment LP, not a new general optimization algorithm.

## Boundaries and concrete witnesses
For three groups of three readings each, let every group permit its own point law only, distinct between groups; k=3. Under uniform subset selection there are 84 possible subsets, three successes, so success=1/28. The same complete pairwise table (individual 1/3, distinct pair 1/12) permits success from 0 to 1/4. The three sorted count types (3,0,0),(2,1,0),(1,1,1) have S=9,5,3, and m=9/2. The upper law chooses the first type with weight 1/4 and last type with 3/4; the lower law puts 3/4 on second and 1/4 on last. The third moment determines success in this example.

The stronger boundary has four groups of four readings, distinct point laws per group, k=4. Uniform subset success =4/binom(16,4)=1/455; every individual probability is 1/4, every distinct pair 1/20, every distinct triple 1/140. Uniform m=32/5 and t=416/35. With the same complete pair table sharp success ranges from 0 to 1/5. Even with all triplet probabilities fixed as well, sharp success ranges from 0 to 1/35, thirteen times the uniform prediction at its upper endpoint. A lower witness puts weights 4/35,15/35,16/35 on sorted count types (3,1,0,0),(2,2,0,0),(1,1,1,1), respectively. An upper witness puts weights 1/35,2/35,32/35 on (4,0,0,0),(2,2,0,0),(2,1,1,0). Conditional subsets are uniformly selected within each type. Both means agree exactly with uniform subset selection. The upper bound follows directly because the total ordered same-group survivor triple count is at least 24 when all four survivors share one group, and nonnegative otherwise; its expectation is t−3m+2k=24/35. The upper witness attains equality. The lower witness has no all-four event. The pair-only upper bound follows from S≥4 always and S=16 on success, giving (m−4)/12=1/5; mixing type (4,0,0,0) with (1,1,1,1) attains it. The lower pair-only witness is given in the result.

## Verification and scope
The deterministic replay checks 302 synthetic families including the two explicit boundaries, 198,461 survivor subsets, 757 histogram cells, and 1,812 moment contracts. It evaluates 4,223 feasible pair-moment support candidates and 3,478 feasible pair-plus-triplet support candidates. The additional third moment tightens at least one probability endpoint in 344 contracts, but 294 contracts remain nonidentified even with it. A separate denominator-six grid contributes 6,172 distributions and 2,405 distinct within-family moment pairs, all contained in the sharp exact rational bounds. Coefficients, probabilities, moment constraints, and comparisons are BigInt-exact; the grid checks but does not prove the continuum result. Group symmetry is a strong declared survival assumption; neither observed pairwise nor third-order marginal probabilities alone imply it. No empirical availability, physical calibration, new physics, or broad mathematical novelty claim is made.
