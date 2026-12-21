# Shared-capacity state lift for longer sustained alerts

December 21, 2026, 02:30 UTC. Finite stochastic receiver contract; frozen V1 unchanged.

## Why
The adjacent-pair alert flow in run 176 has one unalerted state per last bit. With a longer run target, many hidden run-length states share the same observed pair table. Test the correct transfer and what breaks if capacity is duplicated across those states.

## Exact lift
Let target k≥2. At each slot maintain unalerted masses c_r indexed by trailing low count r=0,…,k−1. Index 0 corresponds to last bit 0; all positive indices correspond to last bit 1. For the next slot choose low-going masses l_r with 0≤l_r≤c_r. If the observed neighbor table is M_ab, impose l_0≤M_01 and c_0−l_0≤M_00, plus Σ over positive r of l_r ≤ M_11 and Σ over positive r of (c_r−l_r) ≤ M_10. The next c_0 is Σ_r(c_r−l_r); next c_j=l_(j−1) for 1≤j<k. Mass l_(k−1) just alerted and leaves these unalerted states. The initial c_0,c_1 are the first marginal, with no prior alert. The objective is final alerted mass, one minus surviving unalerted mass.

Every law yields these constraints. Conversely split each unalerted run subgroup according to l_r, and route already-alerted prefixes using the remaining pair-table capacities after subtracting all current unalerted transitions (including new alerts). The subtractions are nonnegative by the shared bounds; pair-table consistency gives each row's required already-alerted total and the construction maintains the full next marginal. This inductively constructs a law. Over real variables this is a linear formulation of sharp extrema. Over integer-scaled masses the runnable sparse DP enumerates exact D-unit laws; no claim that every continuous optimum is attained on that grid for k≥3.

## Counterexample and verification
Take two mass units, target three, and four slots. Both words are low at slot two, exactly one was low at slot one, exactly one remains low at slot three, and slot four equals slot three. The true alert mass is one unit, no matter which word stays low at slot three. A replicated-capacity rule can send both run-one and run-two groups through the same slot-two-to-three low-to-low unit, falsely allowing two alerts even while checking the next surviving unalerted marginal totals. This is a bookkeeping error in the relaxation, not inconsistent source readings.

Independently enumerate mixtures of two and three equally weighted words through six slots. Across 40,612 feasible target/table contracts, the shared-capacity transfer matched both scaled extrema; the duplicated-capacity relaxation disagreed in 2,449. Conventional comparator is a finite-state lift with shared linear constraints. No field verification, deployment or latency claim.
