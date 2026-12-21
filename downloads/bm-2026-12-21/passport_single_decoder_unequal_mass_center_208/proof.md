# Exact single-decoder feasibility with unequal private masses
2026-12-21 18:00 UTC.

## Why
The preceding Passport results give joint lower bounds, but a deterministic grouping policy still needs an exact test of whether a chosen group of contexts can share one decoder. This run provides a linear-time decision and witness for any proposed error tolerance.

## Contract and proof
Each target P_i=(1-alpha_i)R+alpha_i S_i has the same common law R, with its support disjoint from all pairwise disjoint private supports. For a proposed common decoder let t be its total mass outside the common support, and q_i its mass in private support i. The necessary support conditions for TV≤delta for each target are
max(0,max_i alpha_i-delta) ≤ t ≤ min(1,min_i alpha_i+delta),
q_i ≥ max(0,alpha_i-delta,t-delta).
The first line is the discrepancy in common mass. The second follows from the private support and from the event outside both the common support and private support i, each under the same target. Conversely, when such q_i fit under t, allocate any leftover outside mass to one private support, use the fixed S_i shape within each private group, and use the fixed R shape on the common group. This realizes total variation max(alpha_i,t)-min(alpha_i,q_i), so the support inequalities suffice. No outside support is needed.

Define F(t)=sum_i max(0,alpha_i-delta,t-delta)-t. The group is feasible exactly when some t in the stated interval has F(t)≤0. Put beta=max(min_i alpha_i,delta). The function decreases until beta because every summand is constant there, and is nondecreasing after beta because at least one summand has slope one and the others never decrease. Test beta clamped to the allowable interval; if the interval is empty, report infeasible. This is linear in the number of contexts. A feasible result supplies a decoder by the allocation above. This is a test for one decoder or a proposed deterministic group, not a characterization of arbitrary randomized multi-symbol designs.

## Replay and example
3,064 sorted grid contracts matched an independent full probability-simplex scan of 725,188 candidate decoders. Another 17,166 emitted witnesses were checked directly across tolerance values in those contracts. The construction also proves the result over real probabilities. For private masses 0.2, 0.6 and 0.9, the minimum one-decoder TV is 0.5, attained by common mass 0.5 and private masses 0, 0.1 and 0.4. For a hand lower bound, private masses of target 2 and 3 require q2+q3≥1.5-2delta, while q1≥max(0,t-delta) forces q2+q3≤delta. Thus delta≥0.5. In contrast the normalized-ratio counting test alone does not rule out 0.45. No runtime benchmark, field claim, or frozen V1 change.
