# Florida soil-moisture replay: threshold alerts with fewer readings

11 December 2026. Scoped empirical BM supplement. Frozen V1 is unchanged.

**Result.** In an offline replay of federal weather-station records, a simple measurement rule took 2,942 of 6,734 available 2025 readings at Sebring, FL, and 633 of 5,990 at Titusville, FL. Compared with evenly spaced sampling at the exact same per-segment read counts, it cut wrong alert-hours from 7 to 3 and 23 to 14 respectively. These are two site-specific replays. The adaptive rule missed one entire dry spell at Sebring, and at Titusville its worst detected onset lag was 10 hours, versus 7 hours for the matched baseline.

## Input and receiver contract

- Source: [NOAA National Centers for Environmental Information, U.S. Climate Reference Network hourly02](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/README.txt). Stations: FL_Sebring_23_SSE and FL_Titusville_7_E. Use column 30, hourly 10 cm volumetric water content in m³/m³. Timestamps are UTC and represent the end of the hour. Inputs are NOAA station observations, not commercial citrus or farm measurements.
- Calibrate on each station's 2024 file, and replay its 2025 file without tuning. Read-only files: [2024 directory](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/) and [2025 directory](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2025/). The script gives the exact filenames and pinned SHA-256 digests.
- On every available hourly slot the receiver asks whether the measurement is **strictly below** the station's 2024 nearest-rank 25th percentile: 0.057 at Sebring and 0.195 at Titusville. These thresholds are illustrative, not crop targets or advisories.
- Missing values are not treated as wet or dry. Split into contiguous valid segments, initialize every strategy with a fresh read at each segment's beginning, and score only observed hours. This uses the reference log's availability map as replay scaffolding. A real deployment cannot necessarily know current sensor availability without checking it. Sebring had 6,183 missing out of 8,784 calibration hours and 2,026 out of 8,760 holdout hours; Titusville had 6 and 2,770 missing respectively. The largest valid 2025 segment was 1,200 hours at Sebring, 5,426 at Titusville.
- A counted dry spell is a contiguous true-dry run inside a valid segment; spells crossing missing data cannot be identified. Nineteen of Sebring's 41 spells began dry at a segment start and thus have unknown actual onset time; neither site's gap hours contribute errors or savings. Titusville had only three scored spells. Compute delay among detected spells only; missed spells are separate.

## Policies

Fit empirical lower and upper bounds on each lag's historical change from the last observed value, at lags 1–23 hours, using 0.5th and 99.5th percentiles of contiguous calibration differences and enlarging to include zero. The runtime carries the last observed value and elapsed time. If the entire carried interval has one threshold result, skip and report that result. If it straddles the threshold, read; also force a read at 24 hours. These frozen empirical bands have **no distribution-free, per-step or field guarantee**. In BM terms, the Passport here asks for a threshold response and an empirical error audit. The last reading plus age is the Seed that lets the receiver proceed conditional on the declared band. It is not a reconstruction of the hidden sample.

Always-read is the reference for the threshold, not a proxy for actual plant need. The matched clock-only baseline uses exactly the same number of reads in each contiguous segment as the guard, spaced by floor(j × segment length / read count), starting at j=0 and holding the last read. It is granted the guard's segment read count retrospectively to isolate timing, but sees values only at its scheduled reads. Fixed-period alternatives at 2, 4, 8, 12 and 24 hours are also reported in the results JSON. Different phases or schedules can give other outcomes.

| Station and rule | Reads | False dry hours | Missed dry hours | Entire spells missed | Longest detected lag |
|---|---:|---:|---:|---:|---:|
| Sebring hourly reference | 6,734 | 0 | 0 | 0 | 0 h |
| Sebring adaptive | 2,942 | 0 | 3 | 1 | 1 h |
| Sebring matched | 2,942 | 3 | 4 | 1 | 1 h |
| Titusville hourly reference | 5,990 | 0 | 0 | 0 | 0 h |
| Titusville adaptive | 633 | 4 | 10 | 0 | 10 h |
| Titusville matched | 633 | 7 | 16 | 0 | 7 h |

The guard's empirical range was breached in **971 of 3,792** skipped Sebring hours and **43 of 5,357** skipped Titusville hours. A range miss may leave the correct threshold result intact; however, these numbers are why good classification totals cannot be interpreted as validated range coverage. Differences in usable data, soil series, and class balance mean the sites should not be pooled: true dry was 2,269 hours at Sebring and 3,339 at Titusville. This replay cannot determine irrigation decisions, water or energy savings, sensor performance under new schedules, or the effects of changing irrigation. Exactness under the synthetic model elsewhere on the site is unaffected.

## Reproduce

Fetch the four NOAA files named by the script into one directory, then run `python replay_florida_soil.py` from there. The standard-library script verifies raw-file hashes, ordered UTC hours, unit conversion and missing-value semantics. During each replay it mutates all skipped measurements and confirms the resulting observed decisions are unchanged. A few hand-checked tiny traces exercise delay, misses and threshold straddling. The checked-in JSON contains the published run; local reruns against updated NOAA source versions may trigger the hash check.
