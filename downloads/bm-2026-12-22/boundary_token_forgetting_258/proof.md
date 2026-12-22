# Exact boundary-token compression for shared upgrade costs

## Why this was run
Run 257 proved that token identity must be preserved when costs are shared across branches. Test which identities are actually necessary for a receiving subtree's future context. Can tokens that never recur outside that subtree be replaced by a scalar accumulated price without weakening the optimization?

## Exact boundary state
Keep the same finite shared activation model. Let U_v be the union of every token mentioned in every option anywhere in subtree v, and O_v the union of every token mentioned in options anywhere outside that subtree. The potentially shared boundary set is B_v=U_v intersect O_v. An exact compressed subtree state is (S,p,h), where S⊆B_v is the subset of actually required boundary tokens, p is the sum of prices of distinct required tokens that have no use outside the subtree, and h is the exact minimum entering context-history demand for the chosen configuration.

At a leaf use (empty,0,1). For an internal node, combine child states by union of boundary token masks, addition of settled prices and addition of child demands. Then include the node's local option token set A and apply its alphabet capacity q. Let M be the union of all currently unsettled masks and A. The outgoing state is
S=M intersect O_v,
p_new=sum child p + cost(M minus O_v),
h_new=ceil(sum child h/q).
Only after all children and the local option are combined may a newly internal token be forgotten. The exterior of a child is the union of the parent's exterior, the parent's local-option tokens and all sibling-subtree token universes; these may be computed in a top-down pass after an inside-union bottom-up pass.

## Proof of exactness and dominance
Any token already settled inside one child cannot appear at the parent or in a sibling: by definition its complete syntactic option-use set is confined to that child subtree. Therefore settled price sums are for disjoint token sets and cannot be charged again. A token that occurs in multiple children or in a child and local option remains in the appropriate child boundary. Its actual requirement is carried by the union, charged once exactly when no further outside use is possible. By induction each configuration is represented with its exact required boundary mask, total already-settled distinct-token cost, and history demand. Conversely each combined state corresponds to compatible selected configurations and an attaining policy under the same independent-node choice model.

For safe dominance discard (S,p,h) if another state has a subset S'⊆S, no greater settled price p'≤p, and no greater h'≤h, with at least one strict inequality after deduplication. Any outside token requirement U produces cost contribution p+cost(S union U), so the smaller triple is no worse for every outside context, and larger ancestor history demand cannot improve through sum/ceiling. This also justifies pruning during incomplete child combinations, with all unsettled masks still retained. Hence at the root O_root is empty and the exact cost-versus-demand frontier reduces to scalar settled cost and demand. Token identities can be forgotten precisely where outside reuse is ruled out by the available option universe; this does not assert that no further semantic compression is possible.

Important scope: after identities of internal-only tokens are forgotten, the root frontier answers scalar total-price budget queries, not arbitrary post hoc restrictions on WHICH tokens may be purchased. For an allowed-token-set query, first filter the option menus to the allowed set, then recompute inside/outside masks and compressed frontier. If options, prices, or reachable-node rules change, these boundaries may need recomputation. Also, premature forgetting at separate siblings could charge the same globally reusable token twice; the definition uses all syntactically possible outside options, not just the current preferred local design. The model does not encompass per-use token charges, quotas, or revocation.

## Verification and comparison
The replay compares the boundary-compressed receiver to the full token-mask receiver from run 257: all 4,907 budget queries across 261 synthetic tries agree. On small token universes it also compares budget answers to exhaustive global purchases; 7,907 additional allowed-set queries recompute the compressed state after filtering menus and match direct enabled-option evaluation. All calculations use small exact integer costs/history demands and bit masks. Root frontier size is reduced in 186 synthetic cases. The base runs create 58,551 intermediate pairs in the full-mask method and 45,888 in the compressed one; separate allowed-set checks lead to 556,291 total compressed intermediate pairs, not a comparable workload count. Peak frontier sizes observed are 2,048 full and 52 compressed (including filtered cases). No elapsed-time comparison is claimed.

In a twelve-child control with entirely private tokens, each child has baseline alphabet 2, three terminal actions, and a one-price upgrade to alphabet 3. Root alphabet 2 is fixed. Full identity-aware pruning retains 2,048 root masks, while the boundary receiver has only seven scalar pairs: (0,12),(2,11),...,(12,6). Both answer all budget queries exactly. This illustrates how many identities are unnecessary once their last possible use is inside the closed subtree. The general frontier can still grow with shared boundary width and distinct settled cost/demand tradeoffs; this is not a universal fixed-size compression claim.

Standard boundary-state elimination applied to the shared-cost Passport receiver. No BM-specific novelty, field evidence, physical inference or SHGD validation. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
