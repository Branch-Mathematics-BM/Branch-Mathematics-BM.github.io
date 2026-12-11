# Equal service with unequal rounds and directional switch costs

Two fixed nonempty words over X and Y are repeated in alternating visits. Start in A. Each visit must complete at least one copy of its word before switching; a switch occupies u idle slots from A to B and v from B to A. Let L_A,L_B be word lengths, and let the changes of X−Y per round be p>0 in A and −q<0 in B. Write w_A=L_A/p, w_B=L_B/q, W=w_A+w_B, h=(u+v)/2. Let b=X−Y, J be total idle slots, and M(t)=max(t/2−X,t/2−Y)=(J+|b|)/2 at slot t. All counts start at zero.

**If h>0**, the least possible limsup of M(t)/√t for a single infinite schedule is √(2h/W). If the schedule can be selected separately for each horizon T, its best maximum lag over all slots 0…T is √(h/(2W))√T+O(1). The factor of two persists despite unequal word lengths, unequal balance steps and directional delays. Constants implicit in O(·) depend only on the fixed words and delays. No independent hard-deadline constraint is imposed.

## Visit accounting

Let t_i and b_i be time and balance just after switch i, let J_i be accumulated idle there, and start at t_0=b_0=0. The alternating direction of each visit implies
t_s−J_s = W Σ_{i=1}^{s−1} (−1)^{i−1} b_i + w_(mode s)(−1)^{s−1} b_s.
Indeed a visit consumes w_(mode i) times its signed balance change; the weights from the two visits adjacent to an interior switch add to W. Also J_i=hi+O(1), with a uniform error bounded by |u−v|/2. At partial rounds the balance differs from a round boundary by at most max(L_A,L_B); at idle slots balance is constant.

## One schedule for all horizons

Finitely many switches yield linear lag, so suppose there are infinitely many. If eventually M(t)≤c√t, then |b_i|≤2c√t_i−hi+O(1). The visit identity, with the last coefficient at most W, gives
t_s≤2Wc Σ_{i=1}^s √t_i − Wh s(s+1)/2 + O(s+1).
By monotonicity of t_i, first t_s=O(s²). Put a=limsup t_s/s². For any ε>0, all sufficiently large t_i are at most (a+ε)i². Hence a+Wh/2≤Wc√a by dividing by s² and sending ε to zero. The arithmetic-geometric mean inequality gives c≥√(2h/W); take c down to the limsup.

For attainment, in visit i take just enough rounds to reach or pass the signed target (−1)^(i−1)hi, with at least one round. Because the previous balance has opposite sign, rounding overshoots by less than the current step (or no more than one step at exact equality). Thus b_i=(−1)^(i−1)hi+O(1) and t_i=Wh i²/2+O(i). Inside visit i, round-boundary balances lie between the endpoint balances, and the intra-round excursion is uniformly bounded. Therefore M(t)≤hi+O(1) between switches i−1 and i, and M(t_i)=hi+O(1). This proves the exact constant.

## Best schedule when the horizon is known

For doubled lag budget d, let T_max(d) be the longest prefix whose lag never exceeds d/2. Consider a prefix that completed s switches. At each switch i, |b_i|≤d−J_i, and s≤d/h+O(1). Beyond the s-th switch, elapsed full-round time is at most 2d max(w_A,w_B), since both portal balances are within [−d,d] and round-boundary balance is monotone in one visit. Add at most one partial round and one partial switch. Visit accounting bounds the completed portion by W Σ_{i=1}^s max(0,d−hi)+O(d+1); the nonnegative full sum equals d²/(2h)+O(d+1). Thus T_max(d)≤Wd²/(2h)+O(d+1).

For the matching lower bound choose a fixed cushion K larger than max(p,q)+max(L_A,L_B)+h+|u−v|/2. Aim at alternating signed switch balances of magnitude d−hi−K, rounding outward to the reachable lattice, until that magnitude is below 1. The first target is positive; following ones alternate signs so each visit is nonempty. In visit i, the previous rounded endpoint has magnitude at most d−h(i−1)−K+max(p,q) (or it is the initial zero), the next endpoint has the smaller bound with i, and excursions add at most max(L_A,L_B). Since J≤hi+|u−v|/2 even during its switch, the cushion guarantees J+|b|≤d throughout. The number of switches is d/h+O(1), and the positive signed endpoint sum gives t_s=Wd²/(2h)−O(d+1). Inverting the two bounds proves the statement for T; d can be an integer since J+|b| is integral.

If h=0, both delays vanish. Taking q/g A rounds then p/g B rounds (g=gcd(p,q)) exactly cancels balance, so one periodic schedule has bounded lag. The positive-delay factor of two is a comparison of two nonzero asymptotic constants, not a claim for zero delays.

## Scope

The equal-service contract here requires prefix counts, not only a limiting mean. Classical mean-payoff models supply broader context for limiting rewards, not the discrepancy formula above. BM’s receiver distinction is whether the next step knows the stopping horizon, or must preserve control of lag while the process continues indefinitely. This extends the exact XYX/YXY example without changing the frozen definitions.

Related context: [Chatterjee, Doyen, Henzinger and Raskin, The Multiple Dimensions of Mean-Payoff Games](https://lsv.ens-paris-saclay.fr/~doyen/papers/The_Multiple_Dimensions_of_Mean-Payoff_Games.pdf).
