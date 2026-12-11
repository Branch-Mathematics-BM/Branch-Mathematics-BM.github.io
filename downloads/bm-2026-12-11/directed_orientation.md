# Exact square-root scheduling limits on directed mode graphs

A finite directed graph has one service word (over X,Y) per mode i. Its length is L_i and nonzero net change of X−Y is p_i. Each visit completes at least one word; switching along edge i→j adds k_ij>0 idle slots. The doubled lag is J+|b|, where J is accrued idle time and b=X−Y. There are no additional job deadlines. Only modes reachable from the chosen start matter.

Set a_i=L_i/p_i. Make two copies (i,−1) and (i,+1) of each reachable mode. Insert (i,σ)→(j,τ) when i→j is allowed and σ≤τ in a positive mode i, or σ≥τ in a negative mode i. Give the edge reward (a_i−a_j)τ and cost k_ij. Let ρ be the largest directed-cycle reward/cost ratio, with 0 used when no positive cycle exists.

**If ρ>0:** the smallest possible upper limit of lag divided by √elapsed time for one infinite schedule is √(2/ρ). If the schedule is chosen knowing the finish time T, the smallest worst lag over slots 0…T is √(T/(2ρ))+O(1).  
**If ρ=0:** no infinite schedule has a finite square-root upper-limit constant; the longest lawful prefix under doubled budget d is Θ(d+1) as d grows.

This orientation bit belongs to the graph calculation; it is not a claim that a one-bit runtime controller can generate an attaining sequence. The two examples in the unsigned bound have exact signed ratios 20/3 and 1/10 respectively.

## Lower bound with a changing balance envelope

Let t_i,b_i,J_i be time, balance and idle after switch i. At a complete visit, the occupied time is a_mode times the change in balance. Thus total occupied time through s switches is the sum of switch rewards (a_src−a_dst)b_i plus the terminal correction a_last_destination b_s; initial balance is zero. If all cycle ratios are at most ρ, a bounded graph potential φ exists with reward−ρ cost≤φ(dst)−φ(src) on each lifted edge. One can take maximal walk weights from a super-source with zero-weight arcs to every vertex.

For an envelope E≥|b| define the homogeneous interpolation P_i(b,E)=((E−b)φ(i,−1)+(E+b)φ(i,+1))/2. Suppose the current envelope E_i contains b_i and the previous envelope E_(i−1) contains b_(i−1). Clamp the previous balance to [−E_i,E_i]. The clamped balance and b_i still obey the direction of the current visit. Any ordered pair in that interval is a convex combination of the ordered binary extreme pairs after scaling by E_i. Therefore the potential inequality for the lifted edges gives

    (a_src−a_dst)b_i − ρ k_i E_i
        ≤ P_dst(b_i,E_i) − P_src(clamped b_(i−1),E_i).

At E_i=0 the inequality is zero on both sides. The old potential at (b_(i−1),E_(i−1)) differs from the clamped expression by at most a constant times |E_i−E_(i−1)|. Summation therefore bounds occupied time by ρ Σ k_i E_i, plus endpoints and an error bounded by the envelope's total variation.

For one infinite schedule, take E_i=2c√t_i−J_i once M(t)≤c√t. Earlier visits give a bounded additive term. Variation and endpoints cost O(√t_s+J_s+1), so

    t_s ≤ ρ Σ k_i(2c√t_i−J_i) + O(√t_s+J_s+1).

If there are infinitely many switches, first t_s=O(J_s²), by monotonicity. Set A=limsup t_s/J_s². Since Σ k_i J_i=(J_s²+Σ k_i²)/2 and the edge costs are bounded, division gives A+ρ/2≤ρc√A. For positive ρ this forces c≥√(2/ρ). When ρ=0 the inequality before division directly gives t_s=O(1) using J_s≤2c√t_s, impossible. Finitely many switches leave a nonzero-imbalance mode repeating forever, with linear lag.

For a fixed doubled budget d use E_i=d−J_i. Its total variation is at most d. After the last completed switch, the terminal visit has monotone round-boundary balance within [−d,d], so its occupied duration is O(d+1), including a partial round, and total idle is at most d. Thus any prefix satisfies t≤ρ d²/2+O(d+1) because Σ k_i(d−J_i)≤d²/2. Repeating the initial nonzero word gives Ω(d) allowable slots for large d, so the zero-score case has the stated linear order.

## Constructing schedules from a maximizing cycle

A positive-score maximizing cycle must change labels; an unchanging label would cause the rewards to telescope to zero. Follow the original mode route to that cycle by a finite initial path, then repeat it starting at a label change. On each label-changing visit, run just enough whole words to reach or pass the desired outgoing balance τ_i E_i in the required direction. On a visit that keeps its label, take one word. The number of visits between label changes, the net steps, and the change in E over a cycle are all bounded. This keeps actual switch balance within a constant of τ_i E_i. A large enough first target also guarantees all subsequent label changes cross in the required direction. Between switches the round-boundary balance is monotone, with a bounded possible excursion inside a word.

For the infinite schedule use E_i=J_i+constant. Lag is at most J_i+O(1) between consecutive switches and equals J_i+O(1) at switches. The cycle rewards r_i satisfy Σ_cycle(r_i−ρk_i)=0. Their centered partial sums are bounded, so summation by parts gives Σ r_i E_i=ρ Σ k_i E_i+O(J_s+1). The bounded switch-balance errors add O(J_s+1) to elapsed time. Hence t_s=ρ J_s²/2+O(J_s+1). Consecutive J_i differ by bounded amounts, proving attainment.

For the known horizon use E_i=d−J_i−K for a fixed cushion K larger than the possible switch-balance error, per-visit change in envelope, and word excursion combined. Follow complete cycles only while this target stays larger than a further fixed margin; the accrued idle then reaches d−O(1). A finite initial path contributes only a fixed cost, and the first target grows with d. This gives a lawful prefix throughout and t_s=ρ d²/2−O(d+1) by the same centered-reward sum. Inverting yields the claimed fixed-horizon approximation.

Classical antecedent for the cycle computation: [Lawler, Optimal Cycles in Graphs](https://www2.eecs.berkeley.edu/Pubs/TechRpts/1972/Archive/ERL-m-343.pdf). The extra result here is the exact reduction from prefix service lag, including a moving balance envelope, to that cycle computation.
