# Exact robust Passport grouping for interval-valued private masses
2026-12-21 20:00 UTC.

## Why
The count solver groups contexts by repeated exact private-mass values. Estimated or rounded masses may look equal while crossing the feasibility threshold. This run derives the exact test when each context specifies an interval rather than one fixed probability.

## Contract and exact test
In the shared-background model, each private mass alpha_i can be anywhere in [l_i,h_i]. The symbol assignment and its decoder are fixed before the exact mass is known. Require one decoder to satisfy TV tolerance d for every context and every allowed alpha_i. Convexity in alpha_i shows it is enough to check the two endpoints of each interval. Write t for the decoder's total private mass and q_i for its mass on private support i. Using the run 208 support test at both endpoints gives
max(0,max_i h_i-d) ≤ t ≤ min(1,min_i l_i+d),
q_i ≥ max(0,h_i-d,t-d).
These are sufficient as well as necessary, by using the agreed common and private component shapes and allocating all remaining private mass to one private support. For any candidate t the required private mass is the sum of the right-hand terms. Subtract t to get the feasibility deficit. This function decreases up to beta=max(min_i h_i,d), then is nondecreasing. Hence test beta clamped into the allowed t range; an empty range is immediately infeasible. A decoder follows directly when the deficit is nonpositive. This is linear per tested group. The count-state method from run 211 can now use repeated interval pairs (l_i,h_i) as its types, with the same exactness for deterministic grouping.

If only rounding a point estimate, note the weaker but general comparison: changing every private mass by at most epsilon changes each target law by at most epsilon in TV, so the optimal error for a fixed alphabet size changes by at most epsilon, by reusing the same design in each direction. This does not guarantee the same feasible group count at a fixed threshold.

## Replay and case
Direct grid enumeration over all allowed masses and decoder probability vectors matched the test on 3,200 seeded contracts, with 193,779 decoder comparisons and 678,174 endpoint checks. All 10,232 emitted witnesses were checked against every allowed grid mass. Example: two nominal private masses of 0.60 can share a decoder at error 0.30; if each may range from 0.58 to 0.62, the exact robust error is 0.31. The two upper-end laws already require half their TV, and decoder masses (0.38,0.31,0.31) attain it over both intervals. The result assumes the component shapes and supports are fixed and separated; no timing, field inference, or frozen V1 change.
