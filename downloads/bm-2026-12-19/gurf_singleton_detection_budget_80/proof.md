# GURF receiver: singleton visits and exact repeat-detection bounds

Nominal run 2026-12-19 01:30 UTC. Synthetic, fixed cohort, frozen V1 unchanged.

## Why
A hard detection cap can invalidate earlier whole-cohort probes. Investigate multiple anonymous later visits with at most one detection per visit, to see when pooled fragments still distinguish histories. The receiver observes only which visits have one detection, not who generated them. Define t as that number, d_i=max(0,k−a_i) as each individual's deficit to a fixed threshold k after the linked prefix, and q as the number of zero deficits. No attendance restrictions or independence. The same person may appear in multiple visits.

## Sharp bounds
Sort the positive deficits ascending. The upper endpoint is q plus the longest sorted prefix whose deficit sum fits within t. Any m new qualifying individuals require at least the sum of the m smallest positive deficits, and assigning their requisite visits achieves at least m. Leftover visits can be assigned arbitrarily without undoing eligibility. Empty prefix allowed.

For the lower endpoint, start from non-qualifying capacity C_0=q*t+sum_(d_i>0) min(t,d_i−1). Already-qualified rows can absorb all t each without creating a new qualifier. Allowing a positive-deficit row to qualify increases its capacity by g_i=max(0,t−d_i+1); take these gains largest first, i.e., smallest deficit first. The lower endpoint is q plus the smallest number of permitted rows whose added capacity raises C_0 to at least t. If t=0, both endpoints equal q. Necessity is the total capacity bound; sufficiency holds because each visit is separate and its single detection may be assigned to any row with remaining capacity. Permitted rows need not be forced to qualify to prove an upper bound on the minimum; impossibility with fewer permissions shows sharpness. Moving one visit's assigned individual can change the qualifier count by at most one, and such moves connect all allocation words. Thus every integer between endpoints occurs. Sorting is O(n log n) with linear scans; ordinary allocation/capacity baseline, no measured timing advantage.

## Evidence and implementation
A single detection cannot split initial deficits [2,2,2] and [3,3,3] for this query. With two singleton visits, the first permits zero or one qualifying individual and the second still forces zero. Anonymous accumulation is informative here but does not recover linkage. Exhaustive independent oracle enumerated assignments of distinct arrivals to people: 10,518,252 allocations over 6,384 exact endpoint-and-contiguity queries for 912 deficit states. No empirical or novelty claim. Does not apply to two detections in the same visit; a visit with two detections must allocate them to distinct individuals under the earlier binary model.

## Program

Standalone [program](replay.js) and [raw output](result.json).
