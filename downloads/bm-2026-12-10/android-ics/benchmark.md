# Applying Branch Mathematics to Android 4.0.4 Ice Cream Sandwich

10 December 2026 · Scoped experiment with the published AOSP source for tag `android-4.0.4_r2.1`. This is a host-side component build, not a rebuilt Android image or a phone benchmark. AOSP was not modified.

## The real receiver and the distinction it needs

Ice Cream Sandwich's [AbsListView source](https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-4.0.4_r2.1/core/java/android/widget/AbsListView.java) keeps choice state in `mCheckStates`, a [SparseBooleanArray](https://android.googlesource.com/platform/frameworks/base/+/refs/tags/android-4.0.4_r2.1/core/java/android/util/SparseBooleanArray.java). Its `isItemChecked` path reads with a false default, but `getCheckedItemPositions` exposes the richer map when choice mode is enabled. The framework also clones and restores this map for view state. We compile the unmodified historical Java container and its unmodified `ArrayUtils` dependency. We do not compile `AbsListView` or substitute a new container inside Android.

For a bounded position universe 0 through N−1, the yes/no-only receiver can identify missing with explicitly false. The exact Seed is the set of true keys. A call with default true, or ordinary enumeration, can tell false apart from missing, so the richer receiver needs three choices per key: absent, false, true. All 3^N maps are realizable, and any different pair can be distinguished by looking at a differing key with one of the two defaults. Thus the richer state requires at least ceil(N log2 3) bits before implementation costs. Two bitsets (key present and key true) use 2N bits rounded up to machine words and implement the scoped read/write operations. This is an application of bitsets and basic state counting, not a claim to invent them.

### Tree, Leaf, Root, Seed in the code

- **Seed:** The map's state entering a block of edits. The richer Seed preserves whether each position was missing, explicitly false or true.
- **Tree:** An ordered window of put-true, put-false, delete and clear operations.
- **Leaf:** For each key, derive the last surviving edit, if any. If any clear occurred, retain the global clear flag and discard all edits before the last clear.
- **Root:** Export the clear flag and those last edits. Apply a global clear if specified and then apply the per-key edits. It is a reusable transformation from any entering Seed, provided the receiver wants only the state after the block, not intermediate callbacks, counters, or undo history.

Proof of composition: if the later Root has a clear, it overrides the earlier Root entirely. Otherwise retain the earlier clear flag and keep the later edit whenever both Roots touch a key. Edits to distinct keys commute under this scoped endpoint contract. Inducting on the input edits establishes that the summarized block equals sequential execution. An untouched key, delete, put-false and put-true are four different local transformations for a receiver with arbitrary entering state. This is an interface result, not a change to production Android.

## Reproducible comparison

In a host Java 21 process, run one million operations on an identical pre-generated trace per case: 80% lookups in expectation (alternating default), 20% puts/deletes. Fill both maps first. For the sparse case the 256 touched keys are spaced across the 65,536-key domain. Compare final sorted mappings, final size, and matching read fingerprints during benchmark runs. Separately check 124,800 lookups under both defaults, plus ordered fingerprints and sizes, against actual AOSP after applying pairs of Block Roots from multiple initial maps. Five warm-up and seven measured runs per candidate alternate order. File `ChoiceBenchmark.java` implements the experiment; `fetch_upstream.sh` fetches pinned sources and checks their recorded SHA-256 hashes, then `run.sh` builds and runs on the host. Use an installed JDK with the compiler module.

```text
host=21.0.13.1+2-1-deb13u1-Debian exact_lookup_checks=124800
dense domain=65536 touched_keys=65536 live=44706 ops=1000000 backing_bytes_aosp=655345 backing_bytes_bm=16384 median_ms_aosp=227.840 median_ms_bm=9.030
sparse_in_large_domain domain=65536 touched_keys=256 live=157 ops=1000000 backing_bytes_aosp=2545 backing_bytes_bm=16384 median_ms_aosp=47.776 median_ms_bm=9.790
```

Backing bytes count only primitive array slots (4 bytes per Java int, 1 byte for booleans in the host layout, 8 per long), excluding array/object overhead and the shared inputs. The released AOSP constructor rounds capacity, so this measures its actual capacity on these cases, not the cost of an ideally sized sparse array. The compressed representation is not a general replacement for signed integer keys, the entire public container API, Android state parceling, widget callbacks, or view identity/aliasing. The timing is an isolated desktop/server JVM microbenchmark, not Ice Cream Sandwich device performance.

**What to try next:** A representation that chooses by touched-key density. The two-mask backing store costs approximately N/4 bytes; the AOSP arrays cost 5 times their allocated key capacity. The backing-array crossover lies at capacity near N/20, ignoring rounding and headers. Time, migration costs and which receiver operations need preserving should also enter the choice. A full app or platform change needs on-device tests first.
