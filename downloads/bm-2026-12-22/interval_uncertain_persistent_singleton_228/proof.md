# Robust persistent simulation when category masses are interval-valued

## Why this was run
Run 227 sorted exact probabilities to choose which categories receive separate shared simulation symbols. If the law is not yet known, a fixed grouping may be needed before the true probabilities are available. This run finds the exact worst-case loss for each fixed singleton-and-tail grouping without enumerating all compatible laws.

## Contract
Masses satisfy l_i≤pi_i≤h_i, sum pi_i=1, with a nonempty feasible box. The chosen L−1 singleton identities I are fixed; all remaining identities R form one group. Once the law is supplied, symbol weights and conditional stage probabilities can adjust to that law as in run 226, preserving its stage marginals exactly. The target repeats one draw over T≥2 stages. This is a robust evaluation of the fixed grouping, not a claim that allowing arbitrary fixed partitions or unobserved decoder parameters cannot improve it.

## Exact worst-case rule
For masses a on the tail and S=sum a, the loss is G(a)=S−sum_i a_i^T/S^(T−1), with G(0)=0. This function is nondecreasing in every coordinate. At S>0 its partial derivative is 1−T r_i^(T−1)+(T−1)sum_j r_j^T, for r_i=a_i/S. It is at least 1−T r_i^(T−1)+(T−1)r_i^T≥0, since T r^(T−1)−(T−1)r^T increases to one on [0,1]. Continuity handles zero mass.

The largest feasible tail mass is S*=min(sum_{i in R}h_i,1−sum_{i in I}l_i). Every feasible tail with lower total can have its coordinates increased within their upper bounds to that total; the singleton masses can be adjusted down to retain sum one. Thus it suffices to maximize G at S*. At fixed positive total this amounts to minimizing the convex sum of powers. Choose each a_i=clip(c,l_i,h_i), with level c satisfying sum a_i=S*. Such a level exists by continuity and monotonicity. This clipped vector minimizes the sum of powers: its derivative at any free coordinate equals T c^(T−1); at a clipped upper coordinate the derivative is no greater and every feasible change is nonpositive; at a clipped lower coordinate the derivative is no smaller and every feasible change is nonnegative. The convex supporting inequality, summed over coordinates with fixed total, proves minimality. Fill singleton masses to complete the sum, providing an attaining law.

## When robust sorting still works
Suppose both l_i≥l_j and h_i≥h_j. Fix all the other grouping choices. Isolating i instead of j cannot increase worst-case loss. For any law in which i is isolated and j belongs to the tail, if pi_i≥pi_j, the same law makes the opposite grouping's tail coordinate at least as large. If pi_i<pi_j, both values lie in both intervals by the ordered endpoint assumptions. Swap them to obtain another feasible law with the opposite grouping and the same tail mass vector. Coordinate monotonicity proves the comparison. Consequently if both interval endpoints share a descending order, isolating the first L−1 is a minimax choice among singleton-and-tail groupings. Crossing intervals can defeat midpoint sorting: the replay gives a strict counterexample with distinct midpoint values and worst loss about 0.814 versus 0.593.

## Verification and scope
The continuous rule follows from the proof. The replay uses numerical bisection for the level, checks attaining-law feasibility, and independently enumerates compatible grid laws and every small singleton selection. A finite grid can miss the continuous worst case, so it supplies lower-bound checks rather than certifying exact numerical agreement with the continuum. Synthetic probability contracts only; no field performance, priority claim or physical result. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
