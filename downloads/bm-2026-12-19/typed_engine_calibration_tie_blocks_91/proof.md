# Typed execution engine: tighter calibration gap bounds from the locations of ties

Nominal run: 2026-12-19 07:00 UTC. Synthetic, frozen V1 unchanged.

## Why
The preceding result limited holes between attainable alarm counts by the number of readings tied at one cutoff minus one. Quantized signals often repeat in contiguous runs. Test whether the positions of ties improve that guarantee without inspecting each possible missing-slot completion. Alarm count means one per maximal low run of length at least k. Missing slots may take arbitrary low/not-low values; a common cutoff controls all observed slots.

## Result
At a single cutoff breakpoint, partition its equal-valued positions into contiguous blocks on the original time axis. In the matched comparison use one identical missing-slot completion on both sides. Activating an entire block of consecutive high positions replaces zero, one, or two adjacent maximal low runs with one new run. It can add a qualifying run, absorb one, or combine two qualifying runs to reduce their count by one; absolute change is at most one, regardless of the block's length. Activating all blocks in any order is a proof device; the resulting absolute alarm-count change is at most the number of tied blocks. Intermediate activations need not be legal under one shared cutoff.

For any shared cutoff interval, let B be the largest number of tied blocks across breakpoints actually crossed, taking B=0 if none. The maximum consecutive impossible count gap inside the min/max envelope is at most max(0,B−1). Each fixed-cutoff answer is an integer interval from connected missing completions. If their union has a hole, there are chronological intervals on opposite sides of that hole, so an adjacent ordinal crossing must span it. The same missing completion on either side changes the score by at most B, giving the bound. If all ties form only one contiguous block at each breakpoint, the answer set has no holes. This can hold even with many quantized ties.

Sharp for any k and positive B: use B blocks of k equal low-valued readings separated by one above-range reading. A cutoff crossing these ties turns zero alarms into B, with nothing in between. For x=[0,0,0,1,0,0,0], k=2 and cutoff −1 through zero, the exact set is {0,2}. The older tied-slot bound allowed a hole of five; the block bound gives the exact one. O(n) time to tally the number of blocks by level before sorting or screening the cutoff interval; standard run accounting, no measured timing claim.

## Verification
Independent direct scanning compared 2,270,505 paired transitions with fixed missing completions, and 1,674,800 cutoff ranges over 21,844 series. The block bound strictly improved the slot bound in 378,672 cases and was attained with a positive hole in 5,648 cases. Same model family as previous checks, not an external source or independent dataset. Synthetic only, no novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
