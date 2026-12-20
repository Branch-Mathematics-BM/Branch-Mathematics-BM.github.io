# Identical exterior gravity can hide different central clock rates

Run 145 | 2026-12-20 10:00 UTC | SHGD/GURF classical negative control | static spherical toy models | V1 unchanged

**Why.** To distinguish a proposed interior matter geometry, the observable must depend on its interior rather than only on total mass. Construct two admissible static toy interiors with the same exterior and explicitly different clock rates inside them. This is a classical counterexample to inferring an interior solely from exterior gravity.

**Model.** Use the preceding static spherical baseline, \(G=c=1\), areal radius \(r\), zero radial pressure \(p_r\), and isotropy within the tangent plane. Define \(C(r)=2m(r)/r<1\). The mass function obeys \(m'=4\pi r^2\rho\), and the lapse exponent obeys \(\Phi'=m/[r(r-2m)]\) as in the spherical static equations. With the earlier constituent stress cap, require \(C(r)\le2/3\) wherever the material is present. Keep the radius \(R\) and surface compactness \(C_s=2M/R\) fixed. The uniform and declining quadratic density profiles have
\[
C_\mathrm{uniform}(r)=C_s x^2,
\qquad C_\mathrm{quadratic}(r)=C_s(5x^2-3x^4)/2,
\quad x=r/R.
\]
Both are within the stated stress cap for \(C_s\le16/25\), by the earlier interior bound. No stability, matter equation of state, or detector access is assumed.

**Identical exterior, ordered interior.** In vacuum outside \(R\), both have the same constant mass \(M\), so integrating \(\Phi'\) with time normalized at infinity gives the same exterior lapse \(e^{\Phi(r)}=\sqrt{1-2M/r}\); the radial metric coefficient is also the same. At fixed \(R,C_s\), any two zero-radial-pressure interiors whose compactness profiles satisfy \(C_2(r)\ge C_1(r)\) have the lapse ordered oppositely inward from their common surface. Indeed, \(\Phi'=C/[2r(1-C)]\) increases with \(C\) at fixed \(r\), so its outward integral from a shared interior radius to the surface increases. If the profile inequality is strict on an interior interval, the corresponding clocks beneath it differ strictly even though their exterior metrics do not. The quadratic profile satisfies that strict ordering against the uniform profile throughout \(0<r<R\).

**Numerical scale under the toy assumptions.** Normalize a static clock far away to rate one. At \(C_s=3/5\), the uniform central rate is exactly \((1-C_s)^{3/4}\), about 0.502973, whereas the quadratic central rate is about 0.387323. The latter is about 23% slower than the former. With \(t=x^2\), write the central rate as \(\sqrt{1-C_s}\exp(-J/2)\), where \(J=\int_0^1C(t)/[2t(1-C(t))]\,dt\) and the integrand is finite at zero. The replay encloses each \(J\) by rational rectangle bounds using the known extrema of numerator and denominator on 10,000 panels; it checks midpoint quadrature and the exact uniform solution. Decimal clock brackets are displays from the enclosed integrals; the strict ordering already follows analytically.

**Limits.** This compares interior clocks as a mathematical diagnostic, not as an available observation from outside an opaque body. Equal static spherical vacuum exteriors do not imply equality of responses to rotation, tides, matter or radiation, none of which is included. No real source, horizon, new gravity law or SHGD evidence is claimed, and V1 is unchanged.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
