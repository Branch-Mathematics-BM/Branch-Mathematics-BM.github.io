# Persistent categorical draws across multiple independent stages

## Why this was run
The two-stage Passport test measured the cost of discarding a shared draw. This run asks whether multiple independent stages or locally correct marginals can repair the lost dependence.

## Exact result
Let the target draw i with probability pi_i and repeat it across T stages, T≥2. All replacement stages are independent; their categorical distributions may differ. Set c_i=pi_i^(1/T), sorted descending, and allocate mass one greedily to these caps, obtaining g. The sharp minimum joint total variation is 1-sum_i g_i^T. It is attained by every stage independently using the same law g. If all stage marginals are locked to pi, the exact loss is instead 1-sum_i pi_i^T.

For proof, only diagonal tuples can overlap the target. Write x_i=min(pi_i, product_t p_(t,i))^(1/T) for the rooted overlap at category i. Generalized Holder gives sum_i x_i≤product_t (sum_i p_(t,i))^(1/T)=1, and x_i≤c_i. Every leading sorted sum of x is bounded by the corresponding greedy prefix sum, hence so is every hinge sum sum_i(x_i-u)_+, by maximizing over prefix lengths. Integrating hinge sums against T(T-1)u^(T-2) over u≥0 compares sums of T-th powers and establishes the bound. Choosing all stages equal to g attains it.

The optimum loss is nondecreasing with T: dropping the last coordinate preserves an independent product and cannot increase total variation. It tends to 1-max_i pi_i: if the law has at least two positive outcomes, the two largest caps sum to more than one for sufficiently large T, so the overlap is then pi_max plus (1-pi_max^(1/T))^T, and the second term tends to zero. The degenerate one-category law is exact at every T. For a fair eight-way draw and four stages, joint TV is about 0.848 when allowed to change marginals, versus 0.998 when locked. A synchronized draw suffices for zero error in this simulation. The conclusion does not assume a sampling device fault and does not apply to correlated replacement stages.

## Verification and scope
The formula is continuous and exact by proof. Seed-free finite grids check 1,299,849 independent stage assignments and each constructed witness; small floating display drift is not a mathematical difference. Simulation contract only; no field, timing, novelty or physics claim. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
