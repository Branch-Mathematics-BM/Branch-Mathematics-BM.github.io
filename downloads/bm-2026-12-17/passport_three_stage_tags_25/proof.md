# Three-stage append-only provenance

Research run: 2026-12-16T23:30Z.

Why: test whether independently passing handoffs can be composed without changing a tag previously issued. Builds on the two-stage cover and capacity counterexample. Fixed deterministic exports y→z→w, one final report w, provenance p, read-only prior tags. Decoder at each stage knows the local report and prefix tags. Next encoder knows the previous report/prefix, can decode p, and may append but not rewrite. Each stage recovers p, not prior reports. Tag sizes A,B,C.

## Exact saturation criterion
If the final report contains exactly ABC distinct provenance values, the final strings (a,b,c) and provenance values must be in bijection. Indeed their nonempty sets of strings are disjoint and the two cardinalities coincide. Therefore each provenance value must have a unique final string regardless of route. For i=1,2 let G_i connect distinct p that occur at the same report at stage i. Because exports are deterministic, G_1⊆G_2. Exact condition: assign each p a unique string so G_1 edges have unequal a and G_2 edges have unequal (a,b). Necessity follows from the local decoders, sufficiency from inverting the locally injected prefix at each handoff and appending the agreed next symbol. Equivalently, partition into A first blocks of exact size BC that are independent in G_1, then split each into B second blocks of exact size C that are independent in G_2. This is a nested balanced-coloring formulation under saturation, not a general characterization for unused final strings or a new graph algorithm.

## Pairwise handoffs pass but three-stage chain fails
A=B=C=2; p=0..7. Take an early report row {i,i+1} for each path edge; give each its own middle report. Add a middle report with p={0,2}, one with {0,4}, and one with {0,6}, in each case fed by two distinct early singleton reports. All middle reports map to the same final report. Each early→middle check passes on its own, since its local union has at most two values and the old tag may be selected independently at each middle report. Middle→final passes if allowed to issue a fresh four-valued middle prefix: pair {0,3},{2,5},{4,7},{6,1}, and use the final bit to recover p within its pair. Even skipping the middle while enforcing the early tag passes: the early path is bipartite with equally sized blocks and two later bits distinguish within each. Yet all stages jointly fail: G_1 forces parity as first tag, up to swapping. Within the even block, 0 conflicts at stage 2 with every other even value, so 0 has no eligible partner in a two-value second block. This isolates an incompatible prefix choice, not a shortage detected by either relaxation.

## Replay
Keep path fixed and choose any subset of the 12 possible same-parity extra edges (each implemented by the two singleton-rows construction). At saturation joint feasibility means each parity block can be split into two pairs of nonedges. Stage-2-only is always feasible in this family by the displayed opposite-parity pairing, which avoids every extra edge and every path edge. Primary test tries the three pairings of each four-value parity block. Independent oracle enumerates all 8! assignments of complete tags, filters using the two prefix rules directly, and retains distinct masks of conflicting optional edges. 4,096 families: 1,369 joint accepts, 2,727 joint rejects, relaxed later check passes all; methods agree exactly. Minimum extra edges for failure in this family is 3: the three alternative pairings on four vertices are disjoint in their constituent pairs, so blocking all requires at least one forbidden pair in each. The displayed star does it. Grid counts are not field frequencies; no real security or physical claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
