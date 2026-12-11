# When more scheduling modes cannot help

Take finitely many fixed service words over X and Y, with at least one positive and one negative net change of X−Y. Each word has nonzero net change. A visit must finish at least one round before switching. All switches between distinct modes are allowed and each costs k>0 idle slots. If a mode's length is L and its absolute net balance step is p, its weight is L/p. Write w+ and w− for the largest weights among the positive and negative modes, and W=w++w−. The initial mode can be any one of the modes. As in the two-mode result, M(t)=(J(t)+|X(t)−Y(t)|)/2 is the largest deficit against half of the total elapsed time, and no separate job deadline is imposed.

The best possible limsup of M(t)/√t for one infinite schedule is √(2k/W). For a different schedule chosen for each finish time T, the smallest possible worst lag on slots 0…T is √(k/(2W))√T+O(1). Only the best-weight mode of each sign is needed for these constants. Other modes cannot improve them. A new mode with a higher weight in its sign can help by replacing that sign's previous best mode.

## Proof

Group consecutive completed visits with the same sign into a run. At completed round boundaries, the balance is monotone through any such run. The time it spends serving jobs is at most the weight champion for its sign times the total absolute balance change in the run. Extra same-sign switches do not serve either job. Let t_s be the time just after sign reversal s, b_s the balance there, and J_s its total idle count. These times and balances are defined even if a run spans several modes. J_s≥ks. The weighted triangle bound, assigning at most w+ or w− to a run according to its sign, gives

    t_s ≤ W Σ(i=1…s)|b_i| + J_s.

For a schedule with eventual M(t)≤c√t, substitute |b_i|≤2c√t_i−ki and J_s≤2c√t_s. A bounded number of initial indices add only a constant. Monotonicity first gives t_s=O(s²); with a=limsup t_s/s², division by s² gives a+Wk/2≤Wc√a. Thus c≥√(2k/W). With finitely many sign reversals, either there are finitely many rounds, or the occupied time and balance after the final reversal both grow at least proportionally to the number of rounds. Since idle time and absolute balance both count toward lag, the lag grows linearly in elapsed time. Choosing the two champion modes and using the two-mode construction attains the lower bound. A mandatory initial round and switch, if needed, changes counts by at most a constant.

For doubled budget d, each completed sign reversal i has |b_i|≤d−ki. Summing the bound gives at most Wd²/(2k)+O(d+1) occupied slots in completed sign runs. The remaining run has at most 2d times its sign's maximum weight in complete rounds, because its round-boundary balance is monotone and remains in [−d,d]. Partial rounds add at most the longest word; total idle contributes at most d. The two-mode alternating-extreme construction with a fixed cushion, allowing for the initial mode, gives the matching Wd²/(2k)−O(d+1) bound. Invert the two bounds to obtain the known-horizon expression.

## Boundaries of the result

If a neutral word with zero net change is available, repeating it after any required finite initial move gives bounded lag. It must be treated separately; it is not a finite-weight mode. Unequal directional costs also need a different contract: the best signs alone no longer determine the cost of moving between them.

The [two-mode unequal-round result](https://branch-mathematics-bm.github.io/seed-closure.html#asymmetric-schedule) supplies the attaining construction. The [multidimensional mean-payoff model](https://lsv.ens-paris-saclay.fr/~doyen/papers/The_Multiple_Dimensions_of_Mean-Payoff_Games.pdf#page=1) is classical background for limiting rates; the comparison here measures cumulative service deficit and does not claim a new mean-payoff theorem.
