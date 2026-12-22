# Exact initial context-symbol demand for full adaptive route coverage

## Why this was run
Run 254 computed maximum weighted route coverage from a given number of observation histories. Invert the full-coverage problem: how many distinguishable initial context symbols (before any new observations) must a Passport carry to realize all allowed routes when each subsequent observation has a fixed limited alphabet? Compare the exact integer requirement to ordinary leaf count, layer count and a stronger fractional capacity cut.

## Exact integer demand
Use the same allowed action-prefix trie with common first action and q observation symbols before each subsequent action choice. Let D_v be the least number of distinguishable histories entering node v such that some adaptive policy can realize every complete route in that subtree (over all histories and possible observations). At a leaf D_v=1. At an internal node
D_v=ceil((sum_j D_j)/q)
over its children. Necessity follows because h entering histories supply at most qh different next histories; each child needs at least its own demand to cover every route in that disjoint subtree. Sufficiency follows by allocating D_j of those histories to each child, then using the attaining child policies recursively. Additional history slots can duplicate a route, or have zero probability in a constructed experiment. Thus D_root is the exact minimum number of initial distinguishable context symbols. This is a support/cardinality requirement, not Shannon entropy, encoded message size, or a guarantee about coverage frequencies under a particular stochastic observation source.

Equivalently, if all leaves have unit weight then the minimum h such that run 254's V_root(h) equals the total leaf count is D_root. For partial weighted coverage, V_root(h) is still the appropriate capacity function; the simple full-coverage demand applies only when all intended routes must be supported.

## Layer and fractional cut lower bounds
Let n_l count action prefixes at depth l in the trie. Starting with h histories yields at most h*q^l observation histories at that depth. So max_l ceil(n_l/q^l) is a necessary lower bound, not necessarily sufficient.

A stronger real relaxation permits fractional entering histories, while requiring at least one history at every nonempty node. Let C_leaf=1 and
C_v=max(1,(sum_j C_j)/q).
Every full integer cover must have D_root≥ceil(C_root). This is the exact fractional relaxation: to cover every child in the real model, allocate its C_j requirement, and also require at least one entering history at the parent. The same recurrence is the maximum discounted size of a complete prefix cut in the subtree: stop at v for value 1, or descend into all child cut choices, divide their combined values by q, and select the larger. Discounts are q^(-relative depth). A cut can stop at different depths on different branches; it includes every route once. Fixed-depth cuts are special cases, so this bound is at least as strong as the maximum layer bound.

However rounding only at the root misses integer fragmentation in separate subtrees. With q=2, a root having two children with respectively 3 and 5 terminal next actions has 8 leaves. The layer bound is 2; the fractional cut requirement is (1.5+2.5)/2=2. The children actually require ceil(3/2)=2 and ceil(5/2)=3 histories, for total 5 at the next depth, so the root needs ceil(5/2)=3 context symbols. Both lower bounds underestimate. The issue is independent rounding in the two receiving branches.

This gap can grow arbitrarily in absolute terms. Place 2N copies of that depth-two trie below distinct child actions of a new root, still using q=2. Each copy has integer demand 3 and fractional demand 2. The new root therefore needs 3N initial histories, while the fractional cut lower bound is 2N and fixed-depth counts also give 2N. A 50% larger alphabet is necessary than either lower bound, for this family. The example does not assert the largest possible multiplicative gap over all tries or a fixed maximum action alphabet; the construction permits enough distinct child actions.

## Verification and scope
The replay computes exact integer demand, a BigInt rational numerator for the fractional cut relaxation and the maximum layer bound. It compares demand with the full weighted-capacity inverse (unit leaf weights) at 13,800 internal nodes. For small cases it independently enumerates deterministic observation-to-action policies from one history, then unions realizable route sets across additional initial histories until full support is obtained. There are 587 synthetic route-family cases including 180 exhaustive small cases and 535,260 policy assignments. Integer demand agrees with both exact comparisons. The fractional cut bound is strictly below true demand in 102 tested cases, and the layer bound in 145. The replicated counterfamily was checked through 128 copies (true demand 192 versus fractional-cut and layer bounds 128). Counts are exact integers on these cases; no timing, entropy, field or physical claim. Standard integer tree allocation applied to the Passport receiver; BM-specific novelty not claimed. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
