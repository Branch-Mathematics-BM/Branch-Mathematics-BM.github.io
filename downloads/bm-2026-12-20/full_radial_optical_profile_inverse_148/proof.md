# Run 148: Inverting the full radial optical profile

December 20, 2026, 11:30 UTC. Synthetic static general relativity control; frozen V1 unchanged.

## Why
Run 147 showed that exterior mass and radius plus two ideal interior scalars can leave distinct density profiles indistinguishable. Test what additional information is sufficient: the entire radial travel curve at known areal radii, not just its total.

## Proof
Use x=r/R and C(x)=2Gm(r)/(rc²), with C<1, C=O(x²) at a regular center. The lapse N normalized to the exterior time coordinate obeys (log N)'=C/[2x(1-C)] for the static zero-radial-pressure model. Let g=1/[N sqrt(1-C)] be radial coordinate light travel time per unit x in units R/c. It is the derivative of a center-to-radius travel curve with known areal radius labels. Write K=g². Then (log K)'=(C'-C/x)/(1-C), so

(C K / x)' = K'/x.

The regular center gives lim(C K/x)=0 and K-K(0)=O(x²). Integrate and use integration by parts with K-K(0):

C(x) = [K(x)-K(0) + x ∫_0^x (K(t)-K(0))/t² dt] / K(x).

Thus the full ideal curve determines C, hence enclosed mass and, where differentiable, density. A common positive multiplicative factor in K cancels. The conventional first-order linear ODE yields the same result: its homogeneous compactness difference is a constant times x/K(x), incompatible with a regular center unless the constant vanishes. The quadrature formula avoids differentiating K; extracting K from noisy cumulative travel data still requires differentiation and is not covered by this result.

## Implementation and independent verification
Generate optical profiles from 125 polynomial compactness profiles using the forward lapse integral (cell Simpson quadrature). Recover C without using the polynomial coefficients in inversion except for providing the regular-center limit to the trapezoid verifier. Compare at all positive grid radii against the input polynomial on grids of 512 and 2,048 cells. The analytic expression at the center is for this verification only; the theorem uses the one-sided limit from K. The replay includes conservative continuous coefficient bounds for positive density and C<2/3. Numerical error buckets describe these runs, not analytical error guarantees.

Standard model comparator: [Böhmer and Harko, Einstein clusters](https://arxiv.org/abs/0705.1756). This is an ideal inverse problem, not an observational method for opaque bodies, rotating objects, or horizons, and not physical evidence for SHGD or a BM-specific speed claim.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
