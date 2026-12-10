# Exact batch summaries for two streaming alerts

Branch Mathematics, additive case study, 10 December 2026. This is a SQLite application benchmark, not a patch to SQLite or a claim of faster general-purpose storage.

## Contract

Each device has a state x in [0,1], dry updates x to 0.660x, and wet updates x to 0.663+0.337x. We want exact strict threshold answers at ordered **window boundaries**, not raw replay or exact alerts inside a window. A window can be prepared without knowing its entering state. Both thresholds, 0.4365 (lower) and 0.43758 (upper), are fixed when encoding. The metadata supplying ordering, device layout and model version is external and common to all formats.

For the upper threshold, number the four states from left to right using inverse cuts 0, 0.43758 and 0.663. The vectors of successors for dry and wet are 0112 and 2333. States 2 and 3 report yes. For the lower threshold the three states are defined by cuts 0.4365 and 291/440 and the two successors are 001 and 222. States 1 and 2 report yes. See the [exact alert proof](https://branch-mathematics-bm.github.io/research/dynamic-closure/#exact-streaming-alert) for derivation.

## Three bits are necessary and sufficient to ship a window

A vector gives the successor for every possible entering state, not just the actual current state. Append an event by applying the corresponding successor vector to each of the current vector's entries. The reachable joint vector pairs are precisely:

| Representative | Upper vector | Lower vector |
| --- | --- | --- |
| empty | 0123 | 012 |
| D | 0112 | 001 |
| W | 2333 | 222 |
| DD | 0111 | 000 |
| WD | 1222 | 111 |
| WW | 3333 | 222 |
| WDD | 1111 | 000 |
| WWD | 2222 | 111 |

Verification: each row is reached by its representative; applying either successor letter to any row stays in the table. Ordered batch combination is ordinary function composition and remains in the table. This is the standard transition-monoid construction: the task-specific finding is the exact table and its measured use, not the construction itself.

No two upper states are future-equivalent: the yes/no signatures for continuations empty, D, W, WD are 0010, 0011, 1011, 1111, respectively, in state order. Therefore any two distinct upper vectors can be told apart by selecting an entering state where their entries differ, then a continuation exposing the difference. A reusable summary may not identify those windows. Eight distinct vectors for arbitrary windows give three fixed-width bits, and the same encoding supports the lower threshold at no extra payload cost.

For any fixed length n>=3, exactly six pairs occur (all but the empty and D rows), so three fixed-width bits are still exact. To see this without enumeration, if no event is W the upper vector is 0111. If the window ends in W or WD, distinguish whether there is an earlier W: the vectors are 2333 or 3333 for W and 1222 or 2222 for WD, in corresponding order. Any other window containing W ends with at least two D events after its most recent W, so the vector is 1111. All six can be realized at length three and preserved by prepending D. This is also a conventional hand-written implementation: last two event bits plus the OR of earlier bits contains exactly the required information. For the lower-only receiver, the last two bits suffice for lengths at least two: the three possible constant outputs of the transfer need only two fixed-width bits.

Two bits describe the current upper state under a known initialization. They do not describe the reusable effect of a window whose entering state is unknown. The third bit in this example is the exact additional fixed-width cost of that interface, not an estimate.

## Benchmark boundary

Compare the same SQLite layout (one BLOB per ordered frame, device-major packing) using four input representations: raw bit-packed, zlib-6 compressed raw, three-bit transfer codes, and zlib-6 compressed transfer codes. Raw decoding uses the direct last-two-plus-any-earlier rule rather than slower event-by-event replay. All decoded vectors are compared exactly, frame by frame, for every device (hence all entering states). This checks both thresholds; the injective joint table and deterministic composition make this stronger than checking one final yes/no output. The code separately checks 32,760 words against direct event-by-event state updates and checks the updates against exact rational arithmetic on representative initial points.

The raw formats preserve the source history. The transfer formats deliberately do not. An audit store, arbitrary new thresholds, changed laws, correction of an interior raw sample, and alerts between window boundaries require separate handling. The useful comparison is when the receiver owes exactly these two boundary alerts. Model accuracy, production timing, data-collection power savings and novelty are not established here.

## Measured results

Python 3.12.16, SQLite 3.53.1, zlib runtime 1.3.2; fixed seed; 512 devices in each of 256 ordered frames with 128 events per device-window: 16,777,216 events per workload. Five fresh database runs per variant. Single-process, local filesystem; query+decode timings are warm-cache medians immediately after the committed write. File sizes count the SQLite file after commit. All schemes use the same framing, and exclude external metadata and network costs.

| Workload | Format | Payload bytes | SQLite bytes | Encode+write ms | Query+decode ms |
| --- | --- | ---: | ---: | ---: | ---: |
| balanced | SQLite bit-packed | 2097152 | 2236416 | 12.15 | 37.41 |
| balanced | SQLite zlib-6 | 2099968 | 2236416 | 43.01 | 37.84 |
| balanced | SQLite BM 3-bit | 49152 | 61440 | 49.42 | 3.79 |
| balanced | SQLite BM 3-bit + zlib-6 | 43470 | 57344 | 52.96 | 4.36 |
| sparse_1_in_128 | SQLite bit-packed | 2097152 | 2236416 | 1.88 | 33.29 |
| sparse_1_in_128 | SQLite zlib-6 | 238777 | 270336 | 58.15 | 38.62 |
| sparse_1_in_128 | SQLite BM 3-bit | 49152 | 61440 | 46.65 | 3.74 |
| sparse_1_in_128 | SQLite BM 3-bit + zlib-6 | 41737 | 57344 | 58.14 | 5.09 |
| all_dry | SQLite bit-packed | 2097152 | 2236416 | 1.69 | 25.04 |
| all_dry | SQLite zlib-6 | 7936 | 20480 | 5.74 | 30.11 |
| all_dry | SQLite BM 3-bit | 49152 | 61440 | 34.78 | 3.64 |
| all_dry | SQLite BM 3-bit + zlib-6 | 3584 | 16384 | 34.95 | 3.82 |

The packed BM representation takes exactly 3/128 of the raw one-bit payload, and the balanced database was about 36 times smaller than both raw formats in this run. Plain BM was worse on storage than zlib-compressed raw all-dry data. Combining the task-specific summary with zlib won on size for these three test workloads, but give up the raw history and take more encode+write time than raw bit-packing. These results do not show that BM improves SQLite itself. A hand-coded suffix-and-OR design can implement the same summary; the next useful comparison is automatic synthesis versus hand design across changed decision and window contracts.

Run `python benchmark_bm_sqlite.py` beside the supplied result JSON; results on another host can differ in time and filesystem behavior. References: [SQLite database file format](https://www.sqlite.org/fileformat2.html) and the [zlib manual](https://www.zlib.net/manual.html).
