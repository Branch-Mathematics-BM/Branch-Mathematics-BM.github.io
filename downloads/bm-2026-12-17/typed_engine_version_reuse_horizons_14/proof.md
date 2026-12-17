# Law-version certificate horizons on one state versus all states

Research run: 2026-12-17T04:30Z.

Why: a saved exact execution result may be reused under a different law only on its stated scope. Asking whether every future output matches for one saved native state is different from asking equality of the entire receiver map. Fixed old matrix A and new matrix B on GF(2)^d, one common nonzero binary output c at each time, start from same native x, no mode switches, no requirement to reproduce hidden state. Horizon means maximum t tested, includes t=0. No statistical evidence, approximate validity or security claim.

## Universal certificate
For all x, output equality is equivalent to cA^t=cB^t for all t. It suffices to compare t=0..d. If the first d rows under A are independent, they form a basis on which maps r→rA and r→rB act identically by matching the successor rows. If they are dependent, let r be the index of first dependence; earlier rows form an independent basis of an invariant span, and equality of successor rows through r again makes both actions identical on that span. Therefore an equivalent verification method is take a basis of the A-observable row span and test u(A−B)=0 for each basis row. Necessity holds because equality of output rows at adjacent horizons forces r(A−B)=0 for each old row. The equality transfers only for this receiver, not generally A=B or trace equivalence of native states.

## Single-state certificate
For a fixed x use the paired state (x,x), action diag(A,B), and difference output (c,−c). Its generated row span has dimension at most 2d; once successive rows become dependent it is invariant, so matching scalar outputs t=0..2d−1 suffices. A more instance-specific early exit is to build the paired forward state span until a dependency occurs and test that the difference output vanishes on its basis. Stopping at d based just on a saved state's observed values can miss a disagreement, even though d is valid for universal **row** comparison. Universal equality logically entails pointwise equality; comparing a short sample of a single state is a weaker test, which is why its safe worst-case horizon is longer.

Sharp shared witness: c=e_0, r=e_i maps to e_(i+1) under both laws for i<d−1, then A sends e_(d−1) to zero and B wraps it to e_0. Output rows first differ at d. On x=e_(d−1)^T, both see their first one at d−1; B next sees it again at 2d−1 while A stays zero. Both bounds are attained by the same pair, even with shared initial native state. Proof uses standard finite-dimensional span/realization arguments, not a novelty or optimized timing claim.

## Replay
All ordered pairs of 3×3 binary matrices with output e_0. Compare row evolution against direct column stepping from each native state to horizon 8; explicit first disagreement, not just width. 262,144 law pairs and 2,097,152 initial-state comparisons. 43,008 instances agreed through t=3 but differed later; the furthest was t=5, while a universal first difference never exceeded 3. Tested sharp witness separately in dimensions 1..12. Synthetic counts, not deployment rates.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
