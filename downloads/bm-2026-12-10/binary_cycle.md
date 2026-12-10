# Binary cycle grafts: decide a row, realize it, then test continuation

## 1. An exact test for one successor row

Fix a current native state and one common legal request. Branch i must emit a binary next state with prescribed probability p_i of 1. Each edge of a connected graph with exactly one cycle specifies forbidden pairs of next states. This section tests one conditional joint distribution; it does not approximate path laws by independent edge samplers.

For an oriented edge (i,j), let d be the probability the two successors disagree. The edge table is uniquely determined by p_i,p_j,d:
```
  00: 1−(p_i+p_j+d)/2       01: (p_j−p_i+d)/2
  10: (p_i−p_j+d)/2         11: (p_i+p_j−d)/2 .
```
Begin with the interval [|p_i−p_j|, min(p_i+p_j, 2−p_i−p_j)] and impose a zero for each forbidden cell. Let [l_e,u_e] be the resulting interval, possibly empty. Any empty interval rejects. Otherwise, on the unique cycle C, the exact remaining condition is
```
min over odd-cardinality F⊆C of [Σ_{e∈F}(1−l_e) + Σ_{e∉F}u_e] ≥ 1.
```
The minimum and a failing subset are found by a two-state even/odd dynamic program over the cycle; use a backpointer at each edge. This takes linear arithmetic work in the number of edges, not a bit-complexity claim. Tree attachments only need their nonempty edge rows and can then be sampled conditionally outward from the cycle.

**Why this is exact.** Add a hub pinned to bit 0 and join it to each rim vertex. On spoke edges the cut coordinates are p_i; on the rim they are d_e. This wheel is planar and hence has no K5 minor. The cut polytope theorem of [Barahona and Mahjoub](https://www.lamsade.dauphine.fr/~mahjoub/Papers/BM86.pdf) describes the convex hull by edge bounds and chordless cycle inequalities on this graph. Hub triangles give precisely the edge-table nonnegativity constraints above. The only other chordless cycle is the rim (for a triangle rim, the rim itself is one of the triangles). Its inequalities require distance at least one in ℓ¹ from every odd Boolean corner. A convex combination of cuts is a joint bit law by choosing the representative of each cut with hub bit zero, and conversely.

The open unit balls of the odd corners are pairwise disjoint: distinct odd corners differ in at least two coordinates. The interval box of rim d values is connected. If the whole box is ruled out by the union of the balls it must be contained in one ball. Its maximum distance from the corner F is exactly the displayed sum for F. Compactness gives strict inequality when the whole box is in an open ball. This proves necessity and sufficiency. It also gives an exact point construction: test the lower corner of the box by the same parity DP with l=u. If it is in one open ball, travel along a segment in the box towards the point farthest from that particular center, stopping at distance one. At that boundary point all other odd centers are at distance at least one by the triangle inequality. If the worst sum was below one, report the offending odd subset rather than attempting construction.

For example p=(0.4,0.5,0.6) with Y0≤Y1≤Y2 and Y2≠Y0 forces d=(0.1,0.1,1). All three edge tables exist, but the minimum distance is 0.2, so no joint row can return those three conditional laws.

## 2. A sampler for the accepted row

If the test finds d, convert to fixed rim edge tables. Cut the edge between the last and first vertices and form the layered two-node-per-layer path network, with edge capacities equal to the path pair table cells. Seek the component of mass with first bit 1. Its source is node 1 at layer zero, with mass p_0. The sink demands at the two final nodes are the column of the closing edge table where the first bit is 1. These demands sum to p_0. A max-flow test on that network succeeds exactly when the chosen rim tables extend: any joint law gives the required flow on all path edges. Conversely when full flow is achieved the residual path-edge tables give the component with first bit 0. Conservation and that component's terminal requirements follow by subtraction since the original tables agree on all singleton marginals.

Draw the first bit; then walk the path using the corresponding flow component, normalizing each outgoing row by the mass at the current node. Zero-mass nodes are never sampled. The generated pair tables are exactly the input edge tables, including closure back to the first bit. This isn’t a claim of linear-time max flow or constant storage for the whole compiled row. It is a construction of a **lawful Interaction**, distinct from the decision certificate or a list of independent samplers. The one-row theorem concerns a single conditioning context.

## 3. Why repeating the test can create a global condition

Take a cycle of odd size n=2k+1. Each Branch can be in a start mode H or L, or a terminal bit value. Initial edge compatibility admits all start-mode pairs; terminal pairs forbid adjacent 1s; mixed start/terminal edges are forbidden. The sole request takes every start mode to a Bernoulli terminal bit (the bits themselves then absorb). Set
```
epsilon=1/(2n²),    p_H=k/n+epsilon,    p_L=k/n−(n−1)epsilon.
```
All-H is impossible because any independent set of terminal 1s on this cycle contains at most k vertices, but n p_H > k. Every input with at least one L is feasible. To see this first take exactly one L, relabeling its index by rotation. Use maximum independent sets consisting of k successive vertices in cyclic order with step 2. In that order the desired marginal vector p has one low entry and n−1 high entries. A mixture of length-k windows starting at index i with weights w_i has window sums at site j equal to the sum of w_{j−t} for t from 0 to k−1. Its successive differences are w_j−w_{j−k}. Solve the recurrence w_j−w_{j−k}=p_j−p_{j−1}: step k visits every index (gcd(k,n)=1), and the two nonzero jumps are ±n epsilon, so the solution exists and its range is n epsilon. Shift weights so they sum to one; the minimum is at least 1/n−n epsilon=1/(2n). The resulting window sums have the target differences and total k, hence equal p. Additional L sites are obtained by thinning their terminal 1s independently, which preserves the absence of adjacent 1s. Every terminal row is absorbing, so the surviving relation is already a continuation fixed point.

The all-H rejected start has every proper projection extendible to an accepted start: put an L outside the projection. Thus **no conjunction of constraints on proper subsets of the original start coordinates** can express this fixed point, even though the original contract was entirely pairwise. This is an unbounded arity requirement on that representation, not a claim that a one-bit distributed computation cannot test the rule. A shared OR of the propositions 'this is L' does test acceptance. That OR bit alone, if it replaces the start modes rather than supplementing them, cannot specify each terminal marginal: two accepted starting vectors can disagree at a vertex, requiring p_H in one case and p_L in the other. Acceptance and an executable continuing Root are distinct.

## BM path

The Problem asks to join Branches under a shared request. Edge Leaves retain the conditional pair tables; the row witness compiles them into one realized Tree with the specified marginals, or the odd subset explains the rejected Interaction. A receiver that requests only acceptance can sometimes use a compact summary. A receiver continuing the joint process needs a Seed that preserves enough of the native context to sample the next law; pairwise start legality alone does not ensure that. Classical baselines are the cut polytope theorem above and ordinary capacitated flow; the scope here is how their exact certificates fit the one-row, law-sampling, and continuation contracts. No priority claim.

The standalone replay checks a rejecting triangle, exact sampled-flow edge masses on constructed feasible inputs, and all window sums and independent-set constraints for odd lengths through 255. It validates finite arithmetic, not the polytope theorem itself.
