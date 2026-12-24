# Run 344: Exact box-uncertain conditional-outage odds envelopes by desirability chains

Nominal time: 2026-12-24 14:00 UTC (9:00 a.m. ET). Lane: stochastic engine / Passport Mathematics / adversarial verification.

## Why
Run 339 treated the probability that at least one interval law survives under a count-conditioned outage model. Independent outage probabilities are rarely known exactly, and the conditioning introduces dependence. This run asks whether an uncertain independent generator, conditioned on exactly k withdrawals, admits a smaller exact search for its probability envelope. It uses the actual compatibility event on k-element sets, not an assumed ranking of reading importance.

## Model, exact corner theorem
Let X be the subset of n indexed readings withdrawn by independent Bernoulli trials with 0<p_i<1, conditioned on |X|=k. Write w_i=p_i/(1-p_i)>0. For an arbitrary event E on this k-slice, with indicator e(S), its conditional probability is
P(w)= [sum_{|S|=k} e(S) prod_{i in S} w_i] / [sum_{|S|=k} prod_{i in S} w_i].
The denominator is strictly positive for 0<=k<=n. Multiplying all odds by one positive scalar changes both sums by the same factor and has no effect. Identical odds give the uniform k-subset law, regardless of the common value.

Allow each w_i to range independently in a closed finite positive interval [L_i,H_i]. Holding all other odds fixed, P is (A w_i+B)/(C w_i+D) with positive denominator; derivative has constant sign (AD-BC)/(C w_i+D)^2, possibly zero. Thus for every point of the box one can choose an endpoint for each coordinate without decreasing P; analogously without increasing P. Both global extrema are attained at corners. This is exact even when the event is not monotone under withdrawals. It does not hold by this argument for a correlated parameter set, or undefined conditioning at zero or infinite odds.

## Exchange order and exact chain receiver
Say i dominates j if e(T union {i})>=e(T union {j}) for every (k-1)-subset T excluding i,j. This compares the actual effect of replacing one withdrawal identity by another, conditional on every possible common context. For k=0 or n the output is constant, and these comparisons can be omitted.

For fixed other odds, write the difference in numerator when swapping w_i,w_j so that the larger odds is assigned to i:
(w_i-w_j) sum_T [e(T union {i})-e(T union {j})] prod_{l in T} w_l,
where w_i>=w_j. Terms involving neither or both cancel. The symmetric denominator is unchanged. Thus if i dominates j, assigning the larger odds to i cannot decrease P. If both dominate each other the swap never changes the event probability. Conversely, if dominance fails in some T, concentrate other odds on T by making those odds large and all other odds small. The signed coefficient then becomes negative, so no universal improving-swap statement follows without the contextwise condition. This converse concerns arbitrary positive odds, not necessarily a single fixed bounded box.

The relation is reflexive and transitive (a preorder). For distinct i,j,l with i dominating j and j dominating l, to compare i versus l in context T excluding i,l: if j is not in T, apply the two comparisons directly. If j is in T, write U=T minus {j}, and compare e(U+i+j)>=e(U+i+l)>=e(U+j+l), first using j versus l in context U+i, then i versus j in context U+l. Hence i dominates l. Break ties consistently by identity to get a partial order.

If all odds share the same [L,H], choose any partition of the identities into chains of this order. Sort each corner's high/low endpoints down each chain from stronger to weaker for maximization, or reverse for minimization. Every adjacent correcting swap is feasible and improves or preserves the corresponding objective; sorting does not change the number of high endpoints in a chain. Thus for chain lengths c_1,...,c_r, exact maximum and minimum each require at most prod_j(c_j+1) candidate corners: choose only a high prefix per chain for maximum and a high suffix for minimum. A total order reduces 2^n corners to n+1 per extremum. Identical odds-box groups may be handled separately: restrict the comparison relation to pairs sharing the same [L,H], then chains and swaps stay within a group. General heterogeneous intervals do not allow arbitrary swaps. Example n=2,k=1,event {0}, boxes [1,2] and [3,4]: exact range [1/5,2/5], even though identity 0 dominates identity 1 and always has smaller odds.

Use bipartite maximum matching on the strict tie-broken partial order to find a minimum-number chain partition (standard path cover/Dilworth construction). This need not minimize the product of chain lengths plus one, which is a different optimization problem. Discovering dominance by context enumeration can itself be exponential, and evaluating an arbitrary event may be expensive. No general polynomial runtime or memory bound is claimed. A recognized total-order structure, such as a fixed additive threshold, can supply dominance without enumerating every context.

## Adversarial comparison
A ranking by the number of winning sets containing an identity does not imply the required dominance. For n=6, k=2, odds [1,7], event consists of all pairs joining identities {0,1} to identities {2,3,4}. The degrees are [3,3,2,2,2,0]. At a fixed two high-odds identities, degree sorting assigns high to {0,1} and gives 14/37. Assign high to {0,2} instead and get 24/37, which is the exact optimum for that high count. Even if only the total count of high odds is searched, a degree-prefix strategy can fail: event consisting of pairs {1,2} and {0,3}, with the same six identities and odds. Deterministic degree order 0,1,2,3,4,5 yields best prefix 98/351, while exact maximum is 50/111. The code independently searches and records these counterexamples. Neither is a claim about observed real outage probabilities.

## Verification
640 seeded common-box families of 5–9 identities, each with 1<=k<n, four event types (single additive threshold, union of two thresholds, at least one interval-law intersection after withdrawals, arbitrary slice labels). Exact exhaustive corner probability compared with the chain candidates for both extrema; 128,448 exhaustive corners versus 22,125 candidates per objective, 614 families strictly reduced. 1,106,320 pair swap checks, 248,712 transitivity checks, and 3,200 interior-odds checks. 469 families had total order, 523 nonconstant probability envelopes. In a nine-identity, three-withdrawal interval-law fixture, exact [1/156,5/12] was found with ten corners per objective instead of 512. An additional 240 heterogeneous-box cases using chains within three identical-box groups: 30,464 exhaustive corners versus 8,851 candidates each objective; 233 strictly reduced. All checked exactly. Small fixture odds and counts keep ordinary integer products safely representable; interior fraction comparisons use BigInt to avoid cross-product overflow.

Baseline and attribution: conditional Bernoulli distributions are standard ([Chen and Liu, Statistical Applications of the Poisson-Binomial and Conditional Bernoulli Distributions, Statistica Sinica 1997](https://www3.stat.sinica.edu.tw/statistica/j7n4/j7n44/j7n44.htm)); the exchange relation is related to Isbell's desirability relation in simple games (see [Kurz, Weighted Voting Games as a Subclass of Complete Simple Games](https://arxiv.org/abs/1103.1445)). The corner argument and weighted swap identity are elementary. The scoped BM receiver integrates those ingredients for conditional-outage law sensitivity; no priority or novelty claim, no physical or observed statistical validation. Synthetic only. Frozen V1 unchanged.

## Replay program


## Result
