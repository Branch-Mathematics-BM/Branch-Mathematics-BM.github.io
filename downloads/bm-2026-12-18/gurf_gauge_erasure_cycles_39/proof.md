# Missing plaquette readings: local cycles are not always genuine ambiguity
Run 2026-12-18 05:30 UTC. Replay revision gauge-erasure-cycles-1.0. Synthetic binary gauge field, seed 0x148f562b.

Why: if some face measurements are erased, local compatibility alone may allow impossible completions. Determine exactly which erasure shapes leave the face field ambiguous, including topology that local cubes cannot detect.

Contract: a periodic three-dimensional cubical lattice with binary link values. Plaquette bits are the GF(2) coboundary of the link field. The receiver is given surviving plaquette bits, promised consistent with at least one actual link field; the task is to recover erased plaquette bits, not the link field. Retain the specified periodic boundary and exact binary contract; there is no measurement noise or weighting.

Proof: differences of two compatible plaquette records are exact 2-cochains supported in the erased faces. On the dual torus a face becomes an edge; the cube parity constraints say its dual support is a binary cycle (each vertex has even incident degree, with self-loops counted twice). An exact 2-cochain is precisely a cycle of zero total winding in all three directions: using cellular duality, a link coboundary corresponds to the boundary of a dual plaquette, and H_1(T^3; GF(2)) has the three coordinate winding generators. Equivalently the cube constraints plus the three transverse plane checks characterize exact records. This is ordinary cellular homology; see Allen Hatcher, Algebraic Topology, https://pi.math.cornell.edu/~hatcher/AT/AT.pdf and gauge background Wilson https://doi.org/10.1103/PhysRevD.10.2445 .

Let G be the dual erasure subgraph (can include isolated vertices and parallel edges). Its cycle space has dimension E-V+C. For each edge give its three-bit seam mask. A spanning forest yields the winding of every fundamental cycle as edge mask XOR the two root-to-endpoint masks. If the rank of these triples is h, the exact ambiguity dimension is E-V+C-h. Every consistent surviving record has 2^(E-V+C-h) completions of its erased faces. Unique recovery occurs exactly when the winding map is injective on the erased cycle space. This can be decided by a spanning forest plus elimination of three-bit vectors in O(E+V) traversal operations. This is a graph specialization of the ordinary full coboundary-rank calculation and not a novelty or performance benchmark.

Boundary cases: one erased winding ring creates a local cube-compatible cycle, but its nonzero global winding makes it inadmissible as the difference between two actual link fields. Two disjoint parallel winding rings span two local cycles with the same winding; their sum has zero winding, and causes exactly one bit of ambiguity. A forest always gives uniqueness, but it is not necessary. The result does not recover the hidden winding of the original link field, and does not validate QCD, gluon flux tubes, or any physical data.

Verification: direct GF(2) link-to-face rank restricted to surviving rows was the independent oracle, also checked against explicit cube/plane constraint rank and the graph algorithm. Exhaustively checked all 4,096 erasure masks on a collapsed periodic 2×2×1 test lattice (self-loops handled explicitly), plus 12,000 seeded erasures on 2×2×2. Local cube-only analysis reported ambiguity incorrectly in 880 and 1,377 cases respectively. Neither count is extrapolated to a field or dataset.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
