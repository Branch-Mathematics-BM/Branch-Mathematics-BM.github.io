# When independently updated Roots can share tags

11 December 2026. Additive Branch Mathematics note. Frozen V1 is unchanged.

## Contract

Each old Root label i remains fixed during requests. Its refined finite state set is X_i. A common finite alphabet A acts by named total maps F_{i,a} on each X_i. The receiver must recover the complete refined state from (i, tag) after every finite word; update sees only (tag, request). A tag map h_i on X_i must therefore be injective and obey h_i(F_{i,a}(x))=U_a(h_i(x)). Occupied tags form the union of the image sets. Initialization knows the refined state. We count tag symbols, not how a site acquires the initial state or communicates with the updater.

In BM terms, a Passport specifies this decoder and update interface. A common tag can serve different Trees only when applying the same Branch request leads to the same tag; the local Leaf includes its own native outcome and provenance. Sharing tag labels does not merge those Leaves or their provenance.

## Reversible case: exact count for any number of fibres

If every F_{i,a} is a permutation, decompose X_i into orbits of the generated transformations. Finite permutations have inverses given by positive powers, so every state of an orbit generates the whole orbit by forward words. Classify these orbits by isomorphism preserving every named request. For type O, let m_i(O) count copies in X_i. Then the minimum number of occupied tags is

    sum over O: |O| × max over i m_i(O).

If images of two orbits meet at a tag, their forward images from it are identical. Both injections therefore have the same image and induce a request-preserving isomorphism. Nonisomorphic orbits have disjoint images; two orbits within one fibre also cannot collide because its decoder requires injectivity. This is the lower bound. For the converse, supply max_i m_i(O) copies of every orbit type, use disjoint copies within each fibre, and reuse them across fibres. Define common transitions on each copy by its type. This construction decodes and updates for every word.

## Any total maps: exactly two fibres

For two general fibres let M be the largest cardinality of isomorphic forward-closed subsets of X_1 and X_2, where the empty subsets are allowed. A subset is forward-closed if every request keeps each of its states in the subset. Exact width is

    |X_1| + |X_2| − M.

Necessity: the shared tags are exactly the intersection of two invariant images, so they pull back to isomorphic forward-closed subsets. Sufficiency: take maximal subsets, identify the matching pairs only, and keep all other tags separate. The updater is well defined: on shared tags both transition rules land on the matched successors, and private tags have only one prescribed rule. For example, a two-state reset fibre and a two-state identity fibre share a fixed tag but cannot share both, so they need exactly three tags.

## Three or more: checking every pair can badly understate the full budget

With named requests A and B, take three two-state fibres. State 0 always stays at 0. State 1 resets to 0 under both requests in the first fibre, under B only in the second, and under A only in the third; it is fixed by the other requests. All pairs need exactly three tags: share tag 0 and separate their two off-sink states. All three need four. The three off-sink states differ in which requests change them and none can use a sink tag; every sink is fixed by all requests.

For k named requests, take one such fibre per subset S of reset requests, including the empty set. Every pair fits in at most three symbols. The entire family needs exactly 2^k+1. Each of the 2^k−1 nonempty signatures needs a different tag for state 1, since a request can be fixed for one and nonfixed for the other. Those tags cannot be all-request fixed. The empty signature also needs two distinct all-request-fixed tags. Sharing tag 0 across all fibres and reserving one extra tag for state 1 for each signature attains the bound. This is a family with many fibres, not an exponential claim in the total explicitly listed input length.

Together these cases separate reversible reuse, irreversible partial reuse for two fibres, and a global obstruction for many fibres. For arbitrary many irreversible fibres a finite exact search still exists: enumerate partitions of the disjoint union, discard partitions that identify states within a fibre or map an equal pair to unequal successor classes under a request, and minimize the number of classes. The results do not give an efficient general optimizer; nor do they cover changing profile labels or contexts that expose fibre information at update.

The method uses classical deterministic machine maps and finite permutation orbits. See [Moore, 1956](https://www.cs.cmu.edu/~cdm/resources/Moore1956-gedanken-experiments.pdf) for the deterministic-state setting, and the sibling BM result on fixed toggle tags for a special two-state reversible family. No priority claim. The public verifier uses independent enumeration of permissible tag partitions to check the formulas, including 256 two-state machine pairs and all 816 unordered triples of those machines.
