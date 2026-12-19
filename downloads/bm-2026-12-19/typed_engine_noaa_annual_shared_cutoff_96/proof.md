# Typed engine: joint annual totals on NOAA Boulder under a hypothetical common cutoff

Nominal run 2026-12-19 09:30 UTC. Observed soil-moisture input, model-based output. Frozen V1 unchanged.

## Why and fixed comparison
The earlier NOAA run gave exact per-window answers. The separate synthetic composition proved that pooling those answers as if the cutoff changed by window can inflate an annual answer set. Use the same byte-pinned Boulder 14 W hourly02 file, field 30, 8,784 hourly rows and 4,941 missing values. NOAA specification: https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/README.txt. Before evaluation fixed the same 53 disjoint 168-hour windows including the trailing 48 hours, cutoffs 50/80/150/250 in thousandths of volumetric fraction, illustrative ±5 bands, and k=3/12. Compare the reset-window sum under one common cutoff over the full record with independently selectable cutoffs by window. Missing slots remain unrestricted in both models. This does not count alerts across window boundaries.

## Method
At each fixed window cutoff, compute exact extrema with the closed-block transition method. Counts fill the integer interval by the single-slot flip argument. Sum baseline endpoints and sparse signed changes across window traces at matching cutoff values, batching all windows affected by a tied breakpoint. Form the union of summed intervals under a fully shared cutoff. For the independent-window comparison, convolve the complete per-window sets with exact integer addition, not merely their outer intervals. Independently compare every annual cutoff trace row to fresh per-slot dynamic programming over all 53 reset windows.

## Results and limits
All 3,286 window/cutoff comparisons agreed across 62 annual trace points in eight setting combinations. Four combinations gave more counts for independently varying cutoffs, all at nominal 50 or 80; the remaining four had identical sets. Largest difference: for nominal 50 and k=3, one shared cutoff permitted 7 through 1,258 alerts, while a separately chosen cutoff per window permitted 4 through 1,270, adding 15 counts. The shared maximum was interior (cutoff 51), not a band endpoint. All eight annual answer sets happened to be contiguous; no universal claim. The wide model intervals reflect allowing arbitrary missing-slot completions; neither a real constant bias nor the ±5 bound has been established, and counts are not irrigation advice or measured alert outcomes. Same station and year as earlier tests, not independent data validation. No timing advantage claimed.

## Reproduction
Run python3 replay.py (downloads original) or python3 replay.py FILE; hash mismatches or missing row validation cause failure. Public release should include these derived rows and source link, not copy the observation file. Source SHA-256 66863f27832be77e646944022e4085a1135799853430e428c4d27939593b48af. Program 5afc625cdc8f7d1a7bc9bb74f45363ba6d720704281d75590d22cf432760f192; stdout b65b486bcc0f08629f5bd1d459e540f84fec0a8e44ec6e69f4db86a746be13a2.

## Program

Standalone [program](replay.py) and [raw output](result.json).
