# A transmitted radial signal breaks one classical exterior degeneracy

Run 146 | 2026-12-20 10:30 UTC | SHGD/GURF classical baseline | transparent static toy models | V1 unchanged

**Why.** Equal mass and radius fix the same spherical vacuum exterior in the preceding control, while interior clock rates differ. An interior clock is not a demonstrated observation for an opaque compact object. Test an explicit transmission observable, and state the additional assumption it needs.

**Model.** Take the two classical static spherical interiors with zero radial pressure, common radius \(R\) and surface compactness \(c_s=2M/R\le16/25\). Their enclosed compactness profiles in \(x=r/R\) are \(C_1=c_sx^2\) and \(C_2=c_s(5x^2-3x^4)/2\). The exterior clocks share the same normalization at infinity. Assume the interiors are perfectly transparent and that a test signal follows a null geodesic of the metric, without refraction, scattering, absorption, or back reaction. There is no horizon in either model.

**Transmission test.** For the interior metric \(ds^2=-e^{2\Phi}dt^2+(1-C)^{-1}dr^2+r^2d\Omega^2\), a radial null ray has \(|dt/dr|=e^{-\Phi}(1-C)^{-1/2}\). At the same surface normalization, zero radial pressure gives
\[
e^{-\Phi(x)}=(1-c_s)^{-1/2}
\exp\left[\tfrac12\int_x^1 \frac{C(y)}{y(1-C(y))}\,dy\right].
\]
Thus a profile with larger enclosed compactness everywhere also has a larger radial signal delay: both the inverse lapse and the radial metric factor increase pointwise, with strict delay when the profiles differ on an interval. The half crossing is the travel from one surface to the center; the full diametric crossing is twice that time, and adding identical exterior path segments does not change their difference. The quadratic profile gives the greater delay.

For \(c_s=3/5\), one-way coordinate time in units of \(R/c_\text{light}\) is about 2.122 for the uniform interior and 2.763 for the quadratic interior, about 30% longer, despite identical exterior metrics. In the weak-field expansion, \(T/R=1+c_s/2+\int_0^1 C(x)\,dx+O(c_s^2)\) in units with light speed one. This follows by exchanging the finite first-order integrals over the inward radius and the inverse-lapse kernel. It yields first-order slopes \(5/6\) and \(31/30\), distinct even at low compactness.

**Verification and limits.** Numerically integrated each model with 4,096 panels. The code encloses the inverse-lapse integrals by directed integer rounding and rational panel bounds, and uses the profile extrema to form travel-time brackets, displayed using floating-point square roots and exponentials. A separate midpoint sum agreed with the brackets, and small-compactness runs approached both analytic slopes. Strict ordering follows from the equations, not the numerics. This is a positive control on one possible transmission channel, not a claim that real compact matter is transparent, that its lensing is radial, or that this experiment distinguishes real quark matter from other interiors. V1 unchanged.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
