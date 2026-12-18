# Minimal offset precision and conditional cancellation in cyclic sensor logs
Run 2026-12-18 19:00 UTC. Replay revision 67.1. All input generated; not actual sensor evidence.

## Why
An earlier mask determines whether no offset is needed at all. Determine the smallest modulo receipt that always suffices, and test whether checking residue groups separately works when the receiver knows one particular offset residue.

## Uniform offset precision
For common length N=p^k and cross-correlation C(d)=sum_i a_i b_(i+d), use the earlier mask to identify which primitive root orders p^j have nonzero Fourier coefficients for each integer sequence. The orders active in C are exactly the common bits, by the Fourier product law. A positive circular displacement L is a period of C iff every active Fourier order divides L, since displacing multiplies a nonzero coefficient by the corresponding root raised to L. The least L is therefore p^J where J is the largest common bit, or 1 when there is none. Knowing d modulo L is enough for every reported residue and no smaller positive divisor of N works uniformly. This is about the correlation only; it need not recover the raw alignment or the physical timestamp.

## Conditional offset receipt
For any g dividing N, a particular observed residue d=s mod g leaves d=s+gt, with M=N/g possible t. Split readings by index mod g. For an a-reading at index r+gi, its b partner lies in residue r'=(r+s) mod g and local index i+t+c_r where c_r=floor((r+s)/g) is a carry. Let A_r(z) and B_r'(z) encode those residue streams in ascending local index. The M possible answers are the coefficients of
sum_r z^(−c_r) A_r(z^(−1)) B_r'(z) modulo z^M−1.
Expanding each Laurent product and folding terms by exponent proves the formula directly. A known coset yields an exact answer iff all M coefficients are equal. Every residue contribution being constant is sufficient but not necessary, since nonconstant contributions can cancel.

Example: for N=8,g=2,s=0 choose a=11001100. For b=10011001 the even and odd contributions alternate out of phase, (2,0,2,0) and (0,2,0,2), so the total is fixed at 2. With b=11001100 both contributions are (2,0,2,0) and the total alternates 4 or 0. The second versions differ only by cyclic phase within one residue stream. Therefore the same per-residue totals and order masks give opposite verdicts. This is a scoped application of cyclic Fourier and polynomial arithmetic, with the [prime-power cyclotomic context](https://arxiv.org/abs/math/9511209), not a novel arithmetic benchmark.

## Replay
Use integer residue polynomial products for the conditional certificate and an active-order intersection for the uniform period. Compare to direct evaluation over all global shifts followed by direct least-period and coset scans. Across 68,236 pairs, verify 419,316 proper-coset cases. Of those, 32,557 were constant despite at least one nonconstant residue contribution; these frequencies describe the fixture set, not real-world prevalence. The carry is included for every nonzero residue test. No timing guarantee, field data, irregular-offset model, or frozen V1 change.

[Replay program](replay.js) · [Recorded output](result.json)
