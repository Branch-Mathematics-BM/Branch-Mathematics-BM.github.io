# Exclusion Roots: when individually valid jobs cannot run together

**Scope:** one common request and one next step. Each vertex v has an on/off job with required activation probability p_v. Each edge forbids its two jobs from being on together. There is no quota, no fairness across time, and no requirement to reproduce a particular existing sampler. This is an additive result, not a change to V1.

## Exact join and rejection

Each outcome is an independent set I (no edge has both ends in I). A joint law exists exactly when p is a convex combination of the incidence vectors of these sets. An equivalent weighted covering test chooses nonnegative interval lengths w_I, minimizes their sum, and requires the total length covering each vertex to be at least p_v. The Roots join exactly when the optimum is at most 1: place the chosen intervals on a unit line, label residual length idle, and sample a uniform location. If vertex v is on too often, keep its activation only with the ratio p_v to its current rate (zero if appropriate); deleting activations preserves feasibility. Conversely any joint law provides intervals of those lengths.

For nonnegative vertex weights y, let alpha_y be the largest weight of an independent set. An exact rejection certificate is y dot p > alpha_y. Existence of such a certificate for any infeasible p follows from the dual of the length-minimization problem (dual weights nonnegative, with sum over each independent set at most 1). With uniform vertex targets t this gives t <= 1/chi_f(G), where chi_f is the usual fractional coloring number, for nonempty graphs. This is classical stable-set and fractional-coloring geometry applied to the receiving contract.

For bipartite graphs, the cheap edge check p_u+p_v<=1 is sufficient. Draw one uniform U in [0,1). Enable a left vertex when U<p_v and a right vertex when U>=1-p_v. Each edge's two bands are disjoint; every marginal is exact. Thus neither a global cover computation nor additional randomness per vertex is needed.

## Odd wheels: every edge can be necessary

Let n=2m+1 rim vertices form an odd cycle and add a hub adjacent to every rim vertex, m>=1. When the hub is active no rim job is active; otherwise the rim has at most m jobs. If the hub target is h and the rim target is r at every vertex, the exact condition is

    n*r + m*h <= m.

Necessity is the weighted-load inequality. Sufficiency: turn on the hub with probability h; otherwise rotate a maximum independent rim set uniformly, mixing with idle as necessary. For example, its unthinned rim rate is m(1-h)/n.

At h=r=1/3 the load exceeds the limit by exactly 1/3, but every edge is necessary to show failure:
- Delete a rim edge. With probability 1/3 run the hub only. Otherwise the rim is a path and a fair choice between its two alternating classes gives rate 1/3 at every rim vertex overall.
- Delete a spoke. With probability 1/3 run the hub and the rim vertex of that spoke. Otherwise run one of the two alternating classes on the remaining rim path, chosen fairly. All other rim jobs again have rate 1/3.

For a five-vertex rim, each hub triangle alone and the rim cycle alone are feasible. The obstruction only appears when they must use one shared law.

## Exact repair, holding exclusions fixed

For any graph, a change of at most delta in every marginal works exactly when q_v=max(0,p_v-delta) is feasible. The original box cannot contain a smaller vector; thinning any feasible larger vector gives q. If some marginals are fixed, leave those coordinates unchanged in q.

For the uniform 1/3 odd-wheel target, the load deficit gives three exact prices. These compare changes in activation rates, not changes to an existing full sampler:
- Smallest **largest marginal change** when all may move: 1/[3(3m+1)]. Set all to m/(3m+1) and apply the uniform sampler.
- Smallest **largest rim change** when the hub is fixed: 1/[3(2m+1)]. Set all rim rates to m(1-1/3)/(2m+1).
- Smallest **total absolute change** with all editable: 1/(3m). Each unit change removes at most m units of weighted load. Reduce the hub alone to (m-1)/(3m); the sampler then meets the original rim rates.

For the five-rim example these prices are 1/21, 1/15, and 1/6 respectively. Optimizing total change can favor the hub, while minimizing the worst local change spreads the repair.

## Place in BM

A Branch supplies the lawful activation or exclusion rule for a job or pair. Local Leaves carry the target rates and prohibitions. The receiving Passport asks for a joint next action respecting every exclusion. A cover or explicit sampling rule realizes the Response exactly for this contract; a weighted load certificate explains why a proposed Root cannot be realized. None of these is a Seed for a longer schedule with fairness or deadlines.

The odd-wheel inequality is classical; see [Cheng and Cunningham, Wheel Inequalities for Stable Set Polytopes](https://www.math.uwaterloo.ca/~whcunnin/wheel.pdf). This note supplies scoped BM samplers, an all-edges obstruction, and exact repair prices. General graphs need not have a single wheel or edge witness.
