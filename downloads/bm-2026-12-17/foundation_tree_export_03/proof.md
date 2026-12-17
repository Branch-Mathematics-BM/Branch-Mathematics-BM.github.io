# Foundation crosswalk 03: when tree-local Passport margins determine one joint law

Research run: 2026-12-17T15:30Z.

Why: Find a justified way to use local Passport reports together after the parity obstruction. Test structural recoverability, zero-probability conditions, and sensitivity to changes in the reported margins.

Contract: finite status variables on one declared tree with one jointly observed draw, each entire compared law factorized on that tree, and exact node and edge marginals. The premise is not established by the marginals themselves. This is an additive stochastic interface to frozen V1 receiver-relative admission, not a revision. Source pin for architectural dependency: Branch Mathematics V1 Canonical Foundation blob 595ef7739f513d3dc944f733aca4e80327222636, §§2–6. Classical tree factorization and tree approximation baseline: [Chow and Liu](https://research.ibm.com/publications/approximating-discrete-probability-distributions-with-dependence-trees).

Exact conditional reconstruction: pick any root r, use its node marginal, and for edge i→j divide the joint edge marginal by the parent node marginal when positive. If parent mass is zero, that conditional row can be filled arbitrarily since it is never used. The product equals the law by hypothesis. Rerooting across one edge follows from P_i P_{j|i}=P_j P_{i|j} on positive-mass states; configurations with a zero-mass node have zero total under either orientation. Iteration permits any root. Thus matching edges (and the node marginal for a singleton tree) identify the joint law when factorization is established, including zeros.

Scoped sensitivity certificate: Under the same tree assumption, TV(P,Q) is bounded by the smaller of one and TV(P_r,Q_r) plus the sum over directed edges i→j and values x of min(P_i(x),Q_i(x)) times TV(P_{j|i=x},Q_{j|i=x}). Terms with zero minimum contribute zero, requiring no meaningless conditionals. Proof: couple roots maximally and then, going down the tree, couple each child maximally given equal concrete parent values, using a valid arbitrary coupling if parents differ. The chance of first disagreement at an edge is at most the chance of equal parents at x (at most the smaller marginal mass) times the conditional TV. Union bound and coupling bound give the result. Every orientation certifies the same target, so choose the smallest bound. This bound can be tight but is not an exact distance formula and does not guarantee useful precision for deep trees.

Hidden-mode falsification: Give the center bit B and latent bit z independent fair values and set A=z, C=z XOR B XOR k. For each z and k fixed the law factorizes on A–B–C. Mixing over unrevealed z gives even parity if k=0 and odd if k=1. The two mixtures share both edge marginals but are disjoint. Hence genuine conditional tree structure within every hidden mode is not enough; using the mixed tape as though the full marginal law factorized makes an unsupported prediction. The two mixtures do not satisfy A independent of C given B.

Verification: Enumerate 243 three-node binary tree laws with row probabilities 0, 1/2, 1, including unreachable states. All three orientations reproduced every law by exact integer products. Direct joint TV met all 88,209 orientation bounds across 29,403 unordered pairs. Minimizing over orientations improved on root zero in 2,180 comparisons. A fixture has root-zero certificate 3/4, center-root certificate 1/2, and exact TV 1/2. Replayed the independent hidden-mode counterexample. Exact scaling in these small fixtures covers all denominators. Counts are synthetic, not a speed, approximate-model, or deployment claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
