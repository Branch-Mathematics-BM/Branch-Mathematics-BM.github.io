# Randomized encoding can beat every deterministic decoder grouping
2026-12-21 18:30 UTC.

## Why
Run 206's equal-private-mass optimum can be attained by fixed decoder groups. Run 208 provides a feasibility test per group with unequal masses. This experiment asks whether optimizing deterministic groups is still enough once private masses differ.

## Strict separation
Let the common outcome be cell 0 and each context i have its own private cell i. Four targets have private masses (1,5,5,7)/7. Two decoder symbols are allowed. In cell order 0,1,2,3,4 use S=(0,0,0,3,4)/7 and T=(4,0,2,1,0)/7. Send T for contexts 1 and 2, a fair mixture of S and T for context 3, and S for context 4. Each delivered distribution is at TV distance 3/7 from its target.

In any deterministic assignment below TV 1/2, the fourth target must have its own decoder because its TV distance from every other target is one. The other three contexts share a decoder with private mass t. Under common tolerance delta, its mass q_1 in private cell 1 is at least max(0,t-delta), so q_2+q_3≤delta. The latter cells must also each carry at least 5/7-delta. Therefore delta≥10/21. This is attained by using a shared decoder with mass 11/21 in cell 0, 5/21 in cells 2 and 3, and zero elsewhere, while decoding the fourth target exactly. Thus deterministic optimum is 10/21, strictly greater than the randomized achievable 3/7. The exact unrestricted randomized optimum is not claimed.

## Replay
A bounded search checked 19,372,409 decoder-segment/target-contract cases across 623 sorted four- and five-context lattice contracts. It compared exact segment TV with the exact deterministic partition feasibility test, found six strict separations on the searched grids, and verified the explicit fair mixture and deterministic threshold independently. This is a finite receiver-policy result, not a claim that randomization helps every unequal-mass family, runtime, or frozen V1 change.
