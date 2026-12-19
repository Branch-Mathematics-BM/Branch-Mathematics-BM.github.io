# GURF receiver: repeat detections without individual linkage

Nominal run: 2026-12-18 23:00 UTC. Synthetic integer model; frozen V1 unchanged.

## Why test this
The preceding visit-moment models preserved matched repeats. Test the boundary if a receiver instead receives only counts from each visit: can it still certify how many individuals were detected at least twice? Common, closed cohort of known size n, each visit at most one detection per individual; arbitrary binary histories, no other constraints.

## Sharp result
For m visits with counts c_j, let S be their sum and D_j the sum of the j largest. The complete set of possible repeat counts is the contiguous integer interval [L,U], where
- L = max(0, max over 2 ≤ j ≤ m of ceil((D_j − n)/(j−1)));
- U = min(n, floor(S/2), S − max_j c_j).
Take the empty max over j≥2 out when m=1; assume n,m≥1 and 0≤c_j≤n.

For at most t repeating individuals, designate t rows allowed to repeat. The other n−t rows each accept one detection. This is feasible iff sum_j max(0,c_j−t)≤n−t: fill each visit in the designated rows to min(c_j,t), then place excess detections in distinct undesignated rows. Expand the sum of positive parts as the maximum of sums over visit subsets. The constraints with zero or one visit hold by t≤n and c_j≤n; each larger subset yields the lower formula via its largest possible sum D_j.

To force at least t repeating individuals, choose t designated rows. Necessity is sum_j min(c_j,t)≥2t. Sufficiency: for each visit, assign min(c_j,t) detections to currently least-loaded designated rows, at most one per row for that visit. Loads differ by at most one after each step (take all minimum-load rows before adding a detection to any higher-load row), so all designated rows finish with at least two detections. Remaining c_j−min(c_j,t) fit outside these rows, separately for each visit. The inequality is equivalent to requiring |A|t+sum_(j outside A)c_j≥2t for every visit subset A. Only empty and singleton subsets impose nontrivial constraints, yielding U. For t=0 the claim is trivial.

Binary matrices with fixed visit totals are connected by moves that relocate one detection within a visit. A move changes the number of repeating individuals by at most one: one row may stop repeating, one may start. A path between endpoint witnesses therefore reaches every integer in between.

## Verification, implementation and limits
The formula uses sorting and prefix sums, O(m log m) time, without enumerating histories or treating marginal totals as paired. Ordinary exact direct matrix enumeration is the verification baseline. Across 675,210 matrices (all n,m from 1 through 6 with n*m≤18), 8,115 margin vectors gave 13,199 feasible (dimension, margins, repeat-count) combinations. Formula and independent enumeration agreed on the entire set for every vector; 4,207 vectors had more than one possible answer. Four individuals and three visit counts of two admit one, two, or three repeat detections by distinct individuals. No empirical claim, statistical inference, general runtime benchmark, or novelty claim. Partial linkage, restrictions on attendance, and thresholds above two are separate receiver contracts.

## Program

Standalone [program](replay.js) and [raw output](result.json).
