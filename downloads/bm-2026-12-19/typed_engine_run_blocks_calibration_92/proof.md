# Typed execution engine: block updates for shared-calibration alert bounds

Nominal run: 2026-12-19 07:30 UTC. Synthetic, frozen V1 unchanged.

## Why
The proof for contiguous ties suggested an implementation change: avoid one tree update per reading when a long run of equal values always crosses the cutoff together. Compare against the existing per-slot matrix tree and an independent direct oracle. Task: count maximal low spells of length at least k with one common cutoff and unconstrained missing slots.

## Exact implementation
Run-length encode adjacent identical observed values, and separately encode consecutive missing slots. Each block carries an extreme-cost matrix on the capped run-length states 0 through k. Multiplication minimizes/maximizes concatenated alarm counts through a compatible intermediate state, with explicit unreachable cells. Ordinary associative matrix composition is the baseline.

A known high block of any positive length resets the state without emitting an alarm. A known low block of length ell sends entry state i to min(k,i+ell) and emits one alarm iff i<k<=i+ell. Thus changing a whole observed run needs one leaf replacement of the segment tree, not ell replacements. A missing block is the ell-th power of the one-slot unknown matrix, computed with cached squaring; each position remains independently selectable as high or low. All blocks with the same observed value update before publishing a cutoff row. Composing exact block transformations gives exactly the same endpoint trace as one leaf per slot. Endpoints are not asserted to describe every attainable count across a range with cutoff ties.

If there are R blocks and A observed blocks, the tree has O(R(k+1)^2) matrix storage, aside from cached missing powers and input. The sweep performs O(A log(R+1)) matrix joins after construction and precomputation. Dense joins may be expensive; this is not a wall-clock claim or a benchmark against optimized software. When there are no adjacent repeats this version need not save work.

## Verification and workload example
Compared 36,408 full traces to the one-slot tree and 145,632 endpoint queries to direct enumeration on all 5,460 series of lengths one through six with three observed levels plus missing. The 1,200-slot long-run fixture contained four blocks (including one missing block), and both implementations emitted the same three cutoff rows. Instrumented matrix products fell from 13,047 to 19 and leaf updates from 1,000 to three; counts include initial tree construction and missing powers. These are operation counts on a deliberately repeat-heavy synthetic fixture, with no empirical or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
