# Run 163: Context-conditioned and adaptive interval alert queries

December 20, 2026, 19:00 UTC. Exhaustive finite design analysis for the run-162 mask; frozen V1 unchanged.

## Why
Run 162 found that one fixed list for every possible visible input needs four exact extra interval totals. Separate the gain from using the visible readings and half totals before choosing a list from the gain from changing subsequent requests after seeing answers.

## Contract and exact method
Use the same 12-slot, binary completed buffer; hidden physical slots 1,2,3,7,8,9; and exact low counts for the left and right six slots. The evidence before extra requests defines a fiber of compatible words. All extra interval reports reduce to one of 21 sums on contiguous subsequences of the six hidden slots, because the visible contribution is known. Targets are existence of a low run of length three, of length four, both, or full hidden identity. Each query takes one unit, always returns the exact sum, and can include singleton intervals.

For any candidate subset B and target label, the minimum worst-case adaptive depth is zero when all labels agree. Otherwise it is min over splitting reports of 1 plus the maximum optimal depth of a nonempty answer cell. Every correct policy must first choose a report and then handle every answer; a nonsplitting report can be removed from an optimal policy. This gives an induction on strictly shrinking candidate sets and an exact finite lower and upper bound. Replay an attaining policy on every compatible word. Independently find the minimum fixed list for each base fiber by checking pair separation for all conflicting pairs, starting with the adaptive lower bound. This fixed list can depend on the starting fiber but not on extra answers.

## Results
Across 1,024 starting fibers, each individual alert needs at most two extra reports when the fixed list is chosen from starting evidence, and neither individual alert benefits from adaptation on any fiber. The joint alert task needs up to four from a fiber-specific fixed list but at most three adaptively; nine fibers benefit. Full hidden identity needs at most four fixed per fiber or three adaptively; 256 fibers benefit. The initial global fixed-design result and these conditional results use different information at query selection. Do not treat this as a field read-count guarantee or extend it to noisy or priced requests. Standard comparators: finite minimax decision-tree recursion and pair-separation search.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
