# When the two-bit alert survives calibration uncertainty

## Same state budget, a stronger sensor contract

The native wetness starts at zero. One dry event sends x to r x, and one wet event sends x to 1−r+r x. The alert threshold is 1/2. Unlike the [nominal two-bit model](https://branch-mathematics-bm.github.io/research/dynamic-closure/#two-bit-gray-alert), each event can now choose its own r anywhere in a declared interval [a,b], with 0<a≤b<1. The choice is not observed. A receiver must report high or low after every event, with a correct answer whenever |x−1/2|>δ, for every history of events and rates. The gray band permits either answer and is a guarantee, not a probability or a measured calibration interval.

**Depending on the interval, the old two-bit rule can stay exactly optimal or do worse than a one-bit last-event rule.** These are the exact results for the four specified intervals:

| Allowed rate interval | Best radius with at most 4 states | Fewest states achieving it | Last-event or last-two-event radius | Old optimal nominal table |
|---|---:|---:|---:|---:|
| [0.65,0.68] | 71/558 ≈ 0.12724 | 4 | 0.18 | 71/558 |
| [0.60,0.70] | 11/58 ≈ 0.18966 | 4 | 0.20 | 11/58 |
| [0.50,0.75] | 1/4 | 2 | 1/4 | 0.30 |
| [0.40,0.70] | 1/5 | 2 | 1/5 | 1/3 |

The first two have exactly one canonical optimal four-state table: the previous nominal design. The two broad cases have 148 and 130 optimal four-state tables respectively, but none can improve on keeping only the last event. The old table was evaluated both with its original labels and with the best new labels; relabeling alone does not rescue it. These four interval results are not a full partition of the parameter plane.

## Exact certificate

For x in [0,1], dry increases with r; wet decreases with r. Both increase with x. Therefore the smallest and largest possible successor values on each incoming edge use the following exactly:
```
              minimum map            maximum map
dry              a x                    b x
wet          1−b+b x                1−a+a x
```
For a fixed finite event table, compute the infimum L_j and supremum H_j in each reachable state j by taking the minimum and maximum, respectively, across incoming affine maps and including zero at the reset state. The choices can be made anew each event, so this exactly tracks extremal histories, not a relaxation. This incoming-edges operator is a contraction of factor at most b; the actual history extrema satisfy the equations and are unique. The replay solves the equations in rationals by policy iteration: each fixed set of choices consists of affine paths and cycles, and any strict improvement moves its value in the proper direction. Finiteness of the choices and equality in the optimality equations certify termination.

A low label incurs worst margin max(0,H_j−1/2); a high label incurs max(0,1/2−L_j). Choose the lower cost in each state, then take the largest cost over states. Enumerating canonical rooted tables through four states (1+12+216+5248=5477 per interval) proves the optimal radii and minimum state counts shown. Last-event and last-two-event tables receive optimal labels independently. The replay checks every result exactly; rounded values in the table are presentation only. In the old table a wet/dry alternation approaches the critical supremum (1−a)/(1−ab) in its borderline low state; the full calculation confirms the matching radius for that table on these four intervals.

An interval for a **single fixed unknown rate** is a different, weaker contract. For instance wet then dry from x=0 produces b(1−a) at the maximum if both rates can change, while the fixed-rate version maximizes r(1−r). These need not agree. The current guarantee covers the stronger event-by-event uncertainty, not an optimality claim for fixed unknown calibration. [Iyengar's Robust Dynamic Programming](https://doi.org/10.1287/moor.1040.0129) gives classical context for why stagewise independent choices lead to robust Bellman equations; the exact finite certificate here uses the stated affine maps, not a general policy theorem for this sensor.

## Zero ambiguity still cannot be guaranteed with finite state, even after the known reset

Every interval in the table includes r=2/3, so it suffices to show impossibility for just that fixed admissible rate. The two forward images cover [0,1]. Iterating inverse choices shows that the values reached from zero are dense: any target in [0,1] is the image of some point under a length-m forward word, and replacing that input by zero changes its image by at most (2/3)^m.

A future word whose inverse sends threshold 1/2 to an interior point creates a cut. Current states on opposite sides of that cut require different alert bits after exactly that future word. There are infinitely many distinct cuts: start at 1/2 and keep taking either valid inverse, (3/2)x or (3x−1)/2. At each step a valid one exists by the covering property. Each numerator stays odd in reduced form and the power of two in the denominator increases by one, so no point repeats or hits 0 or 1. For any finite number of these cuts in sorted order, choose a reset-reachable x in each open gap and on both sides, using density. Their histories are pairwise distinguishable by one of the separating cuts' future words. Thus no finite receiver achieves δ=0 even with the known reset.

## BM handoff

The rate interval belongs in the Passport. The dry and wet Branches and their lawful Interactions create ranges of compatible values, which are certified as the Leaves of the finite Tree. The binary Response is judged only outside the declared band. Under small uncertainty the old two-bit continuation Seed can be retained with new bounds; under the broader tested uncertainty the one-bit last-event Seed is enough for the best possible alert at the stated memory budget. This is not a claim that the physical sensor has those rate ranges or that any design runs faster. It shows when an added memory state is buying a verified distinction and when it is not.
