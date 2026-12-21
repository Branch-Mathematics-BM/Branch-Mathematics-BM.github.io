# Randomized interval designs against a fixed adversarial word

December 21, 2026, 00:30 UTC. Exhaustive synthetic sensor-design game; frozen V1 unchanged.

## Why
Run 172 weighted words uniformly inside each evidence class. Remove that assumption and ask for the worst fixed underlying word, while keeping the planner's random draw private until the word is fixed.

## Contract and method
Use the 12 slots, six hidden positions, exact half totals, and 21 effective interval types from run 162. Each action is a fixed list of one, two or three distinct interval reports, selected randomly independently of the word. The adversary may pick any word before the draw, and loss is one if another word with a differing alert shares all its evidence under the drawn list, otherwise zero. The objective is worst-word probability of an ambiguous result; the receiver leaves it ambiguous rather than guessing. No probabilistic distribution on underlying readings is assumed.

Construct the binary payoff matrix using conflicting pairs; deduplicate rows of identical payoffs, preserving one concrete word per row. Solve the same finite matrix-game proposal as run 172. Rational designer weights give an independently checked upper bound: enumerate all 4,096 words by regrouping actual evidence for every supported design. Rational adversary weights give a lower bound for every possible fixed list. Matching integer cross-products prove the optimum. List and word identifiers allow the certificate to be checked without trusting the floating solver. If the adversary can see the selected list before choosing a word, randomization cannot help: every supported list under budget four has some ambiguous word by run 162.

## Results
For the joint task at budgets one, two and three, the exact ambiguity probabilities are 1, 3/4 and 1/3, versus 1 for any deterministic list of those sizes. At budget two, the uniform-within-class objective of run 172 was 1/2: it answers a less adversarial question. Individual targets are also certified, including 4/7 for length four with two reports and 2/7 with three. This is a synthetic minimax bound, not a deployed fault rate, a guarantee on a particular draw, or a prescription for field sampling.
