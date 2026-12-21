# Exact weighted refresh order for independent intervals
2026-12-21 12:00 UTC.

## Why
Run 195 found that overlapping interval requirements can invalidate the largest-item spare-capacity heuristic. This follow-up asks which exact result can still be guaranteed when independent requirements do not share any changing point.

## Contract and result
Each disjoint interval requires one active point and has exactly one old endpoint point of weight a_i and one new endpoint point of weight b_i. We consider once-only moves and no other changing demands. Constant locked weight outside the intervals can be added to every load. Every interval must add its new point before removing its old point. An optimal plan can serialize the swaps: move each old-point removal immediately after its own addition, preserving coverage and only lowering intermediate weights before its original removal position.

Let d_i=b_i-a_i. Perform all nonincreasing-load swaps (d_i≤0) first, ordered by increasing b_i; then all increasing-load swaps, ordered by decreasing a_i. Sorting and one scan give the exact peak in O(n log n). A run starts with sum(a_i); swap i temporarily reaches current load plus b_i, then settles at current load plus d_i.

## Exchange proof
Relative to the starting load for two adjacent swaps, i then j peaks at max(b_i,d_i+b_j); exchanging the swaps preserves the ending load. For two nonincreasing swaps with b_i≤b_j, i then j peaks at no more than b_j, whereas j then i peaks at least b_j. For a nonincreasing i and increasing j, i then j peaks at no more than max(b_i,b_j), whereas j then i peaks at least that. For two increasing swaps, reverse the execution and exchange the meaning of old and new; now they are two nonincreasing swaps, with reversed new weights equal to the forward old weights. The nonincreasing rule in reverse gives decreasing a_i forward. These exchanges can sort any optimum without increasing the peak. During the resulting order, loads between swaps first weakly fall and then rise, so peak weight is at most max(endpoint weights)+max(new point weight) in this special case. This does not extend the bound to overlapping intervals.

## Replay and comparison
An independent exhaustive ternary-state move comparator allows overlapping partially completed swaps; its optimum matched the sorted plan in all 12,000 seeded cases. The sorted plan improved on input order in 8,292 cases. Example a=[2,11], b=[11,2]: swapping interval 1 (zero-based) before interval 0 gives peak 15 versus 24 in input order. In a 100,000-interval synthetic control the sorted peak equaled the initial endpoint weight, 4,944,260, versus input-order peak 4,961,262. These are weighted resource counts, not runtime, physical findings, or a frozen V1 change.
