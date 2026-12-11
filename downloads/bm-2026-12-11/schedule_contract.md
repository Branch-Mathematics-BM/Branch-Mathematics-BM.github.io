# Two-mode schedule: exact random rates and a sharp all-horizon lag

Start in A. A complete round serves XYX, B serves YXY, switching modes consumes one idle slot, and at least one full round is required before each switch. Every three consecutive slots contain X and Y, including across a switch. Time counts idle slots.

## Exact steady rates

After each completed round, toss an independent coin: switch with probability α in A and β in B. For α, β in (0,1], the independent paired blocks have expected round counts a=1/α and b=1/β. Their expected length is D=3(a+b)+2 and reward vector is (2a+b,a+2b). By the renewal-reward strong law, the almost-sure time-average rates are (x,y)=((2a+b)/D,(a+2b)/D). Only the mode and round position are tracked; fresh coins are an external input, not a deterministic pseudorandom generator with uncounted state. The three-slot deadline holds on every path.

For r=1−x−y>0, a mixed rate is possible exactly when a=2(2x−y)/(3r)≥1 and b=2(2y−x)/(3r)≥1. Necessity holds for every path with limiting rates: up to a bounded end effect the switch counts in the two directions agree and each completed visit contains at least one round. At r=0 the whole segment between the two pure endpoints is achievable by deterministic blocks with increasing lengths and a prescribed limiting share of A rounds. For an interior share p, use A and B lengths max(1,floor(pk)) and max(1,floor((1−p)k)) at pair k; individual blocks are negligible compared with accumulated time. A finite time-homogeneous controller driven by fresh IID randomness cannot achieve an interior point on that segment almost surely: the process eventually enters a finite closed recurrent class, in which either a switch has positive limiting frequency or the mode is fixed. An initial fair lottery over the pure modes can give 50/50 in expectation while every realized path remains imbalanced.

For rational mixed rates the shortest deterministic recurrent period is the least common multiple of the reduced denominators of (2x−y)/3, (2y−x)/3, and r/2. In a period of length L these fractions multiplied by L must be integers: they count A rounds, B rounds, and switch pairs respectively. Both round counts are at least the number of switch pairs, so partition each round count into that many nonempty blocks and alternate. At exactly x=y=499/1000 the least period is 3000 (499 A rounds, 499 B rounds and three switch pairs), whereas α=β=3/499 gives the same almost-sure rates without an additional phase counter. This is exact 49.9% per job, not a tolerance around 50%.

## One schedule that must serve every horizon

Let M(t)=max(t/2−X(t),t/2−Y(t))=(j(t)+|X(t)−Y(t)|)/2, where j(t) counts idle slots. Over all infinite schedules, the smallest possible limsup of M(t)/√t is exactly 1/√3. This is twice the individually optimized finite-horizon asymptotic constant 1/√12 from the preceding result. It is a statement about the upper limit, not a pointwise lower bound at every time.

If there are finitely many switches, one mode eventually runs forever and M grows linearly. Otherwise let t_s be the slot just after switch s and b_s the balance X−Y there. Put b_0=t_0=0. Each completed visit changes the balance by one per round with fixed sign, so t_s=3 Σ(i=1…s)|b_i−b_(i−1)|+s ≤ 6 Σ(i=1…s)|b_i|+s. If c>limsup M(t)/√t is finite, eventually |b_i|≤2c√t_i−i. Hence t_s≤12c Σ(i=1…s)√t_i−3s(s+1)+s+O(1). Monotonicity gives t_s=O(s²). Set a=limsup t_s/s². Since eventually √t_i≤√(a+ε) i for any ε>0, division by s² and ε→0 give a+3≤6c√a. Thus a>0 and c≥(a+3)/(6√a)≥1/√3. Let c decrease to the limsup.

For equality, run 2s−1 rounds on visit s and switch. The signed balance at the switch is (−1)^(s−1)s, so t_s=3s²+s and M(t_s)=s. Within visit s, balance at round boundaries lies between the two endpoint balances; within a round it differs from its starting balance by at most one. Consequently M(t)≤s+1 for t_(s−1)<t≤t_s. This establishes equality. The lower bound is pathwise, so randomization cannot beat it for realized prefixes.

## Scope and antecedent

This is one exact scheduling model. The classical renewal-reward theorem supplies the probability limit, not a new general theorem of probability. In BM terms the native mode and round position suffice for the mixed steady-rate contract with fresh coins; the same handoff does not supply a bounded prefix-lag guarantee. A scheduler with a known deadline can optimize differently from one that must run indefinitely.

Source: [Robert Gallager, MIT: Renewals, Strong Law and Rewards](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/resources/lecture-11-renewals-strong-law-and-rewards/).
