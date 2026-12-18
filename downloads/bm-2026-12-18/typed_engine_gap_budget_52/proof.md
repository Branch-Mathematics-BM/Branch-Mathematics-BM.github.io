# Exact alert bounds under a budget on missing readings
Run 2026-12-18 12:00 UTC. Replay revision gap-budget-1.0. Synthetic input only.

Why: earlier station replays let every missing reading vary freely, but a separate trusted bound might limit how many gaps could be low. Determine what a limited budget actually resolves without assigning every gap a normal reading. No such external bound is assumed for NOAA.

Contract: known high/low bits and unknown entries, each missing bit set to low incurring an optional nonnegative cost (unit in the replay). Count one alert for each run reaching k, cap at H, start with no prior run. Only a total at-most cost is considered unless explicitly stated. No correlations, exact counts of unknown lows, sensor or physical constraints beyond the stated budget.

Proof and method: on the ordinary finite run-count transducer, give each transition costs zero except setting a gap to low. A vector of minimum costs for each reachable (count, capped trailing run) propagates by taking the minimum across legal predecessor states. Thus the least cost for every final count is exact; the receiver can certify cap reached, ruled out, or unresolved by comparing minimum costs for the applicable counts with its budget. For block handoff store the minimum transition cost between every pair of input/output states; concatenation composes by min-plus matrix multiplication. This is a classical layered shortest-path baseline, not a new result about shortest paths.

Interval theorem: the at-most budget family of binary fills is connected by single bit flips, since each permitted completion can turn its chosen lows back to high and pass through the all-high completion without increasing cost. Changing one binary bit can split or merge at most two runs, or create/delete one, and changes the number of qualifying runs by at most one; clipping at H preserves that. Therefore the reachable capped counts form an integer interval for every feasible at-most budget, even with position-dependent nonnegative costs. No monotonic assertion about the count itself follows: 1?1 with k=1 gives two alerts if the gap is filled as high, and only one if it is filled as low. Exactly one low fill need not give a count interval: ?01?1 with k=1 gives exactly 1 or 3, whereas the at-most-one receiver gets 1,2,3. An exact-budget contract must not inherit the at-most theorem.

Verification: enumerate every ternary word of length 0–8 and thresholds k up to five, cap three, and enumerate all literal binary completions independently. Matched 196,108 minimum-cost values and 171,863 at-most-budget count sets/intervals across 49,027 word-and-threshold fixtures. These are synthetic exact comparisons; no deployment performance or data-based bound claimed.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
