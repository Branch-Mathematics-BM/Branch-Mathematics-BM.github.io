# Passport receiver: minimum receipt for one capped anonymous visit

Nominal run 2026-12-19 01:00 UTC. Synthetic finite model; frozen V1 unchanged.

## Why
The preceding minimal receipt used all-cohort visits as separating probes. Real visits can have hard limits on how many detections get reported. Test what can be forgotten if only zero or one anonymous visit remains, and its total is at most b in a known n-person closed cohort. This is a cap on admissible observed totals, not a censoring rule. The receiver wants every attainable final count of people detected at least k times. Assume k>=2 and sufficient linked history to realize the three initial categories independently.

## Result
Write q for the count already at threshold and h for the count exactly one detection short. With later count c, any number of newly qualifying people from max(0,c-(n-h)) to min(c,h) can be selected by allocating c detections between the h critical people and the n-h others. Add q to both ends. Thus the entire answer table for c=0,...,b is equivalent to the tag (q,min(h,b),min(n-h,b)). Sufficiency follows by replacing h and n-h in the clipped endpoint formulas. Necessity follows from c=0 (q) and c=b (upper minus q gives min(h,b); b minus lower plus q gives min(n-h,b)). For b=0 the latter two fields are always zero.

For 0<=b<=n let d=max(0,n-2b). The exact minimal alphabet is (n+1)(n+2)/2 - (b+1)d - d(d-1)/2. Before clipping, (q,h) ranges over the integer triangle 0<=q<=n, 0<=h<=n-q. For each q, all collisions are within h in [b,n-b], where both clipped values equal b. If n>=2b, merging these costs d classes for each q=0,...,b and then d-1 through one for q=b+1,...,n-b-1. With n<2b there is no collision, because at least one field is uncapped. Count is minimal since unequal tags have unequal answer tables. Ranking the finite tag classes suffices to encode at fixed width equal to the ceiling of the base-2 logarithm of the alphabet size.

For n=20, b=2, the alphabet drops from 231 to 63 (8 to 6 fixed bits). With q=0, initial h=2 and h=18 yield the same complete table under the cap; the cap, not the histogram alone, is the reason these histories become interchangeable. The full-cohort input would split them and must not be silently allowed. This is a task-specific data bound, not a measured speed advantage or claim about real sensor capacity.

## Independent verification
Program exhaustively enumerates every individual subset for n from 1 to 10 and all representative (q,h). It compares every admissible answer set to the formula, both directions of tag/table equivalence, and the class count. 114,686 allocations, 12,297 queries and 65 contracts. Plain subset enumeration and conventional clipped counts provide the baseline.

## Program

Standalone [program](replay.js) and [raw output](result.json).
