# Does the BM hybrid beat a plain verified checkpoint?

Follow-up control experiment · 10 December 2026. Same local toy payment model, not a production chain. The previous 21× figure compared verified resume with replaying from genesis. This comparison tests whether the extra BM summary itself explains that gain.

## Matched control
The plain baseline independently replays and validates the same archived 1,140-block prefix against the supplied cutoff hash, then caches only the resulting ordered balance and opening-height rows. The hybrid does the same audit plus independently computes and cross-checks the transfer Root. Both resume using the same recent-tail replay routine, same row-to-state reconstruction, same 60 blocks, same trusted tip and same 72,010-payment dataset. No disk, authentication or networking costs. Timings are medians of 9 runs, alternating order. Both end in the same exact account state.

```text
payments=72010 cutoff=1140 recent=60 checkpoint_runs=9 scenario_runs=24 scenario_rejects=8
equivalent_standard_root_rows=73
bm_independent_audit_median_ms=122.654046
bm_restart_resume_median_ms=5.563018
plain_independent_audit_median_ms=107.679982
plain_restart_resume_median_ms=5.610819
standard_prefix_index_build_unauthenticated_median_ms=15.612069
scenario_archive_replay_median_ms=57.550010
scenario_bm_root_median_ms=0.047010
scenario_standard_prefix_index_median_ms=0.034511
```

The plain snapshot resumed in 5.611 ms and the BM hybrid in 5.563 ms; treat that difference as a tie, not a performance claim. The plain audit did less work and was faster here (107.680 ms vs. 122.654 ms). For routine resume from this fixed state, both win because they skip trusted history, not because BM made recent replay faster.

## Extra receiver: changing the opening balances
A snapshot is the answer for one opening seed. A Root can re-evaluate the same archive with a different opening seed: it records each account's net change, minimum prefix requirement and first positive credit height. We test 24 offline hypothetical seeds; 8 fail. This is not authorization to change canonical history, and all methods match final rows or rejection in all cases. A conventional per-account cumulative-sum index, calculated independently with Python's accumulate, produced exactly the same 73 rows and uses the same evaluator once built. Hence the benefit over raw replay is a consequence of retaining the right mathematical summary for this task, not evidence that BM beats the equivalent conventional method. The index build timing excludes any archive integrity check and is not comparable to the authenticated archive audits.

The scenario timings mix accepted and rejected cases (replay may stop early), exclude archive hash checks on all paths, and are only host examples. If only routine resume matters, choose the plain verified checkpoint. Add the extra summary only for a receiver that needs what-if or segment composition queries. No suggestion that this improves chain consensus or cryptography.

Run `python compare_plain_checkpoint.py` alongside the supplied prototype's `hybrid.py`. Both implementations use the same fixed-payment assumptions from the parent report.
