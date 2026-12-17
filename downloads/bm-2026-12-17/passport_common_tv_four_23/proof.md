# Four outcomes require subset probabilities, not just coordinates

Research run: 2026-12-16T22:30Z.

Why: after the exact three-outcome total-variation Passport shortcut, test its first failure with four outcomes and retain a correct, small feasibility check. Given known laws P on four common outcome labels and tolerance r, ask for one normalized q with TV(p,q)≤r for all p in P. Exact model probabilities, not empirical or privacy claims.
For signed differences summing to zero, TV is the maximum absolute difference in subset mass (sum positive differences attains it). For four labels, check all four singleton probabilities and one from each of three complementary pair splits. Choose pairs {0,i}, i=1,2,3. Collect singleton lower/upper bounds L_i,U_i from all p_i±r and intersect [0,1]; collect pair bounds l_i,u_i from all p_0+p_i±r. Set x=q_0. Then each remaining coordinate must lie in [max(L_i,l_i−x),min(U_i,u_i−x)] and sum to 1−x. Local nonempty intervals are affine constraints on x. The lower sum uses maxima, so it is ≤1−x iff all eight choices of lower terms are; the upper sum is ≥1−x iff all eight upper combinations are. Intersect these one-dimensional halfspaces with [L_0,U_0]. Select a feasible x and distribute slack within the three residual intervals to construct q. Equivalent ordinary full constraint LP is the baseline; no general TV reduction to coordinates.
Sharp worst-case radius comparison: coordinate sup norm never exceeds TV, but TV≤2 times that norm on four outcomes, since at least one sign has at most two terms. Thus the minimum common TV radius is between one and two times the minimum coordinate-only radius. Factor two attained by p=(1/2,1/2,0,0) and p'=(0,0,1/2,1/2); their uniform midpoint has coordinate radius 1/4 and TV radius 1/2, both optimal by distances of the two laws. The lost subset is the two outcomes whose signed discrepancies reinforce. Exactly this distinction is unavailable if a Passport retained only singleton error caps.
Replay: all 7,770 unordered triples with repetition from the quarter grid and five fixed quarter-grid tolerances. Reduced one-variable check matched direct TV testing of all centers on the eighth grid (38,850 tests), and coordinate-only accepted 1,073 inadmissible cases. The center grid is exact for these fixtures: in quarter units every bound on x has integer numerator and denominator at most two; taking an endpoint gives a half-unit x, and distributing slack within half-unit bounds yields a half-unit center.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
