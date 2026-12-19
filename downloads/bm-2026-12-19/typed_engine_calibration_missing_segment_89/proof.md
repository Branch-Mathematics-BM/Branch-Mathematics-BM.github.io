# Typed execution engine: shared calibration plus missing readings

Nominal run: 2026-12-19 06:00 UTC. Synthetic, frozen V1 unchanged.

## Why
The cutoff sweep for known values alone does not cover missing measurements. Preserve one common cutoff for all observed values while allowing an unrestricted low/not-low completion for each missing slot. The latter is a set of possibilities, not a probabilistic independence assumption. The receiver asks for sharp min/max numbers of maximal low spells of length at least k. Low is observed value <= common cutoff.

## Method and proof
Use a run-state automaton s=0,...,k, where s is length of the current low spell capped at k. Not-low resets to zero; low increments with saturation. Emit one alarm only on crossing k−1 to k, which counts each qualifying maximal spell once. At a known slot permit only the bit induced by the cutoff; at a missing slot permit both bits. Each block matrix stores exact min/max accumulated alarms for each entry and exit state, with an explicit unreachable marker. Concatenation minimizes/maximizes sums over intermediate states. This is exact because a matching pair of segment realizations can always concatenate and the alarm count adds. It preserves endpoints, not necessarily every interior count.

Sweep observed readings in ascending order. Starting below all readings, all known slots are not-low. Update each slot when its value is crossed, propagating through a segment tree, and read the matrix root only after all equal values are updated. Missing-slot matrices are unchanged. For an inclusive continuous cutoff interval, use the step value at its lower bound and all later breakpoints within the interval. The global lower and upper extrema are respectively the lowest and highest reported endpoints; each comes from a single shared cutoff and a consistent missing-value completion. For [0,0,missing,0,0], k=2, below cutoff zero neither completion yields an alarm; at cutoff zero the missing value can join two qualifying spells into one, permitting one or two.

This uses standard min-plus/max-plus concatenation. Dense matrices with s=k+1 take O(s^3) per join; storage O(n s^2), sweep O(n log n + n log(n+1) s^3). A fresh direct dynamic programming scan costs O(n s) per cutoff and may be preferable for smaller D or larger k; no speed advantage is claimed. More efficient specialized joins, partially constrained missing values, empirical calibration, and strict threshold semantics are separate tasks.

## Verification
Direct exhaustive completion of small sequences independently counted alarms for each cutoff. All 5,460 series of length one through six over three observed levels and a missing symbol, lengths k from one through one above series length, and cutoffs −1 through 2. Compared 145,632 exact endpoint queries across 527,340 completions, all matching. Synthetic only.

## Program

Standalone [program](replay.js) and [raw output](result.json).
