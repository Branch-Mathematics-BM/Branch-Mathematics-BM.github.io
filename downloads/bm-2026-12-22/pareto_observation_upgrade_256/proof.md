# Exact Pareto receiver for observation-capacity upgrades

## Why this was run
Run 255 determined the minimum initial context-symbol count for full route coverage when observation alphabet sizes are fixed. Now allow a design choice: upgrade selected receiving branches to larger observation alphabets at declared additive costs. Determine the exact cost-versus-initial-context tradeoff, and attack greedy selection of upgrades based on immediate reduction in root demand.

## Exact compositional Pareto theorem
Use the fixed finite route trie, and at each internal node v permit a finite menu of options (q,c) with positive integer alphabet size q and nonnegative integer cost c. One option is selected for that node and applies to all histories there. Options at separate nodes can be selected independently, and total cost is their sum. The task is full coverage of all route leaves for the smallest required number of initial context symbols subject to a given total cost budget (or the inverse cost query).

For each subtree keep Pareto pairs (c,h), where c is total chosen option cost in the subtree and h is the minimum integer number of distinct entering histories needed to cover every route there. A pair dominates another if both its cost and its demand are no larger, with at least one strict advantage. Deduplicate equal pairs. At a leaf the only pair is (0,1). At an internal node:
1. For each choice of child frontier pairs, combine costs by sum C and child demands by sum H. Keep the Pareto frontier of these (C,H) totals. This combination may be done one child at a time, pruning after each sum.
2. For each resulting (C,H) and each local option (q,c), make the candidate pair (C+c, ceil(H/q)).
3. Prune dominated pairs to obtain the node's exact frontier.

Proof: once all child configurations and the local observation option are fixed, run 255's history-slot argument gives exact entering demand ceil(H/q). Subtree configurations are independent, so enumerating all child choices and local options would enumerate all achievable cost-demand pairs. Dominance pruning is safe: replacement by a pair no more expensive and no more demanding cannot worsen any other child total or any ancestor's ceil of a nonnegative demand divided by a positive alphabet size. Thus a dominated child configuration or an intermediate dominated sum can be replaced in every global design; no nondominated root outcome is lost. Conversely each generated pair has an attaining selection of options and an attaining full-coverage policy. Induction proves the recurrence. Backpointers to selected pairs, if retained, recover the configuration and policy. The root frontier supports a budget query by taking the smallest h among c≤B, or cost query by taking smallest c among h≤a specified initial alphabet size.

This is an exact finite-option receiver with potentially variable frontier size; no universal small complexity bound is asserted. Sparse Pareto lists avoid a dense array indexed by numeric price. Cross-node shared cost rules, options depending on the individual observation histories rather than on the node, or partial route coverage are not part of this theorem.

## Greedy counterexample
One root has fixed q=2. It has two child nodes, each with three terminal action choices. Each child may use q=2 at cost 0 or upgrade to q=3 at cost 1. Initially each child demand is ceil(3/2)=2, so root demand is ceil((2+2)/2)=2. Upgrading only either child yields root demand ceil((1+2)/2)=2: there is no immediate gain. Upgrading both gives root demand ceil((1+1)/2)=1. The exact Pareto frontier is (cost 0,demand 2) and (cost 2,demand 1). An immediate-gain-only greedy policy stops at no spend and demand 2 despite a budget of 2. This is a real mathematical dependency through ancestor rounding, not a scheduling, measurement or timing error. More sophisticated greedy routines that allow zero-gain setup choices are different algorithms and are not ruled out by this example.

## Verification
The program enumerates all local upgrade-option assignments for 400 small synthetic tries and compares the complete nondominated frontiers to the compositional calculation. It checks 230,899 exhaustive assignments, 9,387 intermediate combinations and 904 root frontier pairs, all agreeing. Across 1,685 budget queries the immediate-root-reduction-per-cost greedy policy is suboptimal in 97, with maximum observed shortfall one context symbol (ensemble-specific, not a universal bound). The explicit two-child adversarial example has a verified frontier as above. Integer arithmetic is exact for these modest synthetic counts and costs. Ordinary multiobjective dynamic programming is the comparison baseline, not a claim of BM-specific novelty or timed superiority. No real cost estimates, physical inference or SHGD validation. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
