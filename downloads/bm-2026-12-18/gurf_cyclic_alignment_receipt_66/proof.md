# Exact receipt for whether cyclic alignment matters
Run 2026-12-18 18:30 UTC. Revision 66.1. Synthetic integer logs.

## Why
Two synchronized sensors retain their own ordered readings but lose the shared starting offset. The receiver wants a joint coincidence count, not a guessed pairing. Test when the exact dot product survives any one global cyclic shift using only short receipts from each sensor.

## Criterion and proof
Let C(d)=sum_i a_i b_{i+d mod N} for two integer sequences of common length N=p^k, with p prime. For each j=1,...,k and sequence a, fold its entries by index modulo m=p^j, forming sums F_m(r). Set bit j if there are residues r below m/p for which the p values F_m(r+t m/p), t=0,...,p−1, are not all equal. Send the k-bit mask and exact total. Use the same test for b. Then the coincidence count is identified under an arbitrary global offset if and only if the two masks have no common bit, in which case it equals (sum a)(sum b)/N.

For the proof, the discrete Fourier transform diagonalizes cyclic cross-correlation: at each frequency its coefficient is a product of one stream coefficient and the complex conjugate of the other (orientation depends on the transform sign but the zero condition does not). This follows by substituting j=i+d and factoring the double sum. The correlation is constant exactly when every nonzero frequency product vanishes. Each frequency has order p^j, so evaluation of the sequence polynomial at that root uses only the folded sums F_m. For integer coefficients the polynomial vanishes at one primitive root of order m iff it is divisible over Q by the irreducible cyclotomic polynomial Φ_m=1+z^(m/p)+...+z^((p−1)m/p), hence vanishes at all roots of that order. The folded polynomial has degree below m. A multiple of Φ_m of that degree is exactly Φ_m times a polynomial of degree below m/p, whose coefficients repeat across the p blocks. This proves the mask criterion. Averaging over all offsets gives the constant value. This is a scoped use of standard Fourier factorization and prime-power cyclotomic algebra; for broader context see [Lam and Leung](https://arxiv.org/abs/math/9511209).

The top bit is absent exactly when the original sequence repeats with period N/p, because that level does not fold distinct indices. Thus if both sequences have full minimal cyclic period N, exact coincidence is not invariant. Composite prime powers may still admit pairs of two nonconstant streams with disjoint bands. For N=4 the logs 1100 and 1010 give counts (1,1,1,1); replacing the first with 1010 keeps both totals but gives (2,0,2,0). The totals cannot certify alignment irrelevance by themselves.

## Implementation and verification
Compute folded sums using integers, then check the mask intersections against direct cross-correlation across all cyclic shifts. Verified 333,824 pairs and 2,998,720 shifts, including every binary pair at lengths 3,4,5,8,9 and seeded signed cases at lengths 16,25,27. Independent top-period checks: 10,424. The receipt returns unknown on overlapping active bands, not a guessed count or a claim about all possible integer values, and it applies only to an unknown *single global cyclic shift*, not arbitrary missingness, drifting clocks or unlinked individual rows. No measurement, latency, or frozen V1 claim.

[Replay program](replay.js) · [Recorded output](result.json)
