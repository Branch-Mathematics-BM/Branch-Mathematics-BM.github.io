# Run 337: Observed NOAA daily interval receipts under hypothetical withdrawals

## Why
Run 336 proved exact compact range receipts across bounded deletions. Exercise the construction on observational data rather than only randomized arrays, quantify actual retained reading counts, and test a naive no-backup receipt against full day scans after hypothetical withdrawals. This is a computational replay on observed data, not validation of a physical model.

## Frozen protocol and source
Before reading the source files, fixed the same 2024 NOAA US Climate Reference Network hourly02 panel as previous replays, with three exact pinned input byte hashes, complete UTC days, field 30 (10 cm volumetric soil moisture), no interpolation and integer thousandths. NOAA source: https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/ . The program contains full file names and pins. All three independently downloaded bytes matched the pins. This is reused historical data, not independent blind validation.

For each complete day with 24 true observations y_t, t=0..23, three illustrative fixed slopes s=-1,0,+1 thousandths per hour. Intercept allowed interval I_t(s,e)=[y_t-s*t-e,y_t-s*t+e], common hypothetical tolerance e in {1,3,10} thousandths. Let r_t=y_t-s*t. An alternative is feasible exactly when max r_t - min r_t <=2e, with intercept range [max r_t-e,min r_t+e]. The stored residual ranges are (min r,max r) instead of actual intercept bounds. The existential answer is true if one fixed slope works for all surviving observations. These slopes and tolerances are test settings, not evidence of calibration, instrument drift, or soil dynamics. Complete days only; actual missing records excluded.

Two arbitrary withdrawal-cost contracts: all hours unit cost, and hours 00..11 cost 1/12..23 cost 2 (not sensor quality). Enumerate all distinct hypothetical withdrawals of total cost <=B for B=0,1,2. For each of six extremes retain sorted prefix through cumulative cost >B, tie-break higher cost then earlier hour. Union all reading IDs; receipt independent of e. Compare both this weighted rule and conservative unit-count receipt with the direct all-surviving-readings scan; additionally compare B=0 receipt reused after withdrawals. Preserve raw daily y values, policy, retained masks, full per-day count summaries and first false-feasibility examples in the full replay. Every query can be reconstructed exactly from those records and the provided code. No new data selection after seeing outcomes.

## Results
1,051 valid complete days, 25,224 hourly observations, 47 excluded days (FL 327/39, GA 364/2, SC 360/6). For each policy and budget, all days strictly compressed. Unit budgets 0/1/2 kept 3,805/6,939/9,666 total readings (mean 3.62/6.60/9.20 out of 24). Weighted policy kept 4,001/5,249/8,494 (mean 3.81/4.99/8.08); conservative unit-count rule kept 3,805/6,939/9,666 respectively. At weighted B=1,2 the weighted rule used fewer readings on 918 and 760 days, but this is not a universal union improvement: weighted B=0 retained 196 more IDs in aggregate than the unit-count baseline owing to tie choices across endpoints. The weighted rule is optimal per endpoint, not the joint union.

Across the six contracts, 454,032 distinct day-policy-budget-withdrawal queries (including repeated smaller withdrawals under larger budgets), 2,724,192 exact endpoint comparisons and 1,362,096 feasibility evaluations matched both correctly budgeted receipts. Full scans retain all original observations, no data imputation. Naive no-backup reuse gave false feasibility decisions for every positive-budget contract. At unit B=2 these numbered 13,856/11,973/3,476 for tolerances 1/3/10. At weighted B=2: 3,761/4,225/812. Actual within-contract withdrawals restored previously infeasible days in some cases (unit B=2: 971/1,401/232 tolerance-specific cases); this is a retrospective sensitivity count, not the number of unique days or a measured failure event.

Concrete first unit B=1 false acceptance: FL Everglades City 2024-01-10, delete 00 UTC, e=10. Full residual min/max for slopes -1,0,+1 are (155,192),(154,187),(138,182), all spreads >20; no law feasible. The budget-zero receipt of hours [0,5,23] after deletion leaves [5,23] and incorrectly gives first slope residual range (184,192) with spread 8. Correct budget-one receipt hours [0,1,5,6,22,23] retains a backup and returns the full exact ranges. Original reading sequence is in result JSON. All costs and tolerances are hypothetical, no causal inference. No timing claims or novelty over ordinary order statistics, no new gravity or soil model.

## Reproduction and full record
CPU replay produces compact summary with `python3 replay.py SOURCE_DIRECTORY` and full daily ledger with `python3 replay.py SOURCE_DIRECTORY --full`. Source directory contains three pinned official .txt files; without directory the program downloads them. Full JSON exactly 4,115,249 bytes SHA256 e35d80e8987f678fd0e2b7aa06ff1b98bf2265bfb4fbccf258fb237507a80629. Compact JSON 16,312 bytes SHA256 47cddeb9f81eb55f61cfe4439aef7716c338eb7ed517da85078abfc9940f6217. Separate compact execution confirmed full record minus rows equals compact summary. Archive full ledger losslessly for publication, retaining the uncompressed hash.



## Recorded output


Independent second full execution reproduced the full ledger byte-for-byte and verified SHA256 e35d80e8987f678fd0e2b7aa06ff1b98bf2265bfb4fbccf258fb237507a80629. Saved program and compact output also compared exactly to the executed source/result.
