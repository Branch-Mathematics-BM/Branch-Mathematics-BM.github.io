# Exact receiver totals when a cumulative meter rolls over
Run 2026-12-18 07:00 UTC. Replay revision wrapping-meter-receipts-1.0. Synthetic integers and explicit examples; deterministic seed 0xa91e740c.

Why: a small visible increase after a gap can hide complete turns of a meter. Test whether rate bounds and overlapping receipts can resolve whole turns, without pretending attainable totals fill the interval between extrema.

Contract: true meter counts x_i are integers, with finite increment bounds and additional exact or bounded window receipts on x_j-x_i. The display at some times reports residue r_i modulo one known positive integer M. Missing display readings impose no residue constraint. A trusted origin can be fixed. The result assumes genuine modular turnover; arbitrary resets, mixed moduli, or ambiguous digits are out of scope.

Proof: compute the difference-bound closure D on all true timestamp variables ignoring residues temporarily. If inconsistent reject. Project D to timestamps whose residues are observed, retaining any query endpoints; the previous projection theorem proves exact integer extendability to omitted timestamps. For fixed retained residues write x_i=r_i+M z_i. The constraint x_j-x_i<=D_ij becomes z_j-z_i<=floor((D_ij-r_j+r_i)/M). Compute closure Q of these integer bounds. Negative cycles mean no lift; otherwise every separation from -Q_ba to Q_ab is attainable for the quotient variables, by the ordinary difference-constraint extension proof. Thus the exact total is the arithmetic progression r_b-r_a+M[-Q_ba,Q_ab] in integer step M. If a needed endpoint has no observed residue, enumerate all M values for that endpoint (at most M² combinations for a two-endpoint query), close each case, and take the union of nonempty progressions. There is no need to enumerate residues of discarded interior timestamps. The replay expands progressions only to compare with the small exhaustive baseline. This method is polynomial in the count of timestamps for fixed queried residues; enumeration of unobserved endpoint residues is not polynomial in the bit length of M.

Witness: modulo five, display readings 0,1,2 and each of the two increments in [0,7]. Possible totals are exactly 2,7,12. A true overlapping receipt [6,8] forces seven, even though the greedy smallest visible increment gives two. Receipt [3,6] is itself feasible under the rate caps but incompatible with the displays. Reporting just min and max loses meaningful holes.

Verification: direct enumeration of all capped true histories matched 14,543 query sets in 1,700 seeded fixtures, including 6,813 query pairs with an unobserved endpoint. There were 606 fixtures feasible without residues but inconsistent with the displays. Classical difference-bound comparator: Dechter, Meiri and Pearl, https://doi.org/10.1016/0004-3702(91)90006-6 ; plus direct enumeration. No performance, field-meter reliability, or novelty claim.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
