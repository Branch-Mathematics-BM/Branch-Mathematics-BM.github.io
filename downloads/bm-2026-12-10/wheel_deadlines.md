# Odd-wheel schedules: exact rates, deadlines, and continuation states

**Scope:** infinitely many discrete slots, one lawful independent set per slot. For each job its rate is its limiting fraction of active slots. Deadline D means every window of D consecutive slots serves every job at least once. In the state-count result the scheduler is deterministic, finite-state, and autonomous, with no external clock or input supplying phase. This is additive and leaves V1 unchanged.

An odd wheel has n=2m+1 rim jobs on an odd cycle, plus one hub job that cannot run with any rim job. At most m rim jobs can run in a slot. The one-step exclusion result implies the upper bound m/(3m+1) for the common service rate of all jobs: weighting the hub by m and each rim job by 1 gives total per-slot load at most m.

## Exact rate versus hard deadline

- D<=3: infeasible at any rates. A three-slot window must serve the hub, leaving at most two rim slots and capacity 2m<n.
- D=4: largest common rate is 1/4. Two hub slots in any four-slot window would leave too little rim capacity. With the deadline, the hub therefore appears exactly once per four slots. For all jobs to have rate 1/4, repeat a four-slot word: hub, then the three color classes of the odd rim (alternate two colors on the first 2m vertices and give the last vertex a third color).
- D>=5: the one-step upper bound m/(3m+1) is attained. Repeat a word of length 3m+1. Place the m hub slots at 0,3,...,3m-3. For the other slots, in order, run all n rotations by one vertex of the independent rim set {0,2,...,2m-2}. Each rim job then appears m times. Its gaps measured in rim turns are 2 or 3, since its occurrences are a rotated or reversed translate of that same set; the gap at the wrap is 3. Successive hub turns are at least 3 slots apart, and between successive hubs are at least 2 rim turns. In a gap spanning at most 3 rim turns there can be at most 2 hub slots. Therefore all rim gaps are at most 5, and hub gaps are at most 4.

For m>=2 the smallest deadline at the maximum common rate is exactly 5; for m=1 it is 4. On the five-job rim with one hub, the one-step ceiling 2/7 is attainable with a five-slot deadline, but under a four-slot deadline the ceiling is 1/4. The loss is 1/28 per job per slot.

## Exact autonomous Seed size at two operating points

Every finite autonomous deterministic schedule eventually cycles. A cycle of period P with exact rate m/(3m+1) has mP/(3m+1) integral; coprimality forces P to be a multiple of 3m+1. The construction uses exactly this many phase states. At rate 1/4 and D=4 the corresponding minimum is four. This counts internal phase states. If the receiver sees an external clock, that is another Passport.

## Preserve the four-slot deadline, optimize the rim instead

Here the hub still has exact rate 1/4, but the rim may have a larger common rate. The optimum is 3m/[4(2m+1)], since three quarters of slots may carry at most m rim jobs. Take the hub every fourth slot, and cycle through the n rotations on all rim turns. Any four-slot window includes three consecutive rim turns and therefore serves every rim job. This achieves the load bound.

At this optimum the minimum autonomous state count is 4n/gcd(n,3), not always the reduced denominator of an individual job's frequency. In an eventual period P the hub forces P divisible by four, and saturation forces every rim slot to use a size-m independent set. Each such maximum set is one of the n rotations: its circular gaps are all 2 except one gap of 3. If w_v counts rotations with initial index v, total service to rim vertex v is C_v=sum_{j=0}^{m-1} w_{v-2j}. Then C_(v+2)-C_v = w_(v+2)-w_(v+3), using indices modulo n. Equal rates force all w_v equal, so 3P/4 is divisible by n. The construction cycles in P=4n/gcd(n,3) slots. For the five-job rim this requires 20 states; the hub runs 1/4 and each rim job 3/10.

## Where this sits in BM

A one-step Root certifies compatibility of the next action, not that a sequence meets a deadline. The stronger Passport requires every sliding window to serve every job. Its realized Tree uses lawful scheduled actions as Interactions; the continuation Seed needs a phase in the stated autonomous model. The rates are witnessed by periodic schedules, not by assuming repeated independent draws will meet a hard deadline. These are exact odd-wheel results and do not claim to solve arbitrary conflict graphs or unequal deadlines.

Related classical model: [Holte et al., Pinwheel Scheduling (1989)](https://doi.org/10.1109/HICSS.1989.48075), which introduces recurring-window requirements with one job per slot. Here independent subsets of the wheel may run together.
