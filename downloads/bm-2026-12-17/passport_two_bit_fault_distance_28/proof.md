# Exact two-bit Passport budget under report errors and erasures

Research run: 2026-12-17T07:00Z.

Why: a compiled receiver retains two answer bits while some of its coordinated reports may be missing or wrong. Determine minimum number of binary report coordinates, and test the danger of counting copies as separate fault domains. Four target states are all possible. Encoder reports a fixed nonadaptive binary word, decoder knows which coordinates are erased, and at most e surviving coordinates can be flipped plus at most s erased. The adversary is bounded in coordinates, not assumed independent or stochastic. Target-only encoding intentionally reveals no native state distinctions beyond target bits in this idealized word model (no side channels, authentication, or sender authorization claim).

## Exact budget and verifier
Let D=2e+s+1. Distinct targets must map to words at Hamming distance at least D. If two words shared a compatible transcript, then erasures cover at most s differences and remaining disagreement is at most e+e. Conversely, if distance≤2e+s, erase up to s differing coordinates and split residual differences into two groups of at most e; one transcript can arise from either target. For 4 target words there are six unordered pairs. A binary coordinate separates at most four (when it splits targets 2+2), hence 6D≤4n. This is the four-word [Plotkin pair-count argument](https://doi.org/10.1109/TIT.1960.1057584), so even nonlinear encoding needs n≥ceil(3D/2). Achieve equality by repeating u, v, u XOR v with balanced multiplicities: every nonzero two-bit difference toggles exactly two of the three types, so min distance is n−ceil(n/3)=floor(2n/3). Thus one wrong coordinate needs five reports; one wrong plus one erased needs six. To decode, keep the unique target whose codeword disagrees with at most e observed non-erased coordinates, otherwise mark outside contract. If the channel exceeds the stipulated budget, another target can appear compatible; the decoder does not detect all such violations.

If one fault can replace every bit in a group while other groups are unchanged, the correct distance counts the number of differing groups, treating each group's full vector as a single alphabet symbol. Same distance proof applies with group erasures/error counts. Example: send (u,u,v,v,u XOR v) across three groups (first two, next two, last one). Two targets differing only in u differ in three coordinates but only two groups. A transcript taking group 1 from one target and group 3 from the other is one bad group away from either; the coordinate proof does not apply. This baseline uses ordinary error-correcting code geometry, not a new coding bound or an improvement over optimized coding methods.

## Verification
Enumerated 31,823 nonconstant binary-column multisets for lengths 1..11 (column complements normalize target zero to zero; constants cannot improve distance). Direct pair-distance oracle matched floor(2n/3). Explicit transcript collisions checked on 15,872 distinct transcripts for the balanced code across e,s each 0..2, with no cross-target overlap inside budget. Shared-group counterexample separately checked.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
