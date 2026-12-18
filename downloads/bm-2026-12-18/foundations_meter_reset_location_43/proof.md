# Distinguishing a meter reset from a rollover using a true total
Run 2026-12-18 07:30 UTC. Replay revision meter-reset-location-1.0. Synthetic integer histories, seed 0x35d1a4b9.

Why: a display drop can indicate either ordinary wrapping or a reset. Determine exactly when an external cumulative receipt resolves that ambiguity, and when even a precise true total cannot do so.

Contract: known modulus M, displayed residue r_i at every step, nonnegative integer increments in declared per-step intervals, and at most one instantaneous reset-to-zero just before an interval's increment. A reset changes the display baseline, not the true cumulative physical total. The receiver may have an independently known exact total and optionally overlapping receipt intervals on true totals. Unknown mid-interval resets, uncertain displays, or multiple resets aren't covered.

One-total proof: for step i, a continuation requires increment congruent to r_i-r_(i-1), whereas a reset requires increment congruent to r_i, both modulo M. Intersect each with its cap; each surviving band is an arithmetic progression of step M. For a fixed reset location (or no reset), any choices from the selected step bands are mutually compatible with the given displayed sequence, and their totals fill the sum progression (step M, summed endpoints; exact integer sums by interval addition after rescaling). Sum endpoints once for the nonempty continuation bands and count the empty bands. Each candidate reset replaces exactly one band, so test feasibility of each location in O(1) after the sums, i.e. O(n) total. An exact independent total determines the pre-reset displayed residue modulo M if a reset is known to have occurred, since the net increment is congruent to r_n-r_0+r_(i-1). It does not necessarily determine the location if this residue recurs.

Overlapping receipts proof: for hypothesized reset before interval k, the physical cumulative count x_i with x_0=0 has residue R_i=r_i-r_0 + r_(k-1) 1[i>=k] modulo M. No reset has unshifted residues. Impose those fixed residues in the existing difference-bound constraints by x_i=R_i+M z_i, rounding every upper inequality down after division; solve each candidate by the ordinary no-negative-cycle criterion. This is exact under the contract but not the linear-time special case. Report a set of possible locations including a separate no-reset hypothesis, not the first one that fits.

Witness: modulo five with readings 4→1 and cap [0,7], true total one supports reset only, two supports no reset only, and totals six and seven have the same respective classifications. With readings 0→1 the reset and continue bands coincide; even the exact total cannot distinguish whether a reset occurred. An invisible reset at display zero is a true observation limit, not a computational delay.

Verification: direct physical increment/reset enumeration agreed on 2,600 total-only cases and 2,600 overlapping-receipt cases. The total-only fixtures included 236 with uniquely located reset, 191 with multiple possible reset locations, and 180 with both reset and no-reset possibilities; categories may overlap. Classical comparison is the fixed-residue difference-bound network (Dechter, Meiri and Pearl, https://doi.org/10.1016/0004-3702(91)90006-6 ) and exhaustive state search. No field-meter or speed claim beyond stated operation counts.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
