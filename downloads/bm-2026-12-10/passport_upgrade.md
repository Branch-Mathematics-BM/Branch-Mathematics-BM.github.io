# One-bit continuation, lawful Roots, and a stronger Passport

10 December 2026. Additive Branch Mathematics example, not a revision to frozen V1.

**Result.** One bit suffices to continue all admitted interactions in a finite Tree when input admissibility is enforced elsewhere. The same Tree can require arbitrarily many states for a native closed code or for a receiver that must report refusal. If the upgraded receiver must retain the already exported bit, its extra tag has an exact minimum size. The gap comes from the receiver contract, not a computational speed claim.

## Follow the structure

- **Problem.** Can a downstream service continue an ordered job using a tiny report, or must it know which stage the original process is in?
- **Branches.** The native process has ready states A (value 0), C (value 1), and waiting stages B_1,...,B_n (n≥1). A separate receiver uses whatever report its Passport allows; it does not implicitly share the native state.
- **Interactions.** Advance u and flip s are always allowed. Under u, A and C go to A, B_1 goes to A, and B_i goes to B_(i−1) for i>1. Under s, A and C swap, while each B_i stays put. Probe q is lawful only at A and C; it emits 0 or 1 respectively and leaves the state unchanged.
- **Leaves and Tree.** A transition Leaf records its action and resulting stage; a successful probe Leaf has its corresponding value and step provenance. A Tree is a native initial state and a legal succession of those Interactions and Leaves. The receiver contract below deliberately exports only a projection, not the full Leaf provenance. Step order is supplied to the receiver; an internal counter or an entire transcript is not silently included in its state budget.
- **Weak Passport.** A trusted external caller guarantees that each request is lawful, and the receiver must reproduce the successful probe values along all such histories. It need not say whether a new probe would be admitted. Start-state-dependent initialization and deterministic finite continuation are permitted; the implementation state need not be a function of the current native state alone.
- **Response and Root.** The Response is a one-bit continuation state. It is a valid Root for the weak Passport. Once imported by the receiver it can serve as its continuation Seed. This does not make it a Root for the stronger Passport below.

## Why two states are necessary and sufficient for the weak Passport

Use a bit z, initialized to 0 at A, 1 at C, and either at any B_i. On u set z=0; on s flip it; on q emit z. In every reached ready state z has the correct value. At a waiting stage it can be either bit; q is then outside the guaranteed inputs. This proves exactness by induction on the admissible word. One state cannot reproduce immediate q=0 at A and q=1 at C with the same input.

The two overlapping sets are {A,B_1,...,B_n} and {C,B_1,...,B_n}. They form a closed compatible cover, not a partition: the same native waiting stage can be represented by either bit after different histories.

More generally, for an all-start finite deterministic partial input/output law, the minimum legal-history implementation size is the minimum size of a closed compatible cover. For each implementation state, gather the native states reachable in synchrony with it after admissible histories. These sets cover all initial native states; legal outputs on a given input agree inside each set, and the legal successors on that input fit in the set corresponding to the implementation's next state. Conversely choose a containing block at initialization. Choose the common legal output and a successor block that contains all legal successors for each block and input, and iterate. Inputs with no legal native transition in the block may be arbitrary. This characterization does not assume free side information beyond the input stream and the initial state choice.

## Why a native state function still needs n+2 states, even under the weak Passport

Require the same code Q(x) whenever native state x recurs, and require its deterministic update to commute with every legal native operation. The probe separates A and C. If B_i shared the code of A or C, applying s would force A and C to share a code, since B_i does not move. Thus every B_i is separate from both ready states. If B_i and B_j shared a code for i<j, applying u i times would identify A with B_(j−i), a contradiction. The identity code attains n+2. The difference from the prior two states is **descent to current native state**, not whether time updates are allowed.

## Strong Passport: refusal must be reported and documented

Now supply q as an attempted request on every state. On waiting states, the specified refusal response means no native transition; it does not create a successful probe Leaf. A and C still emit 0 and 1 when probed. Under the stronger Passport a deterministic receiver requires n+2 states even if history-driven: A and C are immediately distinct from each other and every waiting stage, and for i<j the common future word u^i q produces 0 vs refusal. The native implementation attains n+2. Thus a weak Root cannot be imported as a strong Root simply because the bit updates autonomously under its original guarantee.

**Exact repair if the already-exported bit must be kept.** For either fixed bit z, each of the n waiting stages can coexist with z (s preserves its native stage and flips z), as can the one matching ready state. The stronger receiver can distinguish all n+1 of these states. Therefore a supplemental tag must use at least n+1 values, or ceil(log2(n+1)) fixed-width bits in addition to the original bit. Store tag i for B_i and tag 0 for ready. Advance moves the tag toward zero and resets z to zero; flip preserves the tag and flips z; probe emits refusal if the tag is nonzero. This attains the bound and makes the stronger handoff explicit, without claiming the tag can be reconstructed from an old bit alone. If a fresh replacement code is allowed, use n+2 total states instead. At n=3, all three quantities are small enough to inspect: two weak states, five native or strong states, and four supplemental tag values if the bit stays.

## Comparison and verification

The closed-cover baseline is standard incomplete sequential-machine minimization. See [Paull and Unger, state minimization of incompletely specified switching functions](https://dblp.uni-trier.de/rec/journals/tc/PaullU59.html) and [Kam, Villa, Brayton and Sangiovanni-Vincentelli, exact state minimization](https://www2.eecs.berkeley.edu/Pubs/TechRpts/1993/2412.html). The BM use here is to locate where the receiver contract changes, prove the precise loss, and identify a lawful replacement export. It is not a priority claim or an improvement over closed-cover minimization. Compare the [canonical structure](https://branch-mathematics-bm.github.io/encyclopedia.html) and the [existing Seed closure contracts](https://branch-mathematics-bm.github.io/seed-closure.html).

Run `python3 verify_passport_upgrade.py` for independent finite partition search, strong behavior refinement and weak/strong operational checks. The arguments above, not the enumeration, prove the general n result.
