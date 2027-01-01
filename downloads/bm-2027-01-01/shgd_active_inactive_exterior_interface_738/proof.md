# Run 738 — Direct and finite-width active/inactive exterior matching

January 1, 2027 UTC. Staged research, not published yet. Frozen BM V1 unchanged. This is a conditional audit of the historical July 25 critical reduced static candidate source-locked in Run 720 (GR-REF-113), including Run 726 conserved scalar flux (GR-REF-116) and Run 732 zero-crossing regularity (GR-REF-121/122). It is not the July 28 native SHGD registry, AeST, a complete covariant action, or a new gravitational law. No observed targets, target data or observational scores.

## 1. Why: two valid exterior formulas need not have a valid interface

The question is whether the historical active and inactive exterior laws can actually be joined without a discontinuity of the ordinary radial potential gradient or its derivative. A phase-specific fit alone does not give a law for the phase boundary. Run 720 used inactive and active exterior intervals with the same enclosed baryon mass. Run 726 retained the integration constant Q. Here we derive the exact matching obstruction and use the ordinary Newtonian-equivalent response to distinguish a mathematical smoothing from a viable physical wall. We do not assume a particular phase order in nature.

Fix G>0, ordinary enclosed baryonic mass M>0 constant throughout the exterior under consideration, d=1+δ>1, a0>0, and conserved Q for the active reduction. Put B=GM, S=dB+Q, J0=sgn(S)√(a0|S|) (zero at S=0). The signed coefficient J0 is not the field H in the reduced action. The two historical ordinary radial potential derivatives are

g_A(r)=dB/r²+dJ0/r;    g_I(r)=B/r²,  r>0.

The scalar gradient in the active reduction is Ψ′=J0/r. The inactive scalar field, full metric-sector matching and transition dynamics are unspecified. Calling the connection smooth below refers to the ordinary potential Φ, not a demonstrated covariant spacetime, scalar or vector field junction.

## 2. Direct interface at positive radius

Choose an interface radius R>0. Because both branch potentials are known only up to integration constants, their values can be matched at R by an additive constant. With the same mass and parameters on the two sides, define K=(d−1)B>0. Their derivative difference is

Δg=g_A−g_I=(K+dJ0 r)/r².
Δg′=−2K/r³−dJ0/r².

If S≥0, then Δg>0 everywhere, so no direct C¹ potential join exists. If S<0, let L=−J0>0; then Δg=0 if and only if R=K/(dL). At that radius Δg′=−K/R³≠0, so the directly joined potential can be C¹, but cannot be C². This conclusion is independent of which phase is on the inner side; orientation reverses signed jumps, not equality. Thus for every allowed constant positive mass and d>1, a direct C² exterior join between these two precise formulas is impossible. Parameters such as d=1,M=0 or changes of mass/normalization fall outside the theorem. For S<0, an additional elementary circular-response restriction is g_A>0 iff r<B/L, and the unique matched radius R=(d−1)B/(dL) lies below B/L. No stable circular orbit, energy condition, or physical signed-branch admissibility follows from g>0 alone.

Worked example in consistent scaled units: G=1,M=4,d=2,a0=1,Q=−9 yields S=−1,J0=−1. At R=2 both gradients equal 1, but g_A′=−3/2,g_I′=−1. The scalar field may impose additional conditions not contained in this computation. Replacing Q by −7 gives S=+1,J0=1 and g_A(2)=3 versus g_I(2)=1, with no positive direct matching radius.

## 3. Distributional and integrated Newtonian-equivalent response

For a continuous ordinary potential Φ made of two smooth radial pieces, piecewise differentiating r²g produces the shell term R²[g] δ(r−R), where [g]=g_out(R)−g_in(R). Thus as a radial distribution on r>0,

∇²Φ=(g′+2g/r)_piecewise+[g]δ(r−R).

If and only if one uses the conventional Newtonian Poisson interpretation ∇²Φ=4πGρ_eff as a *definition* of an equivalent response density, the surface coefficient is σ_eff=[g]/(4πG), the equivalent shell mass is R²[g]/G, and the regular part has enclosed equivalent mass E(r)=r²g(r)/G. The jump condition is [E]=R²[g]/G. The algebra does not specify actual surface stress energy, a physical mass shell or negative real matter. A positive/zero S active inner phase returning directly to inactive exterior necessarily has [g]<0 and a negative equivalent surface coefficient. Switching orientation reverses the sign. At the signed negative S matched radius [g]=0, but the ordinary second derivative still jumps.

For a finite-width wall [Ra,Rb], 0<Ra<Rb, assume g is C¹ including its endpoint joins (so a radial potential integrated from g is C²). Retain constant ordinary baryonic M at both endpoints and across the wall. Then

E′(r)=4πr²ρ_eff(r),    ΔE=E(Rb)−E(Ra)=4π∫_{Ra}^{Rb} r²ρ_eff(r)dr.
E_A(r)=dM+dJ0 r/G;    E_I(r)=M.
Average volume equivalent density = 3 ΔE / [4π(Rb³−Ra³)].

When S≥0 and the active phase is inner, ΔE=−(d−1)M−dJ0 Ra/G<0. Because the wall lies in constant ordinary mass exterior, this is also the integrated change in equivalent excess mass relative to baryons; continuous ρ_eff must be negative somewhere. In particular no such wall can have everywhere nonnegative Newtonian-equivalent density. The bound is independent of how the wall is smoothed or of its thickness. The reverse orientation has ΔE>0, but a positive integral alone is not generally a guarantee of everywhere nonnegative density. When S<0 the active exterior itself has E_A′=dJ0/G<0. Thus a smooth wall that includes a matching active endpoint has negative equivalent density near that endpoint irrespective of the sign of ΔE. These are conditional response constraints, not matter-energy inequalities, physical stability or a no-go theorem for SHGD as a whole.

Example: with G=1,M=4,d=2,J0=+1, active inner at Ra=2 has E=12 and inactive outer at Rb=3 has E=4. ΔE=−8, and 4π times the volume average density is −24/19. If S<0,J0=−1 at the same endpoints, the integrated change is exactly zero, yet E′ at the active endpoint is −2, so a smooth wall must still have a negative-density region. An ordinary density that is nonnegative everywhere is not implied by endpoint mass agreement.

## 4. Exact constructive wall criterion (not a field solution)

For any chosen endpoint values E0,E1 and known endpoint slopes s0,s1, let W=Rb−Ra>0 and Δ=E1−E0. There exists a continuously differentiable interpolation E with E′≥0 throughout, prescribed value and derivative at each endpoint, iff

s0≥0, s1≥0, and [ Δ>0 or (Δ=0 and s0=s1=0) ].

Necessity: negative endpoint slope contradicts continuity of E′ and monotonicity. Integral of a nonnegative continuous derivative is nonnegative and if zero the derivative is identically zero. Sufficiency for Δ>0: take any sufficiently small e>0 with e<W/2 and e(s0+s1)/2<Δ. Set h=(Δ−e(s0+s1)/2)/(W−e)>0. Define E′ continuously piecewise linearly: interpolate s0→h over e, keep h over W−2e, interpolate h→s1 over e. The integral is e(s0+s1)/2+(W−e)h=Δ. Define E by integrating this slope from E0. For Δ=0 take E constant. The same interpolation with e=W/4 and h of either sign always connects arbitrary real endpoint values and slopes as a C¹ E, hence g=GE/r² is C¹ and Φ is C². It does not necessarily preserve force positivity. An actual continuous physical field solution imposes independent constraints not included in arbitrary interpolation.

For this exact exterior pair with d>1,M>0, the monotone wall exists precisely in the inactive-inner to active-outer orientation with S≥0. All other orientations/signs fail due to negative integral or negative active endpoint slope. An explicit reverse-orientation monotone wall can be computed from the above formula; the replay verifies the endpoint conditions and slope signs exactly. This also shows that direct C² failure alone does not imply any finite-width C² connection fails. We retain the distinction between response smoothness and a field-action wall that solves coupled field equations. BM/GURF can implement the endpoint-value/derivative receiver with the attached source/phase contract; Passport can record checked assumptions; SHGD supplies the conditional candidate. None certifies a physical wall.

## 5. Hypothetical smooth common varying-mass extension

The source does not establish the inactive law inside matter or common active/inactive interior applicability. To isolate exactly which part of the exterior obstruction uses mass constancy, suppose hypothetically both formulas hold locally with the same positive differentiable M(r), G,d,a0,Q constant and S<0 at R. Let B=GM, L=√(a0|S|), η=rM′/M. At a direct equal-force radius, K=d−1 times B and d L R=K. Differentiating S and L gives L′=−a0 d G M′/(2L). Therefore

(g_A−g_I)′ at R = (d−1)GM/R³ · [η(1+dGM/(2|S|))−1].

A direct C² ordinary-potential match is algebraically possible iff η=2|S|/(2|S|+d GM), strictly between zero and one, in addition to the equal-force condition. Constant mass η=0 fails, but the positive local slope needed is not forbidden solely by nonnegative baryonic density. The equality is a local necessary and sufficient gradient/derivative check under this hypothetical shared law. To construct a local differentiable positive-mass witness, choose J0(r)=J_*+j(r−R)<0 near R with j=a0 d G M′/(2|J_*|)>0, define M(r)=[−J0(r)²/a0−Q]/(dG). Then M and M′ agree at R, M(r)>0 and M′(r)>0 on a sufficiently small neighborhood, and the desired scalar charge is constant by construction. This only witnesses the algebraic extension; no phase or interior applicability has been shown. At S≥0 and d>1,M>0 the force equality still fails regardless of derivative. If mass/conventions actually change at the interface, use the respective different equations rather than these formulas.

## 6. Verification and limitations

The self-contained program below uses exact rational arithmetic, with signed coefficients chosen so J0|J0|=a0 S. It checks analytic derivatives against forward-mode dual differentiation, ordinary flux jumps and shell integrals using endpoint effective masses, and all three interpolation segments with exact derivative and integration. The 360 distinct synthetic exterior parameter tuples include 216 S≥0 and 144 S<0, each tested at declared radii (some radius repeats are intentional). There are 1,512 evaluated direct radii, 156 C¹ equality cases including repeated radii, zero direct C² matches, 144 explicit zero/negative outer circular-response checks, 3,024 distributional flux checks, 720 local varying-mass derivative contracts (145 matches, including one duplicate elasticity), and 290 polynomial continuation witness checks. The wall grid plus six control orientations uses 1,302 constructed walls; all C² ordinary potential joins, 218 reverse-orientation monotone walls, 651 negative integrated equivalent mass cases, 866 negative endpoint slope cases, 288 positive integral but nonmonotone cases. These categories overlap. The replay checks 19,530 sampled segment points and exact linear slopes at boundaries/plateaux, not merely a finite numerical approximation to the proof. The 101,103 assertions are implementation checks, not evidence of field applicability or novelty. Full output includes every input tuple, evaluated radius, interpolation profile, segment samples, and exact witness results. All synthetic values are generated from the declared law; no source observed values were opened or inferred. Standard radial Poisson and interpolation mathematics are reused; there is no speed or superiority claim. No actual density, phase assignment, writer, covariant matching, physical stability, scalar boundary source, compact-to-galactic transfer, or held-out observation has been certified. The independent observational gate remains closed. A physical transition proposal must supply its own native dynamics and explain any required response reversal without treating equivalent density as actual matter by assumption.

## Runnable exact replay
