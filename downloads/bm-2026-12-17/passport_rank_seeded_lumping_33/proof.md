# Rank-seeded stochastic Passport refinement

Research run: 2026-12-17T13:30Z.

Why: Test whether a newly stochastic transition law can preserve issued Passport prefixes without separately revisiting each old tag whose transition mass changed. Concrete edge adjacency is not a substitute for transition mass: different support can have identical block mass, and identical support can conceal a broken tag.

Contract: Finite fixed states, fixed finite set of actions, and fixed rational row-stochastic kernels U_a. Issued partition P is immutable as a prefix; find its unique coarsest refinement Q that is strongly lumpable for each action: from every state with the same Q tag, the probabilities of transitioning to each Q tag agree under each action. Fixtures use common integer denominators; denominator cancels in comparisons. This does not claim that a coarser forecast or observation-only contract requires the same width. No sampling, fitted rows, hidden switching modes, or production authorization claims.



For each popped splitter S, split every current block jointly by the exact masses U_a 1_S for each action (implemented by successive mass grouping). Keep an immutable S while processing all actions. If a split parent is pending, replace it by all children. Otherwise add all but one largest child: its indicator is the parent minus the other children. At every step the current block indicators lie in the span of pending sets, the active immutable set, completed splitters, and K. Completed splitter images are constant on the current partition and remain so under finer partitioning. At exhaustion linearity makes every final indicator image constant on final blocks, proving strong lumpability. A split cannot separate a class of any strongly lumpable refinement of P: each splitter was itself a union of classes of that refinement. Thus the result is coarsest. The old transition table is not required to run this test; the randomized fixtures independently verify their old laws were stable before edits.

Established baseline: Valmari and Franceschinis, [Simple O(m log n) Time Markov Chain Lumping](https://research.uniupo.it/en/publications/simple-om-logn-time-markov-chain-lumping-2/). The lumping criterion and smaller-half idea are classical. This experiment is about a narrower initial certificate under the same issued-prefix contract. It compares all-old-tag seeding, seeding every discrepant tag, exact rank seeding, full signature refinement, and direct exhaustive partition enumeration. It does not compare timing to the optimized paper algorithm. Computing the basis incurs real cost not measured by splitter pops. This reference implementation deliberately uses dense scans and fraction-free BigInt elimination, not an optimized solver.

Results: All methods agreed across 1,400 seeded fixtures, with independent exhaustive partitions on 800. Exact linear seeding started with 478 splitters versus 919 for all nonzero discrepancies and 4,749 for all old tags. Total pops 992 / 1,433 / 5,263. The crafted one-edit 20-state fixture had 19 nonzero discrepancy columns but rank one; smaller-half runs used 2 versus 20 pops and all ended at 20 tags. Thus a short diagnostic certificate does not imply that the final Passport stays small.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
