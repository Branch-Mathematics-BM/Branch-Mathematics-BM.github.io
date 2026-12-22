# Exact robust group-size tradeoffs for symmetric uncertainty

## Why this was run
Under a known probability law, the best fixed grouping isolates the largest masses. Under uncertainty a grouping with many singleton symbols can leave one large vulnerable tail. This run compares arbitrary fixed deterministic partitions, not just singleton-and-tail designs.

## Contract and formula
Use n categories with a common interval l≤pi_i≤h, sum pi_i=1, and n*l≤1≤n*h. Partition the categories before learning pi into groups of sizes s_j>0 summing to n. After pi is supplied, choose symbol weights and conditional laws restricted to these fixed groups to preserve every stage marginal exactly. For T≥2 stages, the exact worst-case TV for this grouping is the following finite linear allocation:

- initialize group masses S_j=s_j*l;
- distribute the remaining 1−n*l in descending order of group size, up to s_j*h for each group;
- return sum_j S_j[1−s_j^(1−T)].

Proof: at given group mass S_j, its loss S_j−sum pi_i^T/S_j^(T−1) is maximized by equal group masses pi_i=S_j/s_j (convexity of x^T). This equal assignment is feasible for every S_j in [s_j*l,s_j*h]. After substitution, the objective is linear in group masses with coefficients increasing in s_j. The descending allocation is optimal because moving any positive available mass from a smaller coefficient to a larger coefficient cannot reduce the objective. It also constructs an attaining probability law. Under a full simplex, l=0,h=1, the worst loss is 1−s_max^(1−T); the robust optimal shape among L nonempty groups minimizes the largest size to ceil(n/L). Splitting a group strictly reduces loss for a known law when both parts have positive mass, and never increases loss otherwise, so using the full available L≤n cannot worsen the robust objective.

## Exact uncertainty switches
For n=4, L=2, a symmetric box [1/4−delta,1/4+delta] with 0≤delta≤1/4 has only two two-group shapes. Shape (3,1) has worst TV=(3/4+delta)(1−3^(1−T)); shape (2,2) has constant worst TV=1−2^(1−T). The preferred shape changes at delta=(1−2^(1−T))/(1−3^(1−T))−3/4. At T=3 this is exactly 3/32: below it the singleton-tail grouping is better; above it the balanced grouping is better. At equality both tie.

For n=6, L=3 and T=3 with symmetric half-width delta in [0,1/6], the three shapes (4,1,1), (3,2,1), and (2,2,2) have exact worst losses 5/8+15 delta/8, 25/36+7 delta/6, and 3/4 respectively. The first is optimal below delta=1/15, the last above it; the intermediate shape is never strictly optimal here. These examples also show why the best known-law partition is not automatically the best partition chosen before the law is supplied.

## Verification and scope
Replay enumerates small group shapes, tests feasible grid laws against the continuum bound, and checks explicit attaining distributions. It evaluates the four-category switching expression and the six-category controls. Grid maxima can lie below the continuum maximum. Fixed deterministic partitions with law-adaptable conditional probabilities only; no claim about arbitrary randomized robust symbol maps, field performance, new mathematical priority or physical laws. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
