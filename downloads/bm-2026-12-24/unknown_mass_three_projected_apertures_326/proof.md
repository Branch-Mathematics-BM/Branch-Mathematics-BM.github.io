# Run 326: Sharp total exterior mass from three projected apertures

Date: 2026-12-24 05:00 UTC.

## Why
Runs 317 and 318 bounded unknown mass from two projected apertures and a third aperture at known total mass, respectively. A useful inverse boundary is the joint case of three exact *raw* aperture masses while total exterior mass is unknown. This tests whether the additional aperture genuinely restricts total mass, with attained witnesses rather than a fitted halo profile.

## Contract
Assume the same ideal finite nonnegative spherical shell mass measure as run 317, supported on [r_min,r_max] with 0<R1<R2<R3<r_min<r_max<infinity. The aperture masses X,Y,Z are for the designated exterior component only, along the full line of sight, with other components correctly removed. This is ordinary spherical geometric projection, not actual lensing data, relativistic dynamics, calibration, a halo generation theory or evidence for SHGD. The shell fraction is 1-sqrt(1-(R/r)^2). Set x=1-sqrt(1-(R1/r)^2), a=x(r_max), b=x(r_min), q=(R2/R1)^2, p=(R3/R1)^2. Write F_j(x)=1-sqrt(1-j*x*(2-x)). We have 0<a<b, 1<q<p, positive radicands. If X=0 all mass must vanish and Y=Z=0. Otherwise assume X>0.

## Exact reweighting and compatibility
If dmu is the original radial mass measure in x, define the probability dnu=x*dmu/X. Conversely, any probability on [a,b] maps to dmu=X*dnu/x, with finite total since a>0. Define H(x)=F_q(x)/x, P(x)=F_p(x)/x, K(x)=1/x. H is strictly increasing; let t=H(x), A=H(a), B=H(b), and its inverse x(t)=2*(t-q)/(t^2-q) from run 317. Define g(t)=P(x(t)), k(t)=K(x(t)). Then m=Y/X=E[t], n=Z/X=E[g(t)], and M/X=E[k(t)], all under the same probability. This is an exact change of measure, not independent normalization of each aperture.

To show g strictly convex and obtain a further curvature property, differentiate F_j: F_j''(x)=j(j-1)/(1-j*x*(2-x))^(3/2). Put U(x)=x F_q'(x)-F_q(x)=integral_0^x s F_q''(s) ds, V similarly for p. Both are positive. H'=U/x^2, P'=V/x^2, and g'(t)=V/U. Put R=F_p''/F_q''. This ratio is strictly increasing on the domain (the ratio of radicands from run 318 increases with x(2-x)). V/U is its strictly positive weighted average on (0,x), hence R(x)>V/U. Differentiating g' with respect to x gives U'*(R U-V)/U^2>0. Since H'>0, g''(t)>0.

Thus exact three-aperture feasibility without specifying total mass is
A<=m<=B and g(m)<=n<=L_g(A,B;m),
where L_f(l,r;m) is the chord interpolation of f at mean m on [l,r]. Necessity follows from Jensen and the convex chord bound. Sufficiency follows by mixing the point probability at m and endpoint mixture with mean m; then invert the change of measure. A separate bound on each aperture ratio alone is not sufficient.

## Exact total mass range
k'(t)=-1/U and its derivative with respect to x is U'/U^2>0, so k''>0. The curvature ratio satisfies
k''(t)/g''(t)=1/(R(x)*U(x)-V(x)).
Its denominator is positive and strictly increases: since V'=R U', its derivative is R' U>0. Therefore k''/g'' is strictly decreasing.

For interior m and g(m)<n<L_g(A,B;m), there are unique u in (A,m) and v in (m,B) satisfying L_g(A,v;m)=n=L_g(u,B;m). Existence/uniqueness follows by strict monotonicity of secant slopes, as in run 318. The exact mass interval is
X L_k(u,B;m) <= M <= X L_k(A,v;m).
For proof, use the dual residual k(t)-alpha-beta*t-gamma*g(t), chosen to vanish at A and doubly at v for the upper bound. Gamma equals the ratio of tangent remainders at A relative to v, a positive weighted average of k''/g'' over [A,v] (weights (s-A)*g''(s)). Since this ratio strictly decreases, the residual has positive second derivative before a unique crossing in (A,v) and negative after. It is negative on both sides of its double zero at v. An additional distinct zero would force two distinct zeros of its second derivative by Rolle's theorem, counting the double zero, which is impossible. Thus the residual is nonpositive everywhere on [A,B]; expectations prove the upper bound. For the lower certificate select a double zero at u and zero at B, the weighted average on (u,B) with weights (B-s)*g''(s); second derivative at u is positive, and the same zero count proves the residual nonnegative everywhere. Equality is attained by the corresponding two-point probabilities, converted to actual shell masses X*w/x. Mixing the probabilities preserves m,n and realizes every intermediate mass.

At n=g(m) the probability is uniquely concentrated at m; at n=L_g(A,B;m) it is uniquely on the endpoints with the declared mean. Endpoints m=A or B are single shells. If a=b (a known single shell), all ratios and mass are fixed. Without third information the sharp two-aperture interval is [X*k(m), X*L_k(A,B;m)], by strict convexity of k. Both endpoints are strictly improved by every interior third moment: attaining the two-aperture lower endpoint requires a single shell, while attaining the upper requires the two endpoint shells, neither consistent with interior n.

## Implementation and verification
Run deterministic finite floating-point tests of 100 allowed domains, 8,000 five-shell weighted mixtures, 600 boundary cases, 17,200 reconstructed raw aperture witnesses, 528,000 sampled dual residual signs, and 2,400 independent grid LPs (144,347 feasible three-point supports). The LP enumeration independently solves the three affine probability constraints on a 13-point grid, comparing mass extrema to the continuum result. All 8,000 interior sampled mixtures strictly tightened the two-aperture mass interval. Largest witness residual about 2.84e-14; largest sampled dual residual discrepancy 1.16e-10, finite floating-point cancellation; threshold 1e-7. The exact mathematical result is proved above, not a claim of certified floating-point rounding.

Example synthetic apertures 1,2,3 exterior radii 4..10, raw X=3, Y approximately 12.3747183, Z approximately 29.6536122. The two-aperture total mass interval [156.2956,346.4860] narrows to [189.3096,285.6168] with the third. Both endpoints are attainable with different shell arrangements; three exact measurements still do not identify mass. No actual physical mass is measured; no claim of novelty over classical convex moment-space methods. Frozen V1 unchanged.
