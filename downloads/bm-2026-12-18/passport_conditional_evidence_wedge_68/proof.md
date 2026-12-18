# Conditional-response Passport: numerical agreement and possible evidence are separate
Run 2026-12-18 19:30 UTC. Revision 68.1. Synthetic nonnegative integer weights.

## Why
A deterministic or stochastic handoff might carry enough information to agree on the current prediction, yet disagree when later evidence arrives. Even identical conditional answers on jointly possible evidence need not tell a receiver whether the evidence is possible at all. Test an exact two-part Passport.

## Contract and proof
Let u and v be nonzero nonnegative initial row weights, with the same declared nonnegative evidence transition matrices A_i and final query column f. For an evidence word w let x=u A_w and y=v A_w. Availability means x·1>0 or y·1>0 respectively; if available, the conditional response is x·f/(x·1) or y·f/(y·1). Normalization at intermediate steps is not needed because positive normalizing scalars cancel in the final ratio. Nonnegative integer test weights can represent normalized transitions after appropriate common scaling; they do not assert a particular empirical observation model.

On words legal in both starts, equality is equivalent to the zero cross product h=(x·f)(y·1)−(y·f)(x·1). If either word is unavailable, its row is identically zero by nonnegativity, so h also vanishes automatically. Thus vanishing h on all words is exactly conditional equality on the common domain, not equality of the domains.

For i<j use p_ij=x_i y_j−x_j y_i. Expanding h gives sum_(i<j) p_ij(f_i−f_j). Under a shared matrix A, the new p at k<l is sum_(i<j) p_ij(A_ik A_jl−A_il A_jk). This is a linear weighted automaton on D=binomial(n,2) coordinates, not the n² raw ordered products. By the ordinary reachable-row span argument (see the [weighted-automata baseline](https://epubs.siam.org/doi/10.1137/0221017)), if D>0 then agreement through length D−1 proves agreement for all common words; if D=0 the cross product is identically zero. No claim that this bound is sharp within the nonnegative subclass.

To include rejection, separately compare reachable support-mask pairs. A symbol maps a set of positive coordinates to the union of positive successors, with no cancellation; the empty support is exactly rejection. Breadth-first reachability of a pair with exactly one empty support finds a shortest rejection mismatch. Equal initial supports are sufficient for identical availability under shared matrices, not required. Both the cross product and the availability check are needed under the full receiver contract. For instance with two starts on different states, one symbol can leave one state possible and kill the other, while f is identically one so arithmetic finds no difference. A separate three-state example has identical initial numeric answers and equal availability but a later conditional answer separates them.

## Verification
Compare the minor-matrix calculation against direct row products and cross-multiplied normalized numerators: 31,954 words at or below the certified horizon and 99,904 longer test words in 1,352 fixtures. For domain mismatches verify returned support witnesses directly under the original nonnegative transitions; the checker visited 5,427 distinct support pairs summed across fixtures. In 142 fixture cases arithmetic alone would accept despite differing availability. Counts describe these synthetic checks only. The scope requires shared transitions and treats missing or impossible evidence as a distinct status; no inference of actual risk, physical law, speedup, or frozen V1 change.

[Replay program](replay.js) · [Recorded output](result.json)
