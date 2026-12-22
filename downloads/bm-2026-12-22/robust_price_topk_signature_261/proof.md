# Exact private-price signature under a shared uncertainty budget

## Why this was run
Run 260 showed that a nominal settled scalar price is not sufficient under changing price laws, and identified a robust pairwise comparison across full scenarios. Now target a different exact receiver: choose the design before uncertain upward deviations are realized, and evaluate its worst-case total price under a common integer uncertainty budget. Determine what private-token cost information can be discarded without losing this robust budget outcome.

## Exact compositional robust-cost summary
Each purchased token i has base price b_i≥0 and possible upward deviation d_i≥0, so its price is b_i+d_i*z_i, with 0≤z_i≤1 and one shared budget sum z_i≤K for nonnegative integer K. Tokens are purchased once; the design is fixed before the price law is realized. For a selected set of tokens P, the exact worst total price is
B(P)+topSum_K(D(P)),
where B(P)=sum b_i, D(P) is the multiset of their deviations, and topSum_K takes the K largest values with zero padding if fewer exist. This follows by allocating the uncertainty budget to the largest nonnegative increments.

For private tokens whose identities cannot recur outside the subtree (run 258), retain only the scalar base sum B and the ordered list of the K largest deviations. All smaller deviations may be forgotten for this robust-price functional. Indeed for any two disjoint token sets the top K of their union equals the top K of the union of their separate top-K lists: an omitted value has at least K values no smaller in its own set, so it is never needed in the top K of the full union, up to equal-value ties. Base sums add. This merge is associative and yields the exact worst price after any further disjoint continuation without keeping every private token. Continue retaining unsettled boundary-token identities until no outside use remains possible; shared tokens must still be unioned by identity and counted once, not twice. Once a boundary token becomes private, add its base/increment exactly once into the summary.

The summary is sufficient for worst-case total cost under this particular upward-deviation law and integer K. It is NOT sufficient to compare prices at each individual realized scenario, to recover token identities, or to answer arbitrary allowed-token-set queries after forgetting identities. If the choice can adapt to price realizations before committing, or the uncertainty set changes, that is a different contract. Fractional K can retain ceil(K) deviations with fractional final weight, but the dominance theorem below specifically concerns integer K.

## Sharp dominance of disjoint private signatures
For a private summary with base B and increments D, define its vector
sigma_j=B+topSum_j(D), j=0,...,K.
For any outside disjoint increment multiset E, the exact combined worst price apart from the outside base is
max_(j=0,...,K) [sigma_j+topSum_(K−j)(E)].
This follows by choosing how many of the K largest increments come from each list; zero padding permits unused uncertain mass. Thus signature A gives no greater worst combined cost than signature B for every outside disjoint multiset whenever sigma^A_j≤sigma^B_j for all j. If the outside space allows arbitrary nonnegative increments, this coordinatewise condition is also necessary. For any failing index j, choose an outside list containing exactly K−j values M, each larger than every increment of both summaries. Those values all occupy the largest slots, leaving exactly j slots for the private set (zero padded), and the combined worst-cost difference is precisely sigma^A_j−sigma^B_j. This gives an explicit outside witness, not just a sufficient inequality. For a specified bounded outside universe, coordinatewise comparison is still sound but need not be necessary. In a full receiver, no-greater history demand and compatibility of unsettled boundary identities remain additional prerequisites for state replacement.

A single already-maximized private worst price is not sufficient when the uncertainty budget is shared across later branches. At K=2, private alternative A has base 8 and deviations (1,1), hence standalone worst 10; B has base 0 and deviations (6,6), standalone worst 12. Choosing A based on standalone worst price would discard B. But when outside tokens both have deviation 10, they occupy the two uncertainty slots, so combined worst prices excluding outside base are 28 for A and 20 for B. The outside uncertainty competes for the same budget, reversing the preference. The signatures (8,9,10) and (0,6,12) correctly remain incomparable.

## Verification
The replay evaluates 10,000 exact integer top-list merge cases, compares 1,000 against exhaustive assignment of unit deviation slots, and tests 10,000 pairs of private signatures. It makes 120,000 random outside-context comparisons plus 39,697 constructed maximal-outside witnesses (one per signature index). Every result agrees with the formula and coordinatewise iff test. Standalone worst-cost comparison would erroneously declare universally no-greater cost in 1,163 of the tested signature pairs. These are mathematical control cases, not predicted prices or actual financial advice. No elapsed-time or novelty claim over ordinary top-k aggregation and vector dominance. The fixed design, price-law and disjoint-set requirements delimit the receiver; no physical or SHGD inference. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
