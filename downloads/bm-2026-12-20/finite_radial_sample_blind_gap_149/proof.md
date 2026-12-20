# Run 149: A blind gap for any finite set of radial samples

December 20, 2026, 12:00 UTC. Synthetic static general relativity; frozen V1 unchanged.

## Why
Run 148 inverted a continuous ideal radial travel curve. Test whether any finite set of exact radius-labeled travel samples can provide the same identification without a prior restricting the profile.

## Proof
In the regular static zero-radial-pressure model use x=r/R, C=2Gm/(rc²), g=dT/dx for the dimensionless center-to-radius light travel curve and K=g². Run 148 gave C=(K-K(0)+x∫_0^x (K(t)-K(0))/t² dt)/K. This follows from (CK/x)'=K'/x and enforces the lapse equation for N=(K(1-C))^(-1/2).

Choose a gap inside (0,1) containing no sampled radius. Take the uniform-density control C_0=s x² at s=1/5. It has K_0=(1-s)^(-3/2)(1-s x²)^(-1/2). In this paragraph K_0 is the whole baseline function, not the value at x=0. Put three ordered, disjoint, nonnegative nonzero C² bumps inside the gap, and let H be their linear combination. Perturb K to K_0+H. Require both ∫ H/x²=0 and ∫[sqrt(K_0+H)-sqrt(K_0)]=0 over the gap. The first keeps C identical beyond the gap and the second keeps T identical there. Both C and T already agree before the gap. The known areal radius, exterior mass, central lapse and even local optical factors outside the gap are also unchanged.

At zero perturbation, the derivatives in the first two bump amplitudes are their integrals against weights x^(-2) and 1/(2 sqrt(K_0)). The ratio 2 sqrt(K_0)/x² is strictly decreasing on (0,1) at s=1/5: its logarithmic derivative is -2/x+s x/[2(1-s x²)]<0. The two disjoint ordered support intervals therefore have distinct weighted-mean ratios, so the 2×2 Jacobian is nonsingular. The implicit function theorem solves both constraints exactly for small third amplitude. A nonzero third amplitude means distinct K and hence distinct C (same C and regular Schwarzschild-normalized lapse would fix K). Sufficiently small C² perturbations retain positive density and C<2/3 by continuity on the compact gap and exact agreement elsewhere. This proves an exact ambiguity even with infinitely many observations outside an unsampled open interval, and therefore for any finite radius grid. There is no claim for finite-dimensional priors.

## Implementation check
A gap inside (0.2,0.75) is tested with three polynomial bumps. Simpson quadrature eliminates one coefficient from the weighted constraint and bisection enforces time equality numerically. Refining quadrature separately checks both residuals below 1e-12 and detects nonzero interior differences. Density is sampled in the numerical check; the analytical positivity argument is for sufficiently small amplitudes, not an interval certification of the particular example. Conventional comparators are the first-order lapse equation and the implicit function theorem, not a performance head-to-head. [Standard static model reference](https://arxiv.org/abs/0705.1756). No real interior access or new physics is claimed.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
