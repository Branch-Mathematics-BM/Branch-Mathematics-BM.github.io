# Run 156: Incremental interval constraints and explicit contradiction receipts

December 20, 2026, 15:30 UTC. Finite synthetic Passport interval contract; frozen V1 unchanged.

## Why
Run 155 computed graph closures for fixed reports. Test whether a new interval bound can reuse the previous closure and provide a concrete explanation when incompatible.

## Proof
Use prefix-count constraints from run 155. Start with a feasible graph and exact all-pairs shortest distances D. Insert the directed constraint u→v with integer weight w. It creates a negative cycle exactly when w+D[v,u]<0: any new negative cycle must use the new edge, and a simple negative cycle uses it once; conversely the edge plus an old shortest return path is a negative cycle. The stored row D[v,*] recovers such a path by searching old edges tight for that row, meaning D[v,y]=D[v,x]+weight(x,y). Some shortest simple path consists only of tight edges. Verify the resulting edge IDs form a closed walk and their integer weights sum to a negative value. This is a contradiction certificate and need not be a minimal conflicting family.

If feasible, D'[i,j]=min(D[i,j],D[i,u]+w+D[v,j]). A shortest walk can be shortened to a path with at most one use of the new edge by removing nonnegative cycles. Conversely both candidates occur as walks, so equality follows. If w≥D[u,v], all distances are unchanged by the triangle inequality. Redundancy and contradiction are decided by constant-many table lookups; writing a changed closure requires at most quadratic work in vertex count. The replay separately extracts a witness on rejection by searching tight edges; its simple scanning implementation is not optimized. A complete two-sided new report can stage both directed updates and commit only if both succeed; deletions or expiration require different maintenance. An alert result requiring additional no-alert edges still has to check those constraints; this is a graph update primitive, not a new sensor predictor.

## Verification
For 2,000 deterministic start graphs with binary increment edges, submit 16 synthetic upper or lower bounds, maintaining the previous feasible graph when a proposal is rejected. Compare each accepted incremental closure to independent Floyd–Warshall recomputation and verify its integer potential. Independently check every rejected proposal's concrete negative cycle. The conventional comparators are shortest path insertion and full recomputation. Counts are synthetic proposed bounds, distance comparisons and witnessed cycles, not latency or observational performance.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
