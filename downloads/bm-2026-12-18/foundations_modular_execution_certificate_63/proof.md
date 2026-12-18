# Modular checks can give an exact execution-equivalence certificate
Run 2026-12-18 17:00 UTC. Revision 63.1. Deterministic synthetic fixtures.

## Why
Exact weighted execution equality can be tested with integer arithmetic or cheaper small finite fields, but a difference can disappear modulo a prime. Find a deterministic stopping rule for accepting equivalence, not just a collection of matching modular tests.

## Proof and contract
A receiver's scalar mismatch is h(w)=u A_w v, with integer row u, transition matrices A_i and column v of dimension n, and the empty word giving uv. Two paths can be combined in a block diagonal system with one output sign flipped. A common clearing denominator for the initial and final vectors and each letter's combined matrix also handles rational inputs: every word value changes only by a nonzero product depending on that word, so zero status is preserved. This is not floating-point equivalence with tolerance.

Over any field, the spans of rows uA_w through length t increase until stable under every A_i. If u is nonzero the first span has dimension one; once consecutive spans agree no later expansion is possible. Thus all rows lie in the span through length n−1. Testing dot products on a reachable-row basis is the ordinary weighted-automata linear algebra method, e.g. [Tzeng's equivalence baseline](https://epubs.siam.org/doi/10.1137/0221017).

Let G be the greater of 1 and the largest absolute row sum of any A_i. Then ||r A_i||_1≤G||r||_1, so every length at most n−1 mismatch is bounded in absolute value by B=||u||_1 ||v||_∞ G^(n−1). A nonzero modular witness is already an exact nonzero integer witness. Otherwise, if every checked distinct prime reports identically zero, their product P divides each integer mismatch. Once P>B, every short mismatch is zero, hence all words agree by the rational span argument. Before that threshold the modular results alone do not constitute this acceptance certificate. In particular P=B is insufficient: the one-letter path of n−1 shift edges with output P at its end yields its first nonzero mismatch exactly at n−1, vanishing modulo every prime factor of P. This also shows why smaller modular rank does not establish smaller rational rank or a shorter sufficient horizon.

## Replay and limitations
Compare finite-field reachability certificates against direct BigInt word values through the full n−1 horizon. For 2,607 fixtures, check 36,435 words and 6,085 prime decisions. The synthetic fixture set deliberately includes factors of 30; 1,070 inequivalent cases would be falsely accepted by looking only at mod 2. Seven explicit shift examples attain the non-strict threshold and receive a rejection at the next prime. Program uses small exact integer residues in its specified fixture range; BigInt is used for exact reference values and modulus products. A real implementation with larger coefficients needs overflow-safe input reduction. This is a classical span-plus-divisibility certificate, not a timing comparison, universal speedup, or frozen V1 change.

[Replay program](replay.js) · [Recorded output](result.json)
