# Exact shared-state persistence with every marginal locked

## Why this was run
Run 225 allows the independent stages within a shared simulation symbol to change their marginal distributions. That freedom can improve a joint error number while altering individual outputs. This run asks what the best possible joint accuracy is when each stage must still output exactly the prescribed categorical law.

## Contract and theorem
A target draws i according to pi_i and repeats i across T≥2 stages. The replacement uses at most L shared symbols with weights w_z. Conditional on the chosen symbol, stages draw independently; each unconditional stage marginal must equal pi. Ignore zero-mass categories. The exact minimum TV is one minus the maximum, over partitions of the positive categories into at most L nonempty groups G, of

sum_G [sum_{i in G} pi_i^T / (sum_{i in G} pi_i)^(T-1)].

The optimum is attained by assigning every category to exactly one symbol and, given that symbol, drawing independently at each stage from the corresponding conditional distribution. The partition may depend on T.

## Proof
A diagonal cell's replacement mass never exceeds its marginal mass pi_i, so total variation is one minus the entire replacement diagonal probability. For each symbol and category, the product of conditional stage probabilities is at most the T-th power of their arithmetic mean. Replacing every conditional stage law by this mean retains each required unconditional marginal, preserves the symbol weights, and cannot reduce diagonal overlap.

It remains to optimize a nonnegative matrix q_(z,i)=w_z p_(z,i) with column sums pi_i and row sums w_z. The objective is sum_z sum_i q_(z,i)^T / w_z^(T-1). For each row this is the perspective of the convex function sum_i p_i^T: under mixing of two rows, the normalized row is the mass-weighted mixture of their normalizations, so Jensen gives convexity. A zero row contributes zero. Therefore the whole objective is convex.

Every matrix with the required columns is a convex combination of matrices that assign each column wholly to one row: independently choose an assignment of category i to row z with probability q_(z,i)/pi_i, and average the resulting deterministic assignment matrices. Convexity bounds the objective by the maximum value of one such partition. Conversely a partition produces a valid mixture with equal per-stage conditional laws and attains that value.

For a uniform n-category law with 1≤L≤n, the contribution of a group of size s is s^(2-T)/n. Splitting a nonempty group improves overlap until L groups are used. For T=2 all L-group partitions tie. For T>2, transferring one category from a smaller group of size at least two to a group no smaller than it cannot reduce the sum, by convexity of s^(2-T). Thus one may take L−1 singleton groups and one group of size n−L+1. The exact TV is 1-[L−1+(n−L+1)^(2-T)]/n. With n=8, L=2, T=2, locked-marginal TV is 3/4; the unrestricted optimum from run 225 is 1/2. For L≥n, exact agreement is possible.

## Verification and scope
The replay exhaustively enumerates small partitions for arbitrary finite laws and uniform controls. It generates different conditional tables using row/column-preserving swaps, then compares their diagonal overlap, their averaged conditional stages, and the exact partition optimum. This is a finite statistical result, not a claim of an efficient optimizer for arbitrary nonuniform mass, a new mathematical priority, field performance or a new physical law. Frozen V1 remains unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
