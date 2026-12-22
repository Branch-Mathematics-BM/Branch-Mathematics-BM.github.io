# Sharp entropy of a balanced two-singleton grouping draw

## Why this was run
Run 232 minimized the number of possible shared partition choices. A small support does not by itself minimize the information content of a probability distribution. This run asks whether the same balanced pairing construction is optimal under entropy, not just support.

## Result
Let n≥4 categorical identities, and let w be any distribution on unordered pairs such that every identity belongs to the chosen pair with probability 2/n. As in run 232, pairs identify two singleton groups, and all other identities form one tail group. The most concentrated feasible vector of pair probabilities is:

- even n: n/2 entries of 2/n, realized by disjoint pairs;
- odd n: (n−3)/2 entries of 2/n and three entries of 1/n, realized by disjoint pairs and one triangle.

Pad with zeros to the full unordered-pair inventory. This vector majorizes every feasible pair law: the sum of its k largest entries is no smaller than that of any other law for every k. Therefore it minimizes every Schur-concave entropy, including Shannon entropy. In bits the minimum Shannon entropy is log2(n)−1 for even n, or log2(n)−1+3/n for odd n. For seven categories the minimum is about 2.236 bits compared with about 4.392 bits for the uniform draw among all 21 pairs. These are distribution entropies, not an implemented exact bit length per draw.

## Elementary proof of majorization
Every individual edge weight is at most 2/n by the incident-weight balance. This immediately proves the even case by the prefix sums of the disjoint-pair law.

For odd n let K=(n−3)/2. The same cap bounds each prefix of size at most K by 2k/n. For a prefix of K+1=(n−1)/2 edges, at least one vertex is uncovered. Its full incident weight 2/n lies outside the prefix, implying that the selected edges' total weight is at most 1−2/n=(2K+1)/n.

For a prefix of K+2=(n+1)/2 distinct edges, either a vertex is uncovered, giving the stronger prior bound, or every vertex is covered. In the latter case the total of n+1 endpoints forces exactly one vertex to occur twice and every other vertex once. The two edges at the repeated vertex form a path with two distinct leaves. The sum of their weights is at most 2/n, but the two leaves require total incident weight 4/n. Their combined missing incident weight is therefore at least 2/n. An edge outside the prefix can contribute to at most two of those missing incidences, so at least 1/n of probability lies outside the prefix. The prefix total is at most 1−1/n=(2K+2)/n. All longer prefixes are trivially bounded by one. These are exactly the prefix sums of the pair-plus-triangle construction. The proof also applies if the selected prefix contains zero-weight edges. The stated entropy formula follows by direct substitution into minus sum w log2 w.

## Verification and scope
The replay generates balanced graph laws using pairs and odd cycles, mixes them with integer weights, and compares sorted prefix sums in exact integer arithmetic against the construction. Shannon values are checked numerically. The proof applies to all balanced pair laws, while the test uses a deterministic finite sample. This addresses the additional common grouping draw of run 231, not the entropy of all simulated stages, nor arbitrary larger singleton-set draws, deployment, or a new priority claim. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
