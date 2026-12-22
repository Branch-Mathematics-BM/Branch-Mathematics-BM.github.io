# Exact joint prefix receipt for retained sensor boundaries

## Why this was run
Run 216 gives sharp ranges for one interval at a time. Those ranges can accept combinations that never occur together. This run tests whether an engine can drop unqueried boundaries while still deciding exactly which retained count assignments are possible.

## Exact rule and witness
Use feasible interval count constraints on binary positions, with adjacent bounds and prefix-count variables as in run 216. Write D(u,v) for the shortest directed path bound from boundary u to v. Retain a set E of boundaries containing zero. For supplied integer values x on E with x_0=0, the full system has a completion exactly when x_v-x_u≤D(u,v) for every u,v in E. Necessity follows by summing edges along a shortest path. For sufficiency set X_j=min_{u in E}(x_u+D(u,j)) on the full set of boundaries. At a retained v, all terms are at least x_v, while u=v attains it. For any original edge i→j of weight w, choose a minimizer u for X_i; then X_j≤x_u+D(u,j)≤x_u+D(u,i)+w=X_i+w. The extension is integral and its adjacent differences are the required binary word. It is the componentwise largest extension because every valid extension is bounded above by every term in the minimum.

The projected matrix needs at most |E|(|E|-1) stored off-diagonal values, independent of the size of the eliminated interior. It does not reconstruct a word by itself: the witness formula needs distances to eliminated boundaries. Each pairwise bound is sharp by the single-query witness from run 216. This does not claim each entry is indispensable; some may follow from other entries. Any combination of interval-difference queries between retained endpoints can be handled by adding those constraints on the projected graph, rather than multiplying independent ranges. The replay checks retained prefix assignments directly. This is classical difference-constraint projection, not a new shortest-path method or a field-performance claim.

## Verification and scope
The replay compares with complete binary enumeration on seeded synthetic contracts. The independent per-prefix ranges accepted 7,047 infeasible tuples within the monotone candidate domain; the exact projection accepted none. Only ordered binary count contracts are tested. Frozen V1 is unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
