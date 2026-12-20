# Two counters suffice between any number of reorderable alert buffers

Run 132 | 2026-12-20 03:30 UTC | Passport Mathematics / applied alert receiver | synthetic exact checks | V1 unchanged

**Why.** A two-buffer calculation showed that moving the discard boundary can change the exact number of reads needed. To compare more than two buffers without keeping all old partial traces, find a boundary summary that preserves the optimal zero-error reading problem.

**Model.** A fixed partition of a binary trace is known. Bits can be queried in any order within the current buffer; moving to the next buffer permanently discards unread bits from the old one. Previously observed bits may be remembered. No readings are linked by hidden aliases, external constraints or a probability law. The task is to decide whether there is a length-\(k\) low spell, where 1 means low.

**Boundary receipt.** For each already closed prefix, feed two completions into the ordinary capped trailing-length automaton. In the lower completion, all unqueried bits are zero; in the upper completion, all are one. The automaton state is the current trailing run length until a length-\(k\) run appears, after which \(k\) is absorbing. Store only the two states \((L,U)\). On reading or closing a partially queried later block, apply its least completion to \(L\) and its greatest completion to \(U\). Positionwise monotonicity of the alert predicate implies the lower and upper runs are respectively the minimum and maximum alert answers over every compatible completion. Both are attainable because the unknown bits are independently unrestricted. This remains true after appending any future partial evidence. Hence any old prefixes with the same summary have the same forced-answer status for every such continuation. Future possible read outcomes do not depend on discarded observations under this model, so the complete minimax problem at a boundary is unchanged by replacing the past with the summary.

The resulting minimax state is the active buffer index, the boundary pair and the active buffer's local ternary observation pattern. Stop when all completions agree. Otherwise compare moving irrevocably to the next block with querying each as-yet-unread active position (one plus the worst child cost). A dead end with conflicting completions is not a successful policy. For example, with \(k=3\), prefixes \(011\) and \(0?1\) have the same upper state but differ after suffix \(10\) (forced yes versus unresolved). Prefixes \(00?\) and \(0??\) have the same lower state but likewise differ after that suffix (forced no versus unresolved). Using just one of the two extremal states is not generally sufficient.

**Verification and comparison.** Compared against exact minimax on entire global ternary traces, using direct string containment as that baseline's forced-answer test. Costs agreed for 1,798 buffer/threshold contracts, including all partitions through length eight and five additional partitions through length twelve. Memoized state counts totaled 602,207 for the pair method and 4,169,144 for the explicit reference across these contracts; the pair method used fewer states in 1,727. For \(4+4+4\) slots with target four, both found a worst case of ten reads, versus 2,247 and 443,304 memoized search states respectively. These are implementation-specific counts, not measured times or a comparison to all optimized solvers. Two extremal states do not preserve alarm counts, reconstruct missed bits, or cover aliased omissions or additional observation constraints.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
