# Run 500 — Sharp annular force envelopes from vertical moments, not hard thickness

Date: 2026-12-27 19:00 UTC. Priorities 01, 04, 05, 06, 08. Exact conditional Newtonian geometry and synthetic verification. No holdout data or physical SHGD validation.

## Why
Runs 494 and 497 establish that an exterior projected mass ring can change radial-force sign and has a unique inward-force maximum as elevation changes. An observed statistical scale height is not a hard support. Determine what a genuinely known mean squared height identifies without a guessed vertical profile, and whether an independently constrained fourth height moment closes the otherwise unbounded tail ambiguity. Produce sharp bounds and sign thresholds, including negative cases, before using any such baryonic input in a physical prediction.

## Source and model gate
Use the same conventional uniform axisymmetric projected annulus of radius A>0, mass M>0, evaluation radius r>0, x=r/A, and random w=z²/A²≥0 drawn under the mass-weighted vertical law. Reflection-symmetric pairs at ±z give the same radial force. Let C=cos φ under uniform angle, D=1+x²+w−2xC, and
  F(w)=A² g/(GM)=E_φ[(x−C)D^(−3/2)].
Positive g means inward. The outer expectation below is over the vertical law, not the angle law. We assume 0<x<1 (exterior projected source) or x>1 (interior projected source). The singular x=1,w=0 geometry is not covered.

The prior optical/HI source documentation and identity screen remain preparatory; no per-source input, target velocities, new named target search or model fit was made. Photometric light scale must not be identified with mass-weighted mean squared height, and a fitted scale parameter must not be identified with a hard maximum elevation. The moments below are explicit mathematical inputs, not independently measured galaxy parameters. In particular the upper bound on E[w²] is an upper bound on the physical fourth height moment divided by A^4, not the usual variance of z. No independently established writer/H, compact-to-galactic transfer or non-spherical SHGD forward equation is supplied. The 229 provisional identities are still not verified eligible for blind scoring.

## Exterior projected source: derivative structure
For 0<x<1, define A_p(w)=E_phi[D^(−p)]>0 and M_p=E_phi[C D^(−p)]/A_p. Then M_p strictly decreases in w and strictly increases in p by the covariance identities
  dM_p/dw=−p Cov_p(C,1/D)<0,
  dM_p/dp=Cov_p(C,−log D)>0.
Both covariances are strictly positive because their two arguments strictly increase together on a nondegenerate angle law. At w=0, M_(3/2)>x by the thin exterior ring result. As w→∞, M_p→0. Thus for every p≥3/2 there is exactly one crossing r_p>0 of M_p=x, and r_p strictly increases with p. The differentiated force is
  F^(k)(w)=(-1)^k (3/2)_k A_(3/2+k)(w) [x−M_(3/2+k)(w)].
For k=0,1,2,3 the roots are distinct and ordered r_3/2<r_5/2<r_7/2<r_9/2. Write a=r_3/2 (sign root) and b=r_5/2 (peak). F(0)<0, F increases strictly to b, falls strictly thereafter and tends to zero from above. F''<0 on [0,r_7/2), so F is strictly concave on [0,b]. F''' is strictly positive below r_9/2 and strictly negative above it. The derivative formulas and limiting behavior follow by differentiation under the separated integral and bounded numerator; at large w, F=O(w^−3/2), F'=O(w^−5/2), F''=O(w^−7/2).

## Sharp fixed-mean envelope on the entire half-line
Let m=E_P[w]≥0 be finite. At m=0 the only permitted law is δ_0. For m>0 the infimum of E_P[F] is F(0), and it is not attained because F(w)>F(0) for every w>0. The law P=(1−m/B)δ_0+(m/B)δ_B for B≥m has exact mean m and approaches that infimum as B→∞; it is not an approximate-mean counterexample.

The concave nondecreasing majorant
  U(w)=F(min(w,b))
equals F through the peak and is constant thereafter. It is concave because the strictly decreasing derivative reaches zero at b. Jensen gives E_P[F]≤U(m). For 0<m≤b, the bound is attained by δ_m, uniquely: strict concavity below the peak and F(w)<F(b) for w>b exclude all other laws. At m>b, F(b) cannot be attained because only δ_b attains the pointwise maximum and δ_b has mean b. However the two-point law on {b,B}, with mass (m−b)/(B−b) at B>m, approaches F(b). Thus the full attainable range is
  m=0: {F(0)};
  0<m≤b: (F(0), F(m)];
  m>b: (F(0), F(b)).
Every intermediate value occurs by convex mixing of same-mean laws. If only E[w]≤m is known, both bounds are attained and the exact interval is [F(0),F(min(m,b))]. These statements distinguish open bounds from attainable endpoints; clipping every source to w≤m is not justified by a moment constraint.

In particular for a fixed mean m<a, all forces are strictly outward; at m=a the sole zero law is δ_a and all others are outward. For m>a there are inward, outward and zero laws of exactly the same mean. For example at x=.5, a lies in (.35732252,.35732253), b in (1.15760000,1.15760001). With m=.5, the pure ring has F≈+.02905156458, while a law with equal mean and a rare high-elevation tail can give a negative force approaching F(0)≈−.34487720615.

## Sharp two-moment lower bound and exact sign threshold
Now fix m>0 and impose E[w²]≤s, with s≥m² (otherwise infeasible). The case s=m² forces δ_m. Define
  h(w)=(F(w)−F(0))/w, w>0.
This function is strictly positive and strictly decreasing on (0,∞). On (0,b], strict concavity of F makes its secant slope from zero strictly decreasing. On [b,∞), the strictly positive numerator is nonincreasing while the denominator strictly increases. More importantly, h is strictly convex on the entire positive half-line, although F itself changes curvature. To see this, differentiate:
  w³h''(w)=w²F''(w)−2wF'(w)+2(F(w)−F(0))
            = ∫_0^w t²F'''(t) dt.
The last expression starts at zero and strictly increases until r_9/2, then strictly decreases toward −2F(0)>0 (the large-height derivative terms vanish). It is strictly positive everywhere on w>0. Hence h''>0.

Size-bias the law P by defining dQ=w dP/m on the positive half-line. E_Q[w]=E_P[w²]/m≤s/m. Jensen and strict decrease of h give
  E_P[F]=F(0)+m E_Q[h(w)]
         ≥ F(0)+m h(s/m)
         = (1−m²/s)F(0)+(m²/s)F(s/m).
This is exact, not merely a tail inequality. Equality requires constant w under Q and saturation of the second-moment cap; the unique original law is (1−m²/s)δ_0+(m²/s)δ_(s/m). It also covers s=m² as δ_m. Compact hard support is unnecessary. The finite two-moment lower bound approaches the open mean-only infimum as s→∞. If m≤b, the sharp upper bound is still F(m), since δ_m satisfies the cap; the interval is closed and both sharp extrema are attained. If m=0, all compatible nonnegative laws are δ_0 for any s≥0.

This yields an exact robust sign condition. For m>a, F(m)>0, h(m)>−F(0)/m, and h decreases continuously to zero. Hence there is a unique Bcrit>m solving h(Bcrit)=−F(0)/m. Define scrit=m Bcrit. Under E[w]=m and E[w²]≤s:
* m²≤s<scrit: every force strictly inward;
* s=scrit: all nonnegative, zero attained only by the sharp two-point law;
* s>scrit: both signs occur (the pure m law is positive, the lower-extremal two-point law negative), and mixing gives zero.
For m=a, only δ_m is zero and an admitted non-pure law has negative force; for m<a all forces remain strictly negative. For mean upper bounds rather than exact means, δ_0 remains feasible and no unconditional strict inward certificate follows from these two upper bounds.

Illustration x=.5,m=.5: the threshold scrit is in (.27583952,.275839525). Thus s=.25 (fixed height) identifies inward sign, but s=1 admits the exact lower force about −.24621139750 and upper +.02905156458. At x=.9,m=.5, scrit lies in (.264997715,.264997720); the same cap s=1 permits negative force about −2.03904542101. These are dimensionless synthetic annuli, not inferred galactic profiles.

## Strict finite-cap upper gap beyond the peak
For m>b, s finite, the earlier F(b) mean-only upper is not attainable. More strongly a nonzero gap is certified. For any b<τ<m,
  E[(w−τ)_+]≥m−τ,
  E[(w−τ)_+²]≤E[(w−τ)²]≤s−2τm+τ².
Cauchy-Schwarz gives P(w>τ)≥(m−τ)²/(s−2τm+τ²). Since F decreases after b, the full force obeys
  E[F]≤F(b)−[F(b)−F(τ)] (m−τ)²/(s−2τm+τ²) < F(b).
The denominator is positive because it is at least (m−τ)². This is a valid strict upper bound, not claimed sharp. At s=m² the exact upper is F(m). For other finite s, an actual maximizer exists: P family is tight by the second-moment bound; bounded second moments imply uniform integrability of w so weak limits preserve mean; the second moment is lower semicontinuous and bounded continuous F preserves expectation. The family is convex and weakly compact. The exact maximizer for m>b,s>m² remains a next mathematical question. A finite-grid maximum is not a continuum solution.

## Interior projected source: sharp dual result
For x>1, x−C>0 pointwise, so F>0 and F' <0, F''>0, F'''<0 everywhere; F tends to zero. For fixed m>0, ordinary strict convexity gives the exact attained lower F(m), while F(0) is the unattained upper, approached with {0,B} at fixed mean. If only E[w]≤m is known, the exact closed interval is [F(m),F(0)]. With E[w]=m>0 and E[w²]≤s, set G=F(0)−F; it is strictly increasing, concave with G'''>0 and G(0)=0. Its secant G(w)/w is strictly decreasing and strictly convex, since w³(d²/dw²)(G(w)/w)=∫_0^w t²G'''(t)dt>0. The same size-biased Jensen method gives the sharp attained upper
  (1−m²/s)F(0)+(m²/s)F(s/m),
uniquely at the two-point law above. Lower F(m) is uniquely δ_m. At m=0 the range is the singleton F(0). In contrast to the exterior geometry, all these interior values are positive.

## Exact independent replay and recorded boundaries
The program uses rational x and w (w can have arbitrary rational denominator) and the binomial/even-cosine series at p=3/2,5/2,7/2,9/2. With y=2x/(1+x²+w)<1, u=y², the term is A_j u^j[x−y(4j+2p)/(4j+4)], A_0=1, A_(j+1)/A_j=(4j+2p)(4j+2p+2)/(16(j+1)²). Use outward floor/ceiling integer intervals scaled by 10^26. The ratio before u is below one for p=3/2, and decreases to one for the higher p tested. Once a next-term ratio upper bound r<1, the remaining absolute tail is bounded by six times its upper next term divided by 1−r; six bounds the bracket for the tested x≤3 and p≤9/2. For force magnitude, refine the unscaled series width to ≤10^−15 then divide by an exact outward integer square-root bound for D prefactor (1+x²+w)^(3/2). Root bisection on the 10^−8 grid uses only interval signs. Peak bounds use the second-order Taylor estimate from Run 497. Independent angular midpoint integration with 8,192 nodes checks wider sign-root neighborhoods and force amplitudes, not the exact signs at tiny grid brackets.

The independent finite-grid moment linear-program oracle enumerates every feasible vertex of each constrained probability simplex: one-point laws, two-point laws satisfying mean and cap, and three-point laws with both moments active. The three-point weights are independently solved using Lagrange polynomials: for support {u,v,w}, the weight at w is [s−m(u+v)+uv]/[(w−u)(w−v)]. This follows by taking expectation of the matching quadratic cardinal polynomial. All weights/moments are exact rationals, and forces are outward interval sums. The grid deliberately includes m and s/m, so the sharp attained sides have exact feasible witnesses; every other feasible vertex is checked strictly against the indicated bound. No finite enumeration is used to prove the half-line theorem. For m>b,s>m² the finite-grid max is only checked against upper bounds, not presumed a globally sharp answer. Rare-tail witnesses use exact mean and independently certified force intervals; 108 tested mean/tail cases had opposite signs from the corresponding pure mean. The variance-sign threshold is bisected separately at each test m where F(m)>0 using the exact two-point lower bound interval, check sign reversal and strict uniqueness from h monotonicity.

Eight exterior and four interior radii; 981 exact derivative signs, 917 root bisections, 1,011,292 series terms, 1,190 force certificates; 160 independent quadrature calls / 1,310,720 nodes (128 checks). Across 240 moment contracts: 16,140 feasible grid vertices (240 pure, 3,792 pair, 12,108 triple), 15,900 strict lower, 15,975 strict upper, 405 equality checks, 7,484 strict finite-cap peak-gap checks, 255 rare-tail comparisons, 36 exact variance-sign threshold brackets and 1,033 threshold sign evaluations. Full raw replay contains 18,938 records and 5,108,842 ASCII bytes, two byte-identical fresh executions. Compact result below is the saved actual output. All exact assertions passed; no observational data were used.

## Implementation and limits
The force receiver consumes the typed geometry and moments. With exterior scale uncertainty it reports open/closed one-moment range, sharp finite-cap lower, exact upper in the stated subdomains and a certified strict non-sharp upper elsewhere. Interior receivers have fully sharp closed two-moment bounds. BM can preserve the common mass law constraints and the recorded certificates; PM can require authorized, independently justified moment inputs; GURF can distinguish what these observations determine from what remains ambiguous. No particular SHGD mechanism is necessary for these familiar Newtonian integrals, and no candidate theory is validated by their correctness. No novelty, real-source thickness, stable physical equilibrium, universally accurate field law or runtime advantage is claimed. The exact upper beyond the exterior peak with finite second moment, shared-height multi-radius moment fibres, measurement covariance and independently measured geometry remain open. Keep observation gate closed.

## Replay
Node.js, no external input. Run node replay.js for compact result or node replay.js --full for all raw series, vertices and witnesses.
