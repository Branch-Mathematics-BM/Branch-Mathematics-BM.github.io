# A shared quantum flag is not enough: exact conditional measurement gluing and repair

10 December 2026. Additive Branch Mathematics result; frozen V1 unchanged.

Classical junction-tree gluing can assemble tables that agree on a shared law. For quantum measurements, even matching the entire shared measurement does not suffice. This note gives an exact conditional test and a sharp repair cost on an anticommuting family. It is a measurement-compatibility contract, not a resolution of the separate general quantum recovery problem.

## Passport and exact handoff

Fix a finite-dimensional input Hilbert space. Each scope supplies a POVM: positive semidefinite effects L_i(s,x_i) with total sum I. Its classical outcome consists of a shared flag s and a local response x_i. The receiving Passport requires a **single POVM** with outcomes (s,x_1,...,x_k) whose respective marginals equal the supplied scopes. This preserves their output probabilities for every input state. Equal flag effects E_s=sum_{x_i} L_i(s,x_i) are necessary.

On the support of a nonzero E_s define
`M_i^s(x_i)=E_s^(-1/2) L_i(s,x_i) E_s^(-1/2)`, using the inverse restricted to that support. These are normalized POVMs there. Indeed 0≤L_i≤E_s, so each effect annihilates the kernel of E_s. The scopes can be glued exactly if, for every s, the normalized conditional POVMs M_i^s admit one joint POVM J_s. This follows by the same normalization of any joint effects. Conversely the joint effects `E_s^(1/2) J_s(x_1,...,x_k) E_s^(1/2)` have exactly the required marginals, and sum to I across flags. A zero E_s gives zero joint effects without a test. This equivalence is about POVM effects and output probabilities, not about quantum instruments or post-measurement states. The selected joint effects can be the Root for this particular Passport; the flag alone is not that certificate.

In a given flag, if effects from different scopes commute, products of the normalized effects give a valid joint measurement. This is sufficient, not necessary. Crucially, agreement of the flag effects alone supplies no such compatibility.

## Exact anticommuting test and optimal repair

In each fixed flag suppose there are traceless pairwise anticommuting self-adjoint unitaries Γ_1,...,Γ_k on that flag support, and the binary normalized effects are
`M_i(+)= (I+a_i Γ_i)/2`, `M_i(-)=I-M_i(+)`, with 0≤a_i≤1 (signs may be absorbed into Γ_i). Then a joint measurement exists exactly when **sum_i a_i²≤1**. For sufficiency use effects `2^(-k)(I+sum_i x_i a_i Γ_i)` for sign strings x. Anticommutation gives the operator norm `||sum_i x_i a_i Γ_i||=sqrt(sum_i a_i²)`; summing out the other signs recovers each target.

Here is a necessity and repair certificate even allowing arbitrary biased or off-axis binary effects. Let N_i be any marginals of joint effects J_x and let D be the flag-support dimension. Put `b_i=tr(Γ_i(2N_i(+)-I))/D`. For any real vector u,

    sum_i u_i b_i
      = (1/D) sum_x tr[(sum_i u_i x_i Γ_i) J_x]
      ≤ ||u||_2.

This uses positivity, the anticommuting norm identity and sum_x J_x=I. Thus ||b||_2≤1. If the operator norm of every normalized positive-effect repair `N_i(+)-M_i(+)` is at most δ, then `|b_i-a_i|≤2δ` by the trace inequality and ||Γ_i||=1. Consequently the smallest uniform δ achievable, keeping the flag effects fixed, is **the smallest δ≥0 such that sum_i max(a_i−2δ,0)²≤1 in every flag**. Necessity follows from the box and Euclidean-ball bound above, and sufficiency shrinks each visibility to max(a_i−2δ,0) and uses the explicit joint measurement. The tolerance here is on normalized conditional effects, not on the original L effects or on a channel norm. Equal leakage a_i=r gives δ=max(0,(r−1/sqrt(k))/2).

## A worked Passport upgrade

Take two flags with E_+=E_−=I/2 on a qubit. In the first flag choose the three Pauli axes X,Y,Z at a_i=3/5; in the other flag reverse all three axes. Each pair of scopes has a lawful joint POVM preserving the shared flag because 2(3/5)²=18/25<1. All three together cannot preserve it because 3(3/5)²=27/25>1. Dropping the flag makes all three individual effects fair coin flips, so the unflagged version admits a joint measurement. The meaningful lost distinction is which conditional measurement was used, not just whether each Branch has the right marginal data when averaged over the flag. The exact conditional repair is (3/5−1/sqrt(3))/2.

## Comparison and replay

Compatibility of unsharp qubit measurements and approximate joint measurement are classical quantum-information topics; see [Yu, Liu, Li and Oh](https://doi.org/10.1103/PhysRevA.81.062116) and [Busch and Heinosaari](https://arxiv.org/abs/0706.1415). The result is a receiver-specific treatment of shared flag effects, the explicit composition boundary, and exact repair under this tolerance. Neither historical priority nor general noncommuting recovery is claimed. Compare [classical separator gluing](https://branch-mathematics-bm.github.io/seed-closure.html#separator-graft).

Run `python3 verify_quantum_flag_graft.py` for exact rational tests of Pauli sign marginals, positivity, the unequal repair certificate, and the shared-flag example.
