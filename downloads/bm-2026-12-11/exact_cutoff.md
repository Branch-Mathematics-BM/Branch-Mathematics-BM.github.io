# The exact last safe slot with unequal round lengths

Consider the two-mode equal-service scheduler. Start in mode A. Each visit must complete a round before switching. A switch costs u idle slots from A to B and v idle slots from B to A, where u and v are nonnegative integers and u+v>0. A round in A is an alternating word XYX…X of length a; a round in B is YXY…Y of length b. Equivalently, the round balance moves by one in its direction and all its prefixes stay between its starting and ending balances. The lengths a and b may differ. This is an equal-service prefix contract, without an additional job deadline.

The doubled service lag at a slot is J+|X−Y|, where J counts all idle slots so far. Given integer doubled budget d≥0, let T(d) be the last slot any schedule can reach while remaining within that budget at every prefix.

## Formula

For s completed switches put J_s = floor(s/2)(u+v)+(s mod 2)u and R_s=d−J_s. Zero switches give a*d. For positive s, admit it exactly when R_1≥1, R_s≥0, and, if s≥2, R_(s−1)+R_s≥1. Then the maximum for s is

    F_s = J_s + (a+b) Σ(i=1…s) R_i + L_(s+1) R_s,

where L_i=a for odd i and b for even i. The answer is the largest of a*d and the admitted F_s. This formula can be evaluated with a constant number of arithmetic operations and comparisons, independent of d: the feasible counts of each parity form an interval, and F_s is a concave quadratic in k=floor(s/2) at fixed parity. Test the neighboring integers of its vertex clipped to the interval. To compute the sum without a loop, set c=u+v. For s=2k the sum of the J_i is c*k²+u*k. For s=2k+1 it is c*k*(k+1)+u*(k+1). Subtract that sum from s*d. This is an arithmetic-operation count, not constant bit complexity for arbitrarily large integers.

## Proof and construction

After switch i, balance is at most R_i in magnitude. Consecutive switch balances must be at least one unit apart, and the first visit must move at least one unit from zero. These facts give the admission test because the radii are nonincreasing. For every admitted s, attain the signed extreme (+R_1,−R_2,+R_3,…) at successive switches and then run to the opposite extreme of magnitude R_s. Each moving visit before a switch includes at least one complete round. The full round stays within its adjacent portal balances, and the balance chosen for a switch stays lawful during the entire idle interval because the switch ends within budget.

For an upper bound first consider a schedule ending at a complete round boundary after s switches. Duration spent in rounds is the sum of signed balance increments weighted by the length of the round. At every interior switch balance, the coefficients from the preceding and following visits add with the same sign, with magnitude a+b; the terminal balance has coefficient of magnitude L_(s+1). Every endpoint independently maximizes its term at exactly the alternating extremes used above. Adding the idle costs gives F_s.

A partial terminal round can be completed within budget: the first step of a round is one unit in the direction of its visit, and the rest stays between the same adjacent balances. If the prefix instead ends during an incomplete switch, let z be the balance at its start and R_s the remaining capacity before the terminal visit. The partial idle gain is at most R_s−|z|, which is at most R_s−sign*z, where sign is the current visit's direction. Staying in the terminal mode and completing rounds to its directional extreme gains L_(s+1)(R_s−sign*z) slots instead. Thus neither partial case improves the maximum. When there are no completed switches, the same arguments give a*d.

## Worked boundary and scope

With a=b=3 and u=v=1, the formula reduces to 3d²−2d+2 for d≥1, and zero at d=0. For example, d=10 allows 282 slots, not 283. The exact asymmetric formula is not determined by the net unit change alone: for A=XXY and B=YYX, d=1 permits just the first slot; the formula for the alternating words of the same lengths gives three slots. The hidden mid-round excursion changes what the receiving schedule can preserve.

This is a refinement of the two-mode prefix-lag and unequal-round results, not a result about all scheduling or a change to frozen V1. See also the classical [multi-dimensional mean-payoff setting](https://lsv.ens-paris-saclay.fr/~doyen/papers/The_Multiple_Dimensions_of_Mean-Payoff_Games.pdf) for limiting rewards; the contract here controls each prefix.
