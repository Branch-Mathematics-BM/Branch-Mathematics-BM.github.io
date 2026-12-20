# Run 161: Crossing withheld-reading totals on NOAA Boulder 2024

December 20, 2026, 18:00 UTC. Observational input with an artificial withholding and oracle-aggregate protocol; frozen V1 unchanged.

## Why
Run 155 verified interval totals against synthetic inputs. Test on a real measurement timeline how much exact, deliberately withheld summary information changes sustained-alert ambiguity, and keep actual sensor gaps distinct from simulated gaps.

## Protocol
Use the [NOAA Boulder 14 W 2024 hourly02 record](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-CO_Boulder_14_W.txt) and [NOAA field documentation](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/README.txt). The pre-run protocol used nonoverlapping 12-hour UTC windows, 10 cm measurements (field 30), strict thresholds <80, <150, <250 thousandths of volumetric water content, sustained lengths three and four, and zero-based withheld slots 1,2,3,7,8,9. The NOAA time is the end of the sampled hour; subtract one hour to label that hour by its start before making UTC windows. Drop windows with any actual missing field or absent timestamp. Compare visible bits, an exact whole-window total, two exact half-window totals, and those two halves plus exact crossing total on [2,9). All three aggregate designs obtain their counts from the original complete data, not an independent sensor with its own error or reporting cost. The whole total is implied by the halves.

## Results
Source byte SHA-256 is recorded in the replay. There are 8,784 hourly rows, no absent hours after the ending-hour alignment, 4,941 missing 10 cm fields, and 318 of 732 complete 12-hour windows. On 1,908 threshold/run queries per design, ambiguous counts were 966 with visible bits, 18 with the exact whole count, 4 with the halves, and 1 with the added crossing count. Both exact methods (difference constraints and direct enumeration of 64 withheld-bit assignments) agreed in all 7,632 design queries, retaining the actual outcome. The remaining case was August 5, 2024 at 00:00 UTC, threshold 80 and target three, with an observed alert. All designs leave it ambiguous, not clear.

To regenerate all 1,908 query rows run the replay with the checked local source file and a second argument for CSV output. The CSV SHA-256 is 08f163b215b359a1644cccf957e4a9db38aeb61205e982be4344976855f56f95 (standard Python CSV CRLF line endings). Without arguments the program downloads the source, verifies SHA-256 and prints the aggregate JSON. The masks and totals were simulated; this is not proof of recovery during actual outages, generalization to other stations, watering advice, or a latency advantage over the standard graph method. The previously used station is not a new held-out site.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.py) and [raw result](result.json).
