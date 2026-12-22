# Exact count ranges under overlapping sensor quotas

## Why this was run
A sensor alert engine may receive overlapping reports of how many positions were not low, with some reports exact and some bounded. This run tests how to determine the sharp range for a newly queried interval and produce complete readings that attain both ends. It separates a range for one query from joint attainability across queries.

## Method and proof
Represent the binary selected positions by prefix counts S_0 through S_n. Quota [L,U] on the half-open interval [a,b) gives edges a→b of weight U and b→a of weight -L, encoding S_v-S_u≤w. Adjacent bounds 0≤S_{i+1}-S_i≤1 give edges in both directions. Pin positions, if needed, by equal adjacent lower and upper bounds. Preventing a sustained low spell of length k is a lower quota of one non-low position in each relevant k-window.

All vertices are reachable from every vertex via adjacent edges. A negative cycle means infeasibility by summing the corresponding inequalities. Otherwise shortest distances from any vertex satisfy every inequality and are integer. Subtracting the potential at position zero and taking adjacent differences returns a valid binary completion. For query [a,b), the shortest a-to-b distance gives a provable upper bound, attained by potentials measured from a; negative shortest b-to-a distance gives the lower bound, attained by potentials from b. Each bound can be certified by the weight of a shortest path; the implementation checks the attaining completions rather than exporting path objects. Any integer between these bounds can be forced by adding two edges for the exact count. Neither new edge can close a negative cycle with only old edges because the requested count lies within the bounds. A simple cycle using both new edges has weight zero. Thus the exact-count extension is feasible, with an integer witness from the same construction.

The construction is the classical prefix-count difference-constraints method, with Bellman–Ford as the baseline implementation, not a claim of a new shortest-path algorithm. In the joint control two positions have total one; either position separately can be one, but they cannot both attain their maxima together. The result applies to simultaneous interval quotas, not arbitrary noninterval subsets or unmodeled outage processes. It does not optimize weighted cost. Synthetic checks only; V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
