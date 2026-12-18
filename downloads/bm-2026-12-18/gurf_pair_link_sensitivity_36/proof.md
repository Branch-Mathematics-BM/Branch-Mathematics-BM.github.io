# Sharp sensitivity to incorrect pairing labels
Run 2026-12-18 04:00 UTC. Replay revision pair-link-sensitivity-1.0. Synthetic binary tables, seed 0xb0ea324f. No observational data.

Why: the earlier stratified result assumed reliable row links. Find the smallest number of linkage repairs that could overturn a receiver's decision without changing any one-stream marginal.

Contract: each predeclared block contains a fixed binary A stream and a B stream already attached under a reference pairing. A repair swaps the B partners of any two eligible rows in the same block. All eligible pairs are legal; a shared budget H caps total swaps. Immutable pairs can be held out of the swap pool and their contributions added exactly. Marginals are fixed. The budget is a sensitivity parameter, not estimated from the observations.

Proof: in a block of n eligible rows with positive counts a,b, possible overlaps are integers [l,u]=[max(0,a+b-n),min(a,b)]. A swap changes overlap by at most one. If current k<u, an A-positive/B-negative row and an A-negative/B-positive row exist, and swapping their B partners adds one. If k>l the opposite swap removes one. So the exact minimum number of swaps to reach any overlap j is |j-k|. No assumptions about the true identity of specific same-sign rows are necessary for this receiver. This is an exact result for overlap, not for attaining a particular full pairing.

For a weighted score Σ w_i k_i, allocate positive gain units to maximize it: each block can contribute a constant gain |w_i| at each step in the improving direction until its overlap bound. Pick up to H available units in decreasing gain order; if tied, any prefix in that block gives the same value. Use the opposite direction for the minimum. This is a unit-cost bounded allocation and its proof is an exchange argument; weights need not be equal or positive. For the unweighted total every integer between the endpoints is attainable, since the unit changes can stop anywhere. This interval statement need not hold for weighted scores.

With fixed margins the standard exact upper-tail p-value is nonincreasing in the unweighted overlap total. The endpoint tails therefore give the sharp p-value interval under H. A robust positive decision needs the largest p-value at most the chosen cutoff. Under a correctly specified classical test and a budget that contains the true pairing, this robust rule is no more liberal than the true-pairing test; it is not a new test for unmodeled linkage failures. Synthetic witness: 20 rows, margins 10 and 10, reference overlap eight. p=2126/184756 ≈0.01151; a single swap can lower overlap to seven, giving p=16526/184756 ≈0.08945. Thus a conclusion at the 5% threshold is not robust to just one repair. With arbitrary swaps there is no stronger bound based only on those block overlaps and marginals.

Boundary: if swaps must be adjacent, A=(1,1,0) and B=(0,1,1) need two swaps to raise overlap from one to two, while unrestricted swaps need one. Position or an explicit eligibility graph matters in that contract. Do not transfer the unrestricted budget formula to that setting.

Validation: direct BFS over all binary matchings for n<=6 checked 13,776 exact distances; independent products of per-block reachability checked 13,200 weighted endpoints with a shared budget. Classical comparators are exhaustive matching search, unit-cost greedy allocation, and the ordinary exact fixed-margin tail (SAS/STAT FREQ documentation, https://support.sas.com/documentation/onlinedoc/stat/121/freq.pdf#page=131). No speed or real-data claim.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
