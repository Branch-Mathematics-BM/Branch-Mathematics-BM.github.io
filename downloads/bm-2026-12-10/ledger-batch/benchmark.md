# Ordered payment-batch handoffs: an exact ledger benchmark

Branch Mathematics software case study · 10 December 2026. This is a synthetic local in-memory benchmark of a fixed-payment ledger, not a benchmark of Ethereum, Bitcoin, a consensus client, or a rollup verifier.

## Receiver contract

Each payment moves a fixed nonnegative integer amount between distinct accounts. There are no fees, nonces, external events, upper balance bounds, overflows, signatures, other validity rules, or user-programmable state. Starting balances can be any nonnegative vector. Payments execute in order. The receiver asks whether every payment is valid without an overdraft, and, if yes, what the final balances are. The batch is all-or-nothing. The reference replay uses a private working copy and publishes nothing on rejection; intermediate balances, receipts and the failing position are not outputs of the receiver contract.

## Proof

For each account, let S(j) be the sum of all balance changes through payment index j, with S(0)=0. The window's Leaf is the pair (d,m), where d is the final sum and m is minus the minimum prefix sum (including zero). Starting balance B makes that account's sequence feasible exactly when B>=m, and its final balance is B+d. Because each payment has distinct endpoints, a positive credit cannot create a new overdraft on that account, and simultaneous entries do not hide a debit and credit on the same account. When all accounts pass the inequalities, every payment is feasible in sequence.

For windows A then B, the Root uses the pointwise composition:
  d=(d_A+d_B), m=max(m_A, m_B-d_A).
The prefixes either fall in A or follow all of A and part of B. This proves both the formula and associativity by representing concatenation. A key missing from one side contributes (0,0), and identity rows can be omitted. After a trusted Root is validated, the Seed (entering balances) can advance using one check and one delta per retained account without replaying the events. The order of Roots is not interchangeable.

The pair vector is the exact behavioral equivalence invariant for this receiver: different minima are distinguishable by choosing one account's start at the smaller minimum and the other accounts high enough; if the minima agree and a delta differs, any feasible start distinguishes the final balances. This is minimal up to a bijective representation, not a claim that the fixed-width record format is optimal in bits. The argument depends on arbitrary nonnegative entering balance vectors. A restricted total-supply contract or output that includes the first rejected payment requires a separately specified equivalence.

## Benchmark

C++20, GCC 14.2, optimized host process; 31 measured warm samples per workflow after five warmups. The timed replay and summary paths start with identical prepared balances; allocator and seed setup are outside the apply/replay timing, but the dense scratch allocation and canonical sorting are inside the build timing. Both use in-memory numeric account IDs and balances. Exact comparison to a freshly rebuilt summary is timed separately from building it. That comparison is not cryptographic verification.

Logical packed byte counts use 16 bytes per raw payment (4-byte sender, 4-byte recipient, 8-byte amount) and 20 per retained summary row (4-byte account, 8-byte signed delta, 8-byte requirement). These bytes are fixed-format estimates, not measured resident memory, disk files or real chain transaction sizes. One compressed representation is smaller in this format iff fewer than 0.8 retained rows per payment. Raw history and summaries are not interchangeable for other receiver tasks.

```text
random_batches=10000 exact_seed_checks=80000 rejected_cases=57410 exact_split_checks=326384
hot tx=250000 accounts=64 touched=64 raw_payload_bytes=4000000 summary_payload_bytes=1280 replay_ms=0.203081 build_ms=0.542293 trusted_check_apply_ms=0.000130 compare_to_rebuilt_ms=0.000120
mixed tx=250000 accounts=16384 touched=16384 raw_payload_bytes=4000000 summary_payload_bytes=327680 replay_ms=0.284892 build_ms=2.304993 trusted_check_apply_ms=0.015012 compare_to_rebuilt_ms=0.016064
all_distinct tx=250000 accounts=500000 touched=500000 raw_payload_bytes=4000000 summary_payload_bytes=10000000 replay_ms=0.281917 build_ms=15.041033 trusted_check_apply_ms=1.107240 compare_to_rebuilt_ms=0.835317
```

The hot case gains on repeated use after about three evaluations of the same already-authorized batch; the mixed case after about nine. These crossover estimates use measured medians and exclude authentication, data access, serialization, snapshot I/O, and on-chain proof costs. One replay is faster than rebuilding the summary. The all-distinct case loses on both size and time. Measurement is scoped to this host and these synthetic workloads, not a general throughput claim.

Run `sh run.sh` using a C++20 compiler or pass a smaller transaction count for a quick replay. Ten thousand generated batches exercise exact equivalence against direct independent sequential replay, including 57,410 rejects and all 326,384 split points of those batches.

In a real chain, a summary is not a signature, an authorization check, a commitment to data, or proof that the stated summary was derived correctly. For comparison, [Ethereum block execution](https://ethereum.org/en/developers/docs/blocks/) has ordered replay and state-root checks, and [Ethereum’s rollup documentation](https://ethereum.org/en/developers/docs/scaling/zk-rollups/) distinguishes validity proofs and data availability. Neither is implemented or measured here. Next test an authenticated workflow and a stronger native alternative before asserting a system gain.
