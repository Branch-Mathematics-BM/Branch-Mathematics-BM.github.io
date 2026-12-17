# GURF: feasible shared mean from partial alarm marginals and partial count tails

Research run: 2026-12-17T19:30Z.

Why: A sensor network may give interval-valued flag probabilities and incomplete count-tail reports, with no common mean specified. Prior tests fixed one side or fixed the common mean. This one finds every feasible expected count without inventing dependence or choosing arbitrary midpoint probabilities.

Contract: Binary flags under one joint law, with independent box constraints on each marginal and each count tail. All masses use one common normalization (M=2 in the replay); divide by M for expected count. No field calibration or confidence assertion. Count tails are nonincreasing, with lower bounds propagated by suffix maximum and upper by prefix minimum. Reversed or out-of-domain inputs are outside the contract. Separate error for infeasible boxes or incompatible mean ranges.

Proof: At trial mean mu inside both sum intervals, choose the least-concentrated sensor vector by clipping all marginals at a common level, and the dominating tail profile by starting at tightened lowers and filling surplus from the left. Earlier proofs establish their prefix optimality by positive-part minimization and left-capacity allocation, respectively. Hence existence is equivalent to all differences between maximal tail prefix and minimal sensor prefix being nonnegative. The baseline fixed-profile criterion is the [Gale–Ryser zero-one matrix condition](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S0008414X00044734). The tail prefix for k is min(sum of first k tightened uppers, mu minus sum of tightened lowers after k), a concave piecewise-linear function. The sensor prefix is convex: the sum of k largest coordinates is convex, and minimizing this convex function over a box intersected with sum(p)=mu preserves convexity in mu (average minimizers to prove it). Thus every slack inequality has an interval as its feasible set, and their intersection is empty or one closed interval.

Exact computation: Breakpoint candidates are the two sum-range endpoints, tail prefix/suffix intersections, and sums of clipped marginals when the water level is at an input endpoint. Between successive candidates the clipped sensors move affinely and their order is fixed up to ties, so all prefix slacks there are affine. Intersect each segment with their exact half-space inequalities. Continuous feasibility and endpoints are recovered without rounding to allowable input endpoints. The replay uses scale six for its three-sensor integer boxes: a slack segment has slope with denominator d<=3 (the number sharing a moving water level); crossing a zero has denominator dividing one of 1,2,3. Every feasible mean at the grid scale has a tail profile with integral scaled counts by left fill, and integral scaled sensor realizations inside the boxes follow by lower/upper-bounded bipartite flow lifting those tail counts to unit rows. This justifies using integer tapes for an independent oracle at this scale. The replay asserts grid-exact roots with no approximation. It does not claim every endpoint in arbitrary instances is integral in the original units.

Verification: Enumerate normalized joint tapes with twelve mass units and compress them to 17,927 distinct marginal-tail vectors. For 3,500 deterministic box pairs, the endpoint calculation agreed with the independently expanded tape oracle, including every grid value inside accepted intervals. 1,302 requests were feasible. No fractional endpoints relative to the original units were found in this finite sample; this is an explicit null result, not a theorem. No runtime or observed-sensor claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
