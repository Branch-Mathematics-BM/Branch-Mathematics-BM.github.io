# Foundations: exact alert-count intervals under bounded monotone calibration

Nominal run: 2026-12-19 10:00 UTC. Synthetic reset windows; frozen V1 unchanged.

## Why
A single shared cutoff can create holes in total alarm counts, while independent windows may give inaccurate extra answers. Test a middle contract: an integer cutoff on a common ordered grid, with a nondecreasing trajectory that can advance at most a specified positive number of grid steps from one window to the next. Each window restricts its cutoff to a contiguous grid band. Alarm counts reset between windows. Missing choices are unconstrained and disjoint across windows. Assume a one-grid-step change within any window activates at most one contiguous block of known observations, possibly none. The exhaustive fixtures use at most one known slot per grid step.

## Connectivity proof
A feasible schedule x obeys lower/upper band bounds and 0<=x_(i+1)−x_i<=d_i, with every d_i>=1. The coordinatewise minimum z of two feasible schedules is feasible: the difference inequalities are preserved under componentwise minimum and each coordinate stays in its band. From either schedule move downward toward z. For any coordinate above z, lowering by one may be blocked if its preceding neighbor has equal value or its following neighbor is at the upper-jump boundary. Every such blocker also lies above its target (otherwise the target inequalities would be violated). Among coordinates still above target, orient these blocker links toward the blocking neighbor. The underlying graph is a path; a directed cycle would require a two-way edge, which would require both equality and a zero jump allowance. Since d_i>=1, there is no directed cycle. A sink is free to lower by one without leaving its band or violating any constraint. Repeating gives a path to z, and reversing one path gives connectivity between the original schedules.

For a fixed schedule, all missing-bit choices form a connected cube, and each single-slot flip changes the qualifying maximal-run count by at most one. Across adjacent schedules only one window changes by one step; for the same missing completion the changed slots form at most one contiguous block, also changing the count by at most one. The joint schedule-and-completion graph is therefore connected by moves with score change at most one. Every count between its global min and max is attainable. No feasible schedule must be reported as unavailable, not count zero. If zero jump is allowed on an edge, two one-reading windows forced to use the same cutoff can have totals {0,2}, even when each individual step changes only one reading.

## Implementation and comparison
For each window and current cutoff t, minimize and maximize over predecessor cutoffs s in [t−d_i,t], then add that window's exact fixed-cutoff interval. This simple DP stores rolling cutoff states; the demo scans every allowed predecessor and uses ordinary direct enumeration for the local window intervals. Compare against enumeration of all schedules and all per-schedule independent missing-completion totals, plus a separate connectivity traversal. Across 5,500 synthetic contracts, 1,752 were unavailable; all 17,006 schedules in the 3,748 feasible contracts formed connected move graphs and yielded exact DP intervals. No stochastic drift, empirical sensor, runtime, or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
