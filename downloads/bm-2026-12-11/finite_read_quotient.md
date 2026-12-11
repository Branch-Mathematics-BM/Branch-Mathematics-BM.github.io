# Exactly which event labels a finite receiver must acquire

A finite deterministic state machine has a known initial state, an output attached to each state, and a transition for every state and every label of a fixed finite alphabet. Every label is allowed at every step. Before each transition, a receiver chooses whether to read the current label or skip it and then must report the exact new state's output. Skipped labels are never recovered; no separate observations are available. This is a label-acquisition result, not a claim that existing field or hardware data produce these savings.

## Output equivalence and the exact rule

For remaining continuation depth d, states are equivalent at depth d if they output the same now and after every word of at most d labels. For indefinite continuation, use agreement after all finite words. Compute depth zero by partitioning by output. Refine one round at a time by the vector of successor classes under every label, retaining output equality; when no further split occurs, the partition is stable and is the indefinite equivalence. On a finite graph this terminates.

For a receiver promising r further exact outputs, all states consistent with what it knows must be in one depth-r class. Otherwise two possible states disagree after a common word by the deadline, even if it reads every future label. In an indefinite receiver the same necessity uses the stable classes. This argument includes equality of the current output, which the receiver has already had to report.

**Exact policy:** with r upcoming outputs (including this next slot), compare the depth-(r−1) classes of all label successors of the current depth-r class. Skip exactly when they all lie in one class; otherwise read. Track the resulting class and report its common output. In an endless run use the stable partition for both steps.

If successor classes differ, skipping would leave two histories in different classes. Both are legal continuations of any representative in the current class, and reading every later label still cannot repair the distinction. So every correct policy must read at that slot on that true trace. If all successors share a class, a read cannot improve knowledge of the class or alter future allowed labels. The policy therefore minimizes total acquisition count **on each event word**, both in the indefinite contract and, separately, with a known finite horizon. The finite and indefinite policies can differ near the end.

## Exact worst-case long-run fraction

On the stable quotient, assign each source class weight 0 for skip or 1 for required read. The supremum over infinite input words of the upper-limit average read fraction is the maximum reachable directed-cycle mean of those weights. A finite prefix can be reduced to a simple path by deleting cycles; each deleted cycle has mean at most the maximum, and the remaining path is bounded in length. Reach a maximizing cycle and repeat its corresponding label word for equality. This uses the classical cycle-mean computation on the quotient and proves an acquisition bound, not a new graph algorithm.

## A nonconstant half-rate example

Use states A(0), B(0), C(1), with labels 0 and 1. From A or C either label leads to B. From B, label 0 leads to A and 1 leads to C. Start in A.

The receiver can skip every arrival at B and must read every departure from B. The exact count over H slots is floor(H/2) for both finite and indefinite contracts in this example. Outputs are not constant: the chosen label on a departure from B decides whether the output is 0 or 1. Neither an external reset nor samples from an actual orchard are assumed. All three states lie in distinct output-equivalence classes even though A and B report the same current value.

## Boundary and antecedents

If a label is not always legal, common words need not distinguish states by an equivalence relation, and an optional read may reveal which future labels are possible. The proof above does not carry over to that case. It also does not infer the raw label, minimize arbitrary hardware energy, or assert that the output-equivalence class is a unique minimal implementation under external clocks.

Classical background: [Moore, Gedanken-experiments on sequential machines](https://www.cs.cmu.edu/~cdm/resources/Moore1956-gedanken-experiments.pdf) for distinguishing future output behavior, and [Karp, A characterization of the minimum cycle mean in a digraph](https://www2.eecs.berkeley.edu/Pubs/TechRpts/1977/ERL-m-77-47.pdf) for the cycle computation (negate weights for maximum). In BM terms the class is the Seed needed for this exact output continuation contract, not a replacement for the original event log.
