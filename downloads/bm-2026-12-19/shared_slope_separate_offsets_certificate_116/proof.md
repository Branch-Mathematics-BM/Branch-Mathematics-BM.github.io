# Shared-slope calibration with separate offsets: a sharp four-reading certificate

Run 116 | 2026-12-19 19:30 UTC | Passport Mathematics / adversarial verification | synthetic exact arithmetic checks | V1 unchanged

**Why.** The single-sensor affine calibration test needs at most three readings to show inconsistency. Test whether that same certificate is enough after pooling sensors that have their own zero points but are assumed to share a gain. This matters if an audit reviews isolated readings or individual sensors and misses a conflict that only appears after linking the gains.

**Model.** A reading in sensor group \(g\) requires \(L_i\le s x_i+b_g\le U_i\), with a single real \(s\), unrestricted real offsets \(b_g\), known exact positions \(x_i\), and closed, nonempty finite intervals. The inputs below are synthetic integers. This assumes the shared-slope contract rather than establishing it.

**Proof.** For fixed \(s\), each reading restricts its group offset to the interval \([L_i-sx_i,U_i-sx_i]\). The group's intervals have a common point exactly when all pairs overlap: the largest lower endpoint must not exceed the smallest upper endpoint. For \(x_i<x_j\), the pair permits exactly the closed slope interval \([(L_j-U_i)/(x_j-x_i),(U_j-L_i)/(x_j-x_i)]\). For equal positions a disjoint pair is already a two-reading witness, and an overlapping pair imposes no slope restriction. Intersect all required slope intervals across all groups. If the intersection is empty, a pair attaining the greatest lower bound and a pair attaining the least upper bound certify the contradiction with at most four original readings. If there are no restricting pairs, every slope works. For any feasible slope take the largest lower offset endpoint in each nonempty group to obtain a fit.

**Sharpness.** Sensor A has exact readings 0 at positions 0 and 1. Sensor B has exact readings 0 and 1 at the same positions. The pairs require slopes 0 and 1 respectively. Remove any one reading and the surviving complete pair determines the common slope; the other group's free offset fits its singleton. Even examining every triple individually cannot certify incompatibility.

**Verification and comparison.** The reference algorithm directly tests the offset intersections at all endpoint crossings and one point per open slope cell, including both tails. The endpoint order cannot change inside a cell. It agreed with the slope-interval algorithm in 139,968 cases across three layouts, including repeated positions. All 98,194 reported certificates were also independently checked for infeasibility. The raw bins count witness sizes returned by this implementation, not minimum sizes. The pair algorithm examines at most the sum of within-sensor pair counts; an implementation can keep only the most restrictive endpoints and their provenance. No timing, physical calibration result, or priority claim; ordinary interval elimination gives the result directly. Constraints that link offsets, group membership uncertainty, uncertain positions, or nonaffine models can invalidate the proof. Infeasibility does not identify which datum or modeling assumption is wrong.

Replay: save the program as `replay.js` and run `node replay.js`; no downloads.

Standalone [program](replay.js) and [raw output](result.json).
