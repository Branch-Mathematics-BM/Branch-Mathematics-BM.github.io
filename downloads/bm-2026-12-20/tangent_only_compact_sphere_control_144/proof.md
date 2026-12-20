# Tangent-only stresses in a static compact sphere: a local bound, not a horizon model

Run 144 | 2026-12-20 09:30 UTC | SHGD/GURF gravity baseline | classical static toy model | V1 unchanged

**Why.** The earlier directional calculations assumed a local stress tensor without checking static gravitational equilibrium. Put the geometry under an existing general-relativistic constraint and ask what a particularly restrictive tangent-only model could support. This is a test of a declared toy model, not a claim that quarks rearrange into strands.

**Baseline and assumptions.** Take classical general relativity in units \(G=c=1\), a static spherically symmetric interior with areal radius \(r\), energy density \(\rho>0\) in the interior, and metric mass function \(m'(r)=4\pi r^2\rho(r)\). Work only where \(2m(r)/r<1\). Set radial pressure \(p_r=0\), and assume locally tangent-plane isotropy of axes with a positive or negative longitudinal stress \(p_\parallel\) and zero transverse stress. Thus the two tangential principal pressures are equal to \(p_t=p_\parallel/2\). Impose the additional constituent assumption \(|p_\parallel|\le\rho\). This assumption is not a derivation of microscopic causality and is stronger than simply bounding the averaged tangential pressure by \(\rho\). Tangential pressure with zero radial pressure is an established classical comparison; see [Boehmer and Harko on Einstein clusters](https://arxiv.org/abs/0705.1756). No particular particle implementation or stability result from that source is imported into the toy model.

**Equilibrium and bound.** Spherical static stress conservation is \(p_r'=-(\rho+p_r)\Phi'+2(p_t-p_r)/r\), with \(\Phi'=(m+4\pi r^3p_r)/[r(r-2m)]\) from the static metric equation. Hence for positive interior density and zero radial pressure,
\[
\frac{p_t}{\rho}=\frac{m}{2(r-2m)}=\frac{C(r)}{4(1-C(r))},
\qquad
\frac{p_\parallel}{\rho}=\frac{C(r)}{2(1-C(r))},
\quad C(r)=\frac{2m(r)}r.
\]
A pure longitudinal tension cannot by itself support this static positive-density model: the required tangential pressure is positive wherever \(m>0\). Under the stated constituent stress cap one needs \(C(r)\le2/3\) at every interior radius, not merely at the surface. This is not a universal compactness bound on matter with radial stresses, moving configurations, or black holes.

**Interior counterexample to a surface-only check.** With \(x=r/R\) and \(\rho=\rho_0(1-x^2)\), compactness satisfies \(C(r)=C(R)\,(5x^2-3x^4)/2\). The interior multiplier peaks at \(x^2=5/6\), where it is \(25/24\). Thus this profile and stress cap require \(C(R)\le16/25\), even though the pointwise number is \(2/3\). For example, \(C(R)=13/20\) satisfies the weaker surface check, but at the peak \(C(r)=65/96\), which would require \(p_\parallel/\rho=65/62>1\); the limiting surface stress ratio itself is only \(13/14\). The pass/fail here is about the assumed static stress model, not actual matter becoming unstable.

**Verification.** Checked analytic peak formulas for six declining synthetic density families \(\rho_0(1-x^q)\) with positive even \(q\), plus the uniform case (seven families total). Independent numerical mass quadrature matched 1,344 radial comparisons within \(10^{-7}\); also checked 4,032 pressure-balance substitutions. The fractions in the counterexample were checked exactly. No real object was fit; this model has no demonstrated equation of state, formation mechanism, stability under perturbations, horizon extension, or SHGD score. V1 unchanged.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
