# Closed nonuniform optimum for marginal-locked persistent simulation

## Why this was run
Run 226 reduced optimal shared-state simulation with exact stage marginals to a finite partition. Searching every partition grows rapidly. This run asks whether unequal categorical probabilities admit a direct construction rather than enumeration.

## Theorem
Let the positive masses be pi_1≥pi_2≥...≥pi_n>0, summing to one. For T≥2 independent stages conditioned on a common symbol, with exact unconditional stage marginals and L≤n available symbols, an optimal partition isolates the L−1 largest masses and groups all remaining masses together. Put S=sum_{i=L}^n pi_i. The exact joint total-variation loss is

TV = S − [sum_{i=L}^n pi_i^T]/S^(T−1).

If L≥n, TV=0. Sorting and one tail reduction implement this optimum in O(n log n) time without enumerating partitions. This does not preserve the exact joint law unless that loss is zero.

## Proof of the grouping rule
For a group G of positive masses, let F(G)=sum_{g in G} g^(t+1)/(sum G)^t, where t=T−1≥1. The singleton contribution F({M}) is M. From run 226 the optimization maximizes sum F over groups.

Take a largest mass M in a group {M} union A, and a different nonempty group B. Every mass in A and B is at most M. Write x=sum A, U=sum_{a in A} a^(t+1), y=sum B and V=sum_{b in B} b^(t+1). For x=0 the following change does nothing. Otherwise, U≤M^t x. The goal is

F({M} union A)+F(B) ≤ M+F(A union B).

The decrease in B's contribution when A is added is
D=V[y^(-t)−(y+x)^(-t)]−U/(y+x)^t.
The coefficient of V is positive. If y≤M then V≤y^(t+1), so D≤f(y)=y−(y^(t+1)+U)/(y+x)^t. This f is nondecreasing: with r=y/(y+x), its derivative is 1−r^t[(t+1)−tr]+tU/(y+x)^(t+1)≥0, since r^t[(t+1)−tr] increases to one on [0,1]. Therefore D≤f(M).

If y≥M then V≤M^t y, and D≤h(y)=M^t y^(1−t)−(M^t y+U)/(y+x)^t. Using U≤M^t x, differentiation bounds h'(y) above by M^t(t−1)[(y+x)^(-t)−y^(-t)]≤0. Hence D≤h(M). Both bounds at M equal M−F({M} union A), proving the desired replacement inequality.

Starting with any partition using L nonempty groups, choose the group containing the largest mass and move its other members into any different group. The inequality shows this cannot lower the objective. Freeze that singleton and repeat on the remaining groups until L−1 largest masses stand alone. Splitting any nonempty group into two nonempty groups strictly increases the objective because both parts have smaller positive denominators; a maximum therefore uses min(L,n) groups. Substitution into the partition formula proves the stated loss. The construction gives one optimum; it need not be unique.

## Verification and scope
Exhaustive small partitions and explicit random two-group replacements check the result over heterogeneous masses and multiple stage counts. Signed/complex masses, unlocked marginals, and unrelated conditional output contracts are outside this theorem. No runtime benchmark, independent review or novelty/physics claim. Frozen V1 is unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
