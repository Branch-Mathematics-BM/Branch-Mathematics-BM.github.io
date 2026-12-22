# Minimum tight pairwise bounds for a joint count receipt

## Why this was run
The exact retained-boundary summary in run 217 stores all ordered pair bounds. This run asks how many of those bounds must be written down if any valid tight pairwise inequality may be chosen. Deleting all seemingly redundant edges can fail when boundaries have forced offsets.

## Result and proof
Let D be a finite shortest-path distance matrix with no negative cycle. Group u,v when D(u,v)+D(v,u)=0; their variable difference is then forced. This is an equivalence relation by the triangle inequalities and nonnegative round-trip costs. Select one representative per class. Within a nontrivial class of size m, use a directed cycle of m tight edges; its total is zero because each edge is the difference of two offsets from the representative. These cycle constraints force all offsets. Between two distinct classes A,B, using representatives a,b, retain the tight inequality only if no third representative c satisfies D(a,b)=D(a,c)+D(c,b).

In the quotient, any nontrivial zero-weight directed cycle would make its vertices equivalent: a path around the remainder gives the reverse bound and the round trip cannot be negative. Thus among shortest paths between two representatives there is a longest one in number of edges, with no repeated vertex. If an edge in it had a third-class tight decomposition, inserting the intermediate vertex would create another shortest path with one extra edge. That insertion cannot create a cycle: any cycle in a shortest walk must have zero weight. Hence the longest path uses only retained edges. Combined with the forced offsets this reconstructs every original distance.

For minimality, any representation by selected tight pair edges that preserves D must provide tight paths inside an equivalence class. They cannot leave the class: a tight path from u to v followed by their tight reverse yields a zero closed walk, whose intermediate vertices have zero round-trip distance to u. Each class of size m>1 therefore needs at least m internal edges for strong connectivity. Each indecomposable ordered class pair requires an edge between those two classes, since any tight path via a third class would give its missing decomposition after translating offsets to representatives. This proves the sum of these lower bounds is attained. Cross-class endpoint choices and internal cycles need not be unique. If edges are restricted to a preexisting sparse graph, or priced unequally, the minimum can differ.

## Verification and scope
Compared full distance matrices on 3,600 seeded synthetic graphs; 39,482 retained-edge removal checks and 154,489 smaller-subset checks on small graphs. The all-equal control retains a cycle even though any individual edge of the complete matrix is redundant by itself. This is a finite difference-constraint result, with no new physical, field-performance, or novelty claim. Frozen V1 is unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
