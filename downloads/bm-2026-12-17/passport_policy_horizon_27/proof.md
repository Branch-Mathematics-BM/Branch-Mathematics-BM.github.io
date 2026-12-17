# Policy-dependent Passport width and sharp legal horizon

Research run: 2026-12-17T02:00Z.

Why: rules may permit changes only in a specified order. This asks whether a schedule policy can delay distinctions beyond the unrestricted d−1 steps, and whether the encoder needs the initial policy state. Fixed two GF(2) d×d linear modes, one nonzero binary output row c at every time, deterministic partial mode policy with P named states, and known initial policy state at the receiver. Only legal schedules are queried and policy is independent of native state. Evaluation includes time zero; no law detection or invalid-schedule classification is claimed.

## Exact spaces and width
For policy state q let W_q(0)=span(c), and let W_q(h+1)=W_q(h)+sum_{q --a→ r} W_r(h) M_a. A transition first applies M_a to the column state, then uses any continuation admitted at r; its row pulls back by right multiplication. Induction therefore gives exactly the span of output rows over legal words of length ≤h. A strict global iteration increases the sum of local dimensions by at least one; if an iteration is equal at all states, all future iterations are equal. Starting sum P, maximum Pd, so H=P(d−1) suffices from every policy state. This is sharper than treating the lift as a single product space with only a single initial observable; it uses time-zero output at each policy state.

When the encoder knows q and the receiver gets q independently, rank W_q is the optimal width at q; a common fixed field length with q-specific encoders needs max_q rank W_q. If the encoder is not told q but the receiver is, the common code needs rank(sum_q W_q). For any q the code must not collapse native states with distinct basis evaluations there; a code valid at every q must then distinguish the whole sum space, and transmitting basis evaluations attains the bound. It can strictly exceed max rank: d=3, policy 0 loops on A only, policy 1 loops on B only. With c=e_0, e_0 A=e_1, e_0 B=e_2 and all other rows zero, each contextual width is 2 but the common encoder needs 3. If neither side is told q or the schedule is data-dependent, this criterion does not apply.

## Sharp horizon witness
Cycle the policy through P states, with one legal mode per state: identity on the first P−1 transitions from state 0, then shift on the return to 0, with e_i M=e_(i+1) for i<d−1 and last row zero. Initial XOR difference e_(d−1)^T can first be detected only after d−1 shifts, exactly P(d−1) steps. The result is relative to the restricted legal language: the unrestricted contract detects that same difference in d−1 shifts by permitting them consecutively.

## Replay
Enumerate all 81 two-state partial two-mode policies and all 256 ordered pairs of 2×2 binary matrices, with c=e_0. Primary method uses policy-indexed row spans. Independent oracle uses shortest reachability on (policy state, native column difference), with no imposed cutoff. Agreement across 165,888 comparisons, largest delay two. Explicitly checks sharp witness for d=2..5, P=1..5; separately verifies d=3 common-width witness. Synthetic results, standard linear observability extension; no optimized implementation or novelty claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
