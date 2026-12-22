# Bidirectional certificates for every missing or replaced shell

## Why this was run
Run 241 established exact sequential compatibility with one interval state. Advance the execution engine from accepting or rejecting a whole profile to answering which individual reports could be replaced, what each replacement could be, and whether a single report correction can even restore compatibility. Avoid repeated whole-chain executions while preserving the declared receiver.

## Forward and backward states
Keep the same fixed capped Lipschitz receiver and successive, nonoverlapping adjacent shells. Allow given initial and final boundary intervals. Let P_i denote the exact feasible value interval at boundary i from all earlier shell means plus the initial boundary. Let Q_i denote the exact feasible value interval there from all later shell means plus the final boundary. Compute P by the forward update of run 241 and Q by its symmetric backward update (using the same radial weights, not reversing the weight law). Empty intervals propagate. For the full unchanged chain the exact marginal set at any boundary is P_i intersect Q_i: the two witnessing partial functions can be stitched at that common value, preserving the common cap and rate. This does not say arbitrary independently selected boundary values are jointly possible.

## Exact replacement-mean interval
For shell [a,b]=[x_i,x_(i+1)], remove its old average report. Write P=[p0,p1]=P_i and Q=[q0,q1]=Q_(i+1), and w=L(b−a). If either interval is empty there is no possible replacement mean. Otherwise the two boundary values can meet iff p0≤q1+w and q0≤p1+w. Under these inequalities the componentwise smallest feasible endpoint pair is
p_low=max(p0,q0−w), q_low=max(q0,p0−w)
and the largest is
p_high=min(p1,q1+w), q_high=min(q1,p1+w).
Indeed each of the lower expressions is necessary from interval membership and distance constraints, and together the expressions lie in their intervals and differ by at most w. The upper case follows by the symmetric argument. Thus for the two-endpoint shell envelope averages B,T from run 241, the sharp replacement mean interval is
[B(p_low,q_low), T(p_high,q_high)].

Necessity follows from the monotonicity of B,T in both endpoints. For attainment, join each extreme shell envelope to the corresponding admissible prefix and suffix at its endpoint values. Both resulting full functions satisfy every report except the removed one. The function class is convex: any fixed convex mixture preserves the cap, Lipschitz prior, boundary intervals and all other mean intervals. The mixture realizes every intermediate removed-shell average. Consequently intersect this range with any proposed replacement report to determine exact accept/reject. In particular a nonempty replacement range means some single-report replacement is possible, not that the existing source is responsible for the conflict. If every replacement range is empty, no single mean report correction suffices under the fixed other assumptions.

All n replacement intervals are computed from two sweeps of n interval-state transitions plus n constant-size envelope evaluations; direct reexecution of the whole chain per candidate generally takes more transitions. This is an operation structure comparison, not elapsed-time measurement or a claim that optimized ordinary dynamic programming cannot match it.

## Verification
Run 241's analytic shell envelope and monotone inversion implementation was reused. The replay compares the bidirectional certificate to repeated full forward executions under actual replacement intervals, including exact point means at predicted extreme and midpoint values. Ordinary floating point and fixed tolerances are used; analytic exactness is separate from numeric certification. 1,796 synthetic chains, including variable-length control cases and initial/final boundary constraints, supplied 6,328 shell positions and 52,573 replacement checks, with no disagreement. The two sweeps used 12,656 interval transitions, while repeated full-chain queries used 131,569 transitions (not wall time). Of 1,311 initially incompatible chains, 455 could not be repaired by changing any single mean report, 437 had only one feasible single-report replacement location, and 419 allowed several locations. These counts depend on the synthetic ensemble and are not error probabilities.

The run 241 three-shell example (0,.07,0), with boundaries [.2,.4,.6,.8] and L=H=1, can be made feasible by altering any one of the three means. The middle must become a mean in [0,.0496711]; if changing the first instead, it must reach at least .0148312; if changing the third instead, at least .00257576. A global contradiction therefore does not uniquely identify a bad source. Conversely in the fixture (0,0,[.4,.6]) with L=.5, only the third report can be replaced alone; its mean must be in [0,.0547297]. This statement is conditional on every other report and the declared prior.

No actual density observation, new gravitational law, or SHGD validation. Standard bidirectional interval projection applied to this BM receiver. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
