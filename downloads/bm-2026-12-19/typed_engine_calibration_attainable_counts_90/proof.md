# Typed execution engine: when calibrated alarm-count bounds have holes

Nominal run: 2026-12-19 06:30 UTC. Synthetic, frozen V1 unchanged.

## Why
The preceding shared calibration and missing-slot algorithm returns sharp endpoints. Determine whether it is sound to report all counts between those endpoints. Input is one constant unknown cutoff theta, with known values low iff x_i<=theta and unconstrained missing low/not-low slots. An alarm is one maximal contiguous low spell of length at least k.

## The exact set and a sharp gap bound
For a fixed cutoff, feasible alarm counts fill the entire integer interval between their minimum and maximum. Flipping one slot from high to low either adds a singleton, grows one run, or joins two runs into one. The alarm count changes by at most one in each case: two qualifying pieces may collapse into one, or two short pieces may become one qualifying run. Reversing the flip has the same bound. The missing-slot completion cube is connected by single flips, so a path from a minimizing completion to a maximizing completion visits every intervening integer.

Across an inclusive calibration range, possible counts are the union of the fixed-cutoff intervals. Consecutive cutoffs are separated by a batch of m tied observed values. For the same missing-slot completion on both sides, the alarm totals differ by at most m by the flip bound. Consequently the distance between the two integer intervals is at most m. If the largest batch crossed is B, no hole in the union can have more than max(0,B−1) consecutive impossible integers. To justify this globally, any hole internal to the outer envelope has some intervals below it and some above it, with no interval crossing it. The chronological sequence must therefore include an adjacent pair that switches sides. If no batch is crossed, a single interval applies. With distinct crossed values all intermediate counts are possible even when maxima are nonmonotonic. With ties, leave holes explicit by sorting and merging the fixed-cutoff intervals; this costs O(D log D) after having endpoints at D cutoff stages.

Sharp: m low wells (value zero) separated by value-one slots, threshold duration one, and cutoff range from −1 to 0. All m wells activate together; feasible counts are exactly {0,m}, leaving m−1 impossible intermediate counts. The bound assumes arbitrary independent *choices* for missing slots, not probabilistic independence; extra constraints that disconnect completion space can break the fixed-cutoff conclusion.

## Verification
Enumerated missing-slot completions on 21,844 series of length one through seven, three known levels plus missing. Checked contiguity for 669,920 fixed-cutoff queries from 3,027,340 completions; checked interval union and hole bound for 1,674,800 calibration ranges, 7,901 of which had holes. The sharp construction was replayed with ties of size one through twelve. Direct enumeration baseline, no empirical or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
