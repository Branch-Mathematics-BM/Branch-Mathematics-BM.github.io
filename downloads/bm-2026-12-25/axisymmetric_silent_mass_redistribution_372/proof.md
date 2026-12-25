# Run 372: Non-spherical gravity identification and a silent mass redistribution

Nominal time: 2026-12-25 04:00 UTC. Lane: discovery/adversarial verification of gravity receivers. Static Newtonian mathematical construction, not a galaxy fit.

## Why
Run 369 used spherical symmetry to relate radial epicycles to local density. A galaxy need not be spherical. Test which density observations survive without that assumption. In particular, is an exact rotation curve, radial epicycle curve, vertical epicycle curve, and exterior field sufficient to recover the internal density or projected surface mass? Construct physically nonnegative Poisson source densities with identical selected gravitational observations, instead of assuming a proposed halo mechanism is correct.

## Local identification formula
For an axisymmetric, reflection-symmetric potential Phi(R,z), at a midplane circular orbit of cylindrical radius R>0, define Omega²=Phi_R/R, kappa²=Phi_RR+3 Phi_R/R, nu²=Phi_zz. These follow by expanding the effective radial potential Phi(R,0)+L_z²/(2R²) and the vertical force to second order; the first radial derivative vanishes at circular balance. Cylindrical Poisson gives

    4 pi G rho(R,0) = kappa² - 2 Omega² + nu².

Thus rotation and radial epicycles determine only the radial part of the Laplacian. Under spherical symmetry nu²=Omega², giving the run 369 formula; not otherwise. Exact nu² as well identifies the local plane density within this Newtonian model, but does not by itself recover off-plane density or column mass. All frequencies here refer to infinitesimal test-particle excursions, not measured stellar dispersion proxies.

## Positive-density counterexamples
Use units G=1 and a radius-three uniform sphere, density 3/(4 pi) inside, zero outside, total mass 27. Its potential tends to zero at infinity and equals (R²+z²-27)/2 in the interior and -27/sqrt(R²+z²) outside. Define F(x)=(1-x²)^3 on |x|<=1, zero elsewhere; it is C² with vanishing value and first two derivatives at the support boundary. B(R)=F((R-c)/h), c>h>0. For an integer m>=1, choose Z(z)=(z/k)^(2m) F(z/k), k>0; this is reflection symmetric, vanishes at the plane, and has midplane derivatives zero through order 2m-1. Alternatively choose disjoint mirrored lobes Z(z)=F((z-v)/k)+F((z+v)/k), v>k, lying wholly out of a slab |z|<v-k. Choose c+h and v+k (v=0 for the central family) such that (c+h)²+(v+k)²<9. Then U=B Z is C² on three-space, compactly supported inside the sphere and away from the axis. Take

    Phi_+ = Phi_0 + epsilon U,
    Phi_- = Phi_0 - epsilon U,
    4 pi rho_± = 4 pi rho_0 ± epsilon [(B''+B'/R)Z+B Z''].

These are genuine finite nonnegative static Newtonian Poisson sources with the given potentials: epsilon chosen below ensures positivity inside, exterior unchanged, and the potentials vanish at infinity; uniqueness for decaying solutions of Poisson follows from the maximum principle for the harmonic difference. No negative total source density or matter at infinity is required.

Explicit amplitude certificate. |F|<=1, |F'|<=6 and |F''|<=30 from its factored derivatives on [-1,1]. For x^(2m) F(x), the second derivative bound is 30+4m²+22m by product rule; m=0 in the disjoint-lobe case (at most one lobe nonzero). Let

    H = 30/h² + 6/[h(c-h)] + (30+4m²+22m)/k²,
    epsilon = 1/(2H).

Then |epsilon Delta U|<=1/2 throughout space. Both scaled densities inside the sphere lie between 5/2 and 7/2; outside, both vanish. The shared total mass is 27, since integral Delta U vanishes by divergence theorem, and the exterior potentials are exactly identical, not just their monopoles. All implied exterior gravitational multipoles agree.

For m=1 the midplane radial potential and both radial frequencies are identical, but nu² differs from the baseline by ±2 epsilon B/k². Consequently the two plane densities differ where B>0, despite exactly identical entire rotation and radial epicycle curves and exterior field. For m>=2 all three plane frequencies also agree. For arbitrarily large m any prescribed finite collection of plane derivatives can be made identical. For disjoint lobes the actual potential and all its derivatives are identical on the open slab |z|<v-k and throughout the exterior, a stronger counterexample than finite samples. The density is different inside the lobes. All perturbations are away from the sphere boundary; there is no singular surface layer. Static mass distributions here are valid Poisson sources, not proved hydrostatic or collisionless equilibrium solutions.

## Column and enclosed-cylinder mass receipt
Let I=integral Z(z) dz>0. For the full column, the signed perturbation of scaled surface density 4 pi Sigma(R) from baseline is

    ± epsilon (B''+B'/R) I,

because integral Z'' is zero. At R=c, B'=0, B''=-6/h², so the column differs strictly even though the off-plane-lobe family has exactly identical midplane potentials and frequencies. The signed perturbation of mass in the full cylinder of radius R is

    ± (epsilon/2) R B'(R) I,

by integrating the column against 2 pi R dR. This is nonzero e.g. R=c-h/2, yet zero outside the radial bump and at infinity. Hence even some integrated mass profiles differ despite identical observations. For a finite vertical slab, integration of Poisson gives the exact receiver identity

    4 pi G Sigma_H(R) = Phi_z(R,H)-Phi_z(R,-H)
                       + (1/R) d/dR [ R integral_-H^H Phi_R(R,z) dz ].

The vertical force difference alone does not determine the finite column unless the integrated radial term is known, negligible by justified approximation, or otherwise bounded. In the mirrored-lobe example, a slab extending beyond the lobes has identical vertical boundary force and different column because its radial integral differs.

More generally, any reflection-symmetric compact C² potential perturbation supported in an unobserved open region of strictly positive baseline density (bounded below there) admits a sufficiently small epsilon yielding two nonnegative sources with identical potential outside that support. This is the classical silent-source obstruction of inverse gravimetry, not evidence of a new gravitational mechanism. If exact potential is known throughout the source, its Laplacian identifies density; if additional physical distribution-function, geometry or matter constraints are imposed, ambiguities can shrink or disappear. Nonnegative static Poisson density alone is not such a constraint.

## External comparison and scope
Standard axisymmetric epicyclic definitions: Yurin and Springel, MNRAS 444 (2014), equations 34–35, https://academic.oup.com/mnras/article/444/1/62/1014053 ; vertical relation and disk equilibrium setting https://iopscience.iop.org/article/10.1088/2041-8205/731/2/L35. Classical inverse gravimetry nonuniqueness and constrained reconstruction direction: Isakov, Leung and Qian, https://users.math.msu.edu/users/jqian/papers/IsakovLeungQianCiCP2011.pdf . The construction illustrates the missing symmetry/observation assumptions explicitly; it does not distinguish matter composition, prove or disprove dark matter, establish SHGD/GURF, infer black-hole behavior, or compare actual galaxy data. Relativistic effects and dynamically self-consistent galaxies are outside this run.

## Verification
108 exact rational synthetic models (54 central, m=1,2,4; 54 mirrored off-plane) across radial centers/widths and vertical widths/shifts, all supports strictly inside the sphere. Independent coefficient-expanded polynomial jets versus factored derivatives: 269,892 comparisons; 38,556 density-bound cells, 9,180 midplane identity checks, 8,262 slab checks, 1,296 C² boundary checks, 216 integrated mass identities, 1,836 each column and cylindrical mass checks. For c=5/4,h=1/4,k=1/8,m=1 the positive perturbation changes nu² at the center by 8/511, preserving the radial frequencies. For mirrored lobes at v=3/4 with otherwise same parameters, nu² change is zero, scaled central column change is -16/3535, and at R=c-h/2 the cylinder mass changes by 81/452480. Opposite signs have equal magnitude; no numerical fitting. The exact analytic density bound applies between grid cells. Node --full includes all parameter and rational result rows; every grid cell is regenerable from code. No observational claim.
