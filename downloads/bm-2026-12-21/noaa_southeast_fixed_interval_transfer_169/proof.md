# Fixed NOAA alert protocol transferred to three southeastern stations
December 20, 2026, 22:30 UTC. Observed input with artificial withholding and exact counts computed from the hidden values; frozen V1 unchanged.

## Why
Run 161 tested one Boulder station. Apply the same mask, thresholds, alert targets, and count designs without tuning to southeastern records. Check whether the reductions in ambiguity recur and how many cases still cannot be decided.

## Protocol
Freeze the unchanged transfer protocol before inspecting readings. Use [NOAA USCRN 2024 hourly02 data](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/) for Everglades City 5 NE, Brunswick 23 S, and McClellanville 7 NE; exact file URLs and SHA-256 are embedded and carried in the result. NOAA reports the end of the observed hour ([field documentation](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/README.txt)); subtract one hour and form nonoverlapping UTC 12-hour blocks. Exclude every window with a real absent or missing 10 cm measurement. In complete windows artificially withhold zero-based slots 1,2,3,7,8,9. Test strict thresholds <80, <150, <250 thousandths VWC, targets 3 and 4 consecutive lows, and four evidence designs: visible only, whole total, two half totals, and halves plus [2,9) crossing total. Counts are computed from complete observed truth, not obtained from an independent deployed provider. Compare the exact graph method against direct enumeration of all 64 masked placements and assert the observed outcome remains possible.

## Results
The included windows were 662, 731 and 726, respectively. Ambiguity counts (visible / whole / halves / crossing) were Everglades City 2,029 / 71 / 11 / 8, Brunswick 2,222 / 52 / 10 / 5, and McClellanville 2,212 / 56 / 4 / 1. Across 12,714 query rows the counts were 6,463 / 179 / 25 / 14. Both exact methods agreed for every query under each design. The crossing count did not resolve every alert, and the same preselection excludes actual missing records rather than fixing them. These stations have been used before in other BM replays; this is a transfer across sites for this specific protocol, not blind station selection or independent field validation.

The replay prints full station and threshold/target JSON. To also regenerate the all-query CSV, download the three source files as STATION.txt in one directory and invoke python3 replay.py SOURCE_DIRECTORY all-queries.csv; no arguments fetch and check the exact sources. The all-query CSV hash and row count are in the JSON. No irrigation advice, actual-outage performance or speed claim.

The published all-query CSV is losslessly gzip-compressed; decompression restores the exact bytes identified in the raw JSON.
