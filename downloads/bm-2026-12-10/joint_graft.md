# When two stochastic Branches can continue as one Tree

10 December 2026. Additive Branch Mathematics research, frozen V1 unchanged.

**Result.** For a finite, conditional-law Passport, a joint continuation exists exactly on a relation obtained by repeated support-constrained coupling tests. Every surviving state admits a stationary rule; every rejected state has a finite-horizon obstruction. Even if all native transition entries are positive, a one-step check can miss failure for arbitrarily many steps.

## Problem, native laws, and receiving Passport

Two Branches retain their own finite state sets X and Y and their own transition kernels. At each proposed joint state (x,y), the Passport declares the allowed joint requests a. They can be single common labels or pairs of local labels. For each such request there are prescribed probability vectors μ_(x,a) and ν_(y,a) for the next X and Y states; indices can denote the local parts of the request. A relation R specifies which joint states may coexist. Allowed requests are fixed by the Passport: the construction is not allowed to delete a troublesome request when pruning states.

For each permitted request, a lawful joint Interaction at (x,y) draws a successor pair using a joint probability table with those exact marginals **conditional on the full joint history and current request**. The next pair must remain in R with probability one. Either an external caller supplies permitted requests, possibly adapting to observed history, or the rule is tested against every permitted request. An empty request set is terminal, not a progress guarantee. Record the request, successor pair, and its provenance as the Leaf; the sequence is a lawful joint Tree if all these obligations persist. A Passport that requires observability, eventual progress, or preservation of correlations with an external system adds a different obligation.

## Exact construction

Set R_0=R. From R_k keep just pairs for which, for every request allowed at that pair, there exists a probability coupling of its two next-state vectors supported inside R_k. Call the result R_(k+1). Stop when it does not shrink. For finite R there are at most |R| strict rounds. The result R_* is the largest subset that can continue.

For a particular pair and action, the test on S=R_k is a transportation feasibility problem. For any subset I of left successor states, let N_S(I) be all right states joined to I by S. A coupling exists exactly when

    μ(I) ≤ ν(N_S(I)) for every I.

To see this, put μ on edges from a source to left states, ν on edges from right states to a sink, and capacity greater than one on edges in S. A flow of one is a joint probability table. A cut smaller than one cannot cross a middle edge, so its left selection I requires N_S(I) on its source side and gives one of the displayed obstructions. Conversely a violating I yields such a cut. Rational laws have rational flow and cut certificates.

**Proof of continuation.** By induction R_k is exactly the set from which k further steps can be guaranteed for each allowed request, choosing a coupling after seeing the request. At the next step one must choose a coupling supported on states that can handle the remaining horizon. This is necessary even with history-dependent coupling: upon reaching each pair with positive probability, the remaining conditional laws and request options are still the declared ones. It is sufficient by selecting a rule for each possible successor. At the fixed point choose one feasible table per pair and request. The same tables work forever, regardless of how the external caller chooses the next request, as long as it respects the Passport. Therefore stationary rules suffice wherever any indefinite rule works.

**Response and Root.** For acceptance, export R_* and its per-request coupling tables or a checked implementation. The pair and the authorized request suffice as a Seed for the joint transition. For rejection, export the deletion round, the failing request, and a row-set inequality checked relative to the previous candidate relation. A full negative certificate records the successive relation cuts. These are receiver-relative exports: a single accepted pair or a one-step table does not certify indefinite reuse or a different Passport.

## Full-support failure can be delayed arbitrarily

For d≥2 each Branch lives on a cycle of d positions. Its law moves to the next position with weight 1−ε and refreshes uniformly with weight ε, where 0<ε<1. Thus every transition entry is strictly positive. There is one request. R contains all diagonal pairs, and all adjacent offset-one pairs (i,i+1) except (0,1), with indices modulo d.

If the shifted successor pair is still in S⊆R and the diagonal remains, pair the 1−ε moves and use common uniform refreshes on the diagonal. Every diagonal therefore survives forever. If the shifted adjacent pair (j,j+1) is absent, row j has no permitted neighbor except column j. Its left mass is 1−ε+ε/d, but that column has only ε/d on the right, an explicit Hall violation. Hence exactly the unique surviving offset pair immediately preceding the current missing segment is deleted at each strict round. The last offset pair passes d−2 steps and fails at step d−1, with an arbitrarily small but strictly positive transport deficiency 1−ε if desired. Exactly the diagonal remains indefinitely. If ε=1, the prescribed marginals are identical uniform, and all initial pairs survive using diagonal refreshes.

## Important boundary: a path-law join is not the same Passport

Let (U_t) be IID fair bits. Take X_t=U_t and Y_t=(U_t,U_(t+1)). X has the fair refresh kernel. Y has the lawful shift-register kernel (b,c)→(c,fresh fair bit). The relation requires X_t to equal Y_t's first bit. With the stated random initial law the full sequences are jointly realized, and each projected sequence has exactly its own native path law. But given any joint current state, the next X bit is forced to the second bit already carried by Y. No coupling in the relation preserves X's fair next bit conditional on that full joint state. Thus the pruning criterion cannot be advertised as ruling out every possible join of path laws.

## Comparison and replay

This is the finite support-coupling and controlled-invariance construction, not a priority claim. Related classical work: [Segala and Lynch, probabilistic simulation](https://groups.csail.mit.edu/tds/papers/Segala/CONCUR94.pdf) and [Baier, Hermanns and Katoen, probabilistic weak simulation](https://www-i2.moves.rwth-aachen.de/i2/pdfs/102.pdf). The BM distinction is explicit: relay compatible short-horizon results only under the same Passport, and certify that the joint continuation survives indefinitely before supplying it as a reusable Root. Compare the [earlier one-bit Passport upgrade](https://branch-mathematics-bm.github.io/seed-closure.html#passport-upgrade).

Run `python3 verify_joint_graft.py`. It checks exact rational flow against exhaustive weighted Hall conditions, compares fixed points to exhaustive candidate relations in small controlled cases, and verifies the delayed failure and path-law qualification.
