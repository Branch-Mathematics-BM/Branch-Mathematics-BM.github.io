# Run 395: Exact bounded modular-state receiver for relative measurements

## Why
Passport or Branch interfaces may exchange residue-valued relative readings instead of full integer states: for example, a wrapped counter or a clock phase combined with an absolute interval. A cyclic consistency check alone need not establish that any absolute state fits the bounds. Even a correct minimum and maximum of a target may hide unattainable intermediate residues or integer values. This pass derives an exact compact receiver with a constructive modulus-independent sweep rather than trying every possible counter phase.

## Contract
A connected finite undirected constraint graph has an oriented equation for each recorded edge u to v:
x_v−x_u = a_uv mod M,
where M is a fixed positive integer modulus, x_v is an unknown integer, and each vertex has a finite inclusive integer bound [L_v,U_v]. Edges may be stored in either direction, reversed offsets negated. All constraints are exact. A target is a signed integer linear combination y=sum_v q_v x_v with fixed integer coefficients. This model is a mathematical wrapped-state contract, not a deployed clock, system authentication, or adversarial security protocol. Limits include incompatible bounds, inconsistent cycles, and changes of modulus or graph, which require re-evaluation.

## Exact consistency and residual cells
Choose a root and propagate offsets p_v in {0,...,M−1}, p_root=0, along edges. If any edge disagrees with the propagated offset difference modulo M, no solution exists. Conversely if all edge differences agree, every solution of the modular equations has x_v=p_v+r+M k_v with a single shared root residue r in {0,...,M−1} and arbitrary integer k_v. This follows by following a path from the root; the converse is immediate from cancellation of r.

The absolute interval requires
lo_v(r)=ceil((L_v−p_v−r)/M) <= k_v <= floor((U_v−p_v−r)/M)=hi_v(r).
Equivalently both endpoint functions are floor((A−r)/M) for A=L_v−p_v+M−1 or U_v−p_v, respectively. Write A=M q+a, 0<=a<M. For r<=a the function equals q, and for r>a it equals q−1. Hence each endpoint changes at most once, at a+1 if that is less than M. Sorting at most 2n breakpoints together with zero and M partitions all integer root phases into at most 2n+1 cells on which every k interval is fixed. Within a cell all residues are feasible iff every lo_v<=hi_v; otherwise none is feasible. This tests global modular-and-absolute consistency without enumerating M residues.

Maintain the number of invalid vertex intervals, and update it when either bound changes. Maintain the target sums described below by subtracting the old vertex contribution and adding the new. Multiple changes at the same breakpoint are applied before recording the following cell. Each vertex has at most two events. This is an ordinary endpoint sweep with modular graph offsets; not a claim of novel modular arithmetic.

## Exact target extrema and an exact attainable-set family
Define C=sum_v q_v p_v and Q=sum_v q_v. At any feasible residue,
y=C+Q r+M sum_v q_v k_v.
Within a feasible cell, the k choices form a Cartesian product of integer intervals. Let A be the sum of the minima of q_v times its interval endpoints, and B the corresponding maximum sum. They are actually attained independently by the signed endpoint choices. For the integer cell [a,b], exact target extrema are
C+M A+min(Q a,Q b), C+M B+max(Q a,Q b).
The overall extrema are the min/max across feasible cells. This is exact for arbitrary integer coefficients, both signs and zero. It also gives actual residue/endpoint witnesses whenever a finite extreme exists. It does not assert the entire interval is attainable.

In the important balanced signed unit case, Q=0 and every q_v belongs to {−1,0,1}. Then the sum of signed integer intervals is exactly the complete integer interval [A,B]: negation reverses an interval, zero contributes the singleton zero, and Minkowski sum of two contiguous integer intervals is contiguous. Therefore the exact target set is the union over feasible cells of C+M[A,B]_integers. Merge overlapping or adjacent integer quotient intervals. This can represent holes even among outputs having the correct congruence. In general larger coefficients can create within-cell holes (for example, integer multiples from one vertex), and nonzero Q creates varying offsets across r; this replay only claims extrema for those queries, not exact set compression. Different target queries share the same feasible root residue and k choices, so independent target ranges do not establish joint attainability. Disconnected graphs would require one independent root residue per component and an appropriate subsequent combination; the implemented receiver uses a connected graph.

For fixed q queries, graph propagation costs O(n+e) modular operations. Endpoint sorting costs O(n log n). With per-event updates and per-cell extrema, target work is O(q n) arithmetic operations; exact quotient interval merging costs O(q n log n) if retained and sorted separately. The representation uses O(q n+n+e) words for a ledger of all feasible cells and target summaries, with integer bit complexity additional. It avoids a loop over M or all possible assignments, not the cost of long integer operations or arbitrary target-set enumeration.

## Worked counterexamples
In modulus five, four vertices share the same residue. Let the first two be in [0,4], the latter two in [4,5]. For y=x0+x1−x2−x3, only residues zero and four are feasible. Their assignments are (0,0,5,5) and (4,4,4,4), respectively. The exact attainable target set is {−10,0}. A minimum/maximum interval plus the correct congruence would incorrectly admit −5. The quotient interval union is [−2,−2] and [0,0], multiplied by five.

A separate incompatible cycle has x1−x0=1, x2−x1=1, x2−x0=3 modulo five. The first two imply 2, not 3. Large absolute intervals do not fix this contradiction.

## Verification
The seeded replay includes 400 small connected systems, varying modulus 2..8, vertex count 2..5, arbitrary integer intervals (including negative endpoints), random consistent trees with some extra edges made inconsistent, and both balanced signed unit and arbitrary signed integer queries. Two worked cases are added. An independent brute oracle enumerates the entire Cartesian product of absolute intervals, directly checks every original modular equation, and records actual root residues and target values. Every residue feasibility decision, all target extrema, and exact signed-unit set membership in both directions are checked.

Across 402 fixtures: 151,331 candidate assignments, 2,380 feasible assignments, 2,072 residue checks, 804 extremum checks and 1,044 exact set-membership checks. Forty-five fixture graphs have inconsistent modular cycles; 246 fixtures have at least one feasible absolute assignment. There is one quotient-hole fixture, the constructed example. Sweep events total 1,958 across the small cases.

The large synthetic fixture has n=512, modulus 1,000,000,000,039, signed unit and arbitrary integer targets. The sweep processes 1,024 endpoint updates and 1,026 cuts including both sentinels, with a single feasible cell. An independent slow oracle recomputes all vertex bounds at both endpoints of every cell; 1,051,648 per-vertex/check contributions verify feasibility and extrema, without scanning the trillion possible root residues. The balanced signed target is 1,316,049,380,135 exactly; the general target range is [2,607,484,933,122, 2,607,534,562,749]. These are synthetic structural counts, not a latency claim or benchmark against optimized modular solvers. All operations use exact BigInt arithmetic.

Run node replay.js for compact JSON, or node replay.js --full for all seed fixture constraints, cells, result summaries and exact quotient intervals. The saved compact output was verified by independent replay. No external observation, physical law, or BM-specific novelty claim is made.
