# An exact Root when a common request sequence merges all profiles

The receiver sees the current profile and must know its hidden bit. The updater sees only the Root tag and the next named request. A request acts as (r,b) ↦ (Vₐ(r),b XOR sₐ(r)); all profile maps are total. A tag may be shared by states in different profiles, but opposite bits in the same profile cannot share a tag. If a tag is shared, every request must take the sharing states into one common next tag. This is a scoped Root contract, not a change to V1.

**Exact dichotomy.** Say two states are pair-compatible when no common future word puts them into the same profile with opposite bits. Include the empty word. This necessary relation is transitive exactly when the profile maps admit a single common reset word w taking every profile to one common profile. In that case the relation itself specifies the unique coarsest legal Root, and its class count is the exact width. See [Černý](https://dml.cz/handle/10338.dmlcz/126647) for synchronizing words and [Moore](https://www.cs.cmu.edu/~cdm/resources/Moore1956-gedanken-experiments.pdf) for output-trace state refinement. The conditional receiver and the equivalence below specify the application; no priority is asserted.

## Proof

For a synchronizer w, define B(x) as the bit at the end of w when starting from native state x. Equal tags imply equal tags after every word vw. Since the final profile is common, the final bits match. Thus every permissible partition refines the equivalence of full Moore traces B(Fᵥ(x)) for all v. Conversely, this equivalence is invariant under every named request. Inside a profile, w acts by a bit permutation, so opposite bits already have different B values. Its equivalence classes are therefore legal tags and realize the lower bound.

Pair-compatible states have equal traces, since vw always ends in the same profile. If two states conflict after u, then running the same suffix w preserves their bit difference (they start that suffix in the same profile), so their traces differ at u. The relation and hence the minimal partition are independent of which reset word is used. Standard partition refinement beginning with output B computes the partition.

If no common reset exists, some pair of distinct profiles can never merge. Otherwise start from the whole image and use a word that merges any chosen two profiles in it; total maps never increase image cardinality, and repetition reaches size one. For the never-merging r,q, every state over r can share with every state over q in the pair test. In particular (r,0) is pair-compatible with (q,0), which is pair-compatible with (r,1), but (r,0) immediately conflicts with (r,1). Pair compatibility is not a partition then. This does not decide the minimum updater-compatible partition in that case.

The same partition proof and dichotomy work for a fixed hidden alphabet of size at least two with arbitrary per-profile permutations replacing XOR. The width parity statement below is only for binary XOR.

## Which widths occur?

Global bit complement sends each binary trace class to a disjoint complement class: the class cannot contain a state and its own complement. So for n profiles the minimal width is even and lies between 2 and 2n. All these widths occur with two requests. For target 2k, let one request reset the profile to 0 without flipping. Let the other cycle through k profile types and flip only on departure from type 0, assigning any remaining profiles the same outputs and successors as type 0. The sequence of departures from type 0 has a distinct phase for each of the k types. The initial bit and the first change therefore distinguish the 2k trace classes; profiles cloned from one type add none.

## Independent replay

The checker uses independently generated partitions and a reverse pair-product reachability algorithm. It checks 23,575 unordered two-request systems (with repetition) over one to three profiles, 320 larger seeded systems, and 231 explicit attainable-width constructions. For example a total nonreversible profile map (0,0,2) does not synchronize; the pair test has a nontransitive witness even though the finite updater still has legal partitions. Reversible systems and general non-synchronizing systems are not claimed solved by this theorem. The minimality concerns exact tags with named updates, not approximate bits, inputs with restricted legality, or physical channels.
