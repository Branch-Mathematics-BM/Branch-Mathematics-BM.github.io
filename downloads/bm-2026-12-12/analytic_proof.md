# Frozen V1 analytic audit: Jordan and heat cascade

Canonical source: frozen V1 Git blob 595ef7739f513d3dc944f733aca4e80327222636, Appendix A §§4, 7, and corresponding main-text displays. No source change. The two proofs address distinct contracts and are not claims about applications or all PDEs.

## Heat cascade: exact sharp constants (D158–167 and main duplicates)

Let the positive decay rates be λ_n, with Σ λ_n⁻² finite (V1 has λ_n=n²). Take δ>0 and coupling coefficient ε. Let a=e^(−λ_n t), y=a|v_n|/δ. Direct substitution of the native mild solution into the regularized encoder gives the exact per-mode absolute evolved defect
```
  |ε| δ/λ_n * [ y/2 * log((1+y²)/(a²+y²)) ].
```
At y=0 interpret it as zero. This follows since λ_n t=−log a, which cancels the factor a² introduced by regularizing the evolved v coordinate. The bracket is nonnegative and bounded by f(y)=(y/2)log(1+1/y²), which is also exactly the coefficient in the absolute pointwise encoding difference Q_δ−Q_0 evaluated at y=|v_n|/δ.

The exact maximum c of f is attained at y=1/sqrt(z*), where z*>1 is the unique positive solution of log(1+z)=2z/(1+z). Indeed f tends to zero at both endpoints and differentiation gives that equation; the difference between the sides starts at zero, decreases until z=1 and increases to infinity thereafter. At the root, c=sqrt(z*)/(1+z*)≈0.4023711713. `replay.py` brackets z* rigorously via an exact rational atanh-series with a remainder bound, and verifies 0.4023<c<0.4025.

Thus both the whole-space encoding difference and the whole-space, all-time evolved mismatch have the **exact supremum**
```
    c * |ε| δ * (Σ λ_n⁻²)^(1/2).
```
For the encoding lower bound, put |v_n|=δ/sqrt(z*) on the first N coordinates and zero thereafter; all the first N coordinate bounds attain equality. For the evolved lower bound take |v_n|=δ e^(λ_n t)/sqrt(z*) on those same N modes and zero thereafter. For fixed N these are finite-support inputs. Let t increase and each a tends to zero, giving the same first-N coefficient, then let N increase. This sharpness exploits the *unrestricted initial states* in the stated supremum, with input allowed to depend on t. It does not establish the same constant on any fixed bounded input set, at fixed time, or if zero rates are allowed. At ε=0 both defects vanish identically.

The instantaneous residual remains ε v_n δ²/(v_n²+δ²). Its ℓ² unit-ball supremum is |ε| for every positive δ by the N equal-component sequence, so the evolved result must not be applied to instantaneous error. The per-mode variation-of-constants argument and summable domination verify the original upper bound independently. The exact mild formula makes no differentiability assumption on arbitrary ℓ² initial data; the smooth Nemytskii argument holds on bounded sets because scalar derivatives are bounded there and ℓ² embeds continuously in ℓ∞. The limiting Q_0 is continuous but not locally Lipschitz at the origin when ε≠0, witnessed on the first v coordinate. This is not full state recovery.

## Jordan continuation width (D139–148 and duplicates)

The norm built from finitely many sampled native orbit norms is a norm since the samples include time zero. Its sphere on a (d+1)-dimensional subspace is odd-homeomorphic to an ordinary sphere by radial rescaling. Borsuk–Ulam produces an antipodal collision for every globally continuous d-coordinate encoder; exact global one-step closure propagates the collision to each chosen sample. Both states of the propagated pair stay inside the performance ball at the sampled points by the chosen normalization, not by invariance of that ball.

For sufficiently spaced samples of the specified Jordan chain, the first coordinate is a polynomial of degree ≤n−1 and its r-th derivative with respect to the sample index equals (εMh)^r times the chain's (r+1)-st state coordinate. Exact Lagrange interpolation bounds all scaled tails uniformly by D_r times the maximum sampled first coordinate. The first coordinate achieving that maximum need not occur at the state of largest total norm. This independent proof recovers the lower bound 1/sqrt(1+b_M²) and its limit 1. The trivial zero decoder supplies the matching upper bound for current output on the unit ball. For finite-horizon trajectory E_p,T, the tail-to-trajectory map has finite norm, so the tail tends to zero and the lower bound tends to the Lp norm of the constant 1. Retaining the exact closing tail of dimension n−1 gives a matching upper bound in that dimension. The intermediate dimensions 1≤d<n−1 are intentionally left open by this proof, as in V1.

The rational replay checked all sign vertices in 330 derivative rows with 2≤n≤10, and reconstructed each derivative on monomial bases for 2,640 additional checks. For n=3 the verified maximal row sums are both 4. These are interpolation checks, not numerical verification of Borsuk–Ulam or of unknown intermediate trajectory optima.
