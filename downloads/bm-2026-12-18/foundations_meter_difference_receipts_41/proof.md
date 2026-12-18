# Exact receiver reports for incomplete cumulative meters
Run 2026-12-18 06:30 UTC. Replay revision meter-difference-receipts-1.0. Synthetic integer meter histories, deterministic seed 0x0a635b18. No field data.

Why: missing time slots and overlapping cumulative receipts are not independent error bars. Determine what exact constraints have to survive a handoff for new time-window queries, and how to detect contradictions rather than label them merely unresolved.

Contract: cumulative integer values x_i (or real values for the continuous variant), with known rate caps and interval receipts l<=x_j-x_i<=u. No resets or wraparound unless already represented as valid difference inequalities. A trusted origin can be included as a boundary variable. No average/noise model and no assumptions about whether a receipt describes a real meter.

Proof: store directed edge i→j of weight u and j→i of weight -l. Feasibility is equivalent to no negative cycle: a hypothetical feasible potential telescopes around a cycle, and shortest-path distances from a new zero-edge source supply a feasible potential if there is no negative cycle. Integer weights give integer potentials. If D(i,j) is the tightest shortest path, the exact difference range is [-D(j,i),D(i,j)]. More generally preserve the distance matrix restricted to retained variables. It is an exact projection: every original history satisfies it. Conversely, to fix retained values v_i, add an anchor connected to each retained i by paired edges with weights v_i and -v_i. A negative cycle would then contain a segment between two fixed vertices with weight <v_j-v_i, contradicting the retained inequalities. Shortest paths on the augmented graph extend the values (subtract the anchor potential). The same argument proves every integer within a finite one-query interval is attained. If a difference is unbounded, keep the corresponding missing inequality rather than invent a bound.

Composable receipt: if two blocks share only declared boundary variables and have no cross-block constraint on discarded private variables, replace each block by its projected inequalities on that boundary. Any consistent boundary assignment extends independently to both and their histories glue. Dropping boundary dependencies or later asking about discarded internal timestamps is a change of contract; endpoint intervals alone do not certify it. For threshold h the receiver can report entailed, ruled out, unresolved, or inconsistent separately.

Fixtures: with three increments in [0,3] and two overlapping two-slot receipts both totaling four, the full three-slot total is exactly 5–7. Without the overlapping receipts the rate caps alone allow 0–9. Changing the two receipts to 0 and 6 makes them each possible alone, but incompatible together because their shared increment would have to be both zero and three.

Verification: 1,600 synthetic fixtures compared independently against direct enumeration of all capped integer increments; 903 infeasible, 7,185 endpoint ranges and 96,608 joint boundary projections matched. Classical simple temporal constraint/difference-bound baseline: Dechter, Meiri and Pearl, https://doi.org/10.1016/0004-3702(91)90006-6 . No novelty, performance or meter reliability claim.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
