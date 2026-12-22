# Exact cost of preserving joint bounds with two-sided report prices

## Why this was run
Run 219 prices the two directions of report bounds separately. A real count report can arrive as one purchase or retention decision, with a single cost for the full interval. Test when the sparse receipt can account for that bundle without double counting.

## Result
Assume a finite feasible distance matrix from a connected set of two-sided reports. A report on one pair supplies both directed inequalities for one nonnegative price. Within each forced-offset class, assume each report has either two tight sides or no tight side. There is no such restriction on reports between classes.

For each class, use a minimum spanning tree of its exact reports (both sides tight), with the report's price as edge weight. For each unordered pair of distinct classes, handle its zero, one or two indecomposable directed obligations. If there are none, pay nothing. If there is one, use the cheapest report with that tight side. If there are two, take the smaller of the cheapest single report having both tight sides and the sum of the cheapest prices for the two sides separately. A missing candidate costs infinity. Add these separate prices.

In a forced-offset class, every tight report in scope contributes both directions, so preserving all offsets is equivalent to connectedness of its selected tight reports. Any connected graph contains a tree of no larger price, so a minimum spanning tree attains the internal lower bound. As in run 219, a shortest path cannot take a non-tight edge, a tight path between vertices of one class cannot leave that class, and an indecomposable class-pair distance needs an actual tight crossing. A single report can serve multiple obligations only for its own unordered pair, and within that pair it can serve one or both. If the cheapest separate report on each side is the same report, the both-sides option avoids paying twice. Everything selected also suffices by the quotient reconstruction from run 218. If an internal report can be tight in just one direction, the spanning-tree argument does not apply; if one fee buys reports on multiple pairs, the pairwise price decisions can be coupled.

## Verification and scope
Compared with exhaustive whole-report subset selection in synthetic finite cases. Savings in the output compare optimal bundled pricing with separately paying the cheapest price satisfying each directed crossing obligation; they are not actual currency, storage, latency, or field-performance claims. No novelty claim. Frozen V1 is unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
