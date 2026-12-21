# Recover exact cardinalities from tied interval-contract optima

## Why this was run
An optimizer with a per-selection penalty can return a tied solution of the wrong size for a pooled count. This run tests whether two tied solutions that bracket the requested count can recover an exact witness without solving another optimization problem. It also tests both lower and upper interval quotas, including exact interval counts.

## Proof
Choose distinct points from one ordered universe. Every interval has inclusive integer lower and upper quotas; costs and the shared per-point penalty are additive. Let A and B be minimum penalized cost selections that bracket the requested count. List their multiset union in order and alternate occurrences between X and Y. Common points occur twice consecutively and are assigned to both recipients; equivalently retain them in both and alternate the symmetric difference. For each interval, the occurrences are consecutive, so the recipients get the floor and ceiling of half its total. Both counts obey the interval bounds because both input counts did. In particular, exact quotas stay exact. The combined cost of X and Y is exactly twice the optimum, and both are feasible, so both separately attain the optimum.

The new sizes are the floor and ceiling of the midpoint of the original sizes. Return a matching midpoint or keep the closer midpoint on the appropriate side of the target and the opposite endpoint. The gap at least halves up to rounding. After at most ceiling(log2(initial gap)) splits for positive gap, the target is attained. Each split takes linear time in the universe size for ordered scan, and no further calls to an optimizer are needed. Among selections of that size, the penalty is constant, so this witness also minimizes the unpenalized cost at that size. The guarantee requires genuinely optimal bracketing inputs under the same penalty; it does not compute those endpoints. If a requested size is bracketed by two feasible solutions, the same balancing argument supplies feasibility even without costs.

## Verification and scope
Compared against exhaustive enumeration in 9,000 synthetic interval contracts with signed costs, penalties, and two-sided quotas; a separate tie across 28 points reached count nine in four splits. This is not a field test, runtime benchmark, or novelty claim. Frozen V1 is unchanged.

## Replay (JavaScript)
