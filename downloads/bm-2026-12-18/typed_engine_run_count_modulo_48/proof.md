# Minimum composable report for the count of sustained runs
Run 2026-12-18 10:00 UTC. Replay revision run-count-modulo-1.0. Synthetic binary words, seed 0x5ce48237.

Why: yesterday's yes/no block report cannot answer how many separate sustained runs occurred. Determine the exact state and tag cost for a counter that wraps modulo m.

Contract: every maximal run of ones reaching at least k contributes one alert, immediately on reaching k, including at the end of input. The output is count modulo m, k>=1, m>=2. Inputs are complete, binary and ordered; reports must work in arbitrary surrounding contexts. No hysteresis, rate weighting, missingness, or parity-only detection beyond the stated count.

The normal scan state has trailing one-run length r capped at k and residue c. On a zero, reset r to zero. On a one, increment r up to k and add one to c only on the transition into k. All m(k+1) states are reachable by composing separated qualifying runs with a final run (subtract its contribution if it reaches k). Two states differing in c are separated by the empty continuation; different r at equal c can be separated by a short all-one continuation that reaches k for one and not the other, including when one was already at k. Thus the scan size is exact.

A block is identified by its transformation of (r,c), equivalently for each r by terminal r and count increment modulo m. All effects can be independently distinguished with reachable prefixes and the preceding suffix test. For a block with a zero, let p,q be leading and trailing run lengths capped at k, and let a be its count residue scanned from empty. Terminal run length is always q. Starting with r, its count is a plus the following correction, modulo m: if p<k, add one precisely when r<k and r+p>=k; if p=k, subtract one precisely when r=k (the first run already counted upstream). Values of p are distinguishable from their correction patterns, even for m=2: p=0 gives zero correction everywhere, intermediate p correct on distinct nonempty intervals within r<k, and p=k has a nonzero correction at r=k. Count a and output q are directly determined by the transformation at r=0. All m(k+1)^2 triples occur; use a word 1^p 0 (1^k 0)^j 1^q and choose j modulo m to deliver a, accounting for qualifying end runs.

Solid blocks 1^d with 0<=d<k have nonconstant terminal run map r↦min(k,r+d); they are separate from every triple and one another. Solid d>=k has constant output k and matches triple (k,k,1). Hence exact minimal block tags are m(k+1)^2+k. Tags compose associatively by applying transformations in order, or concatenating the canonical words then reducing; this establishes a lawful report interface, not a claim that materializing canonical words is fastest. At k=8,m=4: 36 online states vs 332 block tags, six vs nine fixed-width bits. The result does not extrapolate to m=1; a count modulo one is constant.

Verification: independent breadth-first enumeration of the transducer's actual transformations from the two literal input symbols matched 23,177 reachable maps across 77 parameter pairs (k=1–11,m=2–8), with 46,354 generator steps and 154,000 raw-context checks. Classical comparator is the transition/syntactic monoid of an observable automaton (Adámek, Milius and Urbat, https://www8.cs.fau.de/ext/milius/publications/files/amu_syntactic_2018.pdf ). No performance, novelty or field validation claim.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
