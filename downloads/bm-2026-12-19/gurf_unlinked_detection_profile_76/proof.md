# GURF receiver: single-threshold and joint detection profiles from unlinked visits

Nominal run: 2026-12-18 23:30 UTC. Synthetic, fixed closed cohort; no change to frozen V1.

## Why
The preceding result covered detection on at least two visits. Test whether exact bounds still exist for other thresholds and whether their marginal answers can safely be combined in one receiver report. Each individual contributes at most once per visit; the visit totals c_j and cohort size n are known, but row linkage is absent. Let m be the number of visits, S=sum(c_j), D_j the sum of the j largest visit counts, and D_0=0.

## Single threshold: exact possible counts
For 1<=k<=m and k or more detections per individual, the possible counts are exactly the integers from L_k to U_k:
- L_k = max(0, max_(k<=j<=m) ceil((D_j-(k-1)n)/(j-k+1))).
- U_k = min(n, min_(0<=j<k) floor((S-D_j)/(k-j))).

At most t qualifying rows: reserve t rows allowed to qualify, fill min(c_j,t) detections there per visit, then place the forced excess in the remaining n-t rows. This is possible iff sum_j max(0,c_j-t) <= (k-1)(n-t). Every residual column has at most n-t ones, and assigning them independently to least-loaded rows balances all residual row loads within one. Expanding the positive parts as a maximum over subsets gives D_j <= (k-1)n+(j-k+1)t; j<k follows from D_j<=jn and t<=n. Empty outside set is handled directly by zero capacity.

At least t qualifying rows: assign min(c_j,t) to the t reserved rows, again balancing; all t qualify iff total assigned is at least kt. Each leftover column fits outside. Expanding the sum of minima as a minimum over subsets gives S-D_j >= (k-j)t; j>=k is automatic. For t=0, at least zero is automatic. With fixed column totals, moving one detection to another row in the same column changes the qualifying count by at most one, and those moves connect all admissible matrices. All integers between endpoints occur.

## Joint profile: the marginal intervals cannot be multiplied
A nonincreasing integer profile n>=h_1>=...>=h_m>=0 of numbers seen at least k times is attainable iff sum_k h_k=S and D_j <= sum_(k<=j) h_k for every j. This is the ordinary Gale–Ryser bipartite degree criterion. To see why, specify row degrees d_i=#{k:h_k>=i}. Use a flow from source to the visit nodes (capacities c_j), from visits to individuals (unit capacities), and from individuals to sink (capacities d_i). For a fixed subset of j visits on the source side, the minimum cut over individual placements can pass their traffic only if sum of the selected c_j <= sum_i min(d_i,j)=sum_(k<=j)h_k. The greatest selected load is D_j. Total balance and integral max flow then give the required binary matrix. This is a standard baseline, not a new degree theorem.

For n=4 and c=[3,3,1,1], h=[3,2,2,1] meets all exact marginal bounds, is nonincreasing, and sums to eight. But the two largest visit counts sum to six, while h_1+h_2=5: no matched cohort realizes that report.

## Implementation and checks
Sort once and use prefix sums. For one threshold the bounds scan O(m) after sorting; the joint validity test is likewise one scan after sorting. The program verifies against direct enumeration, not shared flow or greedy logic: 675,210 matrices; 8,115 distinct margin vectors; 42,395 threshold intervals and 531,301 candidate profiles. The higher thresholds and joint tests extend the prior matrix sweep; do not count those matrices as independent from the preceding reuse. Tests are synthetic; no observational conclusions, field attendance assumptions, or speed claims.

## Program

Standalone [program](replay.js) and [raw output](result.json).
