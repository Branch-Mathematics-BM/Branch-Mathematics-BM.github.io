# An exact unlimited-horizon handoff with two reduced states

This is additive research, not a modification of frozen V1. It concerns a finite menu of declared, rational two-state Markov actions, a fixed initial distribution, and a guarantee over every finite open-loop action word, including the empty word. An action word may be chosen arbitrarily, but its choice cannot read the sampled hidden state or alter the declared conditional law. The word is fixed when its law is computed. This is a reachability and certification result, not an empirical validation of the Markov inputs. For the classical probabilistic automata baseline, see [Rabin, 1963](https://doi.org/10.1016/S0019-9958(63)90290-0).

## What a receiving Tree can retain

Let p be the mass on reduced state 1. An action has probabilities a and b of reaching state 1 from states 0 and 1 respectively, so its action on p is f(p)=a+(b−a)p. Let W be the set of p-values obtained from p₀ by any finite word, and let I=[l,u] be its closed interval hull. Because each action is continuous affine and maps W into itself, it preserves I. Conversely any closed invariant interval containing p₀ contains every finite-word law and hence I. In the plane of interval endpoints, I is therefore the unique minimum-width feasible point of the constraints

    0 ≤ l ≤ p₀ ≤ u ≤ 1
    l ≤ f(l) ≤ u and l ≤ f(u) ≤ u       for each action.

These are linear rational inequalities. A nonempty compact feasible polygon has an optimum vertex (valid also on a degenerate segment or singleton, by two independent active supporting equalities), so exact two-dimensional vertex enumeration works. The finite implementation is polynomial in the explicit rational menu; it need not enumerate action words. A shared exact quotient from a larger native model can use this result if there are two reduced classes and each named action descends lawfully. If validation fails, the small interval calculation says nothing about the original model.

## Conditioning: zero at a limit is different from zero at a finite word

A conditional receiver declares an event A and a failure subset F⊆A. The chance threshold r is equivalent at every law with P(A)>0 to the linear inequality P(F)−rP(A)≤0. A closed hull makes this threshold test exact, because an affine inequality extends from the reachable laws to their closed convex hull and back.

Strict positivity at every finite word is a separate task. Starting from the exact positive support of the initial law, propagate each support under Boolean nonzero entries of each action. Nonnegative probabilities ensure the receiving support is exactly the union of successors of positive-mass states. There are at most three nonempty supports in two states. A support disjoint from A certifies a finite zero-conditioning witness, and a breadth-first search returns a shortest witness word. In arbitrary finite dimension the same support argument works but can require exponentially many distinct supports.

A zero *infimum* over finite words does not imply a finite zero. For example, p₀=1 and f(p)=p/2 never yields zero in finite time, but singleton event {1} has no positive uniform mass floor. Replacing the action by f(p)=0 yields zero in one step and the same interval hull [0,1]. In the full two-state scope the worst failure probability is the larger endpoint value; in a singleton scope the ratio is 0 or 1 on every law where that scope is supported. Check a required uniform mass floor separately using the smaller endpoint value. A fixed center within a tolerance can be selected exactly by considering intervals whose left edge is one of the realized scalar observations; shifting any nonempty covered set to its smallest observation preserves what it covers and cannot worsen any of the conditional risks.

A finite audit can miss a later breach. From p₀=0 let p↦p+(1−p)/10000; the first 1,000 steps all give p<0.1, but the supremum over all steps is 1. The interval/support analysis detects the distinction without extending the simulation.

## What fails with three reduced states

**Coordinate bounds are not enough.** Let the start law be (1/2,1/4,1/4) and let the only action reset the law to (0,1/2,1/2). These are the only two reachable laws. Each has P(1|{1,2})=1/2 (states are numbered 0,1,2). But the intersection of their exact coordinate box with the simplex admits the spurious law (1/4,1/2,1/4), which gives 2/3. The missing invariant is equality of masses on states 1 and 2. A box-based contradiction here would be a false rejection of the original 1/2 contract.

**Even an exact finite polytope need not exist for the full reachable hull.** Use the strictly positive rational transition matrix

    K = 11ᵀ/3 + uuᵀ/4 + vvᵀ/24,
    u=(1,−1,0),  v=(1,1,−2),

and start at π+(u+v)/12 for π=(1/3,1/3,1/3). Row sums are one; the two nonconstant eigendirections are u and v with eigenvalues 1/2 and 1/4. Thus the trajectory in these affine coordinates is (x_n,x_n²) with x_n=2⁻ⁿ, and the stationary point is (0,0). For each x_n, the functional y−2x_n x uniquely attains its minimum over the closed orbit at (x_n,x_n²), since y−2x_n x+x_n²=(x−x_n)² there. The trajectory with its limit is compact, so its finite-dimensional convex hull is also compact; the same functional uniquely exposes that point in the hull. Infinitely many exposed points rule out a polytope equal to the closed reachable hull. This does not obstruct special finite certificates for a specified receiver direction, or claim that arbitrary multi-state reachability is solved.

Run python verify.py and python three_state.py with Python 3.10+ and assertions enabled. The former uses exact independent finite-word enumeration, separate geometric convergence checks for the contractive part of a menu (including complement when allowed), support witnesses, and a candidate-center check. The latter independently computes native matrix powers and tests exposure identities. Validated replays do not replace the proofs of unbounded conclusions.
