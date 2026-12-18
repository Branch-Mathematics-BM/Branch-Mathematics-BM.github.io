# NOAA Boulder 2024: missingness cross-tab and separate warm-eligible run task
Run 2026-12-18 12:00 UTC. Replay revision noaa-boulder-warm-1.0. Protocol frozen at 11:30 UTC before reading temperatures; prior HTTP 503 resolved on retry.

Why: distinguish observed cold hours from hours whose temperature is also missing, and test a receiver that counts low runs only while an archived soil-temperature criterion is met. This is a new task, not a correction to the earlier all-hour alert tally.

Inputs: same NOAA USCRN 2024 Boulder 14 W hourly02 file https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-CO_Boulder_14_W.txt, byte-pinned to SHA-256 66863f27832be77e646944022e4085a1135799853430e428c4d27939593b48af . Timestamp convention and fields are documented at https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/HEADERS.txt . NOAA discusses <0.5 °C in probe-level frozen flagging at https://www.ncei.noaa.gov/pub/data/uscrn/documentation/program/CRN_Ingest_Functional_Spec.pdf#page=15 . The hourly aggregate temperature column is not the original QC flag. No physical cause of missingness is inferred.

Observed cross-tab: among 4,941 missing 10 cm moisture hours, 892 had a reported aggregate 10 cm temperature below 0.5 °C, and 4,049 had no usable same-depth temperature; zero had a reported temperature at or above 0.5 °C. That does not mean all missing readings were frozen. All 4,941 also lacked 5 cm and 20 cm moisture. An independent AWK tally of the pinned file matched the Python cross-tab. There were five runs of missing 10 cm moisture; the largest covered 4,049 consecutive hourly slots.

Receiver contract: an hour qualifies iff aggregate 10 cm temperature is at least 0.5 °C and 10 cm moisture is strictly below the stated cutoff. Known cold or known high moisture gives false under this rule, not an inferred moisture reading. If the available fields do not decide the conjunction, allow either truth value without a probability law. Count up to three distinct sustained qualifying runs, starting empty in each full rolling window. Same thresholds 0.05/0.10/0.15, run lengths 3/12/24 h, windows 168/720 h, six-hour steps. Direct per-hour reachable states and independently encoded bitset block relations agreed for all 25,038 queries; rerun JSON and JSONL matched bytes.

Results for warm-eligible task: 568 cap-certain, 12,410 cap-ruled-out, 12,060 unresolved. For the previous all-hour task these counts were 572, 9,551, and 14,915 respectively. The unresolved total fell by 2,855 under a changed predicate; that is not a count of valid moisture reconstructions or a direct transition count. Treating residual ambiguous hours as nonqualifying gave an unsupported clear result in all 12,060 unresolved windows. These are overlapping queries at one station-year. No independent field-event/irrigation advice, physical causation, or runtime claim.

Output: standalone Python with optional --records records.jsonl, same row structure as the previous run. Raw stdout SHA-256 b00eb5cb81875b546b59504dd0608e492aff3d3de5af9c4fab44953a25776583 with final LF. Per-window JSONL SHA-256 cf704c6e78fc40728c18ef0680aeeec77c6896678ea83fea86700bc1889f6a98 and deterministic gzip archive SHA-256 ae1efb01e8a6e521f2eccef95c2ef57c6cfff121f608e95279cdd3f59c698e34 . Both archive recovery and byte-identical rerun were verified.

Executable Python:

[Replay program](replay.py) · [Recorded output](result.json)
