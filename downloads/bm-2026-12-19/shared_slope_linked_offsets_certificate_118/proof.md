# Shared calibration with linked offsets: few readings can require many constraints

Run 118 | 2026-12-19 20:30 UTC | Passport Mathematics / adversarial verification | synthetic exact checks | V1 unchanged

**Why.** Four readings can certify incompatibility with separate sensor offsets. A calibration audit may also use constraints relating sensor zero points. Test whether a short list of readings still gives a short explanation when those constraints count as evidence too.

**Model.** Reading \(i\) gives \(L_i\le s x_i+b_{g_i}\le U_i\) at a known position and group, with an unknown shared real slope \(s\). Each directed link \(u\to v\) with weight \(w\) asserts \(b_v-b_u\le w\). Bounds are exact, finite, and non-strict; missing links impose no constraint.

**Projection and proof.** If the offset-link graph has a negative cycle, it is infeasible independently of the readings. Otherwise let \(d(u,v)\) be its shortest path length, infinite if unreachable. Then exactly the allowable slopes satisfy
\[
(x_i-x_j)s\le U_i-L_j+d(g_i,g_j)
\]
for every ordered reading pair \(i,j\) with a finite path. Necessity follows by combining the upper bound on \(b_{g_i}\), the path bounds, and the lower bound on \(b_{g_j}\). For sufficiency add an origin node. Give it an outgoing edge to \(g_i\) of cost \(U_i-sx_i\) and an incoming edge from \(g_i\) of cost \(-L_i+sx_i\) for each reading. A simple directed cycle either avoids the origin, or uses one edge out, a link-only path, and one edge back. The stated inequalities rule out negative cycles of the latter kind because every path costs at least its shortest-path distance. The former kind was excluded already; all cycles decompose into simple cycles. Shortest distances from a new source joined to each vertex by a zero edge produce feasible potentials, and shifting the potentials sets the origin to zero.

**Certificates.** If the links alone are consistent, the projected slope set is the intersection of closed one-sided bounds. An impossible constant inequality uses one reading pair and one link path. Otherwise an incompatible lower and upper bound use at most four readings and two link paths; choose shortest simple paths and keep the underlying links as provenance. This bounds the number of readings but not the total number of input statements. For any positive chain length \(k\), let links be \(b_{j+1}\le b_j\), and at position zero require \(b_0=0\) and \(b_k=1\). Any one link deletion, or either reading deletion, restores feasibility. Thus the explanation can require every link, even with only two readings. A bound derived from a path should not be published as if it were a direct measurement.

**Verification and baseline.** Computed the slope interval using shortest-path closure and compared it against direct enumeration of simple cycles of the original augmented graph, without precomputing paths in the latter. All 786,432 fixture intervals and feasibility outcomes matched, including disconnected graphs and cyclic link contradictions. The 2,191 graph-only failures count distinct graphs out of 4,096; the main fixture count includes 192 reading layouts per graph. Removing each statement restored feasibility in every tested chain from 1 through 12 links. The standard difference-constraint baseline explains the result; no runtime advantage, field validation, or mathematical priority claim. This does not apply unchanged to nonlinear calibration, random coefficient uncertainty, or strict inequalities.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

Standalone [program](replay.js) and [raw output](result.json).
