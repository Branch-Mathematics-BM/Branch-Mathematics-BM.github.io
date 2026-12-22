# Minimum-cost preservation using existing bounds only

## Why this was run
Run 218 can create any tight pair bound. A sensor contract may instead permit only existing report edges, with uneven costs for retaining them. Test what separates cleanly and what cannot be replaced by a freely chosen equality cycle.

## Result
Assume a finite feasible shortest-path matrix D on a strongly connected directed graph and nonnegative independent edge prices. With only original edges eligible, the minimum total price to preserve D is a sum of separate obligations:

1. Within each forced-offset class, retain a minimum-price strongly connected spanning subgraph of its original tight edges. A singleton has zero internal cost.
2. For each indecomposable ordered pair of distinct classes, retain the cheapest original tight edge crossing that pair. No edge is needed for decomposable pairs.

An edge is tight when its original bound equals D between its endpoints. A non-tight edge cannot participate in a shortest path: replacing it by a shorter original path would strictly improve the total. The equality-class and indecomposability definitions are those of run 218. A shortest path within a class cannot leave it because appending the tight return path would produce a zero closed walk through another class. This proves the internal spanning obligation. A shortest representative-to-representative path for an indecomposable pair cannot pass through a third class; translating cross edges to representative coordinates preserves the total up to the endpoint offsets. Therefore such a path must use an original tight edge across that ordered pair. These obligations use disjoint edge sets. For sufficiency, connect endpoints within their classes via the retained tight edges, substitute the chosen cross edge for each required quotient bound, and use the quotient decomposition of run 218 to recover every distance. Nonnegative prices permit omitting all other edges without penalty.

For a bidirected tree within one equality class, both directions of every tree edge are indispensable because the associated cut has no other crossing. A four-vertex tree therefore needs six existing arcs where an unrestricted tight cycle needs four. The characterization does not claim an efficient optimizer for the arbitrary directed internal choice, and it does not cover bundled prices, new edges, or negative retention prices.

## Verification and scope
The synthetic replay compares the separate-obligation value with exhaustive whole-graph subset selection. It includes signed bounds but nonnegative retention prices, alongside the explicit tree control. This is a finite graph result, not a field deployment, latency, novelty, or physical claim. V1 is unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
