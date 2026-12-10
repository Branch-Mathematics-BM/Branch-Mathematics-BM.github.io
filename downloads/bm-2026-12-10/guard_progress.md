# Safe continuation does not guarantee progress

10 December 2026. Additive Branch Mathematics note; frozen V1 unchanged.

The [adaptive guard](https://branch-mathematics-bm.github.io/seed-closure.html#adaptive-guard) identifies requests that are legal at every native state consistent with the receiver's history. A stronger Passport asks the receiver to bring every remaining possibility to a goal and know when it has done so. The optimal worst-case number of requests is exactly a rank on the belief states. A lawful protocol can require exponentially many requests even though every fully observed native starting state needs only one.

## From safe actions to a goal-directed Root

Use the finite Branch request/reply law and belief support S from the adaptive-guard contract. Replies are treated as possible outcomes, not by their probabilities. Fix a native goal set G. A valid receiver can stop only when S is contained in G (the goal is certified to the receiver, not merely visited unobservably). Otherwise it chooses a safe request. Every possible reply to that request must remain on a winning path. There are no hidden intervening transitions and no additional cost besides the number of requests.

Set W_0 to the nonempty beliefs contained in G. From W_k form W_(k+1) by retaining it and adding each belief with a safe request whose every nonempty reply successor is in W_k. Then:

- W_k is exactly the set of beliefs from which a receiver can guarantee certified completion within k requests.
- The first inclusion rank is the exact minimum worst-case number of requests. At each positive rank choose a safe request all of whose successors have smaller rank; stop at rank zero.
- A belief outside the stable set admits no policy guaranteeing eventual certified completion. In fact every safe request there has a possible reply staying outside the stable set. A receiver may also be unable to issue any safe request.
- If the caller only supplies an externally safe acknowledgment Root, that Root need not contain any of these progress distinctions. A winning policy and its verified rank give a Response/Root for the stronger Passport; a compatible belief or a sufficient closed code of it gives the associated continuation Seed.

The finite-horizon claim follows by induction: any policy's first request must be safe; after each possible reply its remaining task is precisely the updated belief contract. Conversely choose an attaining first request and continue with the lower-horizon policies. A reply continually staying outside the stable set is a true obstruction, not an artifact of mixing incompatible native histories: every finite prefix is feasible, and the finitely branching tree of hidden histories therefore has an infinite compatible path. Finite states, actions, and observations suffice. Replacing universal outcomes by expected time, or allowing completion without knowing the goal was reached, gives a different result.

## Exponential progress from a simple partial native law

Use 2n native states (i,b), n≥1, where i=0,...,n−1 and b is 0 or 1. The receiver does not know i; initially b=0 for every possible i. The goal states have b=1. Every legal request returns the same acknowledgment, so no request reveals i.

There are n increment requests, indexed j. Their native law is:

- At i<j, it is legal only if b=1, and sets b=0.
- At i=j, it is legal only if b=0, and sets b=1.
- At i>j, it is always legal and leaves b unchanged.

The index never changes. Every reachable belief contains exactly one pair (i,b_i) for each i. View its bits b_i as an integer. Until they are all one, exactly one increment is safe: j is the least index with bit zero, since all lower bits must be one. This request implements binary addition by one. The only way to reach certified completion takes exactly 2^n−1 requests from the all-zero belief. If the native index were known, increment i alone would take the initial state to its goal in one request. No unsafe request may be used as a diagnostic in this Passport.

Moreover, in this example a deterministic, time-homogeneous receiver driven only by the identical acknowledgments and required to issue an explicit stop needs at least 2^n memory states: a repeat before its first stop repeats the same future behavior and would imply an earlier stop. The n-bit counter implements the unique valid sequence and then stops. The one-state acknowledger from the original comparison remains valid for the weaker Passport, not for this progress task.

## Comparison and replay

The rank construction is a standard finite reachability game on belief states, related to [Chatterjee, Doyen, Henzinger and Raskin, games with imperfect information](https://arxiv.org/abs/0706.2619). The explicit counter family places the progress distinction in the BM handoff: local native goals, lawful requests, guard outputs, and a timed certificate are separate obligations. Not a new general complexity claim. Run `python3 verify_guard_progress.py` to check the ranks against direct strategy recursion and the native counter law exhaustively at small sizes.
