# Passport append-only provenance

Research run: 2026-12-16T23:00Z.

Research question: can two lossy Export stages keep a named provenance value recoverable if the later stage can append a tag but is forbidden to rewrite the first? This separates preserving the answer from preserving a specific implementation contract.

## Typed model and exact test
Fix a final report z and its disjoint intermediate report rows y. R_y is the SET of provenance values p occurring at y; repeats within a row are immaterial, and the same p may occur at distinct y. First encoder sees (y,p), assigns a tag a in [A]; first decoder sees (y,a) and must recover p. Second stage retains a without change and can append b in [B] computed from (y,a), which is enough to find p by the contract. Final decoder sees (z,a,b) and must recover p, not necessarily y. Assume a deterministic fixed export y→z; independently solve each final report fiber. No errors, randomization, permissions, variable tag width or authentication.

The capacity checks |R_y|≤A and |union R_y|≤AB are necessary but not sufficient. Exact criterion: there exist sets S_1,…,S_A of at most B provenance values, all in the final fiber, such that every row R_y can be matched injectively into the first tags with p eligible for a iff p∈S_a. Equivalently, each subset U⊆R_y has at least |U| colors whose S_a meets U (standard finite bipartite matching). Necessity: extract the provenance values actually decoded at each final first tag and use the first-stage assignments as matchings. Sufficiency: choose a matching separately in each row, enumerate each S_a into append symbols, then let the second stage decode p from (y,a) and append its index in S_a. Repeated p can be allowed in multiple S_a. In saturation (|union R_y|=AB), the sets necessarily partition the provenance values into blocks of size B. Therefore the test becomes balanced proper coloring of the graph whose vertices are provenance values and whose edges connect co-occurring values, with A colors of B vertices each. This is a baseline matching/coloring reduction, not a novelty claim against graph algorithms.

## Adversarial witnesses and constructive boundaries
With A=B=2, provenance {0,1,2,3} and rows {0,1},{0,2},{0,3}, raw counts fit exactly. The three leaves must all have the opposite first tag from the center; that color has capacity 2, not 3. Thus even bipartite conflict does not suffice; three appended symbols suffice by using one common color for all leaves. For this model with four values and row width at most two, three rows are the fewest possible for failure: with at most two pair constraints their graph is a matching, a length-two path plus an isolated vertex, one edge, or empty, all balanced 2+2 colorable. A distinct obstruction is the triangle of pair rows plus a singleton fourth value; here even unrestricted-size 2-color partition is impossible, but overlaps can work when B=3.
If provenance sets for different y are pairwise disjoint, concatenate rows and assign successive provenance values cyclically across first tags. Row sizes ≤A ensure distinct row colors and total ≤AB ensures each first tag loads ≤B. Thus the elementary bounds ARE sufficient in this case. With tag rewriting allowed, first decode p, then re-encode the final position in [A]×[B] without regard to the old tag; elementary bounds suffice without disjointness. The counterexample isolates the cost of preserving the first tag, not inherent inability to transmit p.

## Replay
The primary test enumerates candidate S_a sets and applies the subset matching criterion; the independent reference enumerates first-tag assignments in rows, directly tracking distinct provenance assigned to each color. Distinct nonempty row sets of size at most two, all labeled provenance values used, |P|=1..4, A,B=1..3. Duplicate rows do not change feasibility because identical rows can reuse an assignment. 860 families, 7,740 comparisons, exact agreement. Elementary counts falsely approved 400 of these specific comparisons; adding one second-stage symbol repaired those 400 in this grid only, not a general theorem. Both witnesses explicitly checked. Counts are finite synthetic fixtures, not frequencies for an applied deployment. Verification does not establish novelty, operational security, or physics.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
