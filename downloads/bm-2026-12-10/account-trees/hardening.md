# Defensive review of the closed Account Tree prototype

10 December 2026. Reviewing and hardening a local educational reference implementation, not testing or deploying a live chain.

## Findings and fixes

1. **Concurrent writes were not explicitly serialized.** Static review found the first prototype did not make authorization checks, nonce or duplicate checks, and commits one atomic operation. With multiple callers, that can make balances or the hash-linked journal inconsistent. It applied to both the payment ledger and the evidence-only Report Tree. This revision serializes writes within each Tree and ensures coherent snapshots using process-local reentrant locks. It does not synchronize multiple nodes or processes.
2. **Journal decoding now enforces one typed canonical encoding.** The reader bounds byte and record size, rejects noninteger numeric tokens or oversized integer tokens, validates exact field types and keys, and compares the input to a regenerated canonical typed encoding. Replaying the journal still requires an expected head from outside the journal. Exports can return the journal bytes and the head from the same snapshot; the head is not self-authenticating.
3. **No claim of production security.** The account write rule and report-only graft are unchanged. Wallet key custody, what qualifies a trusted source pin or head, process and storage integrity, rate limiting and distributed consensus are outside this local model. Public journals are not confidential. A wallet key compromise is not prevented by BM's interface rules.

## Verification

The hardened bundle passed 28 defensive and behavior tests after clean extraction. The added normal-concurrency tests use 48 independent valid wallet payments into one account and 16 distinct valid report grafts, then check conservation, contiguous block positions and exact pinned journal replay. Another test checks the canonical reader's contract. Earlier tests for wrong signer or Tree, unauthorized grafts, stale requests, and journal verification still pass. This is evidence for these scoped behaviors, not proof that the system is unhackable.

Run `python -m unittest -v` and `python demo.py` with the included dependencies.
