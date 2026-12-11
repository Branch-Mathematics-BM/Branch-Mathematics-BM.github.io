# A cheaper bridge between scheduling modes

Each mode i repeats a fixed word serving X or Y, of length L_i and nonzero signed balance change p_i. Complete at least one word before switching. Directed switches have strictly positive integer idle cost k_e, and not all switches need exist. Write a_i=L_i/p_i, g(i,j)=|a_i−a_j|, and let ρ be the largest ratio of total g to total idle cost around a reachable directed cycle. Let M(t)=(J(t)+|X(t)−Y(t)|)/2, where J counts idle slots. This is a cumulative service-deficit model without an independent job deadline.

For ρ>0, the best possible limsup M(t)/√t is at least √(2/ρ). The bound is exact in the bridge example below, but can be strict. A third mode can be essential even when it favors the same job as an existing mode.

## Lower bound from a directed cycle ratio

At the instant just after switch i let t_i be elapsed time, b_i the balance, J_i the total idle, and k_i the cost of that switch. A completed visit's occupied time is its signed coefficient a times the change in balance. Telescoping these expressions at switch s bounds occupied time by the sum of g_e|b_i| over switches, plus a constant times |b_s| (the terminal term of the telescope).

Finitely many switches yield linear deficit, so consider infinitely many and assume eventually M(t)≤c√t. Set E_i=2c√t_i−J_i, so that eventually E_i≥|b_i|. All contributions from earlier switches are bounded constants. For the reachable graph there is a bounded potential Φ with g_e−ρ k_e≤Φ(dst)−Φ(src): the edge weights on the left have no positive cycle, so maximal walk weights from a common super-source give such a potential. Multiply each edge inequality by E_i and telescope the potential by summation by parts. The resulting potential contribution is bounded above by a constant times √t_s+J_s+1, since the total variation of E is at most the sum of the variations of the two increasing terms 2c√t and J. Adding idle time gives

    t_s ≤ ρ Σ(i≤s) k_i(2c√t_i−J_i) + O(√t_s+J_s+1).

Monotonicity gives t_s=O(J_s²). Put A=limsup t_s/J_s² and use √t_i≤√(A+ε)J_i eventually. Since Σ k_i J_i=(J_s²+Σ k_i²)/2 and edge costs are bounded, division by J_s² and ε→0 give A+ρ/2≤ρ c√A. This implies c≥√(2/ρ). Let c decrease to the limsup.

## Exact three-mode bridge

Let A=XYXYXYXYX, C=X and B=Y. Their signed coefficients are 9, 1 and −1. Set idle costs A→B=9, B→A=1, A→C=1, C→B=1, B→C=1, C→A=9. The cycle A→C→B→A has reward 8+2+10=20 and cost 3. The other simple cycles have ratios 2, 2, 8/5, and 20/19, so ρ=20/3. A closed walk divides into simple cycles and cannot do better.

At cycle r≥1, run 6r−4 rounds in A, one in C, and 6r in B, switching after each visit in that order. At its end b=−3r and J=3r; every slot of the cycle has |b|≤3r and J≤3r, because the alternating word in A stays within its unit endpoints. The elapsed time at cycle r is exactly 30r²−2r. Therefore the schedule attains √(3/10) for the upper-limit lag ratio. The only opposing pairs A/B and C/B each have best possible ratio 1 by the two-mode result; the same-sign pair cannot sustain balance. Thus the cheapest useful passage is through the third mode, and the optimal constant is about 45% below either opposing pair alone.

## When the unsigned graph loses information

Keep the same words, set A↔C to cost 1 in each direction, and all sign-changing switches to cost 100. Now the unsigned cycle ratio is 8 on the cheap same-sign A/C cycle. Its bound of 1/2 is valid but not sharp. Grouping visits by sign, each sign reversal costs at least 100, and the largest serving weights are 9 and 1. The [sign-run argument](https://branch-mathematics-bm.github.io/seed-closure.html#uniform-multimode) only uses a lower bound on sign-reversal costs; it gives at least √(2·100/10)=√20. A↔B attains that constant. The unsigned cycle rewards in this case would need consecutive switch balances that cannot be joined by monotone same-sign motion.

Classical antecedent for optimizing a ratio around a cycle: [E. L. Lawler, The Minimal Cost-to-Time Ratio Problem](https://digicoll.lib.berkeley.edu/record/134261). The use here is a bound on prefix lag; no changes to frozen BM definitions.
