# When buying one optional reading saves readings later

A finite deterministic machine has current-state outputs and a finite set of labels. Each state enables at least one label, but different states may enable different labels. Nature chooses a legal label; the receiver must give the exact new-state output. It can read the current label at unit cost, or skip without learning it. It never learns an unread past label automatically. This is a synthetic acquisition model with universal correctness, not a field measurement.

## A complete safety test without enumerating beliefs

Make a graph of pairs of native states. Advance both states using the same label only when it is legal in both. Mark pairs with different outputs, then mark all their predecessors. An unmarked pair is compatible: no common label word gives different outputs. It suffices to compare unordered pairs including equal states. Compatibility need not be transitive.

A belief is the set of native states consistent with the receiver's observations. It admits an exact indefinite continuation if and only if every pair is compatible. Necessity follows because a common distinguishing word forces an error even if every later label is read. For sufficiency, always read. The current output agrees and any common observed label preserves compatibility among the resulting states. Pairs with no jointly legal nonempty word can be compatible even though their individual future label options differ.

When reading, form one successor belief per possible observed label using only states that allow it. On a skip, take the union of those successor beliefs. An action is safe for indefinite continuation exactly when every possible successor belief is pairwise compatible. At finite horizon use compatibility only through the remaining number of steps. Minimize worst-case finite read count by taking the minimum across safe actions of their unit-or-zero cost plus the maximum remaining value over successors. To optimize a finite prefix of an indefinitely correct policy, use indefinite compatibility throughout instead.

This means a pair graph decides safety without enumerating beliefs. It does not by itself decide acquisition cost. For indefinite minimum worst-case upper-limit average cost, the viable beliefs form a finite perfect-information game: receiver chooses a safe action, Nature chooses a possible successor observation, and a read costs one. Every such infinite observation path has a native realization, by finite branching and consistency of all finite prefixes. The standard positional theorem for scalar mean-payoff games then gives an optimal stationary policy on beliefs. Two game edges per physical slot can be normalized with weight 2 on a read-choice edge and zero on the response edge. This is a reduction, not a polynomial-size cost algorithm.

## Skipping greedily gives rate 1 instead of the optimal 1/2

Use the seven states R,X,Y,U,V,P and, for a separate nontransitivity witness only, Q. Every state reports 0 except P, which reports 1. Unlisted labels are illegal. The main six-state part is:

- R: rX→X and rY→Y.
- X: c→X and a→U.
- Y: c→Y and b→V.
- U: d→U.
- V: d→P.
- P: d→P.

The root read can safely be skipped because X,Y share only words c^n, and those yield identical outputs. But then any following skip at belief {X,Y} would merge U and V; a subsequent d gives different outputs. Thus on repeated c, every following slot must be read forever. This is the worst case for the always-skip-when-safe rule.

Instead read at R. From X every future output is 0 so no more reading is needed. From Y skip once, then read at {Y,V}; a c returns to known Y, b leads to known V, and d leads to known P. After V or P is known, its only future label needs no reading. The worst-case upper-limit rate is at most 1/2. No better indefinite policy exists: if it skips at R then the rate can be 1; if it reads at R, Nature chooses Y then repeats c, and every skip must be followed by a read to distinguish the possible next outputs from {Y,V}. This proves the exact rate 1/2. Under the indefinite safety contract, the worst-case count in any H≥1 slot prefix optimized for that prefix is min(H−1, 1+floor((H−1)/2)); the first term skips R, the second reads at R. With a known terminal deadline and no continuation promise, compatibility can be weaker and the count need not match.

For nontransitivity add the separate output-0 state Q with only e→Q. U and Q are compatible, and Q and V are compatible, but U and V disagree after the shared label d. Pairwise safety is a graph of compatible pairs rather than a partition into interchangeable states.

## Scope and antecedent

With complete labels, a single future-output class gives [pathwise-optimal acquisition](https://branch-mathematics-bm.github.io/research/dynamic-closure/#finite-read-quotient). Here a read provides information about which labels can occur later, even though it cannot affect the immediate output or physical state. In BM terms it changes which continuation the receiver can assume, not what the underlying event actually does. The perfect-information game step uses the classical scalar mean-payoff results described by [Zwick and Paterson, The complexity of mean payoff games on graphs](https://www.sciencedirect.com/science/article/pii/0304397595001883).
