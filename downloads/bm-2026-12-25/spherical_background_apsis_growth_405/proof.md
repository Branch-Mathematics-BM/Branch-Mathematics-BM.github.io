# Run 405: Sharp inverse-apsis growth bounds in a fixed spherical background

## Why
The December 24 parallel BM orbital analysis derived a monotone central-mass-growth bound in a fixed spherical background. Run 403 established exact Kepler history memory. This pass checks the background result independently, strengthens it when a declared background slope is available, and supplies a reproducible rational receiver. It separates present force from allowed orbital history without assuming any new force.

## Contract
Newtonian, time-independent spherical background with continuous enclosed mass m(r) >= 0, nondecreasing in r. Central point mass M > 0. Test orbit has nonzero specific angular momentum h; an instantaneous positive mass jump delta leaves position and velocity unchanged. Set u=1/r, H=h^2, w(u)=m(1/u). Thus w is nonincreasing. The reciprocal effective radial potential U_M(u)=H u^2/2+Phi(1/u)-GMu, where Phi'(r)=G m(r)/r^2. Its derivative is H u-G(M+w(u)). Hence U_M is strictly convex, in fact H-strongly convex. For each initially bound orbit assume finite positive reciprocal apses a <= b; circle means a=b. Let q=1/r at the jump, a<=q<=b. The post-jump energy is E_new=E-G delta q, and F_new(u)=U_M(u)-E+G delta(q-u).

## Proof: ordering and sharp bound
For a<b, F_new(a)>=0, F_new(b)<=0, F_new(q)<=0. Strict convexity and the behavior at large u imply post-jump apses a' >= a and b' >= b. More precisely, if q=a then a'=a since the derivative there is negative; if q=b, b can become the left rather than right root; otherwise the left root lies in [a,q] and the right root is at least b. At a circle a=b=q, the old derivative is zero, new derivative is negative, and a'=a with b'>a. Positivity and monotonicity of enclosed mass ensure growth of the quadratic dominates near u=infinity, since w is bounded there. A finite positive old left endpoint prevents unbinding under a gain. The same ordering holds for a decrease by reversing the jump, provided both orbits are bound.

Equal endpoint energies yield
H(a+b)/2 = G(M+bar_w(a,b)),
where bar_w(a,b)=integral_0^1 w(a+t(b-a)) dt. The formula at a circle follows from U_M'(a)=0. Let D=(a'-a)+(b'-b). For a gain, the exact identity is
H D/2 = G delta + G(bar_w(a',b')-bar_w(a,b)).
The latter difference is nonpositive because every new interpolated endpoint is greater or equal. Therefore 0<=D<=2G delta/H. In a pure Kepler field this upper bound is exact for every jump. Summing successive gains gives the same inequality with total central growth; a sequence of decreases with bound endpoints reverses it. For mixed signs, total variation of the two reciprocal apses is at most 2G sum |delta_i|/H if every orbit remains bound.

## New two-sided refinement
Suppose that on the full interval covered by the old and new apses there are known nonnegative constants beta<=gamma such that, for x<=y,
beta(y-x) <= w(x)-w(y) <= gamma(y-x).
The interpolated change is (1-t)(a'-a)+t(b'-b), of integral D/2. Thus
beta D/2 <= bar_w(a,b)-bar_w(a',b') <= gamma D/2.
Substitute into the identity to get the sharper, two-sided exact bound
2G delta/(H+G gamma) <= D <= 2G delta/(H+G beta).
Both limits are sharp as a class: w=A-Bu on the affected range, B=gamma or beta, realizes equality; clamp outside the affected range to keep m nonnegative and monotone. If w is differentiable, -w'(u)=r^2 m'(r)=4 pi r^4 rho(r), so any independently justified bounds on that quantity imply the receiver. No derivative assumption is necessary for the finite-difference statement. Knowledge of beta is not inferred from central mass alone. If a uniform beta holds over the full path, the gain-sequence upper bound telescopes with H+G beta. For mixed signs and bound orbits the total variation analogue also holds.

## Initially circular receiver
Initial radius R gives a=b=1/R. For monotone gains totaling Delta M, b_final <= 1/R+2G Delta M/(H+G beta). Therefore the inward reach R-r_peri is at most 2G Delta M R^2/(H+G beta+2G Delta M R). With beta=0 and final local circular speed V at the original radius R, conservation of h gives H=R^2(V^2-G Delta M/R); the bound reduces to 2G Delta M/(V^2+G Delta M/R), reproducing the reported parallel result. This is a bound on orbital reach, not a prediction of the observed rotation curve. The bound is attained for an affine inverse-radius background if each gain occurs at the current left apsis, which stays fixed, and the orbit has enough time to return to it. Example G=1,H=4,beta=gamma=2,u0=2,w=8-2u on the affected range, M=4, delta=3. New apses 2 and 3; sum shift 1 vs Kepler upper limit 3/2, radius shift 1/6.

## Verification and limits
Seeded exact rational JS builds affine enclosed mass profiles, chooses rational new roots, recovers jump radius from the polynomial constant coefficient, and filters invalid jump/central-mass cases. In 842 admitted draws all 2,526 endpoint evaluations match and all attain the refined bound. The two-piece independent rational-potential tests bracket both new roots by exact signs, check ordering and overlap with the two-sided theoretical interval; 320 admitted draws, 35,686 bisection sign checks, with the sharpened upper limit below Kepler in every draw. These interval checks support, but do not replace, the proof. Further 600 exact histories and 1,806 jumps attain the telescoped upper bound. Draw counts are not unique system counts; the deterministic seed allows reproduction. Optional --full provides individual accepted records. The classical effective-potential and energy equations are the ordinary baseline; using endpoint summaries is the BM receiver interpretation, not a novelty or performance claim. Relativity, time-dependent background, non-spherical matter, realistic tracer populations, collisionless distributions, gas and lensing are outside scope. Nothing here establishes a halo-production mechanism, SHGD as physical law, or an explanation of galaxy observations.
