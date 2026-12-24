# Run 325: Exact three-aperture projected shell bounds with interval-valued first two fractions

## Why
Run 318 gave sharp third-aperture bounds when two normalized projected fractions are known exactly. Real readings often enter a receiver as intervals. Independent marginal bounds or a check of the four rectangle corners can incorrectly accept or reject a joint physical configuration. Determine the actual sharp projected-shell compatibility region under rectangular measurement bounds and provide attainable extremal distributions. This remains an ideal spherical geometry control, not an observational halo fit.

## Model and theorem
Same model as run 318: known total finite nonnegative spherical shell mass, normalized to probability, supported on [r_min,r_max], with 0<R1<R2<R3<r_min. Let x=1-sqrt(1-(R1/r)^2), x in [a,b], q=(R2/R1)^2, p=(R3/R1)^2, and F_j(x)=1-sqrt(1-j*x*(2-x)). Assume a<b (otherwise all moments are fixed). Let m=E[x], n=E[F_q(x)], z=E[F_p(x)]. The receiver knows m in [m_l,m_h], n in [n_l,n_h] with independent interval allowances but unknown shared shell measure. We seek the sharp attainable range of z.

Define the increasing affine chord L_q(m)=F_q(a)+(m-a)(F_q(b)-F_q(a))/(b-a). As run 317–318 proved, exact moment pairs satisfy F_q(m)<=n<=L_q(m). First intersect [n_l,n_h] with [F_q(a),F_q(b)]; if empty reject. Reject reversed intervals. The feasible m range is then exactly [A,B], with
A=max(a,m_l,L_q^(-1)(n_l)),
B=min(b,m_h,F_q^(-1)(n_h)).
Reject if A>B. The inverse on the valid range is F_q^(-1)(y)=1-sqrt(1-(2y-y²)/q).

Let H_-(m,n), H_+(m,n) denote run 318's exact lower and upper third-moment functions: use unique secants with endpoints {a,t} and {u,b}, respectively, and preserve the known mean. The sharp lower bound occurs at
m_-=clamp(F_q^(-1)(n_l),A,B), n_-=max(n_l,F_q(m_-)).
The sharp upper bound occurs at
m_+=clamp(L_q^(-1)(n_h),A,B), n_+=min(n_h,L_q(m_+)).
Return H_-(m_-,n_-) and H_+(m_+,n_+), with their two-shell or point-mass witnesses. The extrema are exact; all intermediate z are attainable by mixing the two distributions, since both original moment intervals are convex. There is no need for a large two-dimensional moment grid.

## Proof of monotonicity and extremizers
Run 318 gave lower/upper dual functions h=F_p-A0-B0*x-C0*F_q supporting F_p with contact at one endpoint e in {a,b} and a double contact at the other witness location t. At interior moments,
C0=[F_p(e)-F_p(t)-F_p'(t)(e-t)]/[F_q(e)-F_q(t)-F_q'(t)(e-t)] >0,
B0=F_p'(t)-C0 F_q'(t).
Positivity follows from strict convexity, since both Taylor remainders are positive.

We additionally show B0<0 for either certificate. The derivative ratio r(x)=F_p'(x)/F_q'(x)=(p/q)*sqrt((1-q*x*(2-x))/(1-p*x*(2-x))) is strictly increasing on the allowed interval. If e<t, the secant ratio [F_p(t)-F_p(e)]/[F_q(t)-F_q(e)] is a strictly weighted average of r(x) on (e,t), hence less than r(t). Substituting this inequality into the two positive Taylor remainders shows C0>r(t). If e>t, the secant ratio is greater than r(t), and the same inequality C0>r(t) follows by subtracting the tangent terms from the secants. Thus B0<0.

The lower certificate gives H_-(m',n')>=H_-(m,n)+B0*(m'-m)+C0*(n'-n), and the upper certificate gives H_+(m',n')<=H_+(m,n)+B0*(m'-m)+C0*(n'-n), with equality at the original moment pair. For fixed m, use the lower support from a smaller n and the upper support from a larger n to show both functions increase with n. For fixed n, use the lower support from a larger m and the upper support from a smaller m to show both decrease with m. Continuity extends these monotonicities to the Jensen/chord boundaries; the explicit secant measures converge to the corresponding boundary witnesses. The exact rectangle feasibility interval follows from the overlap of [n_l,n_h] with [F_q(m),L_q(m)] and monotonicity of F_q,L_q.

For the minimum, at fixed admissible m choose n=max(n_l,F_q(m)). Before m=F_q^(-1)(n_l), n is fixed and the lower function decreases with m. Beyond that point n=F_q(m), the unique witness is a point mass and the lower function is F_p(m), strictly increasing with m. This proves the clamped minimizer. For the maximum, choose n=min(n_h,L_q(m)); below m=L_q^(-1)(n_h) the upper function is the increasing p-chord, and beyond it the chosen n is fixed and the upper function decreases with m. This proves the clamped maximizer. Degenerate boundary cases return the same witness as run 318.

## Corner-only failure
With radial support [4,10] and apertures 1,2,3, choose the entire feasible first-fraction interval [a,b]=[0.00501256289338,0.03175416344815] and the second-fraction interval [0.065,0.085]. All four rectangle corners are infeasible since the endpoint first fraction uniquely fixes the second fraction to F_q(a) or F_q(b). Nonetheless the rectangle intersects the moment region. The minimum third fraction ~0.15323778426 occurs at m~0.01584744577,n=0.065, attained by a single shell. The maximum ~0.21264958938 occurs at m~0.02024275086,n=0.085, attained by a mixture at the two allowed radial endpoints. Thus a corner feasibility test would reject a valid interval receipt. Neither arbitrary independent endpoint choices nor a point-estimate substitution reproduce the full joint attainable interval.

## Verification
Test 865 deterministic seeded rectangles across 72 radial/aperture settings plus the example. There are 575 feasible and 290 infeasible rectangles, 556 feasible with no feasible rectangle corner. Check 1,150 extremal witnesses, 62,828 admitted sampled moment pairs, and 1,728 independent dual slope signs. An independent finite-grid LP enumerates all vertices on nine fixed support points: one-point supports, two-point supports with one active interval boundary, and three-point supports with both moment boundaries active; standard finite simplex LP geometry guarantees these suffice for the grid, since a vertex with s positive weights requires s independent active linear constraints including normalization. Across 422,985 candidates there are 18,045 feasible, and all 575 grid-feasible rectangles' extrema are within the continuous bound. Max numerical violation 2.23e-16 and witness error 5.56e-17. The scalar bisection code is a floating implementation, not outward-rounded measurement certification. The exact theorem is analytic and independent of the finite tests. Ordinary convex moment geometry is the baseline; no novelty, actual lensing data, SHGD halo formation or new gravity law is asserted. Frozen V1 unchanged.
