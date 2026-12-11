# When do three distinct values actually fit in three tags?

Each old profile has q hidden values. Request a sends profile r to Vₐ(r), and permutes the hidden values by Qₐ(r). The receiver knows the current profile; the tag updater knows only the tag and next request. The following are exact statements about this finite contract. The values are labels, not necessarily numbers with a physical zero, signs or a modulation format.

## Exact minimum-capacity test, including nonreversible profile updates

At least q tags are needed. With exactly q, the decoder gives a bijection gᵣ from each profile's hidden values to the shared tags. Each action on tags is a permutation Pₐ: any one old profile visits all tags, and its q values move bijectively into another profile's q tags. Thus feasibility is equivalent to

    g_{Vₐ(r)} = Pₐ ◦ gᵣ ◦ Qₐ(r)⁻¹.

For fixed Pₐ, propagate g along every profile edge forward or backward. Each edge equation is invertible in the chart even if Vₐ is many-to-one as a profile map. For each weak component, try at most q! charts at one root and check every edge. If any seed survives there is a consistent chart. Different components may choose independent seeds, but must share the same Pₐ tables. Enumerate those tables for q fixed; one global relabeling can normalize the first chart. The proof uses only local equation consistency. [Zaslavsky's gain graph work](https://doi.org/10.1016/0095-8956(89)90063-4) provides classical context for checking labels transported around graph loops. This test decides whether the lower bound q is attained; it does not solve all widths above q.

## Exact widths in two special families

**All old profiles stationary.** In each profile split the q states into orbits under the jointly named local permutations. Classify orbits up to bijections commuting with every named action. The minimum tag count is the sum, over orbit types, of the size of that type times the maximum multiplicity of the type in any one profile. Necessity: a shared tag between two orbits forces their entire forward orbits of tags to coincide, so the labeled action types match, and two orbits from the same profile cannot use the same copy. Sufficiency: allocate that many copies of each orbit and reuse copies across profiles, without equating different named requests.

For q=3, let the first request swap 0 and 1 at both stationary profiles. Let the second request swap 0 and 1 at the first profile, but 1 and 2 at the second. Either request separately needs only three tags, and the two profiles have the same permutation parity for both requests. But jointly the first profile has a two-element orbit and a singleton while the second has one three-element orbit, requiring six tags. Parity alone fits in two tags and misses the obstruction. This does not assign physical meaning to any label.

**Every request sends all profiles to one target profile of its own.** Record a signature vector of the hidden values after each possible request; the target profile for that request is fixed, so no profile coordinate is needed in the signature. States sharing a tag must have the same signature, since after a request the receiver knows the common target profile. Conversely a signature specifies the next native state for each request and thus its next signature. It also separates values within each old profile. The exact width is the number of distinct signatures.

- With two old profiles at q=3, the union of their two signature sets has width 3, 5 or 6, never 4: sharing q−1 of the q signatures forces the last to match too, because each coordinate is a permutation. All three widths occur already with two named requests.
- With two requests and any q≥3, signatures are edges in the union of n perfect matchings on q+q vertices (n old profiles). Width q²−1 first becomes possible at n=q+1. For n<q there are too few edge occurrences. At n=q, exactly one edge occurrence must repeat if the count is q²−1. The missing edge causes a deficit in both its row and its column; the single extra occurrence would have to be that missing edge, impossible. For n=q+1, start with all edges except (0,0), add one each at (0,1),(0,2),(1,0),(2,0) and at (i,i) for every i≥3. Each vertex has degree q+1 counting repeats. Standard Hall matching removes a perfect matching, leaving a regular bipartite multigraph; repeat. This realizes exactly the required support. Extra profiles can duplicate one matching without adding edges. For q=2, three edges cannot be a union of 2-by-2 perfect matchings.

## Replay

The checker compares exact tag partitions, exhaustive chart assignments and the propagation method on 10,461 small ternary request pairs. It separately checks all 687 stationary cases in that set and 2,628 two-profile constant-target cases. Another 404 seeded cases use q=3,4,5; 240 additionally compare full partition minima. The near-full support construction is realized for q=3 through 12. Run **python run_ternary_gauge.py**. Frozen V1 remains unchanged. The proofs concern exact finite state labels, not a physical comparison of ternary signals or a new theorem about quantum measurement.
