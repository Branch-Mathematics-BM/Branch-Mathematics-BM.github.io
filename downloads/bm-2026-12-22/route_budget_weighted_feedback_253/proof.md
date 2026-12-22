# Sharp adaptive certificate from individual route budgets and sparse deviations

## Why this was run
Run 252 bounded adaptive transcript error via the number of possible feedback-selected fixed action words. A practical receiver may restrict feedback by a deviation budget rather than permit all routes. Quantify the correct factor and distinguish choosing a few feedback turns in advance from choosing their positions after observing results. Also test whether individual fixed-route error bounds can replace a single uniform bound.

## Exact route-family bound
Fix a nonempty allowed family W of complete action words, all with the same initial action. For each w∈W the fixed-word full-transcript TV between two interactive laws is at most e_w∈[0,1]. Consider a deterministic policy whose realized action word always belongs to W. Partition output histories by the realized word as in run 252. The TV contribution of the subset for w is at most e_w, hence the adaptive full-transcript TV is at most
min(1, sum_(w∈W) e_w).
If all route bounds equal e, this becomes min(1,|W|e). Only actually possible realized words are needed in the sum; randomized policies using common law-independent randomization obey the same bound by conditioning and contraction.

Under sufficient observation alphabet size, this is an exact worst-case certificate from those bounds alone. Assume each turn before the last can emit a label for any possible next action, and the last turn can emit two distinct values. Pick masses p_w with 0≤p_w≤e_w and sum p_w=min(1,sum e_w). Build both laws with the same initial latent draw: marked route w has mass p_w; any leftover probability is an unmarked copy of one allowed route. The models emit the successive prescribed next-action labels of the chosen route on the first T−1 turns, independent of selected actions. On the last turn law zero emits bit zero; law one emits one iff the draw is marked and the selected action word matches the prescribed route, otherwise zero. The label-following adaptive policy always executes an allowed word, and its full-transcript TV is exactly sum p_w. For each fixed word w, full-transcript TV is exactly p_w, as only matching marked histories have a differing final bit. Thus the individual bounds are met and the aggregate bound is attained. If the observation labels cannot reveal all allowable next actions, the upper bound still holds but this construction may fail to attain it. This is a benign synthetic execution protocol, not a security or real-world system.

## Counting budget-constrained routes
For a fixed first action and baseline action word on turns 2,...,T, let m_t be the number of possible actions at turn t including the baseline. Choosing any nonbaseline action at turn t consumes positive integer deviation cost c_t. A route is allowed if the total cost is at most B. Its exact number is the sum of coefficients of degrees at most B in
product_(t=2)^T [1+(m_t−1) z^(c_t)].
This follows by choosing for each turn either the one unchanged action or one of m_t−1 alternatives. It can be computed using a sparse integer coefficient map by adding either zero cost or c_t, multiplying the latter count by m_t−1. The replay uses BigInt to retain the exact counts.

When each turn has m choices and unit cost, at most k deviations give
N=sum_(j=0)^min(k,T−1) binomial(T−1,j)*(m−1)^j.
Under the label alphabet condition the uniform adaptive amplification factor is sharply N. In contrast, if k feedback positions are selected in advance and other action choices are fixed, there are at most m^k route words. The position of a deviation can convey substantial additional information when selected by observing outcomes; treating an adaptive budget as predetermined slots is unsound. For T=100 and m=2, one adaptive deviation permits 100 routes (not 2), giving a factor of 100. For T=100,m=4,k=2 there are 43,957 routes, versus 16 for two fixed positions. If some routes are prohibited for other reasons, those constraints must be applied before counting. The count is an amplification bound, not evidence that every real execution attains it.

## Verification
Replay enumerates weighted allowed route sets and compares to the sparse coefficient recurrence and, for uniform costs, the binomial formula. There are 405 count comparisons covering 81,636 explicitly enumerated words. A further finite latent-route replay checks arbitrary integer individual caps against the matching-route sharp construction (299 variable-cap cases, 94 uniform cases; 6,914,662 exact matching-word comparisons). Marked masses are filled up to the stated caps until total probability mass or all caps are exhausted; residual mass is neutral. For large illustrative route counts the program uses BigInt without enumerating all words. Mathematical proof establishes exactness under the alphabet condition; no empirical feedback effect, runtime claim, BM-specific novelty, or SHGD inference. Frozen V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
