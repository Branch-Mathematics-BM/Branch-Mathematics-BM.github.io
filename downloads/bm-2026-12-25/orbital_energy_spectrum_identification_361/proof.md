# Run 361: Exact spherical orbital inverse from full energy spectra, and time-only failure

## Why
Run 359 constructed different capped-density spherical mass profiles with equal endpoint force/potential data and exactly identical passage time and angular sweep at one fixed particle energy and angular momentum. This pass tests the opposite boundary: what would an ideal continuum of transit energies tell us at a single known angular momentum? It derives a positive identifiability theorem from both spectra and a physically admissible counterexample to using the time spectrum alone. The model is classical Newtonian gravity, not an observed galaxy or relativistic horizon.

## Model
Use dimensionless units G=1. The known spherical radial shell has 0<a<b. The smooth static potential Φ(r) has nonnegative enclosed mass M=r²Φ' and nonnegative density, so M is nondecreasing. At fixed known specific angular momentum L>0 the effective potential is U(r)=Φ(r)+L²/(2r²), where the potential zero and energy scale are shared and known. For each E>max U, the monotonic outward test-particle transit through the shell has passage time and positive angular sweep

τ(E)=∫_a^b [2(E−U(r))]^(-1/2) dr,
θ(E)=L∫_a^b r^(-2)[2(E−U(r))]^(-1/2) dr.

Observations in the theorem are ideal exact functions on an open interval of admissible energies, not finitely sampled or noisy data.

## Theorem 1: Both exact energy spectra determine the effective potential
Define two finite positive measures on the bounded range of U: μ is the pushforward of dr by U, ν is the pushforward of dr/r² by U. Both spectra are analytic in E for E>max U. If two admissible potentials have identical spectra on any common open interval, analytic uniqueness gives equality throughout the common unbounded energy domain. For large positive E,

sqrt(2E) τ(E)=sum_{j≥0} binom(2j,j)/4^j * E^(-j) ∫ u^j dμ,
sqrt(2E) θ(E)/L=sum_{j≥0} binom(2j,j)/4^j * E^(-j) ∫ u^j dν.

The power series converges uniformly on the bounded support for sufficiently large E. All coefficients are nonzero, so equality gives equality of every moment of both measures. Finite measures on a compact real interval are uniquely determined by their moments: polynomial equality extends to all continuous functions by uniform polynomial approximation, giving equality of measures. Thus exact spectra determine both pushforward measures and in particular their cumulative sublevel quantities
ℓ(y)=μ((−∞,y]), w(y)=ν((−∞,y]).

Nonnegative, nondecreasing M implies rM(r) is nondecreasing. Since U'(r)=(rM(r)−L²)/r³, the derivative can change sign only from negative to positive, including possible zero segments. All nonempty sublevels {r∈[a,b]:U(r)≤y} are closed intervals, possibly touching one or both boundaries or a point. For any positive-length sublevel [x,z],
ℓ=z−x, w=1/x−1/z=ℓ/(xz).
Consequently p=ℓ/w=xz, and
x=2p/[sqrt(ℓ²+4p)+ℓ], z=x+ℓ.
Both are determined exactly. Zero-length sublevels need not reveal an isolated location, but every point of the continuous U belongs to a positive-length sublevel at thresholds strictly above its own value. Recover U(r) as the infimum of positive-length sublevel thresholds whose reconstructed intervals contain r; this also handles isolated minima and endpoints. Therefore the complete U and hence Φ=U−L²/(2r²) are uniquely determined. If Φ is twice differentiable, M and ρ follow by differentiation. For L=0, U=Φ is already nondecreasing and all sublevels are anchored at a, so time spectrum alone suffices. For L>0 and known monotone direction, one endpoint of each sublevel is known and time suffices as well. The nonmonotonic spherical branch needs the second measurement in general.

## Theorem 2: Time-only failure even with the full energy continuum and identical endpoint data
On [2,3] let L²=12, x=r−2.5, and h∈[.25,.45]. Let B=(1−(x/h)²)^3 for |x|≤h and zero outside. For 0<δ≤.001 set

U_+(r)=x²+δ x B, U_-(r)=x²−δ x B, Φ_±(r)=U_±(r)−6/r².

These are C² and satisfy U_+(r)=U_-(5−r). Both potential and first derivative match identically in endpoint neighborhoods. Since reflection preserves dr and exchanges the potentials' values, passage times agree exactly for every E>.25, yet potentials and interior mass profiles differ.

These are admissible spherical density profiles under the same finite ceiling. For baseline U_0=x², M_0=r²*2x+12/r, M_0(2)=2, M_0'=6r²−10r−12/r² is increasing on [2,3] with minimum 1 and maximum 68/3. The bump has |B|≤1, |B'|≤6/h, |B''|≤6/h², hence |(xB)'|≤7 and |(xB)''|≤18/h≤72. The absolute change in M' is at most 2*3*.007+9*.072=.690, giving M'>0 and therefore M>0. Also 4πρ=M'/r²≤(68/3+.690)/4<6. U''≥2−.072>0, so U is strictly convex and its maximum occurs at an endpoint with value .25. A common spherical extension beyond the shell can use the same boundary data; no exterior comparison assumes a measured mass distribution.

The angular spectra distinguish them for every E>.25, not merely a special energy. For r<2.5 within the bump, U_+<U_- and the reciprocal speed f_+(r)=[2(E−U_+)]^(-1/2) is strictly smaller than f_-(r); elsewhere in the left half the difference is zero. The difference reverses sign at the reflected r'=5−r. Pairing r and r' in θ_+−θ_- gives L times the integral on the left half of (f_+−f_-)(1/r²−1/(5−r)²), which is strictly negative because the second factor is positive and the first is strictly negative on a nonempty interval. Equal time pushforward measures therefore do not imply equal angular pushforward measures. This is a full-spectrum time-only nonidentification with identical endpoint potential, enclosed mass, density ceiling, angular momentum, energy scale and shell geometry.

## Verification and limits
The deterministic replay uses 1,200 ideal constant-density spherical families with varying shell endpoints and L. Independent analytic quadratic roots of U=(r²+L²/r²)/2 produce sublevel endpoints, including clipped intervals; the two-measure formula reconstructs all of them. Across these families and the mirror controls there are 49,260 positive-length level reconstructions, 1,200 empty levels, 34,416 clipped cases in the analytic-root family, and maximum endpoint error 1.43e−14. The 201 reflected-potential families contribute 161,202 density/convexity sample checks, 804 boundary checks, 4,824 paired energy quadratures, and 6,030 time-sublevel-length comparisons. Maximum numerical time difference 2.89e−15 and smallest positive angular difference 6.04e−8. In the explicit h=.25,δ=.001 case E=.278 yields shared time ≈1.76472455723, while angular sweeps ≈1.02995687917 and 1.02996064669. The equal-spectrum and positivity claims follow analytically, not from quadrature precision.

The program checks the algebraic inversion from sublevel measures, not numerical inversion of an entire noisy energy spectrum. Obtaining arbitrarily high moments by analytic continuation is not a stable finite-data algorithm, and no finite energy grid suffices by this proof. The one-energy ambiguity in run 359 therefore remains. These results are for ideal static spherical Newtonian motion and a shared known E,L; more general geometry, turning-point observations, measurement noise or relativistic dynamics require a different argument. No new physics, novelty, or empirical validation is claimed.
