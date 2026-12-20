# Run 154: Nested quota reports reduce exactly to disjoint residual groups

December 20, 2026, 14:30 UTC. Finite synthetic Passport and alert contract; frozen V1 unchanged.

## Why
Run 153 required joint subset-sum support for general overlapping count reports. Find a useful structure where exact feasibility needs only simple local tests, without treating related reports as independent or moving the timeline.

## Proof
Assume the reported sets of missing positions form a laminar forest: any two are nested or disjoint, with repeated equal sets normalized after requiring agreement. Let a node S have children its maximal proper reported subsets. Define its residual set A_S=S minus the union of those children. All A_S are disjoint, and each S is the union of residual sets in its subtree. For an exact low-reading total q(S), subtraction gives the residual quota r(S)=q(S)−Σ_child q(child). Necessity is immediate. Conversely any r(S) in [0,|A_S|] is realizable by choosing independently that many low positions in each disjoint A_S. Summing up the tree restores all reported q(S). Positions outside every reported root are free and need no quota. This establishes a bijection on legal binary placements under the two descriptions, not unique recovery of a placement.

Given a verified forest and residual sizes, checking all reports takes one subtraction per edge and one bound check per node. Without a verified membership structure, local count tests are not enough. For example a parent total of one with two disjoint child totals of one each satisfies each child≤parent check but forces a negative parent residual. Empty residuals require exactly zero. For alert decisions, tag each original slot by its residual group and run the disjoint interleaved quota transfer of run 152 in original order. The proof does not depend on contiguity; hierarchy simplifies report feasibility, not necessarily time-ordered transfer cost. Arbitrary crossing reported sets still require another method.

## Replay and baseline
The independent baseline enumerates binary placements for every slot pattern up to length four on a four-node forest: root, two children, and one grandchild. Patterns include unreported positions. Compare original report consistency and sustained-alert possibility in both directions against residual quotas and threshold transfer. Test every integer report inside individual capacities and thresholds through n+1. Among 25,824 reports, 8,671 impossible reports passed each simple child≤parent check. This is a count of synthetic examples, not measured failure rates. Subtraction is standard finite-tree inclusion and exclusion; no novelty or measured speed claim.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
