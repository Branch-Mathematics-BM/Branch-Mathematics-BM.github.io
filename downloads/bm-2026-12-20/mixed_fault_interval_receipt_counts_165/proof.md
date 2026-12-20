# Run 165: Sharp fixed interval report counts for mixed sensor-report faults

December 20, 2026, 20:00 UTC. Finite synthetic receipt design; frozen V1 unchanged.

## Why
Run 164 solved one missing or wrong interval reply for five prefix vertices. Determine the sharp fixed report counts for general contiguous quota blocks and combined reply failures, allowing independently delivered repeats.

## Contract and proof
After ignoring visible readings, let m hidden binary slots be partitioned into B nonempty, consecutive blocks of hidden slots with trusted exact counts. The design must be set before seeing the visible bits or trusted counts and work for all possibilities. Each additional report is the exact count on any contiguous interval, except that up to e reports may be wrong and up to s marked positions erased. The same interval may be sent in more than one independent report unit. The goal is full hidden identity, which suffices for any alert. A smaller alert-only design may exist for other masks or labels.

There are N=1+m−B effective prefix vertices: the B+1 block boundary prefixes coincide in all differences between candidate words with the same base evidence and are contracted to the root. Each report acts as an edge between its two hidden prefix endpoints. Parallel edges count distinct reports. For N>1 the smallest within-fiber transcript distance over all fibers equals the graph minimum cut. For one direction, take a nonzero prefix-difference value class not containing the root; all its cut edges give unequal reports. Conversely a cut indicator with the root zero has steps in −1,0,1, so realize it as the difference of two binary words; their block counts agree and precisely the cut replies differ. Any pair of vertices is implementable by appropriate interval endpoints; visible contributions are known and removed.

A minimum distance r=2e+s+1 is necessary and sufficient: after erasing at most s coordinates, distinct transcripts must remain separated by more than 2e apparent replacements; when this fails, split their remaining disagreements to construct a shared admissible received transcript. Thus for N=1 no extra reports are needed, for N>1 and r=1 the optimum is N−1, and for N>1 and r≥2 it is ceil(Nr/2). The degree sum lower bound gives the latter. For N=2 take r parallel edges. For N≥3, r=2 is a cycle. For r=3 and even N≥4 add the matching of opposite vertices to a cycle: every cut with two cycle edges is a proper consecutive arc and the matching crosses it. For odd N≥5 subdivide one edge of that construction on N−1 old vertices, then link the new vertex to another old vertex. Any cut splitting old vertices retains at least its prior number of crossings; a cut separating only the new vertex crosses three. For N=3 take a triangle with two sides duplicated. Even r repeats a cycle, and odd r≥3 adds cycles to the r=3 construction. Cut capacities add, giving the lower-bound edge count exactly. Groups of reports lost together are not equivalent to independent report units.

## Verification
Exhaustively check 81,780 cuts in 130 graph constructions through 13 vertices and target distance 10. Independently compare actual transcript distances via binary words for all 127 contiguous partitions through seven hidden slots with target distance through six. At five vertices, one wrong plus one known missing reply requires 10 reports and two wrong replies require 13. Standard graph-connectivity and transcript-distance comparator; no timing, field claim, or general result without the repeated-interval assumption.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
