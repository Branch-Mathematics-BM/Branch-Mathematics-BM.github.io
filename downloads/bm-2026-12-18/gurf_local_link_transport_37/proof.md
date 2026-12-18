# Local linkage repairs: exact overlap range under an adjacency budget
Run 2026-12-18 04:30 UTC. Replay revision local-link-transport-1.0. Synthetic binary streams; no observational data.

Why: the earlier free-swap result allowed any two rows in a block to exchange partners. If only neighboring timestamps can exchange, one apparent overlap change may cost many more repairs. Determine the exact sensitivity instead of applying the unrestricted formula.

Contract: ordered positions 0,...,n-1, fixed binary A, known reference binary B, m positive B labels. An adjacent B-label exchange across boundary j costs a fixed nonnegative w_j regardless of direction. For this receiver, identities among equal B labels do not matter. Given total budget H, determine the possible counts of aligned positive pairs. This is an undirected line model, not arbitrary time windows, directed or dynamic costs, or verification of record identities.

Transport proof: let s_i and t_i be the increasing positive-label positions in reference and candidate B, and let E_j be cumulative boundary cost. Every repair must carry at least the absolute prefix positive-count imbalance across each boundary, costing at least the sum of these imbalances weighted by w_j. Moving the positives in rank order attains that lower bound: scan for the first mismatched bit and slide the nearest needed bit left to fix it; this crosses only boundaries whose required imbalance is reduced by one. Equivalently, rank pairing yields Σ_i |E_(s_i)-E_(t_i)|, since each boundary is crossed in at most one direction by the ordered pairs. This is the discrete one-dimensional transport baseline (Vallender, https://doi.org/10.1137/1118101).

Receiver DP: scan positions left to right with state (i,k) for selecting i candidate positive positions and obtaining k favorable overlaps with A so far. At position j, skip it at zero cost or select it for the next positive, adding |E_(s_i)-E_j| and A_j to the count. By induction these are exhaustive, disjoint choices for the ordered candidate positions. Keep the cheapest cost per state, ultimately giving minimum cost at every overlap in O(n m²) arithmetic and O(m²) memory. This uses the exact input contract and computes all thresholds at once; no speed claim over optimized classical transport or dynamic programming.

Interval and gap: attainable overlaps under budget form an integer interval, because on a repair path to either extremizer every prefix is affordable (nonnegative costs) and one swap changes overlap by at most one. The unrestricted-swap answer can be arbitrarily optimistic: take A positive at every position except the last, B containing one positive at the first position, and all costs one. To reduce overlap from one to zero, one unrestricted swap suffices, whereas the exact local budget is n-1. The DP separates direction and count from distance without relying on an association estimate.

Verification: independent Dijkstra search on the full bitmask swap graph, for n<=6 and both unit and varied edge costs, agreed on 2,548 full-transport checks and 41,868 overlap-cost comparisons. There were 76,440 budget interval checks and an explicit distance-gap family for n=2 through 25. Finite exact tests only.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
