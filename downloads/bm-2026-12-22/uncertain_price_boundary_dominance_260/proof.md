# Sharp shared-cost dominance under coupled price uncertainty

## Why this was run
Run 259 proved a sharp boundary-state comparison for known nonnegative activation prices. Test changing cost laws: if prices are uncertain but their possible increases share a limited budget, is nominal cost dominance safe, and does treating every price's maximum as simultaneously possible discard useful comparisons?

## Exact uncertain-price state comparison
Use the same token-aware Passport receiver. Preserve a state as (P,S,h), where P contains required private tokens already known not to recur outside the subtree, S contains required boundary tokens, and h is entering history demand. Private and boundary token universes are disjoint. When prices are unknown the settled private price cannot in general be frozen to a scalar evaluated at one price scenario; either retain P or retain a representation determining its cost function across the allowed price scenarios.

Compare replacement (Q,R,g) against (P,S,h). For any outside boundary token set U and nonnegative price vector c, the cost difference (replacement minus original) is
c(Q)+c(R union U)−c(P)−c(S union U).
As in run 259, for every fixed c the maximum over U is attained by including S minus R and excluding R minus S; nonnegative prices make every other choice no worse. Importantly this same choice of U maximizes the difference simultaneously for every nonnegative price vector. Define
A=(Q minus P) union (R minus S),
D=P minus Q.
Then the worst difference over outside contexts for a fixed c is c(A)−c(D); the sets A,D are disjoint. For any declared uncertainty set of nonnegative price vectors, the replacement universally dominates in raw demand and combined cost exactly when
g≤h and max_(c in price set) [c(A)−c(D)]≤0.
This is exact for unrestricted possible outside token sets. Restricting outside sets or using actual ancestor demand rounding can make additional context-specific dominance possible.

## Coupled upward price deviations
Model prices as c_i=b_i+d_i*z_i, with b_i≥0, d_i≥0, 0≤z_i≤1 and sum_i z_i≤Gamma. The uncertainty budget Gamma allows only limited simultaneous upward deviations. For the worst difference, set every z_i in D to zero (an upward deviation there only lowers the objective) and allocate the available budget to the largest d_i among A, filling each up to one with at most one fractional last allocation. This solves the linear maximization exactly by an exchange argument: moving positive deviation budget from smaller to larger coefficient cannot hurt until the larger is saturated. Thus the exact maximum is
b(A)−b(D) + sum of the floor(Gamma) largest increments in A + fractional remainder times the next increment,
using all available increments if Gamma exceeds the size of A. A zero Gamma recovers nominal dominance, while full budget recovers independent upward box uncertainty. The sorted allocation and outside context above are attaining witnesses. Negative prices, downward price deviations, mutually constrained token availability or other uncertainty sets require their corresponding maximization; they are not covered by this particular closed form.

Any robustly dominated state may safely be discarded for a price-budget optimization across all allowed scenarios and outside contexts under the same fixed history contract. A comparison certified only at nominal prices does not suffice. Likewise the full independent box can be conservative when the coupled law excludes all prices rising together.

## Adversarial example and implementation
State X requires private token of nominal price 7, increment 0; state Y instead requires two boundary tokens, each nominal 2 and upward increment 2. They have equal history demand. Worst outside context excludes both new boundary tokens. With Gamma=1, the worst replacement cost is 6 versus 7, so Y universally dominates X. The independent maximization box would permit both prices to rise, giving 8 versus 7, and incorrectly withhold this safe pruning under the narrower coupled uncertainty. The distinction is the actual admissible price law, not an assumption that each independent maximum can happen simultaneously.

The program verifies by representing deviation allocations in half-units and all costs doubled as exact integers. For integer or half-integer Gamma, the analytic maximizer has only deviations 0,1 and possibly .5, so exhaustive enumeration on this grid includes a maximizing vertex for the continuous uncertainty set. Across 1,300 synthetic comparisons and 1,643,316 joint price/outside-context combinations, the worst-case formula and attaining witnesses match exact exhaustive maxima. Nominal comparison would falsely dominate 66 state pairs; the independent-box comparison is unnecessarily conservative in five cases on this ensemble. More generally the analytic result covers every real Gamma in [0,n], beyond the replay's half-unit grid. These are synthetic resource prices, not financial recommendations or actual product costs. Standard linear resource allocation applied to a changing-law receiver; no BM-specific novelty or physical/SHGD claim. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
