# Typed execution engine: merge exact singleton-visit summaries

Nominal run 2026-12-19 02:30 UTC. Synthetic fixed-cohort model, frozen V1 unchanged.

## Why
The minimum receipt for one known cohort does not automatically imply that receipts from disjoint groups can be merged. Test a common workflow: process matched history separately by group, then answer from anonymous detections pooled across the groups. There is one shared later budget t<=r, not t per group. Each later visit has at most one detection. Groups must be pairwise disjoint with common threshold k and horizon r. No group restrictions on where a later detection can lie.

## Exact composition
Encode each group by its nonempty flag, baseline q already qualifying, the ascending positive deficits in its longest prefix affordable within r, and C=min(r,sum(d_i−1)) if q=0, otherwise omit C. The prefix of deficits is the consecutive difference form of the cumulative costs from the preceding receipt. Nonemptiness records separate availability: a positive detection total is impossible in an empty cohort.

Merge by OR-ing the flags and adding q. Merge the two stored sorted lists, stopping before the running sum would exceed r. If the merged q is zero, add the two C values and cap at r; otherwise omit C. An empty group's fields (false,0,[],0) form the identity.

To prove the truncation safe, order the full union by deficit, breaking ties consistently to respect within-group order. Any prefix affordable in the union restricts to an affordable prefix in each group, since all deficits are positive. Thus no discarded item is needed; the stored lists reproduce exactly the same multiset prefix. C composition uses min(r,min(r,x)+min(r,y))=min(r,x+y) for nonnegative x,y. A group with positive q never needs its C again because q cannot decrease in a disjoint union. The merge equals a one-pass summary of the disjoint union, hence is associative and commutative on valid summaries. The per-query endpoints are preserved, with infeasible positive t distinguished for an empty union. For fixed sizes and known membership, no two distinguishable summaries can be merged in the encoding: the receiver can already distinguish them paired with the empty group.

## Implementation and checks
Linear-time ordered list merge; scan cost proportional to included deficits (at most r). Standard sorted merge and saturated sum, no novelty claim. Tested 197,568 triples against both parenthesizations and one-pass sorted summaries; independently enumerated 249,512 assignments for 11,760 merged queries. Two one-person groups, each one detection short: exactly one person can qualify from one pooled detection. Applying the same budget separately to both groups would incorrectly report two. Not valid for overlapping groups, group-specific visit restrictions, or more than one detection per visit. No measured timings.

## Program

Standalone [program](replay.js) and [raw output](result.json).
