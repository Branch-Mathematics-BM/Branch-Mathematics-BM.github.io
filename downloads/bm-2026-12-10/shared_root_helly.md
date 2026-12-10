# How many local Roots can be needed to reject a shared binary handoff?

**Scope:** one common request at one fixed native state. A finite collection of Trees share k binary successor variables and have otherwise disjoint local successor variables. Each Tree has linear probabilistic requirements (including fixed local marginals and forbidden outcomes) and can choose any law meeting them. This is an additive BM research result, not a change to V1.

## Exact rejection count

Write X_i in {-1,+1}. For a subset S of variables let chi_S(X) be their product and m_S its expectation. When all k single-bit marginals are fixed, a shared law has at most d=2^k-k-1 free real coordinates: all product expectations for subsets of size at least two. More generally, if the receiving Passport fixes additional product expectations, d is the number left unspecified. Each Tree projects the polytope of its lawful local joint laws onto these d coordinates, yielding a compact convex set (possibly empty).

The Roots join exactly when those sets have a common point. One direction restricts any joint law. In the other direction the common point, together with the fixed moments, determines the entire shared law by Boolean Fourier inversion. Use it once, and sample each Tree's local variables conditionally on the shared outcome. By finite Helly, if the Roots cannot join there is a rejecting subfamily of at most d+1 Trees. If d=1, this is the interval intersection mechanism of parallel paths. If d=0, each Tree can be checked against the unique specified law individually (if that law is valid).

## Sharp, using only a fixed marginal and a forbidden event in each local Tree

Assume at least one moment is free and the fixed values admit a strictly positive joint law P_0 (the fair independent bits are the basic example). Set epsilon >0 small enough that changing the free moments by a vector of l1 norm at most max(d,2d-2)*epsilon keeps all atom probabilities positive. Fourier inversion bounds the probability change by that norm divided by 2^k. For each free moment create one Tree requiring m_S >= m_S(P_0)+epsilon. One last Tree requires P(X=(+1,...,+1)) <= P_0(X=(+1,...,+1)). At the all-plus atom all products are +1, so the last Tree requires that the sum of the free-moment changes be nonpositive. All d+1 are therefore incompatible.

Deleting the last Tree allows every free-moment change to be epsilon. Deleting a moment Tree allows its change to be -(d-1)*epsilon and all the others to be epsilon; the last Tree then holds at equality. Thus every proper subfamily is viable.

These are native local constraints rather than merely abstract inequalities. For the moment lower bound, give that Tree a private bit H with P(H=1)=(1+m_S(P_0)+epsilon)/2, and forbid H=1 when chi_S=-1. A lawful local extension exists exactly when P(chi_S=+1) is at least the required bit marginal. For the upper bound use a private bit with marginal P_0(all plus) and forbid H=0 when the shared outcome is all plus. This projection is exactly the proposed upper constraint. Keep epsilon small enough that all private marginals are in [0,1].

For three fair bits with only single-bit marginals fixed, there are four free moments (AB, AC, BC, ABC). Five Trees can fail while every four join. If the three pair laws are also fixed, only the triple moment remains free; two Trees suffice to witness failure. This distinction is about the Passport, not just the number of shared variables.

## Exact repair for the same witness family

Keep every prescribed marginal fixed; now allow each Tree's forbidden event with probability at most r. The best possible common r is d*epsilon/(2^k+2d).

To see this, the least violation for a moment Tree with moment change delta_S is max(0,(epsilon-delta_S)/2), by aligning its private bit with chi_S=+1 as much as possible. The least violation for the last Tree is max(0,sum(delta_S)/2^k), by the same alignment with the all-plus event. Therefore delta_S>=epsilon-2r for every free S and sum(delta_S)<=2^k*r, giving the lower bound. Equality is achieved with all free-moment changes equal to epsilon-2r, a valid positive law by the same smallness bound. Then draw the private bits conditionally, with each local event attaining the claimed minimum. This measures forbidden probability per Tree, not distance between preselected full samplers. With three fair bits, four free moments and epsilon=1/8, the exact minimum is 1/32.

## Limits and antecedents

The witness budget is sharp for these locally constrained Trees, with full shared-scope event constraints allowed. It need not be sharp if all constraints must be pairwise, or if they have smaller scopes. The dimension bound alone does not determine the best rejection count for degenerate fixed marginals. A common law gives a next-step sampler when the local extensions can be realized; this is not a request-blind rule or a Seed for repeated steps.

The bound uses classical Helly and Boolean Fourier inversion, with conditional gluing as in [Lauritzen and Spiegelhalter (1988)](https://doi.org/10.1111/j.2517-6161.1988.tb01721.x). See [O'Donnell, Analysis of Boolean Functions, ch. 1](https://www.cs.cmu.edu/~odonnell/papers/Analysis-of-Boolean-Functions-by-Ryan-ODonnell.pdf) for the product basis. The lower-bound construction and repair here give explicit witnesses for the stated BM receiver contract; no literature priority is claimed.
