# Parallel paths: a Root that detects conflicting loop handoffs

**Scope:** one fixed native state and one common request; binary successors; exact, fixed adjacent pair tables. Paths have common endpoints A and Z and otherwise disjoint interiors. Marginals at shared vertices must agree. This is a scoped addition, not a change to V1.

## Exact handoff
For each path compute the interval of feasible t = P(A=1,Z=1). The network admits a joint row exactly when the largest lower endpoint is at most the smallest upper endpoint. The endpoint marginals a=P(A=1), b=P(Z=1) are already agreed, so t specifies the entire endpoint law (masses 11, 10, 01, 00 are t, a-t, b-t, 1-a-b+t). Choose a common t, sample that endpoint law once, and then sample the path interiors independently conditional on the sampled endpoints. Zero-probability conditioning cases can be omitted. Conversely each joint row restricts to a feasible completion of each path with the same t.

This is also equivalent to checking every simple cycle: each cycle consists of two paths, and two intervals intersect exactly when their two paths join. A family of intervals intersects if every pair does, but finding the two extreme endpoints avoids enumerating all pairs. If the global test fails, the paths attaining those extremes give a failing cycle certificate.

## Compute the interval in one pass along a path
Let a=P(A=1), p=P(X=1), q=P(Y=1), c=P(X=1,Y=1). Suppose s=P(A=1,X=1) ranges over [L,U]. After adding edge XY, the possible values z=P(A=1,Y=1) at any fixed s have endpoints
- l(s)=max(0,s+c-p)+max(0,a-s+q-c-1+p),
- u(s)=min(s,c)+min(a-s,q-c).

For X=1, align masses s and c in a block of total mass p; for X=0, align masses a-s and q-c in a block of mass 1-p. Each intersection has the elementary two-event probability bounds, and the two blocks can be chosen independently. The resulting triple extends the prior path law by sampling Y conditional on A,X. The reachable z set is an interval because the constraints on the joint law are linear and its feasible set is compact and convex. Its endpoints are min l(s) and max u(s), found at L, U or the respective two piecewise-linear breakpoints. Start at X=A with L=U=a; take each edge once. Exact arithmetic operation count is linear in total path length.

To construct one law, save prefix intervals and work backward from a selected final t. On each step intersect [L,U] with l(s)<=z<=u(s); each inequality can be split into four affine inequalities, giving a nonempty interval. Pick s, then divide z between the two X blocks within their intersection bounds. The resulting triples specify conditional probabilities for a forward sampler. Condition the sampler on the final endpoints using the stored triple kernels (standard backward conditioning on a two-state chain for each fixed A).

## A check that fails only when the right loops are compared
Use three length-two paths, all vertex marginals 1/2. The middle vertex of the reference path has an independent edge table with either endpoint; that path permits t anywhere in [0,1/2]. Another path has equality on both edges, forcing t=1/2. A third has equality on one edge and inequality on the other, forcing t=0. Both loops containing the reference path pass. The loop formed by the other two fails. Thus checking only cycles in a cycle basis can miss an incompatibility, even though checking every simple cycle is sufficient in this family.

## Place in BM
The Branch rules provide the edge tables for this Interaction. The path Leaf carries its attainable interval and the agreed endpoint marginals. The receiving Passport requires an exact common next-step law. An interval certifies whether a compatible Response exists; the original path rules or equivalent conditional sampling kernels must still be available to produce the interior outcomes. The interval alone is not a Seed for arbitrarily many steps. A next case is a three-bit separator: pair marginals can agree while the full shared law differs, so the one-interval argument cannot be transferred unchanged.

Classical antecedents: elementary two-event bounds, interval intersection, and conditional separator gluing (see [Lauritzen and Spiegelhalter, 1988](https://doi.org/10.1111/j.2517-6161.1988.tb01721.x)). Cycle inequalities are treated by [Barahona and Mahjoub, 1986](https://www.lamsade.dauphine.fr/~mahjoub/Papers/BM86.pdf). No claim of literature priority is made for the path reduction.
