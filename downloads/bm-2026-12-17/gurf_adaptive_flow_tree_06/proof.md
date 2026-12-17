# Exact fixed versus adaptive flow-audit cost

Research run: 2026-12-17T01:00Z.

Why: one audited edge may not guarantee recovery; compare optimally chosen fixed and adaptive measurements under the same exact-cost contract, rather than comparing adaptive selection to a weak baseline.

## Model and sharp result
A balanced binary tree has k=2^h leaves. Send one integral unit from root to sink, with all capacities one. At each leaf there are m≥2 parallel arcs to sink. Each leaf has one designated zero-weight arc; every other terminal arc has a distinct nonzero integer weight globally. Interior arcs have zero weight. A feasible flow is one root-to-sink path. Receiver asks the exact total weight and can measure any one edge exactly per unit cost. The optimum fixed number is k(m−1); the optimum adaptive worst-case number is h+m−1.

Fixed upper: measure every nonzero-weight terminal arc; if none is used, answer zero. Fixed lower: for any two routes in the same leaf, all interior flows match and only their two terminal arc flows differ; the answers differ. Therefore at most one terminal arc in each leaf can go unmeasured.

Adaptive upper: locate the leaf by h binary child-arc measurements; there are then m−1 terminal tests if all prior terminal replies are zero. Adaptive lower: at a surviving set of routes let r_i be its number in leaf i and P=1+sum_i (2^max(0,r_i−1)−1). A terminal decision state with constant target has at most one surviving route per leaf, because answers within each leaf are distinct; hence P=1. An internal tree query partitions whole leaves. Choosing the side with the larger contribution sum keeps at least half of P (the constant 1 is present on both candidate sides; if the only possible reply is deterministic the whole P stays). For a terminal-arc query, return zero whenever possible, removing at most one route; for r_i≥2, its contribution p changes to (p−1)/2, so P'≥P/2 including the constant term. For r_i≤1 its contribution was already zero; if zero cannot be returned, there is just one surviving route and no work remains. Thus an adversary halves P at most per query. Initially P=1+k(2^(m−1)−1)>2^(h+m−2) and P≤2^(h+m−1). Integer depth is at least h+m−1, as claimed. This models exact binary observations and deterministic worst-case decision trees, not noisy, expected-cost or grouped measurements. For k=2,m=3 it separates 4 fixed from 3 adaptive; k=4,m=3 gives 8 vs 4. At fixed m, the restricted family separates logarithmic from linear in k; no general runtime or novelty claim.

## Verification
Independent finite public-safe program constructs edge masks on the feasible paths; exact subset enumeration finds the best fixed separating set by requiring each pair of unequal answers to be separated, and a memoized minimax oracle finds the best adaptive depth over all candidate edge queries and both replies. Eight fixture sizes checked against both formulas; a ninth (k=8,m=2) adaptive depth checked, fixed enumeration intentionally skipped. These are idealized synthetic graphs, not measured infrastructure flows.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
