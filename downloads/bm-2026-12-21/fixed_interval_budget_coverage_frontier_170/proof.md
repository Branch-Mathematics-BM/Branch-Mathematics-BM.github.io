# Exact ambiguity-versus-budget frontier for fixed interval reports

December 20, 2026, 23:00 UTC. Exhaustive synthetic design comparison; frozen V1 unchanged.

## Why
The NOAA replay studies used a predeclared crossing interval, and the universal fixed-design test required four additional totals. When the budget is only one, two, or three, compare partial coverage without fitting to NOAA readings. Does the best set at a small budget extend to the best set at a larger budget?

## Contract and method
Reuse the 12-slot mask with six hidden positions and trusted half totals. Count each of the 4,096 binary words equally for this synthetic objective, not as an estimate of field frequencies. A word is ambiguous if there exists another legal word with identical base evidence and extra interval totals but a different alert label. More than one such counterpart still counts as one ambiguous word. Use the 21 distinct fixed effective interval types. Compare the alerts for lengths three, four, or both; no noise or adaptive queries.

As in run 162, each conflicting pair gives a mask of report types separating it. For a given word, ambiguity remains iff at least one of its pair masks is disjoint from the proposed set. Group words with identical families of pair masks and retain their multiplicities, so summing their multiplicities for unresolved families gives the exact objective. Enumerate every fixed set at each budget zero through four. Independently regroup selected winners and the greedy alternatives by directly computed interval evidence. Test all optimal sets at neighboring budgets for inclusion, rather than inferring a greedy gap from one tie break.

## Results
For the length-three alert, minimum ambiguous-word totals at budgets 0–4 are 1,593, 895, 434, 140, and 0. No optimum at budget one nests in any optimum at budget two; likewise no optimum at two nests in any optimum at three. A succession of single best additions gives 461 and 176 at those budgets, worse than the exact choices. For length four the optimum sequence is 945, 388, 192, 56, and 0, and the displayed greedy sequence matches it. Joint targets have optima 2,220, 1,225, 595, 216, and 0. The predeclared NOAA crossing interval leaves 1,507 joint ambiguous synthetic words versus the one-report synthetic optimum of 1,225. That does not show which interval works better on observational data; a prospective comparison needs its own fixed protocol. Standard comparator: exhaustive subset enumeration and direct grouping of evidence, versus forward greedy selection. No empirical replacement, speed, or universal greedy claim.
