# Passport receiver: testing jointly pinned cutoffs without re-optimizing

Nominal run: 2026-12-19 13:00 UTC. Synthetic; frozen V1 unchanged.

## Why
Individual cutoff rank ranges over optimal schedules do not imply that several requested ranks are simultaneously compatible with the same optimum. Determine whether a new set of band constraints can preserve the previously computed optimal score using its residual cut certificate. The original signed difference constraints and separable objective stay fixed.

## Exact test
After the sparse maximum-weight-closure solve, retain the residual network and shortest path distances of the original difference system. A cut preserves the optimum iff its source side contains source, excludes sink, and is closed under residual reachability. Intersect requested bands with original ones. Propagate all new lower bounds into a least base vector via the lower cones, rejecting if an upper bound is already crossed. Every retained score threshold reached by this vector is forced selected by the request. Start at those nodes and source, and take residual reachability. If it reaches sink, no feasible optimal source side contains the requested forced set.

Otherwise the reached set is the smallest candidate optimal cut for the requested lower bounds. Reconstruct its least schedule by taking the maximum of the new base vector and the cones of all selected threshold nodes. Every unselected score threshold remains below activation: the original hard implications are still residual (a maximum flow of value strictly below their capacity cannot exhaust one), while thresholds implied by the new base were explicitly forced. Hence this schedule has the old optimal score. If its upper bounds fail, every other optimum satisfying the new lower bounds would dominate this vector and also fail. Otherwise it is a witness satisfying all pins. Bands at ranks that are not score nodes enter through lower/upper bounds and do not require new rank nodes. The method reuses the flow; per query it needs bound propagation and residual graph reachability, not another max-flow solve. A rejected request is impossible *at the original optimum*, not necessarily infeasible without that score constraint.

Example: maximize x−y with binary x<=y. Pinning x=0 can preserve optimum zero, as can pinning y=1. Applying both pins is legal as a schedule but lowers the score to minus one, so optimum-preserving compatibility is rejected. This is another reason not to multiply individually allowable rank ranges.

## Verification
Checked 54,824 pin queries against explicit legal optimal schedules, using both minimization and maximization, over 3,000 generated signed networks. 227,932 schedules enumerated and 39,603 legal; all verdicts and returned witnesses matched. Standard residual-cut reachability and difference-bound propagation; no timing, empirical use, or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
