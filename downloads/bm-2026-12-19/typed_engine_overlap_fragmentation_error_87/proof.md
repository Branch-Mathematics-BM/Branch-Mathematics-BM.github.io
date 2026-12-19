# Typed execution engine: error bounds when an overlap tree fails

Nominal run: 2026-12-19 05:00 UTC. Synthetic closed nonempty cohort; frozen V1 unchanged.

## Why
A previous count-only certificate finds the best overlap tree or exposes a positive fragmentation gap. Test what remains reliable if the engine still merges the data along such a tree. Model: fixed threshold, t future anonymous visits with one detection each; any person can receive any of these separate detections.

## Result
Tree group sums minus edge intersection sums count one copy of each person per connected component of their membership nodes. Thus the pseudo-cohort represented by the tree has the actual people plus g extra copies, where g is the *unweighted* fragmentation gap computed using the independently known union size. Each copy has its real person's initial deficit. The preceding saturated join-tree receipt algorithm still computes the correct receipt of this pseudo-cohort: for any nonnegative bin or capacity it contains every group as a submultiset; the signed unsaturated counts equal the component counts. The question is when its output describes the true cohort.

Let [l,h] be the true answer interval and [L,H] the pseudo interval. Then H−g ≤ h ≤ H. To see the latter inequality, the true cohort is a submultiset. For the former, remove the added copies from a cheapest qualifying selection in the pseudo-cohort and at most g qualifiers are lost; leftover detections can be reassigned to real people.

If someone was already qualified, l is the true baseline and L its pseudo version, since all detections can be absorbed by an already-qualified individual in either cohort. Thus L−g ≤ l ≤ L. If no one was already qualified, l and L are each zero or one (all detections can be assigned to one person). Adding copies can only increase the total number of detections that can be assigned without reaching threshold, so L ≤ l ≤ L+min(1,g). Whether anyone was already qualified can be read from the pseudo cohort because adding copies cannot introduce a new deficit class. The lower endpoint is therefore not generally biased upward. With an upper bound on the unweighted gap these inequalities still give a conservative enclosure, not an exact attainable set.

All effects can occur. Three disconnected groups can copy one individual with deficit one three times, raising the maximum from one to three under three detections. With a single true individual at deficit two and one extra copy, two detections force a true qualifier but can be spread across the copies to avoid one. With a copied already-qualified person, baseline minimum is overcounted by one.

## Independent comparison
Checked 1,098,300 threshold queries across 219,660 explicit membership and deficit populations on a path of four groups. Constructed component-multiplicity cohorts directly; sampled direct assignment enumeration independently confirmed exact endpoints. No independence, authentication, or real-world performance claim. Do not substitute a weighted gap for a number of extra copies unless weights separately justify that bound.

## Program

Standalone [program](replay.js) and [raw output](result.json).
