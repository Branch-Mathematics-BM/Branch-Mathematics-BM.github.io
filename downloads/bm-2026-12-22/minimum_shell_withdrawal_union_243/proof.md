# Exact minimum report withdrawals with disconnected interval states

## Why this was run
Run 242 identified all individual shell reports that could be replaced. Now allow multiple withdrawals with positive integer prices, while preserving every feasible continuation and checking whether compressing uncertain values to a single interval incorrectly accepts a cheaper repair.

## Weighted withdrawal receiver
Use the same adjacent-shell capped Lipschitz model, fixed common L,H, initial and final boundary intervals and independent local mean constraints. A report may be retained at zero added price or withdrawn entirely at its given positive integer price c_i. Withdrawal removes only its mean constraint; the density cap and Lipschitz prior remain throughout that shell. The task is find the smallest total withdrawal price that permits the complete chain.

For each prefix i and exact price k, keep S_i(k), the set of all feasible boundary values from a choice of withdrawn reports of total price exactly k. Initially S_0(0) is the allowed initial boundary interval and other sets are empty. Represent each set as a finite union of closed intervals, merging only actual overlaps or touching endpoints. For each component interval I:
- retain the report: apply the exact single-shell interval update from run 241 and place its resulting interval, if nonempty, into S_(i+1)(k);
- withdraw the report: place [max(0,inf I−L*(b−a)), min(H,sup I+L*(b−a))] into S_(i+1)(k+c_i).

The withdrawal update is exact because two endpoints within the displayed distance can be connected by a linear profile inside the cap, and greater distance violates the prior. The keep update is exact by the earlier two-envelope theorem. Either decision distributes over a union of input sets since every legal continuation has one actual incoming value. Inductively every state contains exactly those reachable endpoints whose price is k. The minimum feasible price is the smallest k whose final union intersects the final allowed interval. If needed, retain predecessor states and backtrack from a final endpoint: choose a transition of appropriate price containing that value and an admissible preceding endpoint, and build the local convex-mixture witness or linear withdrawn-shell witness. Existence follows from exactness of the two updates.

The representation is finite and exact but not necessarily one interval. The number of price bands is bounded by the sum of integer prices plus one; work depends on the interval component count and merge sorting. This is not a general polynomial-time claim in binary-encoded prices, and no universal small bound on component growth is asserted. The implementation tests minimum price and full final union states against exhaustive withdrawal masks, rather than reporting a new timing advantage.

## Why taking a convex hull is unsafe
Three adjacent shells with boundaries [.2,.4,.6,.8], H=1, L=.25 and exact means (0,1,.5), all with withdrawal price one. Keeping either of the first two means forces its shell profile to be respectively identically zero or identically one; both cannot be kept. With exactly one withdrawal after two shells, the possible final values are [0,.05] (keep zero, withdraw one) or {1} (withdraw zero, keep one). Their hull is [0,1], which invents .5. The third shell may be kept with mean .5 only if its incoming value allows such a mean. Neither component does: the first permits values at most .1 across the third shell, the second at least .95. No single withdrawal can work, but a hull-based receiver incorrectly accepts price one. With two withdrawals a constant .5 profile is legal, so the true price is exactly two. This counterexample has strictly positive Lipschitz allowance and does not rely on a zero-rate constant-function prior.

## Verification and scope
The replay compares the union-state receiver with exhaustive masks in 848 synthetic chains, including unequal integer report prices and initial/final boundary restrictions. 11,384 masks were evaluated and 4,561 complete price-band states compared, with all endpoints agreeing to tolerance. The receiver encountered 811 fragmented price states (maximum three components in this ensemble). Replacing each union by its hull yielded the wrong minimum price in 47 cases, with largest observed finite underestimate two. The code uses ordinary floating point and tolerance for component touching and monotone inversions; tiny near-boundary rounding differences are not certified. The mathematical counterexample above is exact. The operation counters include both exact and hull passes and are not performance measurements.

A set of minimum-price withdrawals is not evidence of who supplied bad data, nor proof that the chosen priors are correct. This is an exact finite-decision/continuous-state receiver under declared assumptions, with ordinary set-valued dynamic programming as the baseline concept. No observations of real interior density, SHGD support, or new gravitational law. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
