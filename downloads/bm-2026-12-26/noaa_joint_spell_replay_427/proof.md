# Run 427: NOAA joint longest-spell receipt replay

## Why

Run 426 established an exact joint low-count, low-spell-count and longest-spell receiver, and found that interval hulls can admit impossible values. Check if the exact receiver gives practically different alert decisions using pinned historical observation sequences with controlled erasures. This is an applied statistical/unified execution-engine replay, not confirmation of a new law or independent field validation. The protocol was frozen in the separate companion protocol before new source access.

## Source and contract

NOAA USCRN hourly02 year 2024, field 30 (index 29; 10 cm volumetric water content), FL_Everglades_City_5_NE, GA_Brunswick_23_S, SC_McClellanville_7_NE. Primary source https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/ with files CRNH0203-2024-STATION.txt, exact SHA-256 in code and output. Same previously used panel and roster as Run 417. For each UTC day with all 24 valid readings, threshold 80, 150 or 250 after scaling by 1000 and rounding, strictly below is low. Five fixed missing layouts from Run 417; not actual gaps. Four hypothetical information settings: known unmasked readings alone, plus exact full-day low count k, plus exact full-day number of one-runs r, or both. These supplied counts must be available independently; they cannot be inferred from inaccessible samples by this replay. Duration is within one UTC day, normal sentinels at each boundary, not a cross-day physical event. Fixed queries at longest duration >=3,6,12,18,24 hours are yes if all completions qualify, no if none qualify, otherwise unresolved.

## Implementation and ordinary comparator

Use the Run 426 last-zero recurrence. For a fixed longest cap L, define D_j(k,r) as the number of assignments up to a zero at j with k ones and r completed one-runs. Start D_0(0,0)=1, append a terminal zero at 25. If j cannot be zero set D_j=0; otherwise
    D_j(k,r)=D_(j-1)(k,r)+sum_{i=max(0,j-L-1,z_j)}^{j-2}D_i(k-j+i+1,r-1),
where z_j is the most recent forced zero before j. Each completion has a unique previous zero i, and if nonadjacent there is one contiguous new run of length j-i-1. Defining P_j(k,r)=D_j(k,r)+P_(j-1)(k-1,r), the sum telescopes into two lookups. Difference of final tables for caps L and L-1 yields exact histogram for longest L at each k,r. Sum over the unspecified receipt coordinates, or take the cell for both. Use typed integer arrays; max count is 4096 because at most 12 positions are unknown, so all arithmetic is exact. Cache only identical ternary input patterns, not actual missing values. Ordinary direct masked-subset enumeration independently generates the entire joint histogram using bitwise popcount, one-run count, and repeated bitwise intersection for longest. This checks even cells outside the supplied true receipts. No speed comparison asserted; both implementations are conventional exact computation.

## Results

1,051 complete station-days, 47 excluded, 15,765 day-threshold-layout contracts. 368 unique ternary patterns, 9,200 cap tables and 25,824,400 DP cells. Direct enumeration evaluated 16,143,360 assignments; all 128,090,625 full joint histogram cells matched, as did 1,576,500 four-receipt marginal histogram cells and 1,576,500 nesting inequalities. All actual longest durations remained supported. No false decisive classification occurred within the stipulated information contract.

| Receipt | Longest duration uniquely determined | Cases with holes in exact support | Unresolved fixed-duration queries (5 per contract) |
|---|---:|---:|---:|
| None | 1 | 7,664 | 41,891 |
| Exact k | 15,096 (95.756%) | 264 | 922 |
| Exact r | 11,454 (72.655%) | 16 | 4,009 |
| Exact k and r | 15,670 (99.397%) | 5 | 42 |

Joint receipt strictly narrowed both single-receipt supports in 535 cases, including 482 where neither alone identified longest but both did. It narrowed count-only in 660 cases, run-only in 4,273. An interval hull still falsely admits 24 unattainable longest values in 5 joint-receipt cases. Example FL Everglades City 2024-01-14, threshold 150, contiguous8: known pattern 11111111????????00000000, actual k=13,r=1,h=13. Without receipt support 8..16; k alone 8..13; r alone 8..16; both {13}. FL 2024-05-19, threshold 250, stride8: k=23,r=2, possible longest {13,16,19,22}, actual h=13; treating the entire interval [13,22] as attainable admits six impossible values. The gaps remain even with both receipts. Exact histograms are not uniform-calibrated probability statements. The large singleton rate reflects this prior-used panel, chosen thresholds, mask families and exact hypothetical full-day receipts; it is not guaranteed for new data. At 24-hour threshold the count-only receipt already settles all queries, so joint receipt adds no further decision benefit there. Missing-as-normal is a separate unsafe shortcut in this replay: e.g. at 12-hour threshold it classifies 9,655 actually qualifying masked day contracts as clear, out of 15,765; the joint receiver leaves only 12 unresolved at that threshold. No claim that real sensor outages can be repaired or future alerts predicted.

## Reproduction

Node standard library only. `node replay.js /directory/with/pinned/NOAA/files`; append `--full` for full source day values, all masks, all four completion histograms and support, station-layout-threshold aggregates, excluded dates. Filename aliases STATION.txt supported. Compact byte count 14,117, program 7,849 bytes, full 8,755,172 bytes. Program SHA-256 47e3649922eda7d20945b821ed88797b247543420e6ae704e9bd414035d0438f; compact e138c08da0e5406dc63261344d235d0a3c7736a3729c8902dca45bdeffa04fb6; full 56ca5a003280f17b9249df2ec0752228643042d7e780222dd0d5c3681042c897. Companion protocol: noaa_joint_spell_protocol_427.md. Compact and full use minified JSON (complete data, no truncation).
