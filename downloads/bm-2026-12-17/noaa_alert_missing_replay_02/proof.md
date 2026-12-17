# Archived soil-moisture alerts with missing observations

Research run: 2026-12-17T02:30Z.

Why: use real public data to test whether dropping missing values causes an archived alert receiver to claim it knows there was no low reading. This is a fresh 2024 temporal replay on the same three stations used in an earlier 2025 sampling study; not an independent geographic sample. The protocol was written before reading station values.

Source: NOAA NCEI USCRN hourly02 documentation https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/readme.txt ; field 30, 10 cm fractional volumetric water content. Year is defined by local-standard end-of-hour timestamps. The official 2024 files are not split on midnight local, so the 2025 files supply the final four local slots of Dec 31 (20:00 to 23:00). Use exact integer thousandths and sentinel -99.000, with an absent clock slot also counted missing. Public source URLs and byte hashes are in raw results. This tests query semantics within the observed archive, not agricultural thresholds, sensors or plant conditions.

## Receiver, comparators and results
For a window and strict threshold, yes = at least one observed low; no = all hours observed and none low; unresolved = no observed low and at least one missing hour. The summary is (minimum valid value or infinity, number of observed hours), combined on disjoint time spans by min and addition. This is associative with (infinity,0); the receiver uses known length and must not double-count overlapping intervals. Elementwise merge is exactly the information needed for this verdict using a reusable threshold-independent summary (not a minimum-information or speed claim). Implemented via a standard segment tree. Optimized fixed-threshold baseline stores prefix counts of low and missing hours, and independently a raw slice scan expands each query. All three gave exactly the same 50,880 classifications: 28,619 yes, 19,964 no, and 2,297 unresolved. A missing-as-no implementation would incorrectly report those 2,297 unresolved windows as verified clear; these are not confirmed missed low events. Adjacent query windows overlap substantially, so counts are not independent event rates.

All 26,352 nominal slots have timestamp rows. Sentinel missing slots: Everglades 681, Brunswick 3, McClellanville 29. Example: Brunswick 24h window ending 2024-03-18 12:00 local standard had 21 valid slots; all observed values were at least 0.095, but the 0.050 test correctly remained unresolved. Since ordinary prefix counts match every answer, no BM advantage claimed for fixed thresholds. No timing inference.

## Reproduce

`python3 replay.py /path/to/noaa-inputs`

[Program](replay.py) · [Exact output](result.json)

NOAA NCEI USCRN hourly02. See source URLs and SHA-256 hashes in the raw output.
