# Sharp four-slot alert bounds from adjacent overlaps

December 21, 2026, 01:30 UTC. Finite dependence contract; frozen V1 unchanged.

## Why
Marginal probabilities alone leave sustained-alert ambiguity (run 174). Test what three adjacent joint reports buy and whether even all pairwise reports can settle an alert.

## Exact four-slot bounds
Let X_i be the low indicator in slot i, p_i its probability, and q_i=P(X_i=X_{i+1}=1), for i=1,2,3. Assume each reported pair table is feasible with consistent one-slot marginals. The alert is any adjacent low pair. The exact lower and upper probabilities are:

- Lower: q_2 + max(0,q_1−q_2) + max(0,q_3−q_2).
- Upper: q_2 + min(q_1,p_2−q_2) + min(q_3,p_3−q_2).

Condition on the middle pair (X_2,X_3). Cell 11 always alerts and contributes q_2. Cell 10 only alerts through X_1=1, and cell 01 only through X_4=1. Cell 00 cannot alert. The mass q_1 linking X_1=1 to X_2=1 can be split between middle cells 11 and 10 up to their capacities q_2 and p_2−q_2; the remaining mass in 10 ranges exactly between the stated max and min. Similarly split q_3 between cells 11 and 01. These splits are freely combinable, because they prescribe separate conditional marginals for X_1 and X_4 in each middle cell. Fill their marginals on X_2=0 or X_3=0 using the residual pair-table entries, then couple conditionally however desired (independence inside cells is one construction, not an assumed dependence model). This also proves existence from local pair-table consistency. Both endpoints and their convex mixtures are attainable. This is specifically four slots with an adjacent-pair alert, not a formula for arbitrary sustained length or extra reported overlaps.

All six pairwise overlaps can still fail to identify alert probability. Uniform words 1000, 0100, 0010, 1110 give probability 1/4, while uniform words 0000, 1100, 1010, 0110 give 1/2. Both have the same marginals and pair tables (first three bits pairwise independent with probability 1/2; last bit always zero). The comparator is direct conditional table allocation rather than a Markov assumption.

## Verification
Over denominators one through six, enumerate uniform multisets of binary words and independently recover each attainable minimum and maximum. Match all 22,583 feasible adjacent-table contracts and check local infeasibility. The all-pair counterexample is also replayed. Counts pool denominator-specific synthetic contracts, not measured event frequencies or hazard guidance.
