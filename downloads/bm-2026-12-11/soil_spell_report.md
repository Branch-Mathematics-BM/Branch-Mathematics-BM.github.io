# Catching a dry spell without measuring every hour

Additive Branch Mathematics applied research, not a change to V1. Offline replay of NOAA U.S. Climate Reference Network hourly 10 cm volumetric soil moisture. This is a sampling and measurement result, not an irrigation, energy-savings, hardware, or field-deployment claim.

## The receiver decides what counts as a catch

- **Problem:** certify that a dry episode was observed, with bounded latency for sufficiently long spells, while reading less than hourly.
- **Branches and Interactions:** a fixed calendar, a rolling empirical guard, and the same guard with fixed sampling times retained. Each step chooses read or skip before seeing that hour's reading. The all-hour scan is the reference.
- **Leaf:** an actual dry sample tagged by station, segment and hour. An inferred dry hour is not that Leaf.
- **Tree, typed Response, Root:** a station's valid segment carries the threshold and sampling policy. To continue, this receiver needs last sampled value and its hour, the chosen guard and elapsed time, and the calendar phase where applicable. It does not get the skipped trace. A segment starts with a real read (the Seed); start-of-segment availability is supplied by this offline replay, not inferred from unobserved values.
- **Passport:** discrete consecutive valid hours, strict threshold below, maximum gap g, verify the detection of every spell of length at least g by an actual dry reading; score shorter spells and reconstructed hourly classifications separately.

## Guarantee, and why it is sharp

For a segment seeded at slot 0, with successive reads at most g apart and trailing unread run shorter than g, any g consecutive slots intersect the sampling schedule. Otherwise the interval sits between reads at least g+1 apart or inside a terminal unread run of length at least g, both excluded. The first g slots of a dry spell of length at least g therefore contain a dry measurement. Worst delay is g−1: start the spell immediately after a read with next read exactly g later.

Conversely, any causal policy with g consecutive unread slots on an all-wet trace has the same observed transcript if exactly those slots are changed to dry. No algorithm using that transcript can reliably confirm the substituted dry spell without also confirming one on the all-wet trace. Thus a hard universal guarantee with no false confirmations needs asymptotic read density at least 1/g on the all-wet trace. A fixed calendar achieves this classical baseline. The proof does not constrain empirical soil dynamics, nor certify through missing hours. It is not a full reconstruction guarantee.

Optional adaptive reads are not necessarily a superset of periodic reads: at g=4, threshold 50 and empirical bound [−2,+2], the synthetic values [51,60,60,60,45,51,51,51,51,51,51,51,51] make fixed read the dry hour at slot 4. Rolling skips it because the extra read at 1 shifts the deadline to 5, even though rolling takes ten reads versus fixed's four. The fixed-calendar backbone adds guard samples without ever losing a fixed sample or delaying its measured detection; this costs more than the same fixed calendar alone.

## Untouched replay

The rules and site names were pinned before opening target values (preregister.txt, SHA-256 7fc2fa0314298bac4b102f50c46e3692fc8a7aaf1f5cae4d7c14cb56ede4be16). Use 2024 site-specific nearest-rank 25th percentile, then replay 2025 only. The old empirical guard uses 0.5% and 99.5% nearest-rank empirical delta endpoints for elapsed hour, extended to include zero. If the calibrated interval straddles the threshold, or the cap is due, take a reading. No holdout refit. Periodic policies include all phases with the same initial seed. The test checks cap and measured long-spell detection per segment and verifies that mutating every skipped value leaves reads and inferred flags unchanged. There are also 12,264 exhaustive short binary trace/policy checks.

All three sites qualified. The 2025 source has 26,279 records; 24,354 had valid values. McClellanville had 1,841 missing values and one missing timestamp; results do not cover those gaps. Thresholds in m³/m³: 0.111 Everglades City; 0.062 Brunswick; 0.101 McClellanville.

| g in hours | Long spells (all caught by every tested policy) | Short spells | Reads fixed / rolling / backbone | Short spells caught fixed / rolling / backbone |
|---:|---:|---:|---:|---:|
| 2 | 40 | 5 | 12,187 / 15,452 / 15,477 | 5 / 5 / 5 |
| 4 | 37 | 8 | 6,108 / 12,251 / 12,635 | 6 / 8 / 8 |
| 8 | 36 | 9 | 3,069 / 11,173 / 11,518 | 5 / 9 / 9 |
| 12 | 35 | 10 | 2,058 / 10,928 / 11,187 | 4 / 10 / 10 |
| 24 | 31 | 14 | 1,044 / 10,732 / 10,935 | 7 / 14 / 14 |

"Fixed" in this table is the phase-zero calendar. At 24 hours, the best fixed-phase total was 8 across the three stations, even if each could choose its own phase after looking at the outcomes. Rolling picked up 7 more short spells, but took roughly 10 times as many readings as fixed. The maximum measured delay on long spells was 23 hours for fixed and zero in this replay for rolling and backbone; zero-delay is not guaranteed for adaptive. Using the last reading every skipped hour, phase-zero fixed had 417 false-dry and 257 missed-dry classifications at g=24. Rolling had 8 false-dry and zero missed-dry; backbone 5 and zero. These are classifications, not measured spell detections. Counts are not cost-matched; no overall efficiency or sensor savings are established by this comparison.

The design decision is concrete: use fixed if only the hard long-spell guarantee matters. Consider additional reads if short spells or hourly classification matter, but report the extra cost. Preserve the calendar if the requirement is never to lose a fixed-calendar measurement.

## Replay

The ZIP includes the six public original NOAA files and hash manifest. Unzip in a fresh directory, then run:
```sh
sha256sum -c MANIFEST.sha256
python3 soil_spell_replay.py > fresh.json
cmp soil_spell_results.json fresh.json
```

Sources: [NOAA USCRN data products and citation guidance](https://www.ncei.noaa.gov/access/crn/products.html), [hourly02 field header](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/HEADERS.txt), [2024 source directory](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/), [2025 source directory](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2025/). NOAA requests Diamond et al. (2013) and Bell et al. (2013) for this soil dataset; see product citation guidance. Data provider: NOAA/NCEI U.S. Climate Reference Network.

If using the individual public downloads instead of the ZIP, place the runner, preregistration and manifest together, then fetch the manifest's six CRNH0203 text files by inserting each file's year in `https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/{year}/{filename}`. Check the manifest before running. A future NOAA revision with a different hash is not the pinned replay. The JSON contains per-station, per-phase counts and exact delay totals.
