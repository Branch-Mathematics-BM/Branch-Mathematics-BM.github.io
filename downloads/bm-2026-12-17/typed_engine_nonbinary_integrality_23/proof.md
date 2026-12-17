# Typed engine: nonbinary Passport receipts can admit fractions but no whole records

Research run: 2026-12-17T17:30Z.

Why: The preceding transportation slice showed that with one binary axis real feasibility implies whole-record feasibility. Test that assumption against a known nonbinary counterexample and reconcile what a receiver may claim about a coarser export.

Input provenance: [De Loera and Onn, All Linear and Integer Programs Are Slim 3-Way Transportation Programs, Example 2.2, printed page 809](https://www.math.ucdavis.edu/~deloera/researchsummary/universalitytransportation.pdf#page=4), reproducing Vlach's example. The program transcribes only the three small numeric matrices. Axis order 6×4×3; first matrix indexed [b,a], second [c,a], third [b,c]. These are synthetic benchmark counts, not field observations. No claim of discovering a new example or proving dimensional minimality.

Exact verification: Zero sums force cells to zero by nonnegativity. The remaining 24 cells participate in 36 positive two-cell lines, each requiring sum one. Make a graph with cells as vertices and lines as edges. Each edge translates to x_j=1−x_i. The connected graph contains a checked nine-edge odd cycle; on an odd cycle iteration forces x=1/2, which then propagates to the entire graph. All 24 halves satisfy the given margins (total 12), so this is exactly one feasible real array and there is no whole-record array. With all margins scaled by a positive integer m the same reasoning forces every supported count to m/2, hence whole-record completion exists precisely for even m. Separate direct exhaustive integer search with line bounds agreed on eight scales. Script prints the odd cycle as zero-based coordinates, not just a solver failure.

Coarsening test: Independently aggregate the fractional feasible array into binary labels on any one chosen axis. Enumerate all nontrivial bipartitions up to label swap (31 for the six-level axis, seven for the four-level axis and three for the three-level axis). All 41 projected marginal triples admit whole-record completion by independently constructed unit-augmenting binary flows, despite the original triple being impossible over integers. A coarsened compatible Passport therefore certifies only its declared contract, not that the underlying finer whole records existed. This result does not imply every coarsening of arbitrary incompatible real receipts is feasible. No runtime benchmark or statistical inference.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
