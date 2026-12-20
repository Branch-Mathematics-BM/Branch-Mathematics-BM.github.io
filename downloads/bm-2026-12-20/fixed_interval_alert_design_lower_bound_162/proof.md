# Run 162: Minimum fixed interval reports for the 12-slot alert task

December 20, 2026, 18:30 UTC. Exhaustive finite design analysis, not a new empirical result; frozen V1 unchanged.

## Why
One crossing total left one ambiguous query in run 161's NOAA replay. Under that same mask, ask how many fixed, exact extra interval reports are needed to settle every possible binary input, not merely most observed inputs.

## Contract and exact finite method
There are 12 slots, masked positions 1,2,3,7,8,9 (zero-based), known readings outside the mask, and exact low counts in [0,6) and [6,12). An extra query can be any fixed contiguous interval, reporting its exact low count. The visible contribution cancels in a comparison inside a base fiber (inputs with equal known bits and equal half counts). Thus each nontrivial interval acts as the sum of a nonempty contiguous subsequence of the six hidden positions, giving exactly 21 effective interval types. Duplicate types contribute nothing additional.

For any two words in one base fiber that disagree on a requested label, record the set of interval types whose reports differ. A design is exact iff it contains a type from every such set: otherwise that pair is indistinguishable, and if all such pairs are separated the evidence determines the label. The conservative classical comparator is finite pair-separation/set cover, not a universal sensor-scheduling theorem.

Enumerate all 4,096 words, build pair constraints, test every design of zero to four distinct types, and independently check the first passing design by regrouping all evidence and labels. There were no passing sets of size zero to three; 1,029 of 5,985 size-four type sets passed, for k=3, k=4, and for full hidden-word identity. One design is [1,2), [1,3), [1,8), [1,9), in zero-based physical coordinates. Each alert's compressed family contains 24 distinct separation masks. Each is a subfamily of the 24 for full identity, and hence the same family. In this specific fixed exact interval design class, guaranteeing either alert across all words forces enough evidence to reconstruct every hidden bit. This does not follow for adaptive reports, different masks, other report functions, probabilistic guarantees, or a finite empirical corpus. The real replay's lone unresolved observation does not imply the lower bound or general failure rates.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
