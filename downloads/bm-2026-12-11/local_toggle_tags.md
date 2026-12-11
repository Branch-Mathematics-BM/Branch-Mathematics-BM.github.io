# Branch Mathematics: exact tag cost when an update cannot see the old Root

11 December 2026. Scoped additive supplement. V1 is unchanged.

## Specified continuation

Let an existing Root provide a profile r. Every request keeps r fixed. The refined state in each occupied fibre is one bit b. A common named request a acts by

    (r,b) -> (r, b XOR s_r(a)),

where s_r is a binary signature over the finite nonempty request alphabet A. For example, maintenance requests toggle different configuration flags in different fixed device profiles. A new receiver must recover b after every finite word. The receiver can read r and the auxiliary tag h(r,b) when decoding, but the updater sees only the tag and the current request, unless stated otherwise. Assume the correct tag is available initially. This is not a reconstruction claim about an old Root that discarded b. Only occupied tags are counted.

The native Branch is the toggle operation for a request; its application to a profile is an Interaction, whose resulting bit can be recorded as a Leaf alongside its profile and request provenance. The receiver's Passport specifies the exact bit and what its update can see; this determines whether a compact tag actually closes as a Seed. Existing records need not change when the contract is tightened.

## Exact result

If each update sees r, a one-bit tag b is sufficient and necessary.

Without r at update, the minimum is **2d tags**, where d is the number of distinct signatures present. In particular, k requests and all 2^k signatures require exactly k+1 bits rather than one bit.

**Necessity.** In each fibre the two bit values must get distinct tags, since the decoder sees the same r for both. If a common tag occurs in profiles r and q with different signatures, choose a request a where they differ. On one profile a leaves the tag fixed. On the other profile a takes it to the distinct tag of the opposite bit. An updater given the same tag and request cannot do both. Thus each distinct signature requires two tags disjoint from those for every other signature.

**Sufficiency.** Tag (s_r,b), reuse the pair for every profile with that signature, and update the bit by the matching signature entry. This preserves the exact state after each step and therefore after every request word.

## Paying for visibility instead of state

Suppose every update also sees a fixed context c(r), but not necessarily all of r. The sharp tag count is

    2 max_over_context_values(number of distinct signatures in that context).

The conflict argument is unchanged within one context. Reuse local pair numbers across contexts and consult that context's signature table to update. Since r is fixed, the pair numbering remains valid. Therefore among full k-bit profiles, at most 2^ell contexts can lower the optimum only to 2^(k+1-ell) tags, when 0≤ell≤k, and revealing any ell fixed signature coordinates achieves the bound. The context is an update interface, not part of the counted tag. Supplying context just once and then discarding it does not remove the need for independently updated state to keep the profile distinctions.

A different interface supplies a request-specific context c_a(r) on every call. Exactly two tags suffice **if and only if** s_r(a) is determined by c_a(r) for every a. Necessity: each fibre uses both tags, so profiles with the same observed context and opposite switch choices would require a tag to be fixed and nonfixed. Sufficiency: use b and read the indicated switch decision. For arbitrary signatures, one fresh context bit giving s_r(a) is enough. This is a memory-versus-live-information trade-off, not a bound on messages, wire cost, or secure transport.

## Boundary and checks

The proof is exact for fixed profiles, binary gauge state, total deterministic actions, and the specified read/update interfaces. If the profile can change, context-dependent reindexing can fail. If different fibres have general actions, the fixed-or-toggled shortcut no longer characterizes lawful sharing. Classical deterministic states and distinguishability go back to [E. F. Moore (1956)](https://www.cs.cmu.edu/~cdm/resources/Moore1956-gedanken-experiments.pdf). The earlier BM Seed quotient asks whether one representation closes given a declared alphabet; the point here is to compare two different update interfaces with the same exact decoder. No claim of mathematical priority or practical speedup.

The verifier enumerates legal set partitions independently of the formulas, requires distinct code values for the two bit states in each fibre, and checks directly that every equal updater input has equal output. It tests fixed-context counts, the two-tag condition with request-specific contexts, and constructive full-profile examples.
