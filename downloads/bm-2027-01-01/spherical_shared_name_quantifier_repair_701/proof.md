# Run 701 — Minimum common named-measurement repair across finite laws and carriers
Date 2026-12-31 UTC. Verified staged, unpublished. Frozen BM V1 unchanged. Extends Run 698 finite law/tag quantifier contracts, using the same source geometry. Ordinary finite set algebra, weighted hitting sets and exact polyhedral feasibility; not a physical prediction, empirical fit, security or speed claim.

## 1. Contract
Let E be the declared measurement names and S⊆E be the presently retained names. A repair D⊆S deletes names, leaving S\D. Every deletion of a name removes ALL its law-specific rows in every relevant cell. Let w_i≥0 be the fixed cost for deleting name i, W(D)=Σ_{i∈D}w_i. Costs are not charged per law or row occurrence. Under Run 698, each law ℓ and tagged cell c has a hereditary feasibility predicate F_cℓ(S), and the stacked common-state cell has F_c^*(S) with all laws imposed on one state. The hard carrier of a cell is common across laws. Let A=∀ℓ∃c∃state, B=∃c∀ℓ∃state, C=∃c∃state∀ℓ, each on the same retained set. A common repair is selected before law/tag/state choices; permitting separate deletions after the law is learned changes the protocol.

## 2. Exact minimal-repair antichains
For any hereditary feasible predicate F let K be its inclusion-minimal conflict sets. D repairs S iff no k∈K is contained in S\D, equivalently D intersects every k∈K with k⊆S. Therefore
  R_F(S)=Min_{⊆}{D⊆S : ∀ k∈K, k⊆S ⇒ D∩k≠∅}.
This is the minimal transversal antichain of the restricted conflicts. If K contains the empty conflict no deletion suffices and R is empty. If there are no relevant conflicts, R={∅}. The entire feasible-deletion family is the upward closure within S of R: deletion monotonicity gives one direction, and any feasible deletion contains an inclusion-minimal feasible subset by finite descent.

For antichains R_1,...,R_k, write Q=Min of all unions of one member per factor and V=Min of the union of all factors. A conjunction of predicates is repaired iff D contains one minimal repair from every factor, so its minimal repairs are Q. A disjunction needs one factor, so its minimal repairs are V. For an empty conjunction Q={∅}; for an empty disjunction V=∅. Empty factor in Q gives no candidates. Dominated unions can be removed incrementally since union is inclusion-monotone. Use the cell antichains R_cℓ and stacked R_c^* derived from the original grouped-name conflicts, not an intersection of separately chosen states. Then:
  R_A=Q_ℓ V_c R_cℓ,
  R_B=V_c Q_ℓ R_cℓ,
  R_C=V_c R_c^*.
These equations characterize exactly all minimal common deletions. They are dual to the Run 698 conflict equations; both are independently tested against brute force on the original source truth tables. Shared names are unioned, never duplicated.

## 3. Costs and all optimal ties
The minimum weighted repair is r_F=min_{D∈R_F} W(D), with value +∞ if no repair. Because weights are nonnegative, every feasible superset costs at least the minimal repair it contains, and each minimal repair itself is feasible. Let Z={i∈S:w_i=0}. Precisely all globally optimal deletions are
  {D⊆S : ∃R∈R_F, W(R)=r_F, R⊆D, D\R⊆Z}.
Proof: choose an inclusion-minimal repair R inside an optimal D. Nonnegativity gives r_F≤W(R)≤W(D)=r_F, and equality forces all extra names to have zero cost. Conversely adding zero-cost names leaves feasibility and cost intact. This distinction matters even if correct minimum cost was reported: with costs (1,0,0) and only a required deletion of name 1, the minimal antichain is {{1}} but four different deletions tie. Negative costs, costs depending on retained state, per-law charges, or probabilistic law weights are not covered.

## 4. Common-law and common-tag bounds
Let a_ℓ=min cost to repair law ℓ with a tag/state chosen for that law. Then, if all individual optima are finite,
  max_ℓ a_ℓ ≤ r_A ≤ min_{D_ℓ ∈ argmin repair of law ℓ} W(∪_ℓ D_ℓ) ≤ Σ_ℓ a_ℓ.
Any common repair repairs each law, proving the lower bound. Union of independently optimal deletions repairs all laws by monotonicity, proving the middle and upper bounds. If an individual law cannot be repaired at all, A is impossible; if all can, union repairs A. The union of cheapest individual repairs need not itself minimize common cost. One cell, two laws, constraints on [0,1], name a fixes t=0 and b fixes t=1 in law0; b fixes t=1 and c fixes t=0 in law1. Conflicts {a,b},{b,c}; w=(2,3,2). Independently cheapest choices a,c cost 4; common deletion b costs 3, globally optimal. Lower max=2, upper sum=4. With law0 forbidding a and law1 forbidding b, unit costs attain sum=2; with both laws forbidding a, unit costs attain max=1. Thus each end is sharp. This is not an expected cost under a probabilistic prior.

For fixed tag c set r_cℓ=min cost in each cell/law; b_c=min cost of one deletion repairing all laws in c. Then max_ℓ r_cℓ≤b_c≤Σ_ℓ r_cℓ, and r_B=min_c b_c. Therefore min_c max_ℓ r_cℓ≤r_B≤min_c Σ_ℓ r_cℓ, with +∞ conventions. For C, r_C=min_c r_c^* with grouped stacked conflicts. C⇒B⇒A gives r_A≤r_B≤r_C. Since all laws in a cell share the hard carrier and deleting every name leaves only the hard carrier, finiteness of any one of the three implies finiteness of all three. This need not hold if hard constraints themselves vary by law.

## 5. Strict example and implementation
Two laws, two tags, t∈[0,1], two names a,b. Each entry lists required point values (neutral means no constraint):
  tag 0, law 0: (neutral,0); tag 0, law 1: (2,1).
  tag 1, law 0: (2,0); tag 1, law 1: (neutral,1).
At unit name costs, A needs no deletions (different tags), B needs {a} (same tag, different states), C needs {a,b} (same tag and same state, and b cannot simultaneously equal 0 and 1). Thus (r_A,r_B,r_C)=(0,1,2) with exact minimal antichains {∅},{{a}},{{a,b}}. This example is a mathematical boundary, not a claim that any physical law has been confirmed or refuted.

## 6. Verification
Unmodified source Run 698 code and expected compact output embedded losslessly via LZW. Full source replay emits 260,925 ASCII bytes including LF, compact 845 before LF and matches exactly; all 202 original fixtures and 2,303 source retained subsets regenerated, including original native/projected geometry checks (29,389 earlier assertions, separate). Added six explicit one-dimensional exact point/intersection controls. On each source and control retained subset, compare local, stacked, law, tag and global antichains against independent exhaustive deletion truth, and compare global conflict transversals against repair composition. Test four cost vectors per subset (unit, zero, seeded nonnegative, seeded strictly positive), plus designated weights on six controls. 228,448 new exact assertions; 2,335 retained subsets, 9,372 weighted contracts, 28,116 global and 93,456 local weighted repair checks, 30,321 antichain comparisons, 170,498 exhaustive deletion candidates counted across unweighted antichain checks, 2,752 hard-infeasible weighted contracts, 5,416 global zero-cost tie expansions, 373 strict A/B gaps, 511 strict B/C gaps, 101 simultaneous strict triples, 35 common-law lower-bound gaps, 125 strict upper-bound gaps, 17 independent-cheapest-union gaps, 109 common-tag lower-bound gaps and 197 common-tag upper-bound gaps. All data are exact finite controls, not observational samples. Compact and full independently regenerated twice byte-identical; full 6111077 ASCII bytes including LF. Raw records include per-cell source truth, weights, per-law/tag/stack/global repairs and complete ties for every subset.

## Program
Standalone Node.js, no dependencies. Default compact; --full exports all raw records.
