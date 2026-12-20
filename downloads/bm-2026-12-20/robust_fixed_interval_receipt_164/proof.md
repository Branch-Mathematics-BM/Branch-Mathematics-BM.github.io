# Run 164: Sharp fixed interval report counts under one report fault

December 20, 2026, 19:30 UTC. Exact finite sensor receipt design; frozen V1 unchanged.

## Why
Run 162 assumed every proposed extra interval total arrived and was exact. In the same 12-slot mask, find the minimum fixed number of extra interval totals that settles the alert when one report is missing or wrong.

## Proof
Use the same six hidden bits in their time order and their hidden prefix counts P_0,…,P_6. Known positions and the two exact half totals are trusted. Two candidate words with the same base evidence have a prefix difference vector z with z_0=z_3=z_6=0; those vertices can be contracted to one root. Each extra fixed interval adds an edge between its hidden prefix endpoints; the two words disagree on its total iff its endpoint z values differ. This gives a multigraph on five vertices, counting independently delivered repeats as separate edges, with loops carrying no separating power.

Across all base fibers, the minimum number of different replies for distinct hidden words equals the minimum cut in that graph. Lower bound: any nonzero z partitions vertices by values, and the cut around a nonempty non-root value class consists of differing replies. Upper bound: give a cut side not containing the root indicator one and the other side zero. Its successive prefix increments are −1,0,1 and can be realized by two binary words (choose 1/0 or 0/1 for signed steps and equal bits for zero steps). They agree on each half count because the end differences vanish, and can share all visible bits. Exactly the cut edges differ. For the two alert targets, run 162 exhaustively verified the same separation-mask family as full identity across all base fibers; consequently the same minimum distance applies, also with repeated report types.

To tolerate one known-position erasure, every conflicting pair needs distance at least two. To tolerate one unknown wrong value, distance three is necessary and sufficient: distance two or less permits a common transcript within one change of each word, while distance three rules that out. For cut size r the sum of the five vertex degrees forces at least ceil(5r/2) reports. At r=2, a five-cycle meets this bound. At r=3, add three distinct chords covering all vertices: singleton cuts have degree at least three, and pair cuts have at least 3+3−2 edges in this simple graph; complements cover all cuts. This attains eight. Without faults, a tree gives four and fewer cannot connect all vertices. Thus the minima are four exact, five with one known missing reply, and eight with one arbitrary wrong reply. No guarantees are made for a failed provider deleting several reports, errors in the initial totals, variable designs, or both a missing and a wrong reply.

## Verification
Compare cuts with all within-fiber pair distances for the three exhibited designs, then independently decode 20,480 erasure scenarios and 73,728 in-range single-report replacements across the 4,096 words. The proof also covers out-of-range wrong values by disagreement counting. Standard comparator: graph cuts plus minimum transcript distance for these sensor reports. No field data or measured communication cost.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
