# Exact sequential shell-average receiver with one boundary interval

## Why this was run
Runs 239–240 addressed two adjacent shells with a common density prior. Test whether repeated local compatibility persists across a longer chain, and develop a compact deterministic state that retains every feasible continuation without storing a full fitted density profile.

## Single-shell two-endpoint envelope
Let 0≤a<b≤1, D∈[0,H] with Lipschitz rate L≥0, and endpoint values p,q. Such a function exists iff p,q∈[0,H] and |p−q|≤L(b−a). Under this condition define
Dlo(t)=max(0,p−L(t−a),q−L(b−t)),
Dhi(t)=min(H,p+L(t−a),q+L(b−t)).
These are L-Lipschitz, have the two endpoint values and lie in [0,H]; every feasible profile is enclosed. Their normalized t²-weighted averages B(p,q),T(p,q) are respectively the sharp lower and upper shell means: convex mixtures realize every intermediate value. Both are continuous and nondecreasing in each endpoint.

## Exact receiver update
Suppose the feasible incoming boundary values form the interval P=[p0,p1]. Write w=L(b−a). For a candidate outgoing q in [max(0,p0−w),min(H,p1+w)] the feasible incoming range before the mean constraint is
pminus(q)=max(p0,q−w), pplus(q)=min(p1,q+w).
If the new reported mean interval is [m,n], the candidate q passes exactly when
B(pminus(q),q)≤n and T(pplus(q),q)≥m.
Necessity follows from monotonicity. For sufficiency, a minimum-mean witness with pminus and maximum-mean witness with pplus share the outgoing q. Their convex mixtures stay within P at the incoming edge and within the Lipschitz and cap constraints, and can attain any mean between the extrema. The endpoint functions pminus,pplus are nondecreasing, so the two tests are respectively an upper and a lower threshold on q. Their intersection with the candidate domain is an interval (possibly empty), including its endpoints by continuity. Thus a single closed interval is a sufficient state for all future adjacent-shell mean checks with this fixed prior.

Induct from the initial interval of permitted boundary values. Every value in each newly computed interval is genuinely reachable from the preceding shells: the chosen incoming p belongs to the previous interval and the two local functions stitch at p. A function assembled over adjacent shells remains globally L-Lipschitz by adding the bounds along the partition. Conversely every legal full profile must survive every update. To reconstruct, choose any final value, backtrack through the retained incoming intervals, find an incoming value satisfying its local two-envelope inequalities with outgoing q fixed, then take a suitable convex mixture. This produces an attaining function. Only one interval is needed for forward feasibility; reconstructing the full witness in this implementation retains the earlier intervals and reports.

This exact continuous theorem concerns a fixed common Lipschitz rate and cap, disjoint successive shell interiors, independently stated local mean intervals, and any stated initial boundary interval. It does not cover arbitrary overlapping-integral constraints, changing local priors, coupled errors, or full static GR admissibility. When measurement intervals are outer relaxations, acceptance is for that relaxation; an empty state rules it out.

## Adversarial example
Use boundaries .2,.4,.6,.8, H=1, L=1. Require exact shell means (0,.07,0). Each adjacent pair is feasible: with a zero on the left, the middle shell can reach mean μ−.4, and with zero on the right it can reach .6−μ, where μ is the weighted mean radius of [.4,.6]. Both exceed .07, so scaling the relevant one-sided ramp attains .07 and adjoining the zero shell is legal. All three together force the middle profile to vanish at both endpoints, by continuity and positivity of weights in the outer zero-mean shells. Its largest possible mean is the mean of min(t−.4,.6−t), approximately .0496711, below .07. Thus pair checks that use different witnesses can all pass while the full system is impossible.

## Verification
The implementation integrates the two piecewise-affine envelopes at their exact line intersections (using floating point), then solves monotone inequalities by bisection. The analytic algorithm is exact; numerical tolerances are not validated interval arithmetic. On 5,832 three-shell cases, 2,354 are feasible, 171 pass both neighboring-pair receivers yet fail the full receiver. Backtracking produced witnesses checked for cap, Lipschitz segment bounds, joined endpoint values, and weighted mean agreement. There were 225,984 witness segment checks. An independent restricted endpoint-grid traversal checked 845,134 possible transitions and found 2,195 grid-feasible cases, all accepted by the continuous receiver; every surviving grid value lay inside its computed forward interval. The grid is a lower restriction, not an independent exact continuous solver: off-grid witnesses account for additional possible cases. The counterexample also follows directly from the analytic envelopes. Standard piecewise Lipschitz interpolation and one-dimensional convex projection applied to a BM receiver; no claim of novel mathematics, measured field density or physical/SHGD validation. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
