# Exact joint region for four- and five-slot alerts
2026-12-21 04:00 UTC.

## Why
An execution engine may report separate sharp alert limits from the same incomplete observations. This experiment tests whether the separately feasible extremes can describe one underlying law. It uses the same seven-slot synthetic adjacent-pair contract as run 179, not a newly chosen favorable input.

## Result and proof
Let x and y be probabilities of at least four and five consecutive low slots, respectively, in an arbitrary binary-word law matching the six adjacent-pair tables. The exact joint region is 0 ≤ y ≤ x, y ≤ 1/6, x+y ≤ 1/2. Thus the separate maxima x=1/2 and y=1/6 cannot occur together. At the five-slot maximum, the four-slot probability is at most 1/3, and can reach it.

Each table column is indexed by 4i+2b_i+b_(i+1) with zero-based pair position i and 1 indicating low. Any word using a pair with zero tabulated mass is excluded. On all 24 legal words, the five-slot indicator is bounded by the indicator of feature 11; the sum of the four- and five-slot indicators is bounded by the sum of features 11 and 15. The replay checks both inequalities directly, using integers. Feature 11 has mass 1/6, feature 15 mass 2/6. Nesting yields y ≤ x.

The four vertices in sixths are (0,0), (3,0), (2,1), and (1,1). All four are attained by explicit six-word multisets checked against every table entry; the raw output gives word codes with first slot least significant. Any convex combination reproduces the same tables and linearly mixes both probabilities, so the inequalities characterize unrestricted laws, not merely grid laws.

## Implementation and scope
A conventional linear program suggested the two indicator certificates. The independent exact verifier contains no solver dependency. It also enumerates and tallies all 58 six-unit laws, checking the coarse-grid comparison and publishing one witness per resulting pair. This is a finite synthetic probability example, not a field observation, timing comparison, or change to V1.
