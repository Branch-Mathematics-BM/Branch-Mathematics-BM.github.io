# Foundations: locked cutoff groups in a calibration network

Nominal run: 2026-12-19 10:30 UTC. Synthetic; frozen V1 unchanged.

## Why
The previous path model needed strictly positive maximal jumps to keep single-window moves connected. In a general network some calibration constraints may force several windows to move together. Identify exactly what must move together and bound how much this can skip in attainable alert counts.

## Structural result
Each window has an integer cutoff rank in a contiguous band. A directed edge u to v with nonnegative integer c imposes x_v<=x_u+c. Take the strongly connected components using only edges of cost zero. Values within each such component are forced equal by the directed zero-cost paths; contract them and intersect their bands. An empty intersection is infeasible. On feasible schedules, the graph of unit changes of one contracted component is connected.

Proof: the componentwise minimum of two feasible schedules remains feasible (take the minimum on both sides of each offset inequality). Descend toward that minimum. Any tight edge u to v that blocks lowering a coordinate u above its target points to v also above its target, by feasibility of the target. A directed cycle of tight blocking edges would have zero summed cost by telescoping. Since costs are nonnegative, every edge of the cycle would have zero cost, contrary to contracting the zero-cost components. There is a free coordinate to lower by one. Repeating takes both schedules to their common minimum, giving a connecting path. This establishes sufficiency, not that every permitted component step is feasible at a particular schedule; bands and other inequalities still matter.

If a one-grid-step component shift changes the alarm total by at most B, then no hole in the attainable integer totals exceeds max(0,B−1) consecutive integers. The connected move graph forces an edge crossing any internal hole. For deterministic observations bound B by the largest sum of absolute per-window alarm changes across member windows at the same step. For unrestricted missing-bit fills use uniform bounds for the same missing completion across changed cutoffs (e.g. number of tied blocks changing at that step); within a fixed schedule, single missing flips change counts by at most one, so they do not increase the hole limit. Reset boundaries are assumed. Three one-reading windows locked by a zero-cost cycle permit only totals zero and three on the two-level grid: counting each window as separately movable would falsely admit one and two.

## Verification
Checked connectivity and the deterministic-observation hole bound by enumerating feasible schedules and walking their component-move graphs over 6,250 generated networks. Evaluated 62,997 legal schedules and 232,314 valid directed unit moves. 425 networks had a nontrivial locked component; 864 were infeasible. No empirical or novelty claim. Ordinary reachability and exhaustive schedule enumeration are the baseline; no practical scale claim for enumeration.

## Program

Standalone [program](replay.js) and [raw output](result.json).
