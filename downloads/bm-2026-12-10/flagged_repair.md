# One quantum pair, three different repair costs

## The receiving contracts

Consider two d-dimensional output instruments, A and B, using a common finite classical flag s. Its strictly positive probability p_s is independent of the input (zero-probability flags may be discarded). For each flag the conditional target channel is depolarizing with normalized Choi fraction f_{i,s} in [c²,1], c=1/d. In this note distance is **half the diamond norm**, so the maximum channel distance is one. Repairs with the flag retained must keep the flag probabilities exactly, but their conditional channels need not be depolarizing. Each pair of repaired conditional outputs must arise as marginals of one joint channel in that flag. With the flag erased, the requested outputs instead are the two unflagged average channels; no conditional repair is required at all.

There are two different retained-flag objectives:
- **Worst conditional:** Take the maximum distance over both output positions and every flag, including rare ones.
- **Full flagged:** Compare each complete flagged channel, including the state and its classical tag; take the maximum distance over the two positions.

The full flagged contract keeps the information needed to select the next interaction by flag, but evaluates error before conditioning on a rare flag. It is not equivalent to the worst conditional contract, nor to asking only for the averages.

## Exact reduction for the full flagged contract

Twirl a proposed joint repair by simultaneous unitary conjugations of the input and both output positions. Each original target is invariant under the induced action. The repair remains feasible, the flag weights remain fixed, and its distances cannot increase, by convexity and unitary invariance. The conditional marginal channels are now depolarizing, with Choi fractions g_{i,s}. There is no loss in imposing c² ≤ g_{i,s} ≤ f_{i,s}: a fraction below c² is replaced by a completely depolarizing marginal, and a fraction above the target is brought down to it by mixing that output with complete depolarization. These are local postprocessings of the joint repair. The norm identity below proves that both repairs cannot increase the objectives.

A depolarizing channel of Choi fraction f is a mixture of d² Weyl-unitary channels, with probability f on the identity and (1−f)/(d²−1) on each other Weyl. The triangle inequality therefore gives diamond norm at most 2|f−g| for a difference. Testing a shared maximally entangled input produces orthogonal Bell vectors, giving equality. The same input works for *every* flag and output position. Orthogonal flag blocks add in trace norm on this input, while the triangle inequality gives the same upper bound on the map norm. Thus
```
half-diamond distance of full flagged marginal i = Σ_s p_s |f_{i,s}−g_{i,s}|.
```

Write K for the set of jointly realizable conditional Choi fractions in [c²,1]². The established isotropic extension frontier says (a,b) lies in K exactly when
```
 b ≤ (c√a + √(1−c²)√(1−a))².
```
For a≥c² this is the upper envelope from optimal asymmetric cloning; downward closure to c² follows by local depolarization. Equivalently, at every flag one can impose the positive Choi-extension test rather than the explicit frontier.

The **exact full flagged optimum** is therefore the minimum, over (g_{A,s},g_{B,s}) in K with g≤f, of the larger of the two weighted sums above. This is a small convex optimization in the conditional fractions: the feasible sets are projections of positive extensions. A useful scalar certificate is to maximize over 0≤λ≤1 the sum over flags of p_s times the minimum of λ(f_A−g_A)+(1−λ)(f_B−g_B) on that flag. The equality follows from compact convex minimax, or separation of the convex attainable two-loss region from a strictly lower square. The same optimization with a worst per-flag maximum instead of a weighted sum answers the prior conditional question; comparing the two needs no change in the native channels.

## An exact separation on the same inputs

Take d=2 and two equally likely flags. The targets are (1,1/2) in the first flag and (1/2,1) in the second. The following three costs are all measured in half-diamond units.

**Full flagged: (2−√3)/8.** The constraints and objective are invariant under exchanging both flags and output positions. Average a repair with its exchanged version to get a symmetric repair with no worse objective. Then it suffices to choose one repaired pair (a,b) in the first flag, and its swapped version in the second. Both full marginal errors are half of the first flag’s total loss (1−a)+(1/2−b). For b in [1/4,1/2] the largest a is R(b)=(√b/2+√(3(1−b))/2)², and R(b)+b = 3/4+b/2+√(3b(1−b))/2 is increasing to b=1/2. At that endpoint a=(2+√3)/4. Both attainability and optimality follow. This repair spends no error on the target fraction 1/2 in either flag.

**Worst conditional: (3−√6)/12.** For a proposed distance δ, the componentwise smallest admissible targets at the threshold are (1−δ,1/2−δ); downward closure means feasibility of that pair is necessary and sufficient for δ near the threshold. Its frontier equation is a+b−√(ab)=3/4 on this upper boundary (a,b in the indicated parts of the upper arc), equivalently √((1−δ)(1/2−δ))=3/4−2δ. Squaring gives 3δ²−(3/2)δ+1/16=0. The smaller root (3−√6)/12 has positive unsquared right-hand side, is in (0,1/8), and lies on the upper arc. One can check the last point by writing the frontier as 4a=3−2b+2√(3b(1−b)); at this root the positive sign is enforced by a>7/8 and b∈(3/8,1/2). Since R is strictly decreasing on [3/8,1/2], increasing δ decreases a and increases its permitted maximum, giving the unique first feasible point on this interval. The swapped repair handles the second flag at the same distance.

**Flag erased: zero.** Both averaged target fractions equal 3/4. They already meet the symmetric qubit cloning boundary, hence no repair is needed for that different Response. This does not recover either original conditional channel.

## Branch Mathematics handoff

The Problem asks whether two output Branches can be realized from the same input. A lawful Interaction is a positive joint extension within the *same* classical flag. The Leaves retain flag and output; the Tree joins both outputs using the conditional extension, and the Response is whatever the Passport asks the receiver to keep. Three Root contracts for exactly the same targets now have exact, strictly ordered repair costs: zero, about 0.03349, and about 0.04588. Altering what a receiver keeps, or how it measures loss, changes what it can infer for continuation. Dropping the flag is not an innocuous optimization when a later Branch selects its action by that flag. The calculation does not cover input-dependent flag effects or repairs that change the flag law.

The isotropic compatibility input is classical to this literature: [Johnson and Viola, Compatible quantum correlations: Extension problems for Werner and isotropic states](https://arxiv.org/abs/1305.1342) and the previous BM [output-graft note](https://branch-mathematics-bm.github.io/seed-closure.html#quantum-output-graft). The exact arithmetic replay checks the frontier comparisons and Weyl probability identity; it does not replace the extension proof. No priority or general cloning improvement is claimed.
