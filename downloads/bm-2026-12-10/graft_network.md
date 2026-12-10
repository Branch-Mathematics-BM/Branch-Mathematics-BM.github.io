# When pairwise stochastic Roots compose into a network Tree

10 December 2026. Additive BM result for finite Branches, frozen V1 unchanged.

**Exact scope.** For pairwise state-compatibility rules on a forest, independent per-edge continuation checks give the exact global answer at every horizon, not just one step. On any graph with a cycle, there are local laws for which every edge passes indefinitely but the network cannot take even one lawful step. This determines exactly which graph shapes give a universal two-Branch-to-network composition rule under the following Passport.

## Passport

Vertex i has a finite state x_i and its own prescribed next-state vector μ_i(x_i,a). The finite common request menu is the same at every joint state; the caller may choose from it using the observed past. All prescribed next marginals are conditional on the full current history and request. An edge ij permits a relation R_ij on the two corresponding states. A joint tuple is permitted exactly when all its edge projections belong to their relations. There are no extra global observables, constraints, request guards, or prescribed correlations between non-adjacent vertices. Vertices without edges impose only their native laws. As in the [two-Branch criterion](https://branch-mathematics-bm.github.io/seed-closure.html#joint-graft), joint states and a compatible kernel supply the continuation; these are not interchangeable with arbitrary joins of unconditioned path laws.

## Forest theorem

Run the two-Branch pruning test separately on every edge, writing E_ij(k) for its kth relation. Let G(k) be the true global relation after k steps of multi-marginal feasibility pruning, starting from the above joint set. For every k≥0,

    G(k) = {x : (x_i,x_j) is in E_ij(k) for every edge ij}.

Proof is by induction, starting with the Passport at k=0. At a current admissible tuple and a fixed request, if there is a global next-step law supported on G(k), its pair marginals give feasible edge laws supported on E_ij(k). Conversely, choose one feasible edge law per edge using its prescribed endpoint marginals. Root each connected component of the forest at any vertex. Sample its next state from μ_i, then sample each child's next state from the chosen edge law conditional on the sampled parent's next state. Values of a parent's next state with zero probability may use arbitrary conditional rows; those rows are never sampled. Induction down the forest proves all required edge marginals and native marginals, and every edge support condition holds almost surely. Sample different components independently. This construction works for each request, so the two pruning predicates agree. Intersecting across all horizons proves the indefinite criterion and supplies a stationary joint rule from the surviving edge kernels.

**Root handoff.** If all edge Roots meet this specific Passport, their checked coupling tables can be assembled for downstream continuation without testing the full joint state relation. The edge tables agree on singleton overlaps because the native next-state laws join on the same local current state and request. A receiving Passport with overlapping multi-vertex scopes would instead have to check the entire law on each overlap, not just individual entries.

## Why every cycle can break the rule

Select a simple cycle in the graph. Give each vertex states 0, 1 and an extra initial state *, with a single request whose next-state law is fair on 0 and 1 regardless of current state. Allow (*,*) on each edge of that cycle. On all but one selected cycle edge allow only equality among binary pairs; on the last edge allow only inequality. Other edges are unconstrained. Each selected edge has a feasible fair binary coupling independent of its current state (equal or opposite), so its entire relation is indefinitely viable. All vertices initially at * form a permitted tuple. But with probability one all next states are binary. Equality around the selected path forces the two endpoints of the last edge to agree, contradicting its inequality. Thus there is no joint step. Extra edges do not rescue it.

For a concrete version without the extra initial symbol, use a triangle, exclude (1,1) on each edge, and let each next bit have success probability p regardless of state. Pairwise continuation works exactly for p≤1/2; globally it works exactly for p≤1/3. In fact the sum of next bits is at most 1, so its mean 3p is at most 1. For p≤1/3 choose each single-1 tuple with probability p and all-zero otherwise. The all-zero state is initially permitted even at p=1/2, so the discrepancy is not a vacuous empty starting relation.

## Comparison and verification

The one-step forest assembly is standard tree-structured probability gluing, related to [Lauritzen and Spiegelhalter, local computation on graphical structures](https://doi.org/10.1111/j.2517-6161.1988.tb01721.x). Here it is applied to every pruning horizon and used to specify precisely when pairwise Root exports give an indefinitely lawful network continuation. No historical priority claim. Sequential requests whose availability depends on an unrepresented global state, path-law coupling, and general higher-order overlap are different contracts.

Run `python3 verify_graft_network.py` for independent rational global feasibility checks on three binary Branches. The replay compares all horizons to separate edge refinements and verifies the triangle and cycle witnesses. The proof covers arbitrary finite forests and cycles; enumeration does not establish its generality.
