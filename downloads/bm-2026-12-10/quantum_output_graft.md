# From outcome flags to quantum outputs: exact compatibility and repair

10 December 2026. Additive Branch Mathematics note; frozen V1 unchanged.

Matching the probabilities of a shared flag does not ensure that a receiver can preserve both quantum output states. For finite flagged instruments the exact test is a positive extension of their Choi matrices, flag by flag. In the scalar-flag depolarizing family this test and the best repair can be evaluated explicitly. The bound on state retention uses known universal cloning geometry, not a claim of a new cloning limit.

## The stronger receiving Passport

A single input of dimension d feeds two declared Branches. Each supplies an instrument: completely positive maps A_s or B_s for each classical outcome s, trace-nonincreasing individually and summing to a channel. The two instruments have the same flag effect E_s, meaning that the probability of s on input ρ is tr(E_sρ) for either instrument. The receiving Passport requires one joint instrument C_s into distinct outputs A and B with partial traces exactly A_s and B_s, respectively (trace B to get A_s). It does not require the two outputs to be independent.

Use normalized Choi matrices, formed by sending half of a normalized maximally entangled pair through each map. Write J_s^A and J_s^B for the given matrices on reference R and the indicated output. The exact test is to find K_s≥0 on RAB with

    tr_B K_s=J_s^A,   tr_A K_s=J_s^B.

Necessity is projection. Conversely positivity gives completely positive maps; tracing both outputs gives E_s^T/d on R. Since sum_s E_s=I, the maps sum to a trace-preserving joint channel with a classical flag, as required. This is a finite semidefinite feasibility test. K_s, or a certified implementation, supplies the receiver-relative Root for this instrument Passport. A table preserving only the flag or other outcome probabilities is not such a Root.

Below take scalar flags E_s=p_s I. Divide each nonzero branch by p_s to obtain ordinary conditional channels; solve compatibility separately for every such flag, and rescale by p_s. Zero flags need no map. The repair tolerance below is the maximum diamond norm of the changes to these **normalized conditional channels**, not the norm of the weighted combined instrument.

## Exact depolarizing frontier

Take both outputs of dimension d≥2, with conditional channels D_η(X)=ηX+(1−η)tr(X)I/d for visibility 0≤η≤1. Define c=1/d, t=sqrt(1−c²), and f_i=c²+(1−c²)η_i. The necessary and sufficient condition for two such channels to be compatible is

    f_B ≤ (c sqrt(f_A)+t sqrt(1−f_A))².

Here f is the maximally entangled fraction of the normalized Choi state. For the proof put P=Φ_RA⊗I_B and Q=Φ_RB⊗I_A, where Φ is the maximally entangled rank-one projector. The respective ranges have orthonormal bases p_j=d^(-1/2) sum_i |i,i,j> and q_j=d^(-1/2) sum_i |i,j,i>, whose cross inner products are c times the identity. Consequently PQP=c²P and QPQ=c²Q. For a purification ψ with tr(PK)=f_A and tr(QK)=f_B, bound the Q projection of Pψ and (I−P)ψ by c and t times their respective norms, then use the triangle inequality. For equality at fixed f_A use a unit q in the Q range, p=Pq/c, w=(I−P)q/t, and vector sqrt(f_A)p+sqrt(1−f_A)w; Qp=cq and Qw=tq. The pair of projection expectations survives averaging by conjugation with (U-bar)_R⊗U_A⊗U_B. The averaged reference marginal is I/d and the two projected Choi states are isotropic, with the required fractions. This uses the usual isotropic twirl; the averaged state is therefore a legitimate Choi matrix of a joint channel. To reach any smaller f_B down to c², apply extra depolarization to output B only.

For equal visibilities the largest value is (d+2)/(2(d+1)), obtained at f_A=f_B=(1+c)/2. For a perfect first output η_A=1, the second depolarizing output must have visibility zero. These are statements about one input and two separately retained quantum systems.

## Exact conditional repair, even against arbitrary replacement channels

In each scalar flag let d and the target fractions be as above. Let δ be the allowed maximum diamond norm error per normalized channel. Define clipped fractions g_i=max(c²,f_i−δ/2). A simultaneous repair exists exactly when the depolarizing feasibility inequality holds for g_A,g_B in every flag.

For necessity, measuring Φ on the Choi state shows that each repaired fraction is at least f_i−δ/2: the diamond norm upper-bounds the trace norm of the Choi difference, and the outcome difference of a projection is at most half that trace norm because the difference has trace zero. Twirl the repaired joint channel as above, preserving these fractions. On each output with fraction ≥g_i≥c², independent depolarization decreases it to g_i. If a fraction is below c², its clipped target can only be c²; replace that output by complete noise. This verifies compatibility of the clipped fractions without assuming the original repairs were depolarizing or unbiased.

For sufficiency, use the explicit compatibility construction for the clipped fractions. Two depolarizing channels with fractions f and g are at diamond distance 2|f−g|. To see this, express complete depolarization as the uniform mixture of the d² Weyl conjugations. Each unitary channel has diamond norm one, so the absolute sum of the mixture difference coefficients gives the upper bound. On one half of a maximally entangled state the Weyl Choi vectors are orthogonal and the resulting trace norm attains the same bound. Thus the proposed repairs stay within δ. No assumption about the error metric on the classical probability flag is hidden in this calculation.

## Example: erasing the flag hides an incompatible state handoff

Take qubits and two equally likely flags. In the first flag both instruments report D_(3/4); in the second both report D_0. The flag probabilities match exactly and are state-independent. Ignoring the flag leaves both outputs at D_(3/8), which can be realized jointly. Keeping it makes the first conditional pair impossible because 3/4>2/3. The smallest maximum normalized diamond repair is 1/8: reduce the first flag's two visibilities to 2/3 and leave the second unchanged. This connects the [outcome-only conditional result](https://branch-mathematics-bm.github.io/seed-closure.html#quantum-flag-graft) to a genuinely stronger physical continuation requirement.

## Comparison and replay

See [Heinosaari and Miyadera, incompatibility of quantum channels](https://arxiv.org/abs/1608.01794), [Cerf, asymmetric cloning](https://arxiv.org/abs/quant-ph/9805024), and [Johnson and Viola, isotropic extension compatibility](https://arxiv.org/abs/1305.1342). The BM use is to specify the changed Passport, the necessary checked Root, and the exact scoped repair. This does not address general instrument repair beyond the stated family or settle the unrelated noncommuting recovery problem.

Run `python3 verify_quantum_output_graft.py` to check the isotropic boundary witness by rational partial traces in dimensions 2 through 7, then verify the symmetric and worked flag boundaries.
