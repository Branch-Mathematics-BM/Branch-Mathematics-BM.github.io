# A two-bit sensor alert with an exact worst-case guarantee

## Scope

The modeled sensor starts at x=0. Each dry event updates x to (2/3)x, each wet event to (2/3)x+1/3. The alert is supposed to report high when x>1/2. One earlier exact result shows that demanding a correct answer at *every* point for an initialization anywhere in [0,1] can require infinite state. That earlier scope is not used as the lower bound here. For this specific reset x=0 the receiver still must emit one bit after every event (and at reset), but may give either answer where |x−1/2|≤δ. Outside that band every answer must be correct on every event sequence. The receiver can observe only the events; it has no access to x after reset or to an external clock, storage, or caller-supplied history.

**Exact result:** with one, two, three, or four live states, the smallest possible gray-band radii are respectively 1/2, 1/6, 1/6, and 1/10. A two-bit receiver can therefore guarantee correct alerts below 0.4 and above 0.6. The same two bits spent on the last two events, or on the particular uniformly rounded accumulator below, only guarantee correctness below 1/3 and above 2/3.

## Winning Root

Start in state A. Read each event, follow the matching arrow, and return the bit of the resulting state.

| State | Dry | Wet | Alert | Exact interval hull of compatible native values |
| --- | --- | --- | --- | --- |
| A | A | B | low | [0, 2/5] |
| B | A | C | low | [4/15, 3/5] |
| C | B | D | high | [2/5, 11/15] |
| D | C | D | high | [3/5, 1] |

These are hulls, not claims that every value in each interval occurs. For example the upper endpoint 3/5 of B is approached by increasingly long wet/dry alternation ending wet, and the lower endpoint 2/5 of C can be approached starting with two wet events and then repeating wet–dry pairs. The endpoints or their approximating histories are why a narrower band fails for this table.

## Exact optimality certificate

Fix any reachable deterministic table and call the infimum and supremum of the compatible x values L_j,H_j in state j. The incoming edges give all histories ending in j, except the empty history at A. Hence the minimum equations take the minimum of (2/3)L_i+b_e over all incoming labeled edges i→j (and 0 at A); the maximum equations do the same with H and maximum. Since all labels have positive slope 2/3, the map is a contraction with factor 2/3 in the sup norm. This characterizes the true extrema, including limits of infinite-length sequences of finite histories.

For a low response in j the supremum possible error margin is max(0,H_j−1/2); for a high response it is max(0,1/2−L_j). Choose the better label separately in each state and take the maximum margin across states. This proves the score formula for every table. The exact replay solves the two contracting extremum equations by discounted policy iteration: fix one incoming edge per state, solve the resulting affine chains and cycles in rationals, and replace a choice only for a strict improvement. After improvement, the value for that policy moves monotonically in the correct direction, with at least one strict coordinate (compare the new affine contraction on the old value, then iterate to its fixed point). The finitely many policies therefore terminate and equality in the optimality equations certifies the result. The classical method is [discounted policy iteration, Sargent and Ljungqvist, Recursive Macroeconomic Theory](https://www.theigc.org/sites/default/files/2016/06/LS-RMT2ed-04.pdf#page=1038).

Every table has a canonical numbering from the reset state by breadth-first discovery, processing dry before wet. Tables with unreachable states cannot beat the minimum for their reachable subset. Enumeration in the attached standalone Python certificate checks every canonical table of each size:

| Live states | Canonical tables | Optimal δ | Number attaining the optimum |
| ---: | ---: | ---: | ---: |
| 1 | 1 | 1/2 | 1 |
| 2 | 12 | 1/6 | 1 |
| 3 | 216 | 1/6 | 15 |
| 4 | 5,248 | 1/10 | 1 |

This is a finite, exact, computer-assisted certificate for the stated model and four-state maximum, not a general lower bound on sensors.

## Practical baselines and BM structure

- **Keep the last two event bits.** Pad the reset history with dry events. With these same four possible stored patterns, the provably best binary labeling has radius 1/6. This uses an optimal alert per history pattern rather than an arbitrarily weak threshold rule.
- **Round the running number to a uniform two-bit grid.** Start at zero on {0,1/3,2/3,1}; after each modeled event round the internal estimate to the nearest grid point. Only three of the four states are reachable; using the numerical threshold or optimally relabeling reachable states both give radius 1/6. This is one reproducible conventional baseline, not a claim against every implementation.
- **Use the compiled alert state.** The 1/10 radius is 40% smaller than 1/6 under this exact model. It does not measure how often ambiguity occurs, processor speed, or sensor accuracy outside the model. If a downstream receiver needs the exact running x, the state of this alert machine does not supply it.

The dry/wet Branches carry native state through lawful event Interactions. The Leaves certify ranges of native values in the same compiled state; the realized Tree uses fixed transitions. The alert bit is its typed Response. Under the declared gray band and reset Passport, the two-bit state is a Root and can be exported as a continuation Seed with the same table and meaning. The alert bit *alone* is not that Seed: A and B both report low but the same wet event takes them to different outputs. This is an exact instance of optimizing for a receiver while preserving its declared continuation, rather than compressing the event log for arbitrary purposes.
