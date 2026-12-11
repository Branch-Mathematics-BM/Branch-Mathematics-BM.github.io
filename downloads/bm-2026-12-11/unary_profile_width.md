# Branch Mathematics: exact Root width for one moving-profile request

This additive result leaves V1 unchanged. The Problem is exact continuation under a single named Branch. Each Interaction sends (r,b) to (V(r), b XOR s(r)), where r lies in a nonempty finite profile set, b is binary, V is any total deterministic map, and s is a fixed flip bit. The Tree retains the old profile via V. The receiver's Response must recover b from the current profile and the Root tag. The tag updater sees only the tag: there is no profile, clock or side channel at update time. The initial Seed registers the appropriate tag. A tag construction is a map h and an update U with h(F(x)) = U(h(x)); h(r,0) and h(r,1) must differ at every r.

## Exact cost

For each directed cycle C of V, let m be its length and p the XOR of its flips. Write v2(m) for the exponent of two dividing m. Collect the distinct values d = 2^(v2(m)+1) for cycles with p=1 in a set D. The minimum tag alphabet has size

    sum(D) + 2 * [an even-parity cycle has length divisible by no member of D].

Bits for fixed-width encoding are the ceiling of the base-two logarithm of that number. This counts shared tag states, not messages or runtime.

**Odd cycles give the base lower bound.** Above a length-m cycle of odd parity, the native states form one 2m-cycle. Its tag image is a U-cycle of period t dividing 2m. The two hidden bits at a profile are m steps apart, so t cannot divide m. Consequently v2(t)=v2(m)+1 and t is at least d. Different required exponents cannot use the same U-cycle. Choose one such tag cycle for every distinct d; they are disjoint and together cost at least sum(D).

**Uncovered even cycles give the extra two.** Above an even-parity profile cycle of length m the native states are two m-cycles. Every tag they occupy must be on a U-cycle whose period divides m. If no d in D divides m, no chosen odd witness cycle qualifies: its period is a multiple of its d. The two states at any one profile must occupy distinct tags outside all those chosen cycles. This lower bound holds even if the implementation has extra nonrecurrent tags.

**Construct an updater meeting the bound.** Use one tag cycle of length d for every d in D. Map an odd lifted cycle onto its d-cycle by elapsed step modulo d; points m steps apart have distinct phases. For each even lifted pair of cycles, use any d-cycle dividing m, mapping the two cycles with starting offsets 0 and 1 from the same profile. Those offsets remain distinct and the assignments close after m steps. If there is an uncovered even case, add two fixed tags and give its two cycles one each; the same pair serves every uncovered case.

**Transients add nothing.** The constructed U is a permutation. For each profile off-cycle, work backward by distance to its eventual cycle and define h(r,b)=U^(-1)(h(V(r), b XOR s(r))). At each step the two targets at the next profile are distinct, and the inverse preserves that distinction. This proves exact continuation from every native state, not just recurrent starts.

## Checks and limits

One odd cycle of length 2 needs four tags, even though each individual profile holds one bit. Combine it with an even cycle of length 3 and the answer is six; use even length 4 instead and four still suffice. Odd lengths 3 and 6 together need six, not four. If the updater could see the profile, it could just store b and compute the prescribed flip, so two tags would suffice under that different contract.

The replay enumerates all 4,330 total V and flip assignments on one to four profiles. Its independent lower/upper check enumerates all partitions that distinguish the pair at every profile, keeping only those for which equal tags have equal successor tags. It also checks a constructive permutation updater in each case and on larger seeded cases. This is a scoped proof, not a claim of literature priority. The partition baseline uses the classical deterministic-machine idea of a transition-compatible state grouping; see [Moore, Gedanken-experiments on sequential machines](https://www.cs.cmu.edu/~cdm/resources/Moore1956-gedanken-experiments.pdf). The earlier [moving-profile two-tag test](https://branch-mathematics-bm.github.io/seed-closure.html#moving-profile-gauge) decides whether two tags suffice even with several named requests and optional updater context. The exact-width construction here permits noninvertible V, but only one total request and no context. Several requests can impose conflicting backward assignments, so their joint width does not follow from the unary formula.
