# Typed execution engine: closed-form summaries for missing blocks

Nominal run: 2026-12-19 08:00 UTC. Synthetic, frozen V1 unchanged.

## Why
The previous block implementation powered a one-slot transition matrix by the length of each missing run. Try computing the whole block in closed form, including exact boundary states, so long outages do not require repeated dense multiplication. Each missing slot can independently be assigned either high or low as a feasibility choice. State s in 0 through k is the current low-run length capped at k; an alarm emits only when a low run first reaches k.

## Closed form
For any prefix of length p from state s, the maximum number of new alarms is zero if p<f, and otherwise 1+floor((p−f)/(k+1)), where f=k−s if s<k, and f=k+1 if s=k. Before the first new alarm at least f slots are needed, and later alarms need a high reset and k lows. The corresponding greedy word attains the bound, filling leftover slots arbitrarily. A prefix of only highs always attains zero.

For a missing block of length L, compute each entry/exit matrix cell as the min/max over the following alternatives, with no alternatives meaning unreachable:
1. All-low word: exit min(k,s+L) and a single alarm iff s<k<=s+L.
2. A word containing a high, exit e<k: use the last high immediately before the e final lows. Requires L>=e+1; bounds [0,prefixMax(s,k,L−e−1)]. There is no qualifying final spell.
3. A word containing a high, exit k: requires L>=k+1. Minimum is one and maximum is 1+prefixMax(s,k,L−k−1). Any permitted final low suffix has length at least k; its minimum legal length gives the longest prefix and therefore the greatest possible prefix count. A prefix of highs followed by the last high and k lows realizes the minimum.

This partitions all words, all extrema are attainable, and the formula includes the length-zero identity. Full matrix construction uses O((k+1)^2) cells and no dense matrix multiplication; subsequent merging still costs work. Values in the provided reference program use JavaScript exact integers only within its safe range, and tests are smaller. Standard automaton renewal reasoning; no novelty claim.

## Independent checks
Compared all cells, including unreachable ones, against direct enumeration (2,129,855 entry-state/word combinations across 150 matrices) and ordinary repeated squaring (216 more matrices, length up to one billion). All 37,203 compared entries agreed. Example: k=12 and a million missing slots give 169 output cells directly; the tested powering baseline needs 26 dense products. This is a scoped operation count, not a measured speedup, empirical sensor result, or claim that data were recovered.

## Program

Standalone [program](replay.js) and [raw output](result.json).
