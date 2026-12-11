# Expected acquisition cost can require probabilities, not just possibilities

Use the same partial-label six-state receiver as the [worst-case early-reading example](https://branch-mathematics-bm.github.io/research/dynamic-closure/#partial-read). All states output 0 except P, which outputs 1. The legal transitions are:

- R: rX→X or rY→Y.
- X: c→X or a→U.
- Y: c→Y or b→V.
- U: d→U; V: d→P; P: d→P.

A read reveals the current label. A skip does not. Outputs must still be correct on **every legal word**. Probability is used only to price the read count, not to excuse an incorrect alert. At R let p in (0,1) be the probability of Y. At X and Y the probability of c is q_X or q_Y respectively, each in (0,1); otherwise take that mode's private label. Once mode is fixed, the event law depends only on the present state. No action changes the physical transition law.

## Exact cost over any prefix of a forever-correct policy

For n slots after the root define

    S_n(q) = Σ(j=0…n−1) q^j
    A_n(q) = Σ(j=0…floor(n/2)−1) q^(2j),

with empty sums zero. Then the two optimal conditional costs through the initial slot and n further slots are:

    Read at R: 1 + p A_n(q_Y)
    Skip at R: (1−p) S_n(q_X) + p S_n(q_Y).

Take the smaller value. From known X no read is needed, because every possible output in that regime is 0. At known Y, a single next slot can be skipped; if that slot is skipped, the receiver has belief {Y,V} and the following slot must be read. The two-slot policy returns to known Y only after two consecutive c events, which has probability q_Y². Reading immediately instead costs one and returns to Y with probability q_Y. For n≥2 this gives the alternatives 1+q_Y² V_(n−2) and 1+q_Y V_(n−1), respectively. Optimal expected prefix cost V_n is nondecreasing in n, because the forever-correct policy class does not change and reading costs are nonnegative. Skipping at known Y is thus optimal and yields V_n=A_n(q_Y).

If R is skipped, the receiver knows only {X,Y}. As long as it reads c, both states remain possible. It must buy each such measurement, including the one that first reports a private exit label; otherwise it could not distinguish U and V under the next d. Given mode X or Y, the result is the corresponding truncated geometric sum. When q_X≠q_Y, after j shared c observations the posterior of Y is p q_Y^j/((1−p)q_X^j+p q_Y^j). It changes numerically without removing either possible state.

For the expected count through an infinite future, use S_∞(q)=1/(1−q) and A_∞(q)=1/(1−q²). These are attained by the same policies, and bounds for every finite prefix pass to the limit by nonnegative monotone convergence.

## Same possible histories, different best decision

Take n=2, q_X=q_Y=1/2. Skipping at R costs 1.5 reads in expectation. Reading there costs 1+p: it wins at p=1/4 (1.25), and loses at p=3/4 (1.75). The possible histories, pairwise safety, and immediate root output are identical. The posterior weight is relevant to the expected-cost contract even when the support is unchanged.

A deadline changes the answer again. If no alerts are needed after the n slots, known Y still costs A_n(q_Y). But an ambiguous {X,Y} can skip the very last slot: every possible next output there is 0 and it no longer matters that U and V could later disagree. So replace each S_n in the skip-at-R formula by S_max(n−1,0). In the three-slot example, skipping at R then costs exactly one expected read instead of 1.5. These are exact synthetic model calculations, not hardware, field, or battery benchmarks.

Classical background for belief probabilities and stochastic cost: [Smallwood and Sondik, The Optimal Control of Partially Observable Markov Processes over a Finite Horizon](https://pubsonline.informs.org/doi/10.1287/opre.21.5.1071). The comparison here holds correctness fixed and changes only which cost or continuation the receiver must preserve.
