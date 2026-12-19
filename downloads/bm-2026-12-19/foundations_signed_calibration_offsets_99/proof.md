# Foundations: signed cutoff offsets and connected schedule moves

Nominal run: 2026-12-19 11:00 UTC. Synthetic, frozen V1 unchanged.

## Why
The preceding zero-cost contraction worked with nonnegative difference constraints. Engineering adjustments can instead enforce signed offsets, so distinct cutoffs may be locked to move together without ever being equal. Derive the exact move-space reduction and verify it against full small enumerations.

## Feasibility, reduction, and proof
Model a signed integer edge u→v,c as x_v<=x_u+c. Include an anchor x_a=0; band [L_i,U_i] is encoded by edges a→i,U_i and i→a,−L_i. Ordinary shortest-path feasibility (Bellman–Ford with a zero super-source to every node) identifies a negative cycle or returns integer p. Any negative cycle contradicts the sum of inequalities; conversely the shortest-path labels satisfy all inequalities and subtracting the anchor label sets p_a=0.

Transform y_i=x_i−p_i and use reduced cost c'=c+p_u−p_v>=0; this is an exact integer bijection preserving the anchor. Contract strongly connected components of the zero-reduced-cost edges. Within each component the y values coincide, while in the original variables the offsets p_v−p_u remain fixed and need not vanish. The anchor component is fixed. These components are invariant across choices of feasible p: any edge inside a strongly connected zero-reduced-cost subgraph lies on a zero-total directed cycle in the original graph. For any other feasible p the reduced costs on that cycle are all nonnegative and sum to zero, hence that edge is still tight. The same reasoning in the other direction establishes invariance.

The feasible translated schedules remain closed under coordinatewise minimum. Descend to that minimum by unit moves of one contracted non-anchor group. If lowering a coordinate above its target is blocked by a tight edge, the blocker must also be above target. A cycle of blockers would contain only zero-reduced-cost edges, which were already contracted. Hence a sink is always free to lower. This connects all feasible schedules using group moves. Score-step bounds can be evaluated on the original shifted cutoffs (different members of a group may cross different original levels together). No ordinary per-window independence follows from the reparameterization.

Example: constraints x_1<=x_0+1 and x_0<=x_1−1 force x_1=x_0+1. There are no zero-cost edges between them in the raw graph, but translation by (0,1) collapses the pair so schedules (0,1) and (1,2) are connected by one group move, not by individual moves.

## Verification
Exhaustive bounded schedule enumeration verified feasibility, the normalized potential, and invariance of the reduction against every feasible potential in each fixture. Walking the component-move graph agreed across 6,500 generated signed networks (1,794 infeasible, 83,884 feasible schedules, 357,756 moves), including 75 networks with a non-anchor component locked at nonzero offsets. Standard difference-constraint potentials and reachability are baselines. No empirical, performance, or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
