# Run 416: Sharp fixed-potential escape density and flux frontier

## Why

A proposed source of a galactic halo must account for both its mass distribution and its transport budget. A recent parallel mathematical investigation derived a universal spherical steady-escape density and flux bound. Independently rederive those two constraints, reproduce the published-input illustrative comparison, and ask whether a known potential and a limited mass flux impose a stronger, jointly sharp bound. This tests a particular transport assumption, not the existence of dark matter or of a mechanism at a singularity.

## Contract

Use Newtonian spherical gravity with a fixed nonnegative spherical mass distribution, finite strictly positive relative potential Ψ(r)=-Φ(r) with zero at infinity, and outward collisionless steady streams of energy E>=0 and specific angular momentum L. All traverse a specified shell a<=r<=R with no intervening sources, sinks, turning, or returning streams in its interior. The local stream densities are nonnegative and sum to ρ(R). Require positive radial speed at a for a strict crossing; we also discuss the limiting turning-point boundary. Treat the stream population as moving in the prescribed potential; a self-consistent evolving mass model is not assumed. Stream orientations are spherically distributed. Energy conservation and steady continuity give
u(r)^2=2(E+Ψ(r))-L²/r², and 4πr²ρ_i(r)u_i(r)=constant for each stream i.
The same relations apply to nonnegative mixtures by integration.

The shell theorem implies Ψ(r)=GM(<r)/r + ∫_r^∞ G dM(s)/s. Thus Ψ is nonincreasing and rΨ is nondecreasing, including across thin shells by continuity. In particular Ψ(R)<=Ψ(r)<=(R/r)Ψ(R). These facts imply the earlier universal relation ru(r)^2<=Ru(R)^2 because 2Er+2rΨ(r)-L²/r is nondecreasing. Therefore ρ(r)>=ρ(R)(R/r)^(3/2). Equality throughout is possible for radial parabolic trajectories (E=0,L=0) in a point-mass potential. This is a universal minimum, not a law of every potential.

## Stronger sharp fixed-potential result

Write P=Ψ(R)>0. For a<=r<=R,
u(R)^2 Ψ(r)-u(r)^2 P = 2E[Ψ(r)-P] + L²[P/r²-Ψ(r)/R²] >=0.
The second bracket is nonnegative since Ψ(r)<=RP/r. Hence
ρ(r)>=ρ(R)(R/r)^2 sqrt(P/Ψ(r)).
This is attained simultaneously at all radii in the specified potential by zero-energy radial streams. The right-hand side is at least the universal bound, and strictly larger where rΨ(r)<RP. Consequently, for any specified nonnegative spatial integration weight, the exact unconstrained minimum mass in the shell is its integral. Exterior spherical shells can strengthen this bound while leaving circular gravity at R unchanged, because they raise the potential and change the relative speeds of escaping orbits.

For a single stream at fixed local radial speed U=u(R), eliminate E in the energy expression:
u(r)^2=U²+2[Ψ(r)-P]-L²(1/r²-1/R²).
Since E>=0, L²>=L_*²=max(0,R²(2P-U²)). The largest u(r), hence smallest inner density at fixed U, is attained by setting L²=L_*². The crossing constraint is L²<=2a²(E+Ψ(a)). It suffices for traversing the interior because r²(E+Ψ(r)) is strictly increasing for positive Ψ and E>=0. Substitution yields the exact lower local speed U_min=sqrt(2P-2a²Ψ(a)/R²)>0, using a<R and aΨ(a)<=RP. This is an infimum for strictly positive speed at a. For U>U_min the minimizing L_* is feasible; for U=U_min the path limits to zero radial speed at a. Set U_0=sqrt(2P). The lower flux from any mixture is 4πR²ρ(R)U_min, with equality in the limiting sense. Its minimum-density stream instead has U=U_0. Since P>=v_c(R)^2 the earlier general flux lower bound U_min>=sqrt(2(1-a/R)) v_c(R) follows.

## Sharp joint receiver for an upper mass-flux budget

Let H_r(U)=U/sqrt(U²+2(Ψ(r)-P)-L_*²(1/r²-1/R²)). This times (R/r)^2 is the optimal individual inner/local density ratio at fixed U. For r<R and U_min<U<=U_0,
H_r(U)=U/sqrt(A U²-B), where A=R²/r² and B=2(AP-Ψ(r))>0.
Its first derivative is -B/(A U²-B)^(3/2), and its second is 3ABU/(A U²-B)^(5/2)>0. For U>=U_0, H_r(U)=U/sqrt(U²+2(Ψ(r)-P)), nondecreasing to 1. Therefore the function F_r(U) equal to H_r(U) on [U_min,U_0] and constant H_r(U_0) on [U_0,∞) is convex and nonincreasing, and F_r<=H_r everywhere. Endpoints are interpreted by continuity for r>a. At r=R, H_r=1 trivially.

Use the local-density fractions as mixture weights (not the flux weights); their mean local speed is U_bar=mass flux/(4πR²ρ(R)). Jensen's inequality then gives ρ(r)>=ρ(R)(R/r)^2 F_r(U_bar). If the cap is U_bar<=C, the sharp minimum is
ρ_min(r;C)=ρ(R)(R/r)^2 H_r(min(C,U_0)), for C>U_min.
For a cap below or equal to U_min there is no strictly crossing solution (equality is allowed only in the limiting sense). The profile for any feasible cap is achieved simultaneously at all radii by a single energy-angular-momentum class with U=min(C,U_0) and L=L_*. Thus any weighted shell mass constraint can be combined with the rate cap without a search across multiple streams. This is stronger than separate unrestricted minimum mass and minimum flux when U_min<C<U_0. It is an exact statement under the declared Newtonian contract. If a flux cap exceeds the parabolic rate it does not improve the unconstrained minimum. We do not extrapolate the Newtonian model to relativistic speeds.

## Observational-input illustration, not a fit

McMillan 2017 Table 6 and main model (https://arxiv.org/pdf/1608.00971, https://doi.org/10.1093/mnras/stw2759) report R=8.20 kpc, v_c=232.8 km/s, and model local halo density 0.0101 solar masses/pc³. The McMillan erratum https://doi.org/10.1093/mnras/stw3143 corrects the GeV/cm³ conversion, not the solar-mass/pc³ input used here. Portail et al. 2017 §9.2 (https://arxiv.org/pdf/1608.07954, https://doi.org/10.1093/mnras/stw2819) estimates 3.2±0.5 billion solar masses of dark matter in a box with half-sides 2.2,1.4,1.2 kpc; its quoted spread comes from model variations and may understate the true uncertainty. It also gives a distinct local density 0.0132 solar masses/pc³. Those are model-derived quantities, not direct particle detections or independent confidence bounds. Set a=0.01 pc as a declared hypothetical start radius outside the central event horizon; the model says nothing about transport inside it.

Reproduce the universal point-mass lower box mass as 4.997599651 billion solar masses, assigning the entire local McMillan density to the model flow. At the alternative Portail density the same universal bound is 6.531516376 billion. The local outflow flux lower limit under the spherical surrogate is 2,873.492536 solar masses/year at McMillan input; the minimum-mass radial class uses 2,873.494288. Nominal allowed fraction 3.2/4.997599651=0.640307392, or 0.740355422 if 3.7 is chosen as an illustrative ceiling, not a confidence level. This reproduces the earlier rounded 5.00 billion/64% and ~2,873 per year. It is a tension for the specific hypothetical steady spherical escape model, not a model-independent observational rejection or a statement regarding a bound/episodic or nonspherical population.

For demonstration only, normalize R=1 and v_c(R)=1. Point mass Ψ=1/r; Plummer Ψ=(1+c²)^(3/2)/sqrt(r²+c²), with c=0.25 or 1; half each of the point and c=1 Plummer potentials (equal circular-velocity-squared contributions at R); and point plus exterior shell Ψ=1/r+1.5/max(r,2). All have nonnegative mass distributions and the same circular speed at R. The toy exact fixed-potential lower masses using the same geometric/local normalization are respectively 4.99760, 8.16562, 13.16969, 7.36976 and 6.28640 billion. These are not calibrated Milky Way potentials. The exterior-shell example changes the escape flux lower limit to 3,801.27 per year despite the same circular speed at R. This shows why circular speed alone cannot identify a fixed-potential escape-rate bound. For a separate dimensionless joint-budget example in a point potential with a=.1, r=.2, a cap halfway between U_min and U_0 raises the minimum density ratio from 11.18034 to 12.60639, about 12.75%. No new gravity equation.

## Numerical verification and classical comparison

The shell theorem, conserved energy and angular momentum, continuity and Jensen's inequality are classical mathematical tools (see Bovy, Dynamics and Astrophysics of Galaxies, https://galaxiesbook.org/, chapters on spherical gravity and spherical orbits). No claim of priority or optimized runtime. The new scoped receiver combines the minimum-density and maximum-flux constraints conditional on an identified potential.

The seeded standalone program tests sampled nonnegative E and allowed angular momentum on five potentials, four inner radii, 120 paths each, and 39 interior radii: 93,600 velocity inequalities, 93,600 fixed-speed dominance checks, 93,600 reconstructions of the sharp optimizer (maximum relative roundoff 9.0137e-14). 8,000 convexity checks and 8,000 independently constructed three-stream mixture comparisons verify the joint-cap boundary numerically. Box integrals use three positive faces in one octant, ray coordinates with solid angle dΩ=ds dt/(1+s²+t²)^(3/2), and a radial transformation r=(sqrt(a)+z²)² for integration. Multiplying by eight covers all octants. 24/48/80-point tensor Gauss-Legendre refinements agree to 1.1e-13 billion in the tested rows; a separate closed point-mass radial primitive with 256-by-256 composite Simpson face integration agrees to the displayed nine digits. These are numerical checks of analytic identities, not measured data. There is no evaluation of escaping from a classical horizon, dark particle velocities, source generation, time-dependent or relativistic dynamics. No evidence of a new physical law is claimed.
