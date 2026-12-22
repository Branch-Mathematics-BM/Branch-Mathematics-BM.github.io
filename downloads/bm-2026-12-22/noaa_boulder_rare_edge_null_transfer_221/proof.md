# Historical Boulder replay finds no qualifying rare adjacent-lows

## Why this was run
The finite weighted-cover certificate improved over a union bound in synthetic rare-transition contracts. The Boulder transfer protocol was fixed before source access. This run uses that protocol unchanged and asks whether the prescribed trigger occurs in the observed input.

## Source and protocol
Use the [NOAA USCRN 2024 Boulder 14 W hourly02 record](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-CO_Boulder_14_W.txt) and [field documentation](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/README.txt). The official file returned 8,784 lines and SHA-256 66863f27832be77e646944022e4085a1135799853430e428c4d27939593b48af, matching [the prior public replay's input pin](https://branch-mathematics-bm.github.io/downloads/bm-2026-12-20/noaa_boulder_crossing_totals_replay_161/result.json). Retain each record's UTC end-hour label, use field 30 (10 cm soil moisture), and keep only complete days with 24 valid unique readings. Pool by month. Low is strictly below 80 or 150 thousandths; alert lengths are 4 and 8 readings. Mark an adjacent hour position only when its count of two consecutive lows is positive and at most floor(D/10) for D complete days that month. Compare the scanning and queue exact cover computations, clipped union bound, and retrospective observed alert loss from removing candidate windows containing marked positions.

## Result and limits
158 of 366 days qualified, across six months; 208 were excluded under the frozen completeness rule. At either threshold and either run length there were no qualifying marked positions in any of the 24 contracts. The closest case was August at threshold 80: the smallest positive count was five against a cap of three. Both bounds and measured loss were zero in every contract because the removal rule never fired. The historical data therefore did not exercise the nontrivial pruning case or show a cover advantage under this protocol. No cutoff or month definition was tuned after seeing results. An exact raw output preserves all tables, exclusions and verdicts. The standalone replay reproduced it byte-for-byte twice from the pinned file. This is a one-station retrospective boundary check, not a field deployment, a general negative claim, or actual gap recovery. Frozen V1 is unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
