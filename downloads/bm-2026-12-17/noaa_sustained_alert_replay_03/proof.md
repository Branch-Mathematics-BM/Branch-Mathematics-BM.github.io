# Sustained soil alerts without inventing consecutive hours

Research run: 2026-12-17T03:00Z.

Why: a question about consecutive hours cannot safely compress the time axis by discarding missing readings. Secondary test on the exact same NOAA USCRN 2024 bytes as the previous single-hour receiver; no new held-out data claimed. The query protocol was fixed before replay. NOAA format: https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/readme.txt . Explicitly reject file hash drift; sources and hashes are in raw output.

For a fixed threshold and exact hour grid, map each value to forced-low (known and low) and possible-low (unknown or known and low). Longest consecutive runs L and U on the two masks are sharp lower and upper bounds under arbitrary independent completions of unknown slots: completing all missing as not low or all as low attains the respective extremes. A minimum run k is proved YES if L≥k, ruled out NO if U<k, unresolved otherwise. This is an identifiability contract, not a forecast or a claim missing readings are independent in nature. Counterexample: [low, missing, missing, low] cannot prove 2h of low; deleting missing slots makes the observed low readings appear adjacent, and treating missing as not-low cannot justify a NO.

Implementation: for each mask a contiguous interval has length n, prefix p, suffix s, and longest run m. Concatenate ordered adjacent intervals by adding lengths, taking prefix from the left unless it is all ones (then extend by right prefix), similarly for suffix, and m=max(m_left,m_right,s_left+p_right). Merge is associative as a summary of true concatenation, not commutative, and keeps the time grid intact. Ordinary fixed-query baseline uses prefix counts of whole-series run endpoints; for [l,r) and required length k, query only eligible endpoints l+k−1 through r−1 to avoid pulling activity from outside the interval. A separate direct scan verifies both exact longest runs, computes the deletion negative control, and yields the same verdict. No measured performance or novelty claim over standard range aggregation/prefix methods.

Across 152,640 archived queries, the summary, prefix baseline and raw scan agreed: 81,412 yes, 66,444 no, 4,784 unresolved. Treating missing as not-low would mark all 4,784 unresolved cases as clear. Deletion instead produced 152 apparent yes answers among unresolved cases, none among ruled-out cases. The latter cannot happen in this model: a low streak after deletion is also possible on the original clock by filling its intervening gaps low. Example: Everglades, week ending April 30 at 06:00 local standard, threshold .050; only one consecutive low hour was proved, but deleting missing data joined three to suggest a 3-hour run. Overlapping windows are not independent episodes. The reported counts do not establish what happened during outages or give irrigation advice.

## Reproduce

`python3 replay.py /path/to/noaa-inputs`

[Program](replay.py) · [Exact output](result.json)

NOAA NCEI USCRN hourly02. See source URLs and SHA-256 hashes in the raw output.
