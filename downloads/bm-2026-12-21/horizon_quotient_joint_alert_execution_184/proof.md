# Horizon quotient inside the joint alert engine
2026-12-21 06:00 UTC.

## Why
Run 183 minimized individual prefix state at a known horizon. This follow-up asks whether the same merging is safe when probability mass from multiple prefixes shares reported adjacent-pair totals, and whether it removes states beyond ordinary reachability pruning.

## Proof
At each layer, send the run 182 threshold state to its run 183 class for the number of remaining slots. Class members share last bit and current threshold output. For each new bit, they all map to one next-layer class, since agreement for all suffixes of length at most h implies agreement after that bit for all suffixes of length at most h-1. Thus each quotient transition has a well-defined adjacent-pair label. Any full-state feasible flow projects to a quotient flow preserving all label totals and the terminal threshold histogram.

Conversely, decompose a quotient flow into initial-to-final paths. Follow each path's bit labels in the original deterministic machine from the corresponding first bit. By induction it projects to the path that supplied those labels, so the original states reproduce every label total and terminal threshold bin. Lifting the weighted paths gives a full-state feasible flow. This works with arbitrary real mass; an integer flow decomposes into integer weighted paths. The result preserves a joint histogram of attained selected thresholds, not the exact longest-run distribution or the original word law.

## Replay and comparator
The two engines both prune unreachable occupancies and group identical per-unit states. The comparator keeps the exact trailing run until saturation; the candidate merges positive runs that are too far from the next threshold for the remaining horizon. A third implementation enumerates complete word multisets. Across 29,952 exhaustive table/threshold cases, the three engines agreed on all 34,120 distinct joint histograms counted within contracts. The quotient removed 3,474 layer occupancy vectors and 16,538 layer state-label sightings in this suite, both counted relative to the reachable comparator.

In a ten-slot synthetic contract with all nine pair tables [1,2,2,1] and selected lengths 4 and 8, the final layer drops from 38 to 11 occupancy vectors and from 14 to 6 occupied state labels across those vectors, keeping all five joint histograms. Run 180's seven-slot contract retains all six joint grid answers. The raw row format is [count of distinct occupancy vectors, count of distinct state labels across those vectors]. These are state-space counts, not measured runtime. No novelty, field claim, or frozen V1 change.
