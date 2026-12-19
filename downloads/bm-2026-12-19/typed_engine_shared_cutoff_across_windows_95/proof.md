# Typed execution engine: joint alert totals with one cutoff across windows

Nominal run: 2026-12-19 09:00 UTC. Synthetic control motivated by NOAA workload. Frozen V1 unchanged.

## Why
The preceding NOAA comparison answered every reset window separately. If a sensor has one common calibration offset over the full span, adding per-window ranges can admit impossible answers. Determine precisely what must be preserved to compose exact totals. This does not reanalyze the real station or presume that its calibration was constant.

## Result and implementation
Each reset window supplies the step traces of its exact minimum and maximum alarm counts at each common cutoff, with an unrestricted completion for each missing slot. At a fixed cutoff its possible counts form one integer interval, by connected single-slot flips and the at-most-one change for each flip. Missing choices are disjoint across windows and run state resets at each boundary; thus the total attainable set at that cutoff is the integer interval whose endpoints are sums of the corresponding endpoints. Every intermediate total is achievable by allocating the required increment among the individual intervals. Exact answer across a cutoff band is the interval union over common cutoff stages, not the sum over independently varying cutoffs.

Represent each trace by its two initial endpoints and the signed changes at each breakpoint. Add initial endpoints, group and sum all changes at each shared breakpoint, then accumulate the paired totals. Never report intermediate states before all changes at the same cutoff are included. Crop at the requested lower and upper cutoffs and sort/merge output intervals. This takes O(Q log Q) using a sort for Q input breakpoints, and a linear scan after sorting, including the interval-union sorting in that bound. It intentionally counts alarms with window resets, not maximal runs over the concatenated time series. No guarantee if missing choices are coupled across windows.

Two windows [0,2,0] and [2], counting any low spell, with cutoff in [0,2]: first permits one or two alarms and second zero or one. The independent sum permits one through three. A single shared cutoff always gives exactly two, because the first window loses an alarm exactly when the second gains one.

## Independent checks
Direct oracle enumerated joint missing-bit assignments, sharing the cutoff and enforcing reset at each boundary, then formed exact sets. Checked all pairs of synthetic windows of lengths one through four over two levels and missing, three minimum lengths and six bands: 259,200 queries and 1,040,400 enumerated cutoff assignments. Independent window choices were strictly too wide in 10,368 queries. Standard sums of integer intervals and breakpoint merges; no empirical, novelty, or timing claim. The published per-window standalone endpoint union is insufficient for this combined question unless the matched cutoff traces are also retained or recomputed.

## Program

Standalone [program](replay.js) and [raw output](result.json).
