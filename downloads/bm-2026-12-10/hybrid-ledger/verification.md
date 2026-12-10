# Local hybrid ledger: recent replay plus an independently audited historical checkpoint

Branch Mathematics, 10 December 2026. Offline educational prototype. It does not interact with real funds or accounts. It is not a blockchain node or a security audit of a production system.

## Design and trust boundary

- One hash-linked canonical log. Old signed-chain history is not implemented; this model has only ordered fixed positive transfers in an integrity-checked archive. The original blocks stay available.
- The caller supplies the checkpoint block hash and current tip hash through a trusted channel. Chain name and genesis are pinned by local configuration. This prototype does not choose a canonical chain or establish those anchors independently. It checks continuity, height, chain-domain hash, exact block fields and affordability.
- The producer can build a checkpoint from the archived prefix. A consumer does not trust those cached balances, opening heights, or Root. It replays the archive itself, computes the Root separately, cross-checks it against direct replay, and caches only its verified copy. Current blocks are replayed normally, and the final hash must match the expected tip. A different checkpoint anchor must be audited before use. Nothing serialized is treated as a verified receipt after process restart.
- A successful first positive credit creates a new Account Seed: balance and opening block height in this model. A zero balance does not erase this record. No wallet recovery phrase or private key is involved. Incoming payments do not prove identity or grant authorization in this toy.
- Rejection never commits partial effects. Replay is staged on a private working copy. This scope assumes trusted local code, in-memory Python values, hash security and intact operator-provided anchors. There is no untrusted network/API/parser surface exposed by the prototype.

## Mathematical handoff

For each account, an archived block Tree compiles three values: net balance change d, minimum opening balance m, and first positive-credit height e (or absent). The pair (d,m) is the earlier payment-window invariant. If the account existed, keep its opening height. If absent, the opening balance is zero and it is created at e only when a positive credit exists and the prefix conditions accept the batch. Because debit amounts are strictly positive, an absent account cannot validly debit before it is credited. This extra coordinate is needed to preserve the difference between never funded and previously funded with a zero balance. Two windows compose by adding the changes, taking max(m_A, m_B-d_A), and retaining the earlier present first-credit height (heights refer to positions on the same canonical chain). It does not preserve the entire account history.

## Run and verified result

Run `python verify_and_benchmark.py` (standard-library Python only). It executes 19 defensive regression tests, including a 180-case randomized reference comparison from varying archive cutoffs. It then times seven repeated operations on a fixed 72,010-payment dataset, with 1,140 archived blocks and 60 recent blocks. The initial compile and independent consumer audit are each timed separately. The trusted snapshot path starts **after** that audit; no cryptographic proof generation, network, signature checking, or disk retrieval is included.

```text
180 randomized archive/cutoff cross-checks
payments=72010; archived_blocks=1140; live_blocks=60
compile_median_ms=134.887
independent_audit_median_ms=132.314
full_replay_median_ms=119.706
verified_resume_median_ms=5.633
```

This buys efficiency on reuse, not a stronger consensus protocol. The host results are scenario-specific. Production work would need authenticated spends, consensus-backed cutoff and tip selection/reorganizations, chain data availability, robust decoding and bounded resources, durable cache attestations or complete restart audits, and independent review.
