# Which gravity merge trees can a receiver safely discard?

**Result:** for this certified Newtonian approximation, binary merge trees can be pruned exactly by keeping all undominated pairs of enclosing-radius bound and third-moment bound for each source subset. Neither one-number pruning rule works in general. On the pinned Jupiter system, every epoch happened to have only one undominated full-group pair, so no multi-choice benefit is claimed on that data.

A Root here includes exact common source moments and the two upper bounds ρ,T. For a fixed source subset and fixed split, the children’s masses, centers and exact second moments determine parent center and shifts, regardless of child tree choice. The parent rule in the [composable receiver report](https://branch-mathematics-bm.github.io/research/dynamic-closure/#composing-gravity-roots) then has the form:

    R = max(R₁+d₁, R₂+d₂);
    U = min(R S, T₁+T₂+K),

where d₁,d₂,S,K are fixed by the split. Both outputs are nondecreasing in each child’s bound pair. Replacing either child by a dominating representative can only improve its parent. By induction over subsets, consider all splits of each subset, combine the two child frontiers for each split, and prune dominated candidates. Every full tree has a retained representative no worse in either bound. Each retained pair still comes from a realizable witness tree. Starting with a fixed labeled subset matters: no comparisons may silently change source mass, positions or epoch.

The quadrupole prediction does not change across trees. The endpoint and segment clearances decrease with ρ; every bound increases with T. Treat a missing guarantee as infinity and take the minimum of the valid guarantees. This makes each receiver’s certificate value coordinatewise nondecreasing in the pair. Hence the same frontier suffices when the rule minimizes one query’s bound, minimizes the worst of a fixed set of query bounds, or maximizes count of budget passes across that set using a single tree. It does not optimize a different compression, arithmetic, exact-field or latency objective. See [Saule and Giegerich](https://doi.org/10.1186/s13015-015-0051-7) for general Pareto dynamic programming; the proof here specializes the rule to the two gravity bounds.

## Where pruning just one number fails

A checked six-source example gives two incomparable candidates, (ρ,T)≈(34.816, 1,271,292) and (37.003, 1,246,674) in normalized model units. The first has the smaller radius, the second the smaller third moment. For a near pair of probes, the first certifies an exterior query and the other has no clearance. At an intermediate pair both clear, but the smaller radius again gives the tighter bound. At a far pair the smaller third moment gives the tighter bound, 2.126×10⁻²⁷ versus 2.168×10⁻²⁷. Keeping only the smallest radius in every subtree loses the far optimum; keeping only the smallest moment loses the near guarantee. These compare certificates, not prediction errors: the underlying quadrupole calculation is identical.

## Replay and scope

- Independent grouping enumeration: 196,770 synthetic trees in 54 groups of five to eight sources, including all 135,135 trees of the eight-source group. Frontier recursion considered 17,066 split combinations across those examples (not a runtime comparison).
- Jupiter and its four Galilean moons: all 945 fully resolved binary grouping trees across nine [JPL Horizons](https://ssd-api.jpl.nasa.gov/doc/horizons.html) epochs. Frontier prediction matched brute force at all 54 existing probes; 21 of 27 Earth-side probes reached the strict 10⁻²² m/s² *model approximation* budget. These are not astronomical measurements at that precision.
- Exactness refers to the mathematical recurrence relative to the specified merge rule. The supplied comparison uses 70-digit Decimal arithmetic with a shared fixed-geometry transition as the evaluator; exhaustive tree generation is independent of pruning. No worst-case small frontier or general large-instance speedup is claimed.
- Run the standalone public Python artifact. The integrated launcher adds this result to the existing gravity Orchard; time, instrument and physical interpretation invariants are unchanged. Frozen V1 is unchanged.
