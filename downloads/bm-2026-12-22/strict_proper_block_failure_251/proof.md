# Every proper block can be strictly trapped far from the global optimum

## Why this was run
Run 250 proved failure of exact single-stage coordinate optimization. Test whether optimizing larger groups of stages necessarily repairs it. In particular, can even an exact optimizer allowed to modify any T−1 of T stages be trapped? The answer matters for an execution engine that substitutes local or blockwise mathematical discovery for global verification.

## Exact proper-block optimum
Use the persistent binary target and strict low policy from run 250:
T≥2, 1/2<r<1−2^(-T), ell=1−(1−r)^(1/T), 0<ell<1/2.
All T stages initially have success probability ell and overlap F_low=1−r+ell^T. For a block of k stages, 1≤k<T, hold the other T−k unchanged. Define A=ell^(T−k), B=(1−ell)^(T−k). The block's objective with arbitrary independent probabilities z_1,...,z_k in [0,1] is
min(r,A*product z_i)+min(1−r,B*product(1−z_i)).
Since A≤ell<r, the success cap never binds in this proper block.

For any fixed product q of the complementary probabilities (1−z_i), the product of their success probabilities is maximized by making all z_i identical to t=1−q^(1/k). For 0<q<1 this follows by strict concavity of log(1−exp(v)) in v=log(1−z_i), as in run 247 (zero success terms cannot beat the positive equalized product). At q=0 the all-one success policy is optimal; at q=1 the all-zero policy is forced. For k=1 equality is automatic. Thus equalizing the free block preserves its all-zero probability and cannot worsen its overlap. It suffices to maximize
f(t)=A*t^k+min(1−r,B*(1−t)^k).
For 0≤t≤ell the failure term is capped and the success term strictly increases. For ell≤t≤1 the function is A*t^k+B*(1−t)^k, convex for integer k≥1, so its maximum on that interval is at one of the endpoints. Hence the exact best block overlap is
max(F_low, ell^(T−k)).
A block can strictly improve iff ell^(T−k)>F_low; in particular the smallest improving block can be computed by comparing successive powers, and if no proper block meets this inequality all T stages must be changed jointly to improve. The formula is the same for every choice of k stages by symmetry.

If ell^(T−k)<F_low, the maximizing equalized t is uniquely ell: strict increase to ell on the left, and convex interpolation with a strictly worse t=1 endpoint on the right. At this interior complementary product, strict concavity enforces equality of the free coordinates (trivial for k=1). Therefore the original block values are the unique optimum in this strict case. No neutral block move is available to escape.

## Counterfamily requiring all T stages simultaneously
Let T≥5 and choose r=1−1/sqrt(T). Then r>1/2 and 1−r>2^(-T), putting it in the strict low-policy range. The common low success probability is
ell=1−exp(−log(T)/(2T)).
Using 1−exp(−u)<u and log(T)<2sqrt(T), we have ell<log(T)/(2T)<1/sqrt(T)=1−r. Every proper block has ell^(T−k)≤ell<1−r<F_low, so every proper block has the original values as its unique conditional optimum, even when k=T−1. An ideal deterministic blockwise optimizer that changes only to a block-optimal policy cannot move from this state.

The joint globally optimal policy is all h=r^(1/T) from run 245, and its overlap F_high=r+(1−h)^T≥r. Thus the gap satisfies
F_high−F_low≥1−2/sqrt(T)−ell^T → 1.
Consequently there is no uniform nontrivial quality guarantee even for exact optimization over every proper subset of stages. Unlike ordinary single-coordinate traps, taking a larger proper block cannot solve this family; the full coupled update is required. This does not preclude global search, simultaneous non-optimal steps, a different initialization, or randomized multi-policy approaches. It does establish that local optimality certificates, even across all proper blocks, do not imply global optimality.

## Verification
The program enumerates 209 synthetic r,T contracts (T=2,...,12), examines all proper block sizes (1,254 block contracts), and compares balanced candidates and independent grid candidates: 63,954 equalized-point comparisons and 434,378 full small-grid comparisons. All obey the theorem; 137 sampled contracts required the entire stage set for any improvement. The analytic counterfamily was checked through T=128; for T=64 the overlap is .125 at the strict proper-block fixed point and .875 at the global optimum, gap .75, although every possible proper block is individually optimized. For T=128 the gap is about .8232233. The mathematical inequalities, not large-stage floating-point subtraction, establish uniqueness and limiting behavior. Synthetic adversarial test only; no evidence about actual processes, new physics or BM-specific novelty. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
