# Run 369: Exact joint circular-speed and epicyclic receiver for monotone Lipschitz spherical density

Nominal time 2026-12-25 02:30 UTC. Lane: unified foundations, mathematical discovery and adversarial physical inverse-model testing. Synthetic ideal Newtonian spherical model only; frozen V1 unchanged.

## Why

Several earlier ideal spherical-shell receivers used force, potential or transit measurements. Circular speed alone constrains enclosed mass at each measured radius, but not the local density between radii. The radial epicyclic frequency of a near-circular orbit provides a different local constraint. Test what can be inferred when the same spherical profile must satisfy all such readings under an explicitly declared smoothness/monotonicity bound. Seek an exact shared-boundary receiver rather than independent shell checks or an assumed halo law.

## Model and classical identities

Assume a time-independent Newtonian spherical mass distribution on a shell r_0<=r<=r_n, r_0>0, and conventional small radial epicyclic oscillations about circular orbits. Let t=r^3 and M(t) be enclosed mass. Positive circular speed v_c gives M=rv_c^2/G at measured radii; angular frequency Omega=v_c/r. The effective potential at fixed specific angular momentum L_z is Phi(r)+L_z^2/(2r^2); the circular orbit has L_z^2=r^3 Phi'(r). Its radial second derivative is kappa^2=Phi''+3Phi'/r=r d(Omega^2)/dr+4Omega^2. Substitution of Omega^2=GM/r^3 yields

 kappa^2 - Omega^2 = G(dM/dr)/r^2 = 3G dM/dt = 4 pi G rho(r).

Hence with exact circular speed and an epicyclic squared-frequency interval, each measured radius defines an interval I_i of permitted m_i=M'(t_i)=4pi rho(r_i)/3. Restrict I_i to nonnegative values. The classical identity is standard orbital dynamics, e.g. MIT 8.902 Astrophysics II lecture notes (2023) https://ocw.mit.edu/courses/8-902-astrophysics-ii-fall-2023/mit8_902_f23_lec_full.pdf, derivation of epicycles. This relation is not a new gravity law.

Declare m(t) nonnegative, nonincreasing and Lipschitz with bound ell_i>0 on shell i in the volume coordinate t. A common global bound is the special case ell_i=ell. Shell i width h_i=t_{i+1}-t_i>0, H_i=ell_i h_i, average c_i=(M_{i+1}-M_i)/h_i. Known exact masses imply known c_i; uncertain masses or correlated observational errors would require additional shared constraints and are not treated by this receiver. For ell=0 the special case is constant m and both endpoints equal c. The monotone-density and Lipschitz assumptions are model restrictions, not general consequences of Newtonian gravity.

## Sharp one-shell compatibility

For left and right slopes a,b, delta=a-b. Feasibility is equivalent to

 0<=delta<=H, b+delta^2/(2H)<=c<=a-delta^2/(2H),

alongside nonnegative endpoints. Necessity follows because each m(t_i+s) lies between max(b,a-ell s) and min(a,b+ell(h-s)). Their integrals divided by h give the displayed lower and upper averages. The two bounding piecewise-linear functions are nonincreasing, ell-Lipschitz and share endpoints (delta<=H). Any convex combination of them has the same endpoints, all required bounds, and any average in the closed interval. Thus sufficiency is constructive. Concavity of the mass secants alone requires c_i nonincreasing, but does not check the shared local epicyclic readings or smoothness across shells.

Fix c,H and an interval I=[l,u] for a, temporarily allowing signed slopes for the algebra. Feasible a necessarily lies in [c,c+H/2]. For any such a put E=a-c; solving the quadratics in delta gives

 H-sqrt(H^2-2HE) <= delta <= sqrt(2HE).

Consequently its attainable right slopes form the closed interval
 [a-sqrt(2H(a-c)), a-H+sqrt(H^2-2H(a-c))].

Both endpoint functions are nonincreasing on a in [c,c+H/2] (differentiate on the interior, then extend continuously). Intersect I with [c,c+H/2], obtaining [l',u'] or empty. The right-slope projection is exactly
 [u'-sqrt(2H(u'-c)), l'-H+sqrt(H^2-2H(l'-c))].
There are no holes: the feasible (a,b) set is convex by the two quadratic inequalities and linear inequalities on delta and I, and projections of convex sets are intervals. Intersect with the declared right observation interval, including its nonnegativity restriction. This proves a closed-form exact transfer of the full feasible boundary range, not a bound based on independent endpoint extrema.

For a fixed b, a can lie only in [max(l,b),min(u,b+H)]. Throughout that interval both minimal and maximal achievable c are nondecreasing in a. Thus an independent exact membership test for b uses only the smallest a in the lower average bound and the largest a in the upper average bound, with the interval nonempty. The union of achievable c is connected by continuity. This supplies an integer-arithmetic oracle for rational fixtures.

## Joint receiver and sharp marginals

Starting from I_0, apply the projection shell by shell and intersect with I_{i+1}. Each forward interval is exactly the set of slopes compatible with the entire prefix because transition feasibility depends only on the shared boundary slope. An empty final interval proves no profile in this class exists; a nonempty final interval permits backtracking compatible endpoints and concatenating the explicit one-shell constructions. The resulting density is continuous and nonincreasing, has each shell's declared Lipschitz bound and prescribed mass increment, and reproduces the measured circular and epicyclic frequencies. The mass on the shell is obtained by integrating m from the specified M_0. If a common Lipschitz constant is imposed on all shells, concatenation gives that same global bound. Work in exact real arithmetic is linear in the number of shells, with one interval handoff per shell.

Backward projection follows by substituting (a,b,c)->(-b,-a,-c), using the identical transfer and reversing signs again. Intersect the forward and backward ranges at each knot. Every value in the intersection has both compatible prefix and suffix, glueable at that identical value, so the intersection is the exact marginal density-slope range. Independent choices from all marginal intervals need not be simultaneously feasible. The receiver addresses only the measured shell; it does not establish a specific interior mass distribution, exterior continuation, disk geometry, relativistic effects, or particle identity.

## Explicit counterexamples

In normalized slope units, take observation ranges [0,64] at three knots, c=(10,2), H=(4,4). Each shell alone feasible and both mass secants positive and decreasing. First shell permits shared b in [8,10]; second permits shared a in [2,4]. No joint profile.

Stronger: four knots with observation intervals [39,63],[0,43],[22,53],[18,40], c=(40,28,27), H=(9,16,27). Every adjacent two-shell block has an exact witness: (42.75,35.75,22) for shells 1 and 2 and (28,28,20.75) for shells 2 and 3. Squared rational inequalities verify these endpoints. But any feasible first shell has second-knot slope at least 40-9/2=35.5. Given a>=35.5, second shell's decreasing upper projection gives third-knot slope b<=35.5-16+sqrt(256-32*(35.5-28))=23.5. Third shell requires a>=27. Contradiction. This is an exact example where every adjacent two-shell examination passes, even though all three shells cannot share one law. Positive decreasing mass secants alone pass. Choosing any positive initial enclosed mass and widths corresponding to the H values yields synthetic shell masses and local epicyclic interval data via the above identities. The incompatible observations reject this restricted model class, not Newtonian gravity or any actual astrophysical observation.

## Verification

Closed-form projection proof above is exact. The executable replay uses double-precision square roots, tested against an independent exact integer membership oracle on 1,600 single-shell interval fixtures, 129,600 fixed-right-slope checks (625 numerically near an endpoint, all matching with the stated 1e-8 guard). For 1,400 synthetic chains it implements independent inner exact-grid and outer exact-cell dynamic checks. Inner grid admits only actual integer slope endpoints satisfying the squared inequalities; outer cells retain any two boxes whose delta range intersects [0,H] and whose coarse necessary average bounds can include c (use delta_min^2 and respective extreme a,b). Thus an inner path certifies yes, lack of an outer path certifies no; a remaining gap is unresolved by those independent grids. Marginal projections are similarly bracketed by complete-path inner nodes and outer cell hulls. It makes 661,902 grid edge checks and 15,454 marginal bracket checks: closed-form numerical receiver accepts 842 and rejects 558, independent inner certificates confirm 792 accepts and outer certificates confirm 436 rejects; remaining 172 are unresolved by the original fixed grid, not independent numerical confirmations. All 500 constructed feasible chains (2,471 endpoint witnesses) are included. Among the numerical rejections 104 individually feasible shells and 25 adjacent-two-shell-pass cases fail globally; a finer quarter-unit exact grid independently confirms 10 of the latter with local inner paths and no global outer path (2,796,574 additional edge checks). The explicit three-shell incompatibility also has a separate exact analytic contradiction. No use of grid sampling as proof of the continuous formula.

Replay node replay.js; optional node replay.js --full emits all 1,400 synthetic chain inputs and float projection / exact-grid bounds. There is no measured galaxy data, absolute scale fit, new physical law, numerical-relativity or dark-matter/SHGD conclusion. Real epicyclic inference can depend on geometry and actual measurement uncertainties; this is a restricted ideal mathematical test.
