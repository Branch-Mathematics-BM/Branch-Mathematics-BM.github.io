# Pressure dependence of the static optical inverse and an exact nonuniqueness family
Date: 2026-12-23 05:00 UTC. Priorities: unified mathematical foundations, adversarial verification, and standard-model physics comparison.

## Why
Run 235's exact optical inverse depended on the zero-radial-pressure static spherical control. Before extrapolating any inverse to realistic matter, isolate the dependency on this particular pressure assumption. Can complete noiseless radial optical travel data plus the exterior mass and surface still determine the interior density when radial and tangential stresses are unspecified? This pass provides an exact counterfamily within ordinary static general relativity, not a model of a black hole or evidence for SHGD/GURF.

## Model and identity
Use geometrized units G=c=1, dimensionless areal radius x=r/R, and surface compactness s=2M/R. The metric in dimensionless radius and time is ds²/R²=-N(x)² d(t/R)²+dx²/(1-C(x))+x² dOmega², where C=2m(r)/r. Assume a regular static spherical interior, positive lapse N, C<1, and Schwarzschild vacuum exterior at x=1 with N(1)²=1-s. Define scaled density D=8*pi*R²*rho, radial pressure P=8*pi*R²*p_r, and tangential pressure T=8*pi*R²*p_t. Ordinary Einstein mass and radial equations and stress balance are
D=(C+x*C')/x²,
Phi'=N'/N=(C+x²P)/(2*x*(1-C)),
P'=-(D+P)*Phi'+2*(T-P)/x.
For this model the squared radial optical factor is K=1/[N²*(1-C)]; an ideal radial null ray has dimensionless coordinate travel-time increment sqrt(K) dx. The equations agree with the standard anisotropic static spherical Einstein/TOV framework; see e.g. the primary study “Non-radial oscillations and global stellar properties of anisotropic compact stars using realistic equations of state” (2022), section 2, https://doi.org/10.1140/epjc/s10052-022-10498-4 . No particular equation of state is imported.

By differentiating K, (1-C)K'/K = C' - C/x - x*P. Consequently (C*K/x)'=K'/x+K*P. Integration from x>0 to the known surface gives
1-C(x)=x/K(x)*[(1-s)K(1)+integral_x^1 K(t)/t² dt+integral_x^1 K(t)P(t)dt].
The pressure term disappears only when P=0, recovering run 235. Two interior solutions of the same K and surface s therefore obey
C_1(x)-C_2(x)= -x/K(x)*integral_x^1 K(t)*(P_1(t)-P_2(t))dt.
If both are regular at the center, C_i=O(x²), K has a finite positive central limit and pressures are continuous, the weighted pressure difference has zero full integral. In particular, a regular nonnegative radial pressure profile cannot reproduce the same full K and exterior as a zero-pressure control unless it vanishes identically. One cannot freely add positive pressure without changing something. But equal pressure moments do not determine their distribution.

## Explicit same-optical, different-density family
For any 0<s<=1/3 choose either
P_1(x)=(3s/2)*(1-x²), or
P_2(x)=(15s/8)*(1-x²)².
Both are smooth nonnegative decreasing radial pressure profiles, vanish at x=1, and integrate exactly to s. Write I(x)=integral_0^x P(t)dt and J(x)=I(x)/x with its regular central limit P(0). Set
C(x)=x*I(x)=x²*J(x), N(x)²=(1-s)²/(1-C(x)), D(x)=2J(x)+P(x),
T(x)=P(x)+x/2*[P'(x)+(D(x)+P(x))*Phi'(x)].
Then C'=I+xP, so the radial equation holds with Phi'=C'/[2*(1-C)] and the mass equation gives D; the chosen T satisfies conservation. In spherical symmetry these equations supply the angular Einstein equation as well. An independent angular-equation residual is tested in the program. All metric functions regular at the center, with C=O(x²), N'=O(x), T(0)=P(0). C is nonnegative and at most s<1 because P>=0 and I<=s; density everywhere positive. At x=1, C=s, P=0, N²=1-s, Phi'=s/[2*(1-s)]. These match the first and second fundamental forms of the ordinary Schwarzschild surface at the same radius and mass (no thin surface stress needed; a density or tangential-pressure jump is allowed). Neither example has a horizon.

Both models have precisely K(x)=(1-s)^(-2) at every radius, and therefore identical complete radial coordinate-time profiles tau(x)=x/(1-s) (with common origin and normalization at the surface), plus identical mass and exterior. Yet central scaled density D_1(0)=9s/2 and D_2(0)=45s/8, a factor 5/4. Local compactness and shell densities at positive interior radii also differ. Thus even exact noiseless K and known exterior do not identify the density or C when this radial pressure freedom is allowed. These are anisotropic stress controls, not isotropic fluid solutions.

## Dominant energy condition in the declared range
This counterexample does not rely on negative density or radial pressure. Both also satisfy D>=|P| and D>=|T|, the static diagonal stress form of the dominant energy condition. To prove this, P is decreasing and nonnegative, so J>=P and J>=I(1)=s, hence D=2J+P>=3P and D>=2s. Since x²P<=C<=s,
0<=x*Phi'/2=(C+x²P)/(4*(1-C))<=s/[2*(1-s)]<=1/4.
Therefore T<=P+(D+P)/4<=2D/3 as P'<=0. For the lower bound, T>=xP'/2. For P_1, |xP'/2|=(3s/2)x²<=1.5s<=D. For P_2, |xP'/2|=2*(15s/8)*x²*(1-x²)<=15s/16<=D. Hence T>=-D. Tangential pressure can be negative, as explicitly shown at some radii; it is not constrained to nonnegative pressure in this model. The dominant energy condition and static field equation checks do not establish an underlying microphysical equation of state, causal sound speed, dynamic stability, actual matter realizability or transparent observations. They are only stated mathematical controls.

## Verification
Forty compactness parameters s=j/120, j=1..40, and 257 grid radii per parameter, paired for both pressure profiles, give 20,560 state checks and 10,280 pair comparisons. Compare the mass/radial-defined stress to the direct angular expression
T_angular=(1-C)*(Phi''+Phi'^2+Phi'/x)-C'*Phi'/2-C'/(2x)
with center limits analytic. Check optical equality, surface matching, positivity, dominant condition and 25% central-density difference. The proof establishes exact identities and bounds, whereas code uses ordinary floating arithmetic on finite analytic grids. Largest observed optical or Einstein pressure residual below 5e-16 in this execution. In the s=.24 fixture central scaled densities 1.08 and 1.35, identical K about 1.73130. All results are synthetic analytic controls under the prescribed geometry and anisotropic stress law, not a physical discovery about halos or singularities. V1 unchanged.
