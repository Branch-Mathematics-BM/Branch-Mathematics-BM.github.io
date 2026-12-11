# One-bit Root updates when a profile can change

11 December 2026. Scoped Branch Mathematics supplement; V1 is unchanged.

## Receiver contract

The old Root label is r in a finite, nonempty set. Each fibre has states (r,0) and (r,1). A named request a acts by

    (r,b) → (V_a(r), b XOR s_a(r)),

where profile update V_a is total and deterministic but need not be reversible. The receiver decoding b sees the current r. The auxiliary tag updater sees only the current tag, a, and optional context c_a(r) from the **pre-update** profile. Without context, use a constant. The initial tag is assumed available. The requested bit must be exact after every legal word. This contract is different from asking the tag to retain or report the profile itself.

## Exact two-tag criterion

A one-bit tag is sufficient if and only if the following system has a solution over the two-element field. There is an orientation e(r) for each r and an action bit g(a,c) for each occupied request/context pair:

    e(r) XOR e(V_a(r)) XOR g(a,c_a(r)) = s_a(r)    for every r,a.

Necessity: the same profile has two distinct decoded bits, so the two tags must be used bijectively in each fibre. Thus tag h(r,b) = b XOR e(r). Within one request/context, the native update maps the two bits in each source fibre into two distinct bits in the same target fibre. The common tag updater must therefore either fix or exchange its two labels, i.e. toggle by g(a,c). Substitute in the required commutation equation. Sufficiency: define h, let the updater XOR g, and let the decoder XOR e of its current profile. The displayed equation gives exact continuation for one request, then induction for all words. One tag is impossible.

Gaussian elimination returns either a valid orientation and update table or a certificate: a set of original equations whose left sides cancel and whose right sides XOR to 1. The certificate can be checked by adding only those original equations. This detects incompatibilities across both parallel requests and profile transitions, without checking histories one at a time.

For a proposed g, label each edge r—V_a(r) by s_a(r) XOR g(a,c_a(r)). An orientation exists exactly when corrected parity is zero around every cycle of this undirected multigraph, including loops and two-edge parallel cycles. Necessity follows by telescoping. For sufficiency, choose one orientation at a node of each connected component and propagate across a spanning tree; all remaining edges are consistent exactly when their fundamental cycle has even parity. This is the classical [signed-graph balance criterion of Frank Harary](https://doi.org/10.1307/mmj/1028989917) applied here after choosing common action bits. The joint equations solve the choice of action bits as well.

## What changes relative to fixed profiles

- On a directed three-profile cycle, if the native bit flips on just one edge, an updater that flips its tag every step still works. For the cyclic edge order and native flip bits (1,0,0), use orientations (0,0,1). Fixed-profile counting would distinguish both switch signatures; moving profiles let the decoder reinterpret a tag.
- On a directed two-profile cycle with one native flip, the two equations have the identical left-hand side and opposite right-hand sides. Their XOR gives a two-row failure certificate. Two tags cannot work. Four tags do suffice by recording both profile phase and b; this example alone does not establish every intermediate width.
- If every V_a fixes every r, the orientation terms cancel and the check reduces to whether s_a(r) is determined by c_a(r) for each a, agreeing with the previously published fixed-profile result.

The information split is part of the BM Passport. A mathematically valid response decoder does not imply that its updater can live on the same compact state. Reorienting the encoding is permissible only because the receiver still sees the profile. Scope: finite deterministic total maps, binary fibres, exact zero-error continuation, occupied tags, specified update-time context and no communication, traffic, or priority claim. Minimum width when two tags fail, especially with several requests, and minimum context to transmit are separate optimization questions.

The reproducer independently enumerates two-tag encoders, checks full updater tables rather than using the linear formula in that baseline, and rechecks each failure certificate.
