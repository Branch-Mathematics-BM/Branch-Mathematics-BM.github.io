# Passport deterministic repair: edit-seeded smaller-half refinement

Research run: 2026-12-17T13:00Z.

Why: The previous deterministic repair test preserved every issued tag as a prefix but could schedule both halves on every split. Ask when the changed-target initial queue can be combined with classical smaller-half scheduling, and compare against both the straightforward repair and an all-block-seeded smaller-half baseline under the SAME old-prefix requirement.

Model: Finite complete deterministic transition tables over a fixed finite alphabet and a fixed concrete state set. An issued partition P is stable for the old table T. The new table U may change any transitions but the old tag must remain a prefix. Find the coarsest U-stable refinement of P. Not an insertion/deletion, changed-alphabet, nondeterministic, stochastic, or executable rollback result. Numeric block indices in the fixture represent tags up to renaming, not serialized production passports.

Algorithm: Seed old destination blocks on both sides of each edit whose old and new successors lie in different P blocks. For a popped immutable splitter set S, split current blocks by the new preimage of S for every symbol. On splitting a pending block, replace it in the queue by both children. If it was not pending, add only a smaller child (either one in a tie). Baseline 1 queues both children even for a nonpending parent. Baseline 2 uses smaller-half but seeds all old blocks. All start from P, not just original output equality.



Baseline: [Hopcroft's original automaton minimization report](https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf). Smaller-half scheduling is classical, not a new algorithmic idea or a claimed speedup over optimized Hopcroft. The specific comparison isolates old-prefix and edit seeding. Both seeded methods still build a full inverse index here.

Verification: 2,340 seeded small fixtures; full simultaneous signature refinement, independent pair distinguishability reachability (130,260 ordered pairs), and all three worklist versions agreed. Across those fixtures 259 seeded smaller-half runs had fewer incoming-edge touches than seeded both-child, 2,081 tied, and none had more (observational counts, not a universal dominance claim). Total edge touches were 18,800 / 19,534 / 33,359 for seeded small / seeded both / full small. 198 fixtures had an empty changed-target queue. On the crafted 1,024-state one-edit chain, seeded smaller-half and full smaller-half both took 2,046 touches, versus 523,777 for seeded both-child. This is a case against the simple queue, not evidence of improvement over an optimized algorithm. No latency measurements. Four chain cases checked against full signature refinement.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
