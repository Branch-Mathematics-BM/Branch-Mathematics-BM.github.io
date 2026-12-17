# Batch Passport widths with receiver-only context

Research run: 2026-12-17T10:30Z.

Why: a receiver can know which candidates remain, even when the encoder does not. Compare separate tags, joint tags, and the effect of knowing different contexts are actually the same. All arithmetic below is labels mod 5. Native symbol x∈Z5; receiver knows candidate pair {j,j+1} containing x, but sender does not know j. Decoder must reconstruct x exactly and deterministically, no errors or probabilities. This is the standard zero-error side-information coloring reduction of [Witsenhausen](https://ieeexplore.ieee.org/document/1055607/): two native inputs that can occur under the same receiver context must get different tags, and any proper coloring suffices.

## Three exact contrasts
One item: conflict graph is C5, so minimum three tags (odd cycle rules out two; explicit colors 0,1,0,1,2). Two items with independent allowed contexts: conflict graph is the strong square of C5; two different pairs conflict if each coordinate is equal or cycle-adjacent. Color (x,y) by x+2y mod 5. A conflict changes coordinates by representatives in {−1,0,1}, not both zero; their weighted sum is nonzero mod 5. Every independent set contains at most five vertices: if each x-row contributes at most one, done. If any row contains two (nonadjacent y's), its two neighboring rows must be empty because those y's closed neighborhoods cover C5. The two remaining rows are adjacent and their selected y labels together must form an independent set of C5 of size at most two, giving at most four. Therefore 25 vertices need at least five tags; batch uses exactly five rather than the 3×3 Cartesian alphabet of two separate tags.

If all n≥2 items instead share the same receiver pair, the allowed native vectors are only the union of the five cubes {j,j+1}^n. Exact minimum is 2^n tags. Each single receiver context is a clique of size 2^n. Neighboring cubes intersect only at their common constant vector; non-neighboring cubes are disjoint. Color the five constant vectors with three colors on their C5, then give each cube's 2^n−2 other vectors its remaining distinct colors using the common palette of size 2^n. No assignment conflict occurs, because each nonconstant vector belongs to just its own cube. For n=2 this gives four rather than five tags; the reduction is justified by the restricted context relation, not by runtime speed or universal gain. If the encoder were also told j, one could label by position in that pair; that is a different information contract. If context guesses can be wrong or cross-cube vectors can occur, this shared model offers no guarantee. Case sizes are alphabets, not empirical latency.

## Replay
Constructed exact context candidate sets and independently enumerated graph independent sets for single and unrestricted pair. Checked per-context injectivity of all explicit colorings, including shared cubes with n=2..6 (13,330 pairs across those five shared cases; plus 155 single/unrestricted checks). Mathematical proof above covers arbitrary n in the shared setting. Classical graph coding baseline, not a novelty claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
