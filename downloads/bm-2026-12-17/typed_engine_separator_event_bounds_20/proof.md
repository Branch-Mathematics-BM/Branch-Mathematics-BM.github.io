# Typed engine: sharp receiver-event bounds across a shared separator

Research run: 2026-12-17T16:00Z.

Why: The previous crosswalk needs a declared conditional-independence model to reconstruct a full joint law. When that premise is unjustified, retain the sound portion of the received data: exact sharp bounds for the specified joint event. Test whether retaining the shared separator improves on pooling.

Contract: Two same-draw receipts record the joint laws of (A,S) and (S,B) for finite categorical variables. Their S marginals must agree exactly; a mismatch is an incompatible-receipts verdict, not a wide probability interval. No additional joint structural restrictions or independence assumptions. Event may depend on A,S,B; in replay, the same event mask is used in each S slice. Slice masses are unnormalized, so sum extrema using original mass and normalize once. Zero-mass states require no conditionals.

Proof: For each separator value s with common total m, the compatible joint tables are nonnegative transportation tables with row sums r and column sums c from that slice. To maximize an event, put capacity r from source to left nodes, c from right nodes to sink, and at least m on left-to-right edges where the event holds. Max flow upper bounds event mass. Conversely residual row and column masses after a maximal flow can be completed on the full product: if any remaining positive row and column were joined by an event edge, that edge and both terminal links would allow augmentation. Thus completion adds no event mass and attains the bound. Minimum event mass is m minus the maximum of its complement. Equivalently the maximum is the minimum over left subsets A of r(outside A)+c(event-neighbors(A)), by a finite cut that never needs high-capacity edges. Slice completions are independent, so sums of endpoints are attainable. Baseline: [Ford and Fulkerson, Maximal Flow Through a Network](https://www.cs.yale.edu/homes/lans/readings/routing/ford-max_flow-1956.pdf). Replay enumerates small cuts rather than timing an optimized max-flow implementation.

Exactness shortcut: In each positive slice, the event mass is fixed iff its mask restricted to active rows and columns has zero alternating sum on every 2×2 rectangle. Zero differences give additive row and column terms (subtract a reference row and column), so totals determine the answer. Conversely the product table is strictly positive on the active product and a sufficiently small alternating rectangle perturbation preserves margins but changes the event. This checks whether a specified receiver event has an exact response without claiming the whole joint law is recovered.

Verification: Compared against independent exact transportation table enumeration on 75,232 slice/event combinations and 3,136 pairs of slices. For integer margins, max-flow integrality and integer residual completion ensure enumeration contains extrema of the real-valued problem. All verdicts agreed, and the exactness shortcut agreed wherever tested. Dropping separator labels made bounds strictly wider in 600 pairs of slices. Two sharp fixtures have identical pooled A and B margins; the event A=B is respectively forced true and forced false with labels, while pooling gives [0,1] in both cases. No fitted probabilities, real-data, novelty, or runtime claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
