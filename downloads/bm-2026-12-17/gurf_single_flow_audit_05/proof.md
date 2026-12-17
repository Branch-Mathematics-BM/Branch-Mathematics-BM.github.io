# When one audited flow reading resolves a weighted total

Research run: 2026-12-17T00:30Z.

Why: after a conserved-flow report leaves a receiver unsure, test whether a preselected single edge measurement is guaranteed to settle the weighted total, versus merely helping at some readings. Same bounded integral network and weights as the prior residual-cycle receiver rule. Scope: exact reading, fixed balances and bounds, known feasible representative; no noise or data claim.

## Criterion and proof
For an edge j, every possible value of x_j uniquely determines w·x across all feasible integer flows iff there is a scalar k with w·x−k x_j constant over those flows. Sufficiency is immediate. If x_j is fixed, necessity reduces to identifiability of w·x. Otherwise take integral flows at the min and max x_j and draw the chord between their (x_j,w·x) coordinates. For any integral flow with reading t, the chord gives a feasible real flow at t. The slice x_j=t is an integral polytope because fixing the edge to an integer just changes integer node balances and removes an arc. To see integrality directly, at a vertex the arcs not at a bound form an undirected forest: a cycle (parallel edges counted, loops included) would enable a signed circulation perturbation in either direction. Each forest edge is integral by leaf elimination against integer balances and fixed bound values. The real flow on the chord is therefore a convex combination of integral flows in the slice; if each such flow has the same weighted total, the chord has it too. Thus every integral flow lies on that affine line. This rules out a nonlinear exact decoder that succeeds for every reading but violates the affine criterion in this regular network model.

At any representative, use signed simple residual cycle vectors d. Apply the prior invariance criterion to w−k e_j: test w·d=k d_j on every cycle. If none changes edge j, use k=0 and test for preexisting determinacy. Otherwise choose a cycle that changes j, giving k=(w·d)/d_j, with d_j=±1 and integer weights, hence integral slope. Then use the residual component potential check for the adjusted weights without enumerating cycles in production. A single favorable reading is weaker: fix x_j=t, adjust balances and determine the answer in that narrower fiber. No claim of optimal audit ordering or improvement over optimized flow solvers.

## Replay and concrete witness
Independent oracle enumerates integral states in each balance fiber and groups their true weighted answers by the measured edge. Primary method enumerates simple residual cycle vectors from the first representative and checks proportionality. Six edges on four vertices including a parallel pair, 16 bounded-capacity profiles and all ternary weight vectors. 1,030 balance fibers, 750,870 fiber-objective cases, 4,505,220 edge-audit comparisons, exact agreement. Among 373,392 initially ambiguous fiber-objective cases, 140,688 had no single edge guaranteed to resolve the total. 723,546 ambiguous edge-audit checks had both resolving and nonresolving readings. Example: all unit capacities, observed balance (-1,1,0,0), weights all -1. Measuring edge index 1 at 0 leaves values -1 and -3; reading 1 determines -4. These are fixture counts rather than deployment rates.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
