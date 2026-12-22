# Sharp joint-law loss for independent stages under a marginal error budget

## Why this was run
Return to the persistent stochastic execution lane. Runs 223–224 bounded independent replacements of one shared categorical draw, and runs 226–227 treated exact marginal constraints. Fill in the continuum between exact marginals and unconstrained independent replacement: if each execution stage is allowed the same declared amount of marginal error, how much joint-law error can optimally be avoided? This is an independent mathematical receiver question, not a preselected claim about a physical process.

## Exact theorem
Let pi=(pi_1,...,pi_n) be a probability vector. The target joint law of T≥2 outputs is concentrated on equal tuples (i,...,i) with probability pi_i: a single shared draw persists. A replacement has independent stage laws p^(1),...,p^(T), with each marginal total variation distance from pi at most delta in [0,1]. No shared random draw or extra symbol is allowed. For finite distributions TV is half the L1 distance, equivalently one minus the total overlap.

Sort the categories so pi_1≥...≥pi_n. Put c_i=pi_i^(1/T), P_k=sum_(i≤k) pi_i and C_k=sum_(i≤k)c_i. Let G_0=0 and
G_k=min(C_k, P_k+delta, 1), k=1,...,n.
Define g_i=G_i−G_(i−1). Then the exact minimum attainable joint total variation is
1−sum_i g_i^T.
The attaining independent stage laws are all g, in the original category order.

### Step 1: identical stage laws suffice
The overlap with the diagonal target is sum_i min(pi_i, product_t p_i^(t)). Coordinatewise arithmetic-geometric mean gives product_t p_i^(t)≤(average_t p_i^(t))^T. The average law also meets the common marginal TV budget by convexity of TV. Thus replacing all stage laws by their average cannot decrease overlap. This does not assume the original optimized stage laws identical, and it relies on the common per-stage budget (not different budgets).

### Step 2: coordinate caps lose nothing
For an identical probability law p, overlap is sum_i min(pi_i,p_i^T). If p_i exceeds c_i, move the excess to categories below their original pi_j until all excess is removed. There is enough capacity below pi because the total excess above pi equals the total deficit, and c_i≥pi_i. Such moves do not decrease overlap: the capped donor term stays pi_i while receiver terms increase. They decrease or preserve marginal TV. Thus it suffices to maximize sum_i p_i^T with 0≤p_i≤c_i, sum p_i=1 and TV(p,pi)≤delta.

### Step 3: a single majorizing witness
For any feasible capped p and any k-element set A, its mass is at most sum_A c_i≤C_k, at most sum_A pi_i+delta≤P_k+delta by the TV characterization, and at most 1. Therefore the k largest coordinates of p sum to at most G_k regardless of their identity. The proposed g attains all these prefix bounds simultaneously. To see its admissibility, C_k−P_k is nondecreasing, so the minimizing expression for G_k progresses from C_k to P_k+delta to the constant 1, possibly skipping phases. The increments are nonnegative and nonincreasing: within either sum they inherit its sorted increments; at the C-to-P transition the increment lies between pi_k and c_k; at a transition to 1 it is no larger than the increment of the previous active sum, and later increments vanish. In particular g_i≤c_i and G_n=1 since c_i≥pi_i. Before the budget phase g_i−pi_i≥0; in the budget phase it is zero; after reaching 1 the remaining differences are nonpositive (the crossing increment may have either sign). Hence TV(g,pi)=max_k(G_k−P_k)≤delta. This proves feasibility, including exact ties, zero probabilities, and skipped phases.

Now g majorizes every feasible p. Convexity of z↦z^T on nonnegative coordinates gives sum_i p_i^T≤sum_i g_i^T by standard majorization (equivalently moving mass toward the larger coordinate cannot decrease a convex sum). The explicit g attains equality. Steps 1–3 give the global optimum for all independent replacements under the specified common budget.

## Consequences and baselines
At delta=0 the witness is pi itself: minimum joint TV=1−sum pi_i^T, despite exact marginal agreement. At unrestricted delta the receiver recovers greedy root-cap filling from runs 223–224. In between, the exact prefix formula uses one sort and linear prefix sums; no numerical search for the stage parameters is required. Ordinary convexity/majorization is the mathematical baseline, not a claim of novelty or an advantage over an optimized implementation of this same rule.
For four equally likely categories and two stages the joint TV minimum is .75 at delta=0, .73 at delta=.10, .67 at delta=.20, .58 at delta=.40 and .50 unrestricted. For pi=(.6,.24,.1,.06), T=2, the joint TV minimum changes from .5688 at delta=0 to .4488 at delta=.10, with the unconstrained .34919334 attained already at delta=.20. A marginal allowance does not measure total joint error or supply shared persistence.

## Verification and scope
Deterministic exhaustive grids on probability vectors: 7,280 law/budget/stage-count cases, 989,472 feasible identical-product checks, 106,874 independently chosen pair and triple stage checks, plus 21 exact-grid optimum comparisons for uniform four-category two-stage laws. A further 30,000 seeded random unequal-law products with up to 15 categories and 8 stages obeyed the derived bound. All 37,537 explicitly constructed witnesses met caps, mass and budget in ordinary floating-point arithmetic to stated tolerance. The finite grids are checks of the analytic proof, not a substitute for it or a general exact numerical certification; some grids cannot attain the irrational optimum. The result is theoretical, not evidence of actual process probabilities, new physics, or BM-specific novelty. Different budget sets at each stage, allowed common seeds, or other target joint laws require new analysis. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
