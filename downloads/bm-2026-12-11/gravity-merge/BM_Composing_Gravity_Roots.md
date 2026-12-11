# The gravity summary can merge, but its error bound remembers the route

Child summaries can combine into a parent without rereading all source positions. The resulting mass, center and quadrupole are the same in exact arithmetic for all groupings. An error certificate has a different contract: it remains valid after each merge, but its tightness can depend on the merge order.

## What composes

For a child i, retain mass Mᵢ, center cᵢ, second radial moment Sᵢ, traceless second-moment tensor Qᵢ, upper radius ρᵢ and upper third radial moment Tᵢ. At parent center c=ΣMᵢcᵢ/ΣMᵢ, write hᵢ=cᵢ−c, dᵢ=‖hᵢ‖. Then

- S=Σ(Sᵢ+Mᵢdᵢ²);
- Q=Σ[Qᵢ+Mᵢ(hᵢhᵢᵀ−dᵢ²I/3)];
- ρ can be bounded by max(ρᵢ+dᵢ);
- T can be bounded by Σ[Tᵢ+3dᵢSᵢ+3dᵢ²√(MᵢSᵢ)+Mᵢdᵢ³], or by ρS, whichever is smaller.

The centered first moment within each child vanishes, giving the exact second-moment updates. For the third moment, use the triangle inequality, expand (‖y‖+d)³, then bound Σ μ‖y‖ by √(MᵢSᵢ) using Cauchy–Schwarz. The ρS bound follows termwise from ‖x‖³≤ρ‖x‖². These certificates remain valid through further merges. Standard multipole tree methods use the same mass/moment principles; the comparison concerns information handed to the [differential receiver](https://branch-mathematics-bm.github.io/research/dynamic-closure/#differential-gravity-orchard).

The exact translated third radial moment cannot always be recovered from the full child packet. A unit-total-mass group of four equally weighted points at ±(1,0) and ±(0,1) has the same centered packet as the group rotated by a right-handed planar rotation with cosine 3/5 and sine 4/5: same center, radius, second moments, and T=1. Add the same unit mass at (2,0), so that the new center is (1,0). The two exact third radial moments become 3+√2 and 1+(18+14√2)/(5√5), which differ. The compositional upper bound of 6 covers both. Exact center and quadrupole are unaffected by the collision.

## Tested consequence

On the nine [JPL Horizons](https://ssd-api.jpl.nasa.gov/doc/horizons.html) epochs used in the earlier adaptive test, all 105 unordered binary merge trees of Jupiter and the four named moons were evaluated per epoch. Mass, center and directional quadrupole matched direct computation within 60-digit Decimal arithmetic. All bounds were checked against the direct model. At the chosen Earth-local group approximation budget 10⁻²² m/s²:

- The tightest binary tree at each query certified 21 of 27 probes, matching the raw-source certificate count.
- Requiring acceptance even by the loosest binary tree gave 15 of 27 probes.
- The largest observed ratio between loosest and tightest certificates was about 2.03. At J2000 along the x-direction the two were approximately 1.47×10⁻²² and 7.28×10⁻²³ m/s²; the actual quadrupole approximation error for that query was 3.19×10⁻²³ m/s².
- No tree obtained a usable exterior clearance for the 27 Io-side queries.

The per-query best and worst counts are exhaustive small-instance oracles, not a claim that one chosen tree achieved either count. Timing, optimal larger networks, ephemeris precision and a new gravity law are outside the result. The scalar error limits concern the same specified Newtonian model, not real measurement accuracy.

## Replay

In the combined workspace, run **python bm_merge_orchard/run_merge.py .**. It reads the previously verified differential and quadrupole replay modules and exact pinned JPL responses. The full entry point **python bm_merge_orchard/run_merged_orchard.py .** also runs the preceding Gravity Orchard. Frozen V1 is unchanged.
