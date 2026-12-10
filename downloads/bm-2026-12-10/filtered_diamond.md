# When the outcome probability depends on the quantum input

## Native contract

Let the input and output be qubits. The two instruments share a finite flag s with effect E_s, where the E_s are positive and sum to I. They commute, so in a fixed common basis write E_s=diag(e_s,h_s). Both instruments first apply the same Lüders operation X ↦ sqrt(E_s) X sqrt(E_s), and then apply possibly different depolarizing channels A_s and B_s indexed by s. The fraction of the normalized conditional Choi state in the Bell direction is f_s for A_s and g_s for B_s. The flag remains part of the output. Write d_s=|f_s−g_s|. Distance means half the diamond norm. We compare **two specified instruments**, not optimize arbitrary replacement instruments.

## Exact one-variable formula

Let x_s=e_s t and y_s=h_s(1−t). Then the distance is exactly
```
max over 0 ≤ t ≤ 1  Σ_s (d_s/3) [x_s+y_s+√((x_s−y_s)²+16x_s y_s)].
```
If at least one term with d_s>0 has e_s h_s>0, the objective is strictly concave and has a unique maximizer. Otherwise it is affine, and an endpoint suffices. This gives a global one-dimensional search rather than a general diamond-norm semidefinite program.

**Why the input marginal can be diagonal.** A difference of channels attains its diamond norm using a pure system-reference input, with reference dimension at most the input dimension. For a fixed system marginal ρ the norm is independent of which purification is used, by isometric equivalence. Its value is concave as a function of ρ: coherently combine weighted purifications of two candidate marginals using an orthogonal additional reference label. Dephasing that label after applying the difference produces two orthogonal output blocks and cannot increase the trace norm of the Hermitian output. Their weighted norm sum is the concavity lower bound. Enlarging the reference during the proof is harmless because the original coherent vector is a purification of the mixed system marginal. Common diagonal phase rotations commute with all filters, and depolarization is covariant under them, so the value is invariant under these rotations. Averaging ρ with ZρZ therefore gives its diagonal part without decreasing the value. Use the canonical purification √t|00⟩+√(1−t)|11⟩.

**Single flag.** The conditional channel difference is (4/3)(f_s−g_s)(id−D), with D the completely depolarizing qubit channel. After the filter, the unnormalized pure vector is √x|00⟩+√y|11⟩. The operator after id−D has trace zero. On the correlated two-dimensional space it has diagonal entries x/2,y/2 and off-diagonal √xy. The other two diagonal entries are −x/2 and −y/2. The correlated block determinant is −3xy/4, so it has at most one positive eigenvalue, including when x or y is zero. That positive eigenvalue, or zero when both vanish, is [x+y+√((x−y)²+16xy)]/4. It equals the half trace norm because the total trace is zero. Add the resulting norms across mutually orthogonal flag blocks and multiply by (4/3)d_s.

**Concavity and exact checks.** Inside a full-rank flag the quadratic under the square root is Q(t)=(x+y)²+12xy, positive throughout the interval. For coefficients A,B,C of At²+Bt+C, direct expansion gives 4AC−B²=−192e_s²h_s². Thus its square root has strictly negative second derivative. Rank-one effects give affine terms because x or y is identically zero. Endpoint slopes or the unique zero of the derivative determine the optimum.

## What survives without commutation

For any qubit effects E_s, the same argument before the common-phase averaging gives the basis-free formula
```
max over qubit density matrices ρ  Σ_s (d_s/3) [q_s+√(q_s²+12 det(E_s) det(ρ))],
where q_s = tr(E_s ρ).
```
Indeed the two squared Schmidt coefficients of the filtered purification are the eigenvalues of sqrt(E_s) ρ sqrt(E_s), including any zeros. Their sum is q_s and their product is det(E_s)det(ρ). Independent local basis changes do not affect the single-block norm because D is covariant, and each block is evaluated on the same input ρ (there is no independent choice of input by flag). Maximizing this concave function on the Bloch ball is an exact three-real-variable formulation even for noncommuting effects. The diagonal reduction is what generally needs a common phase symmetry; arbitrary repair optimization is still separate.

## Three checks on the boundary between the contracts

1. **Input-independent flags E_s=p_s I.** For each s, the optimum is t=1/2, the Bell input. Plugging it in gives Σ_s p_s d_s, precisely the earlier full flagged norm. This common witness does not generally carry over.
2. **Mirror flags, equal differences.** Put E_+=(diag(p,1−p)), E_−=I−E_+, and d_+=d_−=d. Symmetry and concavity give an optimum at 1/2. The exact distance is d[1+√(1+12p(1−p))]/3. It equals d at p=1/2, but is only 2d/3 at the projective endpoints. The same conditional channel distances lead to a different whole-instrument distance when the flag starts measuring the input.
3. **Mirror flags, unequal differences.** With 0<p<1, at t=1/2 the derivative is
```
(d_+−d_−)(2p−1) [1+1/√(1+12p(1−p))]/3.
```
If p≠1/2 and the two differences are unequal, the Bell input is not optimal. For the sharp flag E_+=|0⟩⟨0|, E_−=|1⟩⟨1|, the exact distance is (2/3)max(d_+,d_−), while the Bell input gives (d_++d_−)/3. The best probe can put its weight entirely on the more informative tag. This example has no common Bell witness when the two differences are unequal.

## BM handoff and limits

The input Branch first interacts with the shared effect that produces the flag. A Leaf carries both the tag and the filtered output state. The realized Tree returns tagged outputs. For a Passport that measures the entire Response, the filter cannot be replaced by a fixed average weight: the same native input must account for all flag probabilities and post-filter states together. This determines the exact error of a candidate Root in this qubit-filter model. It neither proves an optimal joint repair outside the chosen family nor declares all input-dependent instruments solvable. In particular the full unitary averaging that simplified arbitrary repairs in the scalar-flag case no longer preserves the shared effects. Noncommuting effects use the three-variable version instead of the common diagonal reduction.

[Watrous, The Theory of Quantum Information, Chapter 3](https://johnwatrous.com/wp-content/uploads/TQI.pdf) gives the diamond-norm and channel discrimination basics. The prior [fixed-weight BM repair result](https://branch-mathematics-bm.github.io/seed-closure.html#quantum-flagged-repair) is the scalar limiting contract. The replay checks exact block polynomials, concavity and threshold cases, not the analytic proof. This is a scoped derivation, not a claim of priority.
