# Sharp three-provider report counts at every prefix-graph size

December 20, 2026, 22:00 UTC. Finite synthetic receipt design; frozen V1 unchanged.

## Why
Run 167 showed six reports suffice at five vertices to survive losing any one of three providers. Determine the exact report count for every number of contracted prefix vertices.

## Proof
Use the same fixed interval model with trusted initial contiguous block counts. For N contracted prefix vertices and a fully lost named provider, surviving reports identify the hidden word iff their prefix graph stays connected, by the provider-cut criterion. Assume N≥2. Each of the three possible deletions leaves at least N−1 reports. Every original report survives exactly two deletions, so 2m≥3(N−1), or m≥ceil(3(N−1)/2).

For odd N, pair up the N−1 non-root vertices. Each pair forms a triangle with the root. Assign one of its edges to each provider. Removing any provider leaves two edges in each triangle, a connected path still meeting the root. The full surviving graph is connected. For even N, apply the triangle construction on N−1 vertices, then join the last vertex to existing vertices through two reports with different providers. At least one link remains. The counts exactly attain the bound. For N≥3 all effective pairs can be distinct: join the extra vertex to the root and a distinct non-root vertex. For N=2 two distinct providers must report the same effective pair; one report or forbidding repeats makes the guarantee impossible in that two-vertex case. The providers' report loads differ by at most one in the construction. N=1 needs no reports.

This is a full reconstruction result, which suffices for any downstream alert. It need not be a lower bound for an arbitrary single alert; it does not correct a completely wrong unlabeled provider, and cost is report count, not dollars. Graphs can be realized by contiguous interval reports as in run 165.

## Verification
Check all three deletion choices through 19 vertices and 524,268 cuts. Directly verify full binary-word identifiability through eight hidden slots (one trusted whole-block count), including all three possible provider losses. The standard comparator is spanning connectivity and a double-counted edge lower bound, not a measured network or sensor study.
