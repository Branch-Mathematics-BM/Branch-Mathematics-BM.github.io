# Thirteen fixed probes recover a sixth-order directional residual

Run 139 | 2026-12-20 07:00 UTC | SHGD/GURF toy measurement design | exact rank and numerical check | V1 unchanged

**Why.** A single fixed direction can be blind to the fourth-matched directional mixture. Find a probe set that guarantees detection without assuming its orientation or fitting a preferred answer. The result concerns an idealized sixth-moment measurement, not an instrument for dense matter.

**Model.** Compare two probability distributions of unit directions in three dimensions whose fourth moment tensors agree. For a probe vector \(\mathbf v\), let \(R(\mathbf v)\) be the difference of their expected \((\mathbf n\cdot\mathbf v)^6\). This is a homogeneous degree-six polynomial. Its Laplacian is thirty times the analogous fourth residual because \(\|\mathbf n\|^2=1\); hence \(R\) is harmonic. Use the real degree-six spherical harmonic space with one zonal mode and sine/cosine modes for orders one through six, of dimension 13. [NIST DLMF §14.30](https://dlmf.nist.gov/14.30) gives the standard spherical harmonic basis and orthogonality.

**Probe design and proof.** Take thirteen unit probes on the ring \(v_z=1/2\) with azimuths \(2\pi j/13\), \(j=0,\ldots,12\). The restriction to this ring is a trigonometric polynomial of frequencies zero through six. Each mode \(m\) is multiplied by a nonzero ring gain, proportional to \((1-z^2)^{m/2}P_6^{(m)}(z)\) at \(z=1/2\). In order \(m=0,\ldots,6\) the derivative values have numerators \(331,-294,-4830,-2520,52920,166320,166320\) over the respective denominators \(1024,512,256,128,64,32,16\), from directly differentiating \(P_6(z)=(231z^6-315z^4+105z^2-5)/16\). Thirteen-point discrete Fourier inversion separates all frequencies \(-6,\ldots,6\) without aliasing. Divide by the ring gains to recover the harmonic coefficients, hence the full residual. A rotation preserves the harmonic class, so a rotation cannot make the entire ring blind to a nonzero residual.

Fewer than thirteen fixed scalar probes cannot separate the zero residual from every possible nonzero harmonic residual in this class: their linear map has a nontrivial kernel. This lower bound also has a distribution interpretation. Perturb the uniform sphere density by a sufficiently small real degree-six spherical harmonic. Its integral is zero and orthogonality leaves all moments through degree four unchanged. For any nonzero perturbing harmonic, the induced order-six tensor is nonzero: contracting it with the coefficients of the perturbing homogeneous harmonic integrates the square of that harmonic, times the perturbation scale. Thus the perturbation-to-residual map is injective and fills the 13-dimensional residual space up to arbitrary small scaling. No claim is made that a fixed, known family consisting only of rotations of one selected mixture needs thirteen probes.

**Verification and limits.** Exact arithmetic checked all seven latitude gains. Numerical reconstruction from the ring matched direct weighted sums on 2,112 held-out directions across 64 deterministic rotations of the fourteen-direction toy mixture with error below \(10^{-12}\). Also checked 169 reconstructed cardinal values illustrating the one-probe omission kernel. The bound is an exact identifiability result, not a guarantee at finite physical precision: a sufficiently small residual can be buried in error. A real experiment would still need a justified detector coupling and a noise/design budget. No astrophysical fit, new gravity law or V1 change.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
