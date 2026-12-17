# Incremental deterministic quotient repair after a transition edit

Research run: 2026-12-17T12:30Z.

Why: a transition edit can make two saved native states distinguishable much later; test the smallest correct refinement when an existing prefix partition cannot be merged. Fixed finite total deterministic machine, unchanged state set, alphabet and native output labels. The old partition is stable under the old machine and refines its outputs. After a finite batch of transition edits, refine old blocks but do not merge any of them. We require the resulting compressed transition to be exact for every action word, including its old-prefix class at each stage; if the contract instead discards old prefixes, fresh native-output minimization can legitimately merge more states. Refining a code requires still knowing native state to append a suffix; no state recovery from already-lost native information.

## Exact repair


## Failure boundaries and replay
Take a chain of n−1 silent states ending at a silent self-loop and an isolated visible self-loop. Initially one silent prefix and one visible prefix suffice. Edit only the last silent state's successor to the visible state. All n states then have distinct first visible times, so the supposedly local edit causes n−2 additional splits. Conversely the included three-state witness has three old tags but only two classes under fresh new native-output minimization, so preserved prefixes can cost capacity even without an actual split. Rebuilding fresh and merging old prefixes is not a valid implementation of the append-only contract.

Incremental splitter queue, whole-machine refinement with the same old seed, and a direct product-state reachability oracle comparing old-prefix traces agreed on 127,360 ordered pair checks in 3,154 fixtures, including four length-scaled chains. Fresh output-only minimization used fewer tags in 422 fixtures; simple queue traversed 497 predecessor entries on the 32-state chain, showing why no optimized performance advantage is claimed.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
