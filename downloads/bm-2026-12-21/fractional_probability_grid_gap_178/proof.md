# A finer probability grid changes a sustained-alert optimum

December 21, 2026, 03:00 UTC. Finite synthetic dependence counterexample; frozen V1 unchanged.

## Why
Run 177 proved a continuous shared-capacity formulation but tested finite grids. Determine whether a grid whose denominator matches the input tables always attains the sharp continuous optimum. It does not for target three.

## Exact witness
On seven slots, the first reading is always low and the six adjacent tables are, in 00,01,10,11 order, [0,0,1,5], [0,1,4,1], [0,4,1,1], [0,1,3,2], [1,2,1,2], and [2,0,2,2], all divided by six. The exact shared-capacity state enumeration on six equal units gives a maximum of three alert units (probability 1/2). Refining to 18 equal units preserves these identical tables, multiplying each integer entry by three, but allows ten alert units (5/9). This proves that sixths need not attain the continuous optimum. The result does not assert that 5/9 is optimal over all real couplings.

The replay reconstructs an explicit equally weighted 18-word coupling (binary words stored as integers, first slot in the least significant bit). It decomposes each chosen transfer by assigning the unalerted groups first, then routing already-alerted words through the residual table. Independently count all adjacent pairs and alerts directly on those completed words. The six-unit upper bound follows by exhaustive transfers with the same exact shared-capacity rule. Scaling any coarser coupling gives a finer one, so refinement cannot narrow the feasible probability interval.

## Search scope
Compare exact integer grids D and twice D on all locally consistent adjacent tables for D=2 through eight slots and D=3 through six slots. Then use a deterministic synthetic search with D from three through six and factors two or three, reporting the first difference. No discrepancy was found in those initial exhaustive D=2 or D=3 suites; this is not a proof of continuous integrality for them or a smallest-witness claim. Standard comparator is exact finite grid transfer, not an independence assumption, deployed estimate, or timing claim.
