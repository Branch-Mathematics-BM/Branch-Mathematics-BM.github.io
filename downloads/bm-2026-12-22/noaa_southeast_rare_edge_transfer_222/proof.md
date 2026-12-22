# Rare-edge pruning on three southeastern NOAA stations

## Why this was run
The unchanged Boulder test did not encounter a qualifying rare transition. Before accessing recordings for this transfer, the same protocol was fixed for the previously used three-station NOAA panel, to see whether the trigger occurred elsewhere and whether the certificate stayed valid when it fired.

## Reproducible protocol
Use [NOAA 2024 USCRN hourly02 files](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/) and [field documentation](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/README.txt) for Everglades City 5 NE, Brunswick 23 S, and McClellanville 7 NE. The program checks all three hashes against the [previous public panel replay](https://branch-mathematics-bm.github.io/downloads/bm-2026-12-21/noaa_southeast_fixed_interval_transfer_169/result.json). Apply the Boulder protocol unmodified: reported UTC end-hour labels, complete 24-reading days only, 10 cm soil moisture, month cohorts, thresholds strictly below 80 and 150 thousandths, sustained spells of 4 and 8 readings, and positive adjacent-low counts at most floor(D/10) for a cohort of D complete days. Delete candidate spell windows that cross a marked adjacent position, not actual observations. Compare exact weighted cover by scanning and queue methods with the clipped sum of all rare adjacency counts. Actual empirical loss counts originally alerting histories with no unpruned alert window.

## Results
The panel included 1,051 station-days and 144 station/month/threshold/length cases, excluding 47 incomplete station-days. Eight cases had marks; in all eight, the cover tightened the clipped union bound. Only four of those eight cases had observed alerts, and the other four contributed zero loss and zero cover. Across overlapping cases the summed cover was 22 versus 106 for the union baseline; eight alert-case occurrences were lost. These counts are not unique days, a prospective rate, or a guarantee that pruning preserves every alert. For example, McClellanville November at threshold 80 and length eight lost two alerts, compared with bounds five and thirty. Brunswick had no qualifying marks. This transfer uses observed readings and deliberate retrospective pruning, not actual outage recovery or blind station selection. V1 unchanged.

## Replay outputs
Run python3 replay.py SOURCE_DIRECTORY for the compact byte-identical result below, or omit the directory to download the pinned sources. The compact rows use the matching station row_fields list; tables are flattened groups of four counts in 00, 01, 10, 11 order, by adjacent hour. Use --full for the full dated alert, safe, loss, and exclusion sets. The full JSON has SHA-256 a3313288198e9530434d9ee2e8a2a6ba9290eca471acb33207c253dee49faa07. Both renderings independently matched repeat execution.

## Reproducibility
See the standalone replay program and raw result in this directory.
