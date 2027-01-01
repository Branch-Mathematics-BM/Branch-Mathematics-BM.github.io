# Run 726 — Scalar flux boundary charge and within-phase source identification

January 1, 2027 UTC. Conditional audit of the historical July 25 critical reduced static candidate recovered in Run 720 (SHGD-CRITFACTOR-273/CRITCUBIC-272). This is not a new SHGD foundation, not AeST, not a physical validation, and not a replacement of the July 28 prediction registry or frozen BM V1. The phase writer and covariant action remain unresolved. No individual target or target-bearing product was accessed in this run.

## 1. Why: a missing boundary is not a measured halo

Run 720's exterior relation A²/(d³ C)=pDa0 assumed zero additional scalar monopole. It identified d from a pair of independently assigned inactive and active exteriors, but it did not identify the scalar charge if that boundary condition is absent. We need to distinguish a test of the reduced law from a test of a chosen boundary and see what independent mass information makes the two distinguishable. The result below starts from that same reduced energy, retains the integration constant, and derives a diagnostic across different enclosed masses in one active interval. It is not an observational fit or a claim that any surveyed object satisfies these conditions.

## 2. Derive the conserved flux, including the boundary

Let d=1+δ>1, a0>0, H=∇Φ/d−∇Ψ. Within one connected spherical static region where the historical saturated reduced action is assumed applicable, use E=(1/d)|∇Φ−d∇Ψ|²+2|∇Ψ|³/(3a0), with ordinary baryonic matter coupling to Φ only. The Euler-Lagrange equations (Run 720) are ∇·H=4πGρ_b and ∇·F=0, F=|∇Ψ|∇Ψ/a0−dH. Assume the ordinary flux is normalized H_r=GM(r)/r², with M the enclosed baryonic source including any declared central ordinary mass; no extra unmodeled flux in H. A spherical annulus then obeys

Q=r² F_r=constant,
r² |Ψ′|Ψ′/a0=d GM(r)+Q,
Ψ′=sgn(d GM(r)+Q)√(a0|d GM(r)+Q|)/r,
Φ′=d GM(r)/r²+d Ψ′.

Variation with respect to Ψ has no ordinary baryon source under this stipulated action, so the second flux is conserved even in an interval with varying enclosed ordinary mass if the same active reduction holds there. This extension beyond the exterior is conditional on that explicit assumption; if the reduced action is valid only outside the baryonic matter, then this varying-mass test is unavailable, not a license to apply the formula inside a galaxy. Phase changes, wall terms, scalar source, external fields, nonspherical geometry or central boundary modifications can invalidate the common flux. A nonzero Q is admissible as an integration constant on an annulus; if the active region extends through the origin with no distributional scalar source, integrating ∇·F=0 over a centered ball forces Q=0. Alternatively bounded F near the origin implies lim r²F_r=0. A nonzero integration constant cannot be explained by a smooth source-free center. An excluded compact object or phase wall needs a separate, independently specified matching condition. No evidence of such a writer is supplied by this derivation.

The signed branch is mathematically retained here because |Ψ′|Ψ′ is signed. If the historical completion requires nonnegative Ψ′, impose d GM+Q≥0 separately; strict positivity, if required, is a stricter gate. The signed extension is not claimed to be an independently stable physical completion. Circular motions require Φ′≥0 and the other slow circular-orbit premises already listed in Run 720.

## 3. Distance and projection do not disappear without a declared calibration

Let θ=r/D>0, x=1/θ, p=sin²i>0 common across the interval, z=v_los², and C(θ)=p GM(Dθ)/D. Within the declared slow circular spherical idealization, the ideal observed equation is

z=d C x+ e,
e=p d sgn(d GM+Q)√(a0|d GM+Q|).
Define signed square J(e)=e|e|, a strictly increasing bijection on the real line. Then
Y=J(z−dCx)=k C+h,
k=pD d³ a0>0, h=p²d² a0 Q.

The derivation simply squares with sign retained and substitutes C; it does not infer the sign from the total speed. For fixed d and independently known C_i, the unknown scalar charge becomes an intercept and the product of scale and calibration a slope. Two distinct enclosed mass coefficients C_i≠C_j determine k=(Y_j−Y_i)/(C_j−C_i) and h=Y_i−k C_i exactly; all additional readings must lie on that same line. If the line has k≤0 it is incompatible with a0>0. If p,D are independently fixed, a0=k/(pD d³) and Q=h/(p² d² a0). If pD is not independently fixed, a0 is not identified separately; a known factor pD is a genuine receiver input. C is not inferred by fitting the same target rotation curve; it requires an independent spherical mass model, compatible distance and inclination. If d is not fixed independently, this is a family of conditional lines indexed by d, not a unique d estimate. Independent d may be from a predeclared calibration or a separate eligible inactive/active exterior under Run 720. Do not count the same data twice.

If all measured masses are the same M, all C are equal and the slope is not identified. For every s>0, a0′=s a0 and Q′=(d GM+Q)/s−d GM preserve a0(d GM+Q), hence preserve all z at fixed exterior mass, geometry, and d. Independently bounding Q can restrict this freedom but more exterior radii cannot resolve it. On an interval with two distinct known enclosed masses, equality of signed squared residuals forces the same slope and intercept, breaking this gauge at fixed p,D,d. Thus a flat exterior term alone does not determine a0 or establish zero scalar charge. An unmodeled Q(r_i) chosen independently at each radius would fit any residual by Q(r_i)=J(e_i)/(p² d² a0)−d GM_i; such a fit violates the conserved-source hypothesis and is not evidence for it.

## 4. Finite exact error boxes and mathematical admission

Hold d, C_i and x_i fixed as above, and supply independent squared-speed boxes [l_i,u_i] (not statistical confidence intervals inferred after fitting). Since J is increasing, transformed bounds L_i=J(l_i−d C_i x_i), U_i=J(u_i−d C_i x_i) are exact. For the nonnegative branch, reject any interval with upper residual <0, else replace the lower residual by max(0,lower residual) before applying J. Given finite closed slope box [k_L,k_U] with k_L>0 and intercept box [h_L,h_U], admissibility is the compact polygon

k_L≤k≤k_U, h_L≤h≤h_U, L_i≤k C_i+h≤U_i.

At fixed k the exact intercept interval is
[max(h_L,max_i(L_i−k C_i)), min(h_U,min_i(U_i−k C_i))].
A slope exists iff each lower-affine function is ≤ each upper-affine function. Those pair inequalities each give a half-line, a constant contradiction, or no restriction. Intersect with the supplied slope box; this is an exact closed interval. The zero-charge boundary is the additional constraint h=0 (since a0,p,d>0); its slope interval may be empty while the constant-charge law is feasible. At C_i=0 the zero-charge row requires L_i≤0≤U_i, without division by C_i.

Across independently fixed systems with one universal a0, each admissible slope interval K_g projects to A_g=K_g/(p_g D_g d_g³). A single common a0 exists iff their intersection is nonempty, when each system has its own independent intercept interval and no further cross-system restrictions. If Q is shared, bounded in terms of a0, or tied to geometry, this separate projection can be insufficient: retain the coupled constraints. A joint (p,D,C) uncertainty set also cannot be treated as independent scalar boxes without further proof.

A conditional new C_* yields exact signed-square response limits min_{polygon}(k C_*+h), max_{polygon}(k C_*+h), reached at vertices of the nonempty compact polygon. Every value between is attainable by convexity. This is algebraic continuation under the same charge and source law. For an actual new radius with x_*, also restrict to J(z−d C_* x_*) with z≥0 and to the declared positive scalar branch if applicable before signed square-root inversion. The program reports unrestricted signed-square continuation; it is not a prediction of negative physical squared speeds or a phase transition. No extrapolation beyond the region where the same action and boundary apply.

## 5. Worked adversarial examples

Set d=2, pD=1, arbitrary consistent units. Constant exterior C=4, x=1,2,3, z=14,22,30 gives e=6 throughout: 4k+h=36. With k∈[1/10,30], h∈[-100,100], the entire slope box is possible; the added zero-charge assumption selects k=9 exactly. Vary mass instead: C=(1,4,9), x=1, z=(4,12,24), so Y=(4,16,36), uniquely k=4,h=0, a0=1/2. Distinct positive masses C=(1,7,17) and z=(4,18,40) instead give Y=(4,16,36), uniquely k=2,h=2 and reject zero charge; a0=1/4. In these scaled examples not knowing p,D separately still prevents a numerical Q, unless both are independently supplied. A signed crossing with C=(1,3,5), x=3, z=(4,18,32) gives Y=(-4,0,4), k=2,h=-6, feasible for signed reduced equations but fails positive scalar branch. Replacing 24 by 25 in the zero-charge varying-mass control violates a common line despite the freely allowed intercept.

For independent z boxes at C=(1,4,9), x=2 and z∈[5,7],[19,21],[41,43], k interval [2,6]; if h=0 imposed, interval narrows to [25/9,49/9]. This difference is a conditional model discrimination, not measured astronomy.

## 6. Independent observable readiness, checked before targets

Read only official dataset descriptions and method metadata, not individual catalog entries or target values:
- NASA/IPAC NED-D documentation https://ned.ipac.caltech.edu/Library/Distances/ and result guide https://ned.ipac.caltech.edu/help/distances_result.html give literature-based redshift-independent estimates with method and reference provenance. This is a potential independent distance route, not automatic velocity-independent eligibility. A method using the target rotation or dynamical linewidth (for example Tully–Fisher) cannot serve as independent calibration for that target. Restrict prospective distance checks to independently measured indicators such as Cepheid, TRGB, or supernova where reference provenance confirms independence and declared systematic uncertainty. A distance summary pooled across methods is not enough. No individual distance was queried and no eligible cohort is claimed.
- NED-D method documentation https://ned.ipac.caltech.edu/Library/Distances/distintro.html describes differing physical indicators. Existing NED catalogues can mix primary and secondary estimators; review method-level references, not merely the label "redshift independent".
- WALLABY DR2 https://wallaby-survey.org/data/data-pilot-survey-dr2/ offers separated moment maps and kinematic model products; moment-0 intensity may inform gas source modelling, not directly a spherical enclosed mass. Do not open moment-1/2, cubes or joint velocity-fitted geometry as prospective independent information. Legacy optical DR10 description https://www.legacysurvey.org/dr10/description/ was source-checked in Run 720; photometry/morphology alone do not supply independent mass-to-light, shape, geometry or phase. No individual target source arrays opened.

Before unblinding: freeze actual candidate and independent phase/writer rule, whether the saturated action is valid in a varying-mass region, scalar boundary (zero, independently bounded Q, or explicitly nuisance diagnostic); source/mass profile and covariance from independent data, p,D and d calibration, distinct mass separation relative to uncertainties, data exclusions and target holdout, error model and scoring, and conventional alternatives under identical eligibility. For an exterior-only reduction, use the existing Run 720 slope-ratio gate, not this interior test. If Q is left completely free, the exterior amplitude supplies only a compound constant, not a measurement of a0. The current source still does not provide independent phase labels, interior active law, compact-to-galactic writer, or independently verified mass/geometry profile. 229 provisional groups from prior identity-only screening remain merely provisional. No new physical fit, score, or observational evidence; holdout gate remains CLOSED.

## 7. Exact replay

Run 720's preserved program independently regenerated 603 contracts and 16,980 checks (full output 310,909 bytes including LF). The new program uses eight explicit controls and 600 reproducible synthetic interval fixtures, with exact rational BigInt transformations, pair inequalities, independent polygon vertex enumeration, zero-charge comparisons, fixed-slope intercept check, continuation endpoint and outside tests, and shared-a0 admission. Synthetic fixture generation uses a rounded square root merely to seed integer boxes, not in exact verification. 35,432 assertions; 608 contracts (108 empty), 46 free-charge feasible but zero-charge rejected; 91 one-mass,517 distinct-mass profiles. 729,124 vertex-pair candidates,17,703 vertices across calls,11,336 fixed-slope checks,8,000 continuation tests,608 shared pairs (290 empty),756 rational physical identities and1,512 exact exterior gauge checks. 757 positive-clipping events across transform calls (not unique systems). Finite synthetic evidence is not an estimate of physical frequency. Exact compact and full output regenerated twice. Ordinary two-variable linear inequality and interval algebra; no computational superiority, general covariant dynamics or physical validation claim.
