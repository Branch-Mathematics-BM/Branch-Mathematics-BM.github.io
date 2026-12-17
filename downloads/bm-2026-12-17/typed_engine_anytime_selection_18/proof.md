# Anytime evidence for choosing among several receivers

Research run: 2026-12-17T12:00Z.

Why: the last pass made time selection safe for one named receiver; now test selection among several streams and whether pooled evidence can be attached to a particular Passport. Each stream's null is conditional failure at least 1/5 under the full available history, not merely marginal failure probability. Local evidence multiplier is 19/16 on success and 1/4 on failure. Scope is confidence-qualified, not exact proof or field-calibrated risk.

## Three typed contracts
1. Named certification across streams: preallocate α_i, with sum≤α. Certify stream i only when its own evidence crosses 1/α_i. For every stream whose own conditional null holds, Ville's bound gives probability≤α_i that it is falsely certified at any time, even if others are alternative and even if report selection is adaptive. Union bound proves familywise control without independence. Reusing each local threshold 1/α loses that family claim.
2. Global detection: a precommitted convex mixture of local evidence processes is a supermartingale under the all-null joint hypothesis. A crossing can reject all-null, but does not identify which null failed. Example equal mixture with stream A always failing and B always succeeding crosses 20 on look 22, even though A's own process never crosses. A's certificate cannot borrow B's evidence.
3. Stream routing: choose which stream to use before that step's readings, from past observations. Under the all-null contract its conditional multiplier expectation is ≤1, so the routed process remains valid for the global test. If current outcomes are already visible and the router chooses a success whenever present, two independent null streams with failure probability .2 each produce selected failure only .04; the same numeric multiplier is no longer supported. Even a legal predictable global routing process is not a named certificate for whichever stream was used last.

## Exact replay
Integer DP on failure counts with absorbing threshold; model iid and independent only for the following numerical illustration. By look 240, any of two unbudgeted local tests falsely certifies about 9.001%, versus 4.582% with α/2 per stream. Five unbudgeted 21.006% versus individually budgeted 4.674%. Choosing a current success whenever possible crossed with probability about 99.9997% under the all-null independent model, while predictable routing remained at the single-stream 4.606% in this fixture. Raw output includes exact integer numerator/denominator pairs. An independent full pair-outcome enumeration through nine looks (699,048 weighted histories across lengths and both policies) verified the selected-count law for a previous-outcome router and the current winner, and the pooled mixture witness is exactly checked. Standard supermartingale/union baseline; no new significance or operating-risk claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
