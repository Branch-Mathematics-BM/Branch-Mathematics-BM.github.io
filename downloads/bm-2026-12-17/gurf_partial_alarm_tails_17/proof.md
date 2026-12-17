# GURF: exact compatibility of partial simultaneous-alarm tails

Research run: 2026-12-17T19:00Z.

Why: Given exact per-sensor alarm marginals and only ranges for some count exceedance probabilities, determine whether all ranges can be simultaneously true without inventing dependence or separate worlds for separate thresholds.

Contract: n binary flags, unknown dependence. In mass M units, p_i is the known mass of flag i=1. For k=1,...,n, t_k is mass of at least k flags. A partial receipt provides [L_k,U_k] bounds within [0,M]; missing values have [0,M]. Assumed inputs are valid bounds and marginals, not statistical confidence claims. Need t nonincreasing and sum(t)=sum(p)=mu. A coherent profile t determines q_0=M−t_1, q_j=t_j−t_(j+1), q_n=t_n.

Construction: Tighten the lower bounds by suffix maxima and upper bounds by prefix minima, propagating monotonicity. If tightened bounds cross or mu lies outside their total-sum interval, reject as an internal tail-profile contradiction. Otherwise start from all tightened lower bounds and allocate surplus left to right up to each upper bound. Result t* is nonincreasing: it has an upper-bound prefix, at most one partially filled cell, then a lower-bound suffix. Both bound sequences are nonincreasing, and the partially filled cell lies between them. For any k, its prefix sum equals min(sum of first k upper bounds, mu minus sum of remaining lower bounds), and no admissible profile can exceed either term. Thus one profile maximizes every prefix simultaneously.

Compatibility: By the preceding [zero-one matrix criterion](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S0008414X00044734), a known count profile and marginals p share a law iff sorted p prefixes are no larger than the corresponding count tail prefixes, with equality at total n. This is because sum(q_j min(k,j))=sum of the first k tails. Consequently test t* once. If any prefix fails, its k largest sensor indices and prefix cap certify rejection for every proposed completion; if none fails, t* is itself a coherent completion. This is a constructive feasibility witness, not a claim that t* is the real system law or the only possible completion. Sorting dominates the proof-based method at O(n log n); no elapsed-time benchmark or novelty claim.

Adversarial witness: In mass-four units p=[3,3,1,1]. Proposed t=[3,2,2,1] is monotone, matches the mean, and each individual tail value appears in some feasible law with the same p (separate witnesses recorded in stdout). There is no joint completion because top-two p mass is six and the proposed first two tail masses sum to five.

Verification: 4,206 independently expanded small integer tapes, 501,875 partial-tail verdict queries. For each feasible query, the maximizer appeared in the independent tapes and dominated every feasible tape profile by every prefix. 61,444 requests passed internal profile conditions but failed sensor-vs-tail prefix compatibility. The three-sensor grid is exhaustive for the declared bands; four-sensor bands are deterministically sampled. Counts are synthetic, not field or timing claims.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
