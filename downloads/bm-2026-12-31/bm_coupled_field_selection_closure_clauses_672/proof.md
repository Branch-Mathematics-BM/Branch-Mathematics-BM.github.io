# Run 672 — Coupled field acquisition and exact raw Tree closure clauses
Date 2026-12-31 UTC. Verified staged, unpublished. Extension of Run 669 on nondeterministic supplementary channels. Frozen BM V1 unchanged. Ordinary finite relations, Boolean clauses and weighted selection; no novelty, runtime, security, probability or physical claim.

## 1. Why the distinction matters
A useful raw receipt is not merely an encoding of the answer: it must support lawful continuation when used as the next Seed. A field useful for decoding may require additional fields to maintain closure. Available fields may have prerequisites, incompatible acquisition rules or bundles; selecting every field is not necessarily legal. Derive a finite Boolean selection contract rather than assume independent availability.

Use finite carrier X, base receipt R, static output W, labelled successor sets S_e(x), fields h_j and positive costs c_j from Run 669. Q_H(x)=(R(x),(h_j(x))_{j∈H}). For equal-base pairs D_xy={j:h_j(x)≠h_j(y)}. Equal raw receipt iff same base and H∩D_xy=∅. Static L=(R,W), possible-trace T and strong stable P retain the meanings and refinement order of Run 669. No probability is attached to transitions.

## 2. Compiling closure exactly
Fix same-base x,y, token e and successor p∈S_e(x). Let A=D_xy and B={D_pq:q∈S_e(y), R(p)=R(q)} (a family of masks). The exact matching condition is
 (H∩A≠∅) OR (∃B∈B, H∩B=∅).
First term separates the source pair; second finds a right successor with equal raw receipt. Repeat for each left and right successor in both directions, all tokens and same-base pairs. Equality of successor receipt sets makes this conjunction necessary and sufficient for direct raw closure. Duplicate masks or successors are harmless in set semantics.

Let Tr(B) be all inclusion-minimal hitting sets of family B; Tr(empty family)={∅}, and Tr(family containing ∅)=empty family. A finite H hits every B iff it contains some T∈Tr(B): remove redundant elements until minimal, and conversely every superset hits all members. Thus the exact matching condition is equivalent to
 ∀T∈Tr(B): (∨_{j∈A} z_j) ∨ (∨_{j∈T} ¬z_j), z_j=1 iff j∈H.
Each clause is true iff H intersects A or T is not a subset of H. With no right candidate T=∅ forces splitting A; if A also empty, impossible. If one candidate mask is empty, a matching successor always exists: no transversals and no clauses. If T∩A≠∅ the clause is tautological. Do not confuse an empty family with a family containing the empty mask.

Compute Tr by starting at {∅}; for each B extend each current set by one member of B and remove strict supersets. Induction: every minimal hitting set of the new family contains a previous minimal hitting set plus one member of B, while each extension hits all processed members. Therefore minimalization is exact. Transversal count may be exponential. Verify independently by exhaustive subsets. For target L/T/P each bad pair produces positive clause ∨_{j∈D_xy}z_j. Direct execution requires static clauses plus all matching clauses. Closure alone need not recover W; strong-class decoding alone initializes a canonical executor but need not guarantee raw closure.

## 3. Coupled acquisition and optimum
Actual permitted selection family F⊆2^[J] may use prerequisite a→b: ¬z_a∨z_b; exclusion: ¬z_a∨¬z_b; bundle a↔b: both implications. Mandatory or unavailable fields are positive or negative unit clauses. Cost cap Σc_j z_j≤B. Other relations require their own encoding. For A=L,T,P, k_A=min_{H∈F,H hits D_A}c(H); k_exec=min_{H∈F,H hits D_L,C(H)}c(H), infinity for empty feasibility. Same F restricts all, so nested feasible sets yield k_L≤k_T≤k_P≤k_exec and all costs at least their unconstrained values. Absence of empty bad masks no longer guarantees feasibility. Incompatible acquisition can forbid every adequate set.

Exact depth-first optimizer branches each field, prunes when all literals of a clause already false, accumulated positive cost exceeds cap, or strictly exceeds incumbent achievable cost. No extension can satisfy fixed-false clause or reduce cost; preserve ties. Compare every optimum and all minimizer masks against independent native enumeration. No speed comparison to optimized SAT or integer programming.

## 4. Worked controls
Six-state control from 669: p,s base P; q,r base M; t,u base F. p→q,s→r; others empty. h1=(0,0,0,1,0,1), cost1; h2=(0,1,0,0,0,0), cost3. Distinct t,u static targets require h1. Matching p,s requires h1→h2, because splitting q,r but not p,s breaks closure; clause z2∨¬z1. Free costs (1,1,1,4). Acquisition prerequisite h1→h2 or bundle h1↔h2 forces (4,4,4,4). Excluding joint selection yields (1,1,1,infinity) despite no empty bad-pair mask. Bundle with cap1 prevents every required decoder. If static t,u targets agree, empty selection closes; mandatory h1 while excluding h2 gives (1,1,1,infinity), despite static target recovery. A closed receipt that loses the target is not an adequate executor.

## 5. Verification
Reproduce all Run 669 compact fields exactly after JSON parsing, 26 source fixtures, 21,053 source partition checks and 10,435 source selection checks. Compile 4,692 directed successor implications, 14,510 minimal transversals, 13,158 tautological rows omitted, 43 unique direct clauses summed per fixture. Includes 932 empty candidate families and 1,180 with zero candidate mask. For all 1,746 field selections compare implications and compiled closure against native successor groups. 271 acquisition policies, 19,160 policy-selection comparisons, 9,326 admissible selections, 14,842 search nodes, 5,139 cost prunes and 1,483 clause prunes. 540,980 new assertions; 57 closed selections without static recovery; 204 strict policy-cost rises including infinity; 395 infeasible policy-target optima; nine strict strong-to-direct policy gaps; 21 mandatory-field policies without direct solution. Full raw preserves source inputs/partitions/selections, all transversals/clauses, policy rules, legal masks and all optima. Compact and full repeated byte-identically; null means impossible, not zero. These are finite synthetic scoped tests, not prevalence, benchmarks or physical validation.

## Standalone replay (Node.js)
