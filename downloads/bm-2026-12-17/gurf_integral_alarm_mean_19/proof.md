# GURF: integral alarm-mean endpoints from integer receipts

Research run: 2026-12-17T20:30Z.

Why: The previous mean-interval replay found no fractional endpoints in a small integer-box sample but had not proved integrality. This companion settles that question for finite binary simultaneous flags with integer mass units. No new physics or sensor-data claim.

Contract: n binary flags; known integral total mass M and integral lower/upper bounds on each flag marginal and each count tail. Unknown dependence. Marginal and tail bounds must be in [0,M]; apply monotone tightening to tail bounds. A whole tape has M unit rows. The unknown mean numerator mu is the aggregate number of flags set across the tape; divide by M for expectation. Endpoints are integral in these mass units, not necessarily whole-number expectations.

Proof setup: At fixed mu let p* be the box-constrained clipped vector minimizing all sorted marginal prefixes. The tail vector formed by left-filling from tightened lower bounds maximizes all its prefixes; prefix k equals min(A_prefix(k),mu−B_suffix(k+1)), where A is tightened upper and B is tightened lower. These earlier optimality results and the zero-one matrix degree theorem mean that at any fixed mu it suffices to compare p* to both sides of this minimum. Include k=0 and k=n to retain the appropriate mean constraints.

Upper flow: The constraints p_prefix(k)≤A_prefix(k) for every k are equivalent to a binary matrix of M rows with row capacities r_j=# of A entries at least j (j=1,...,M); columns have totals p_i. The network has source-to-row capacities r_j, unit row-to-sensor edges, and sensor-to-sink bounds. The cut upper bound for k selected sensors is sum_j min(k,r_j)=A_prefix(k), by counting boxes in the integer Ferrers diagram. This holds for real demands as well; integral flow applies with integer bounds. Enforce sensor lowers first by capping all columns at their lowers and saturating their total demand, then enlarge capacities to their uppers and continue augmenting. Augments never leave the sink, so column totals never fall below the satisfied lower bounds, and the terminal flow is maximal by the residual cut criterion. The feasible total interval runs from sum of sensor lowers to this maximum; integral augmentations can be stopped at every intermediate integer and fractional moments also follow by convexity.

Lower flow: The remaining comparison p_prefix(k)≤mu−B_suffix(k+1) is equivalent to every bottom-k marginal sum dominating the corresponding suffix of B. Complement each flag (sensor bounds become [M−U,M−L]); the same upper-flow problem applies to the nonincreasing sequence M−reverse(B). Reflect its feasible interval across nM. At a fixed mu, a vector satisfying the first comparison and a potentially different vector satisfying the second both imply that p* satisfies both: p* simultaneously minimizes the sorted prefixes and, at that total, maximizes the sorted suffix sums. Therefore intersect the upper and reflected intervals. The endpoints are integers or the intersection is empty. No rounding heuristic is involved.

Whole-tape lift: At any admissible integer mu, the left-filled tail profile has integer coordinates. There is a consistent real joint law by the argument above. Real feasibility for that fixed count profile and marginal box implies integer feasibility by integral lower/upper-bounded flow with a row node for each unit and exact row degree equal to its prescribed count. Thus every integer in the returned interval admits a whole tape; the real interval includes all intermediate values. Baselines: [Ryser's zero-one matrix paper](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S0008414X00044734) and [Ford–Fulkerson](https://www.cs.yale.edu/homes/lans/readings/routing/ford-max_flow-1956.pdf). Expanded row construction is pseudo-polynomial in a binary encoding of M; no runtime comparison or novelty claim.

Verification: Two separate upper-flow computations agreed with exhaustive whole-tape enumeration in 18,000 deterministic box comparisons (6,000 each for n=2,3,4 and M=4); all accepted interval interior grid points were attainable. There were 6,356 feasible requests. No case with both one-sided tests nonempty but separated ranges appeared in this particular grid; the implementation still checks for separation. That observation is not invoked in the proof.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
