# Run 147: Identical central lapse and radial travel time in a static sphere

December 20, 2026, 11:00 UTC. Synthetic classical GR control; frozen V1 unchanged.

## Why
Run 146 distinguished two selected profiles using an ideal transparent radial ray. Does adding this measurement to the ideal central clock uniquely identify the interior? No, even with mass and areal radius fixed, positivity, and the previous tangential stress constraint.

## Proof
Set x=r/R, s=2GM/(Rc²), y=x², u=y f(y), f(y)=1+(1-y)(a+b y+d y²). Local compactness C=s u, normalized density f+2y f'/3 from differentiating m(r), and all profiles have the same mass at x=1. In the standard static p_r=0 control the Schwarzschild-matched lapse is sqrt(1-s) exp(-L(x)), with L(x)=∫_x^1 C(t)/(2t(1-C(t))) dt. The normalized half crossing T=∫_0^1 exp(L(x))/sqrt(1-C(x)) dx equals the exterior-coordinate half crossing in units R/c after dividing by sqrt(1-s). Thus equality of (L(0),T) is exactly equality of the two ideal observables at fixed s.

Use the map (L(0)/s,(T-1)/s), extended analytically to s=0 (the integrands have removable behavior at x=0). At s=0 these outputs are ∫_0^1 u/(2x) dx and ∫_0^1 u dx. For the second, the direct radial factor contributes ∫u/2, and swapping integrals in ∫L(x)/s dx contributes the other ∫u/2. Derivatives in (a,b) are (1/8,1/24) and (2/15,2/35). The determinant is exactly 1/630. Subtract the outputs at a=b=d=0 for each s. By the implicit function theorem there are a(s,d), b(s,d) for all sufficiently small s,d, making both differences zero. Take strictly positive s and nonzero d; the profile differs because the y³ coefficient of f is -d. The exterior agrees. For small perturbations density is uniformly positive and C<2/3 (indeed the matter bound is strict at the uniform weak-field point), which meets the prior p_r=0 toy constraint 2p_t≤rho with c=1. This proves a local exact family, not merely agreement through first order. It does not give an explicit largest s or d.

## Verification and implementation
Fit a,b at s=0.2 and fixed d by finite-difference Newton with RK4, then check both measurements with doubled RK4 resolution and separately with midpoint quadrature. The coefficient absolute-sum envelopes check density positivity and C<2/3 across the continuum for the numerical candidates. These numerical candidates show agreement within tolerance, not a certified exact root at s=0.2. Analytic existence uses the determinant and implicit function theorem, not rounded replay outputs.

Baseline: [Böhmer and Harko, Einstein clusters](https://arxiv.org/abs/0705.1756) for the zero-radial-pressure static model. This is not evidence for quark strands, singularity halos, measured opacity or any real black-hole interior. Assumes areal radius, a static regular geometry, a hypothetical transparent ray, and a central clock. The two scalars alone do not determine the radius-dependent profile.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
