# Use the smallest gravity summary that meets the query

The same Jupiter test now has three choices: the previous six-real monopole packet, a twelve-real packet that keeps the leading directional correction, or all twenty source fields. These counts assume the same scalar precision and exclude identifiers, encoding and metadata; they are not measured byte counts or runtime. This is ordinary Newtonian multipole approximation with a receiver-specific error gate, not a new law. See [Barnes and Hut](https://www.nature.com/articles/324446a0) for established hierarchical force approximation.

On the same nine [JPL Horizons](https://ssd-api.jpl.nasa.gov/doc/horizons.html) epochs and three Earth-side test directions:

| Model approximation error budget | Monopole | Quadrupole | Direct | Scalar fields vs. no middle choice |
|---|---:|---:|---:|---:|
| 10⁻¹⁸ m/s² | 27 | 0 | 0 | 162 vs. 162 |
| 10⁻²⁰ m/s² | 15 | 12 | 0 | 234 vs. 330 |
| 10⁻²¹ m/s² | 0 | 27 | 0 | 324 vs. 540 |
| 10⁻²² m/s² | 0 | 21 | 6 | 372 vs. 540 |

All 27 Io-side cases used direct evaluation at all tested budgets. The above are error budgets **against a direct sum with the same prescribed inputs**, not statements of measurement accuracy at those levels. The optimization chooses the smallest permitted option among those three; no general optimal encoding is asserted.

## Proof and collision

Let M,c,ρ,S be the previous mass, centroid, radius and scalar second moment. Use centered positions yᵢ. Add Q=Σ μᵢ yᵢ yᵢᵀ − (S/3)I and T=Σ μᵢ ‖yᵢ‖³. Q is symmetric and traceless, so carry five entries rather than six. For x relative to c, the correction to acceleration is

    3 Qx / ‖x‖⁵ − (15/2) x (xᵀQx) / ‖x‖⁷.

This follows by differentiating the second-order potential term, (3/2) xᵀQx/‖x‖⁵. The trace term cancels because the inverse-distance kernel is harmonic away from its pole. The remaining terms are bounded using mixed derivatives of the inverse-distance kernel, proved in the [differential result](https://branch-mathematics-bm.github.io/research/dynamic-closure/#differential-gravity-orchard). A third-source-order Taylor remainder gives 4T/d⁵ per exterior endpoint (24/6); applying it to the observer derivative and integrating along a length-L segment with minimum clearance δ>0 gives 20TL/δ⁶ (120/6). Keep the minimum of the segment and independent-endpoint proofs when both are available. Both proofs fail if their own clearance condition fails. The monopole remains preferable when it meets the budget.

An equal pair at ±1 on the x-axis and an equal pair at ±1 on the y-axis have the same M,c,ρ,S. The differential fields between x=2 and x=3 nonetheless differ by about 0.31529 in normalized units. The collision is exact as a distinction: the x-axis pair response is rational and the y-axis pair response contains nonzero terms in √5 and √10, hence is not rational. A Root retaining only the original scalar quantities cannot recover this difference for arbitrary groups.

For the leading second-order correction, five is also a minimum among linear channels if all exterior queries must remain available, with these scalar fields fixed and 0<S≤Mρ². A positive definite covariance of fixed trace S can be realized by antipodal source pairs at radius ρ along its eigenvectors, setting their pair masses to their respective eigenvalues divided by ρ² and placing remaining mass at the centroid. This realizes an open five-dimensional set of Q. The acceleration's radial component equals −(9/2) nᵀQn/r⁴ for x=rn. The two coordinate directions and the three pairwise sums recover all five entries using the trace constraint (normalize sums for physical probes). Therefore a lower-rank linear encoding cannot answer every such query. This is not an impossibility claim for a single fixed probe or for arbitrary finite-precision codes.

## Replay

The standalone run_quadrupole_public.py reproduces quadrupole_results.json using the prior hash-checked JPL inputs. It checks direct finite sums, the signed quadratic formula in both forms, 1,600 synthetic groups and 1,600 five-probe recoveries. The integrated launcher run_quadrupole_orchard.py incorporates the same result into the prior Gravity Orchard (place the directory in the existing workspace with the prior differential and phase replay folders). Frozen V1 is unchanged.
