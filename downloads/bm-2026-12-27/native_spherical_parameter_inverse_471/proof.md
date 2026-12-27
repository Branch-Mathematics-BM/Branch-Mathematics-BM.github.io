# Native spherical response: exact inverse, two-reading forecast envelope, and instability (run 471)

## Why

The native static SHGD trial law can mimic a flat rotation interval, but the mechanism selecting its history parameter is incomplete. Before viewing a genuinely unused observational sample, determine what ideal exterior readings could identify, what they could falsify, and which predictions would merely be calibration. This advances unified foundations, independent physical comparison, adversarial verification and the four-framework derivation plan. The trial is separate from compact AeST flux matching.

## Contract and established comparison

Assume a fixed isolated spherical exterior with constant enclosed baryonic mass M>0 and response scale A=a0>0, 0<=b<=1. The b=0 boundary is the simple MOND comparator (not necessarily available for a positive native cutoff). Use exact positive radii and circular speeds, g=v^2/r, z=g r^2, m=GM, B=bA. The trial law mu_b(g/A)=(B+g)/(A+g) gives z(g+B)=m(g+A). Equivalently z=m+N/(g+B), N=m(A-B)>=0. These are scalar idealized exterior data, not arbitrary interior disk rotation curves; both g and z derive from the same radius and speed. Famaey and Binney (2005), Eq. (3), Sec. 3.2, https://arxiv.org/pdf/astro-ph/0506723, contains the b=0 comparator and discusses mass-to-light ratio/scale degeneracy. Ordinary rational interpolation and linear systems are established techniques; no novelty claim for those methods.

## Exact inverse

If A is independently pinned, use two readings (g1,z1),(g2,z2) at distinct g. Define D=z1(g2+A)-z2(g1+A); on a valid curve D=m(g1+A)(g2+A)(1/(g1+B)-1/(g2+B)) is nonzero even when b=1. Then B=[z2*g2*(g1+A)-z1*g1*(g2+A)]/D, m=z1(g1+B)/(g1+A). Reject if physical inequalities fail or D vanishes. One reading cannot identify both m and B without another constraint.

If A is unknown, sort three distinct accelerations g1<g2<g3. Constant positive z identifies m=z and Newtonian b=1, but every positive A=B fits, so A is not identifiable. Otherwise a valid non-Newtonian curve has N>0, strictly descending z, strict convexity z''=2N/(g+B)^3. Set d=(z2-z1)/(g2-g1), e=(z3-z2)/(g3-g2). Necessarily d<e<0. Direct divided differences give d=-N/[(g1+B)(g2+B)] and e=-N/[(g2+B)(g3+B)]. Thus B=(e*g3-d*g1)/(d-e), m=z1+d(g2+B), N=-d(g1+B)(g2+B), K=mB+N, A=K/m. Valid iff m>0, B>=0, K>0, K>=mB. Strict native B>0, if required, excludes B=0. These tests are sufficient by substitution into the three equations. If equal g has different z, reject immediately; otherwise repeated readings add no rank. If all triples are consistent with a single Newtonian curve, same m and arbitrary A. Nonconstant accepted triple gives unique exact parameters, and every further point is a genuine conditional prediction at the same exterior law, tested by residual z(g+B)-mg-K=0. At a fixed radius solve the unique positive g from r^2*g*(g+B)=m(g+A). Cramer's rule on columns (g,-z,1), RHS gz, gives an independent exact route. The determinant is nonzero on non-Newtonian valid triples because the z vs g points are not collinear. A zero-residual triple is a fit, not independent evidence.

## Sharp two-anchor envelope without A

For g1<g2, positive z1,z2, equal z permits only Newtonian response (two nonconstant readings cannot agree); z1<z2 rejects. For z1>z2, d<0. The complete feasible parameter family is B in [0,L), where L=z1/(-d)-g2=(z2*g2-z1*g1)/(z1-z2). Feasible iff L>0; exclude zero if strict B>0 is required. Every B in this interval gives m=z1+d(g2+B)>0, N=-d(g1+B)(g2+B)>0, A=B+N/m>B. Conversely every valid fit must have this form. The residual parameter is real, not an artifact of an optimizer.

At a stipulated target acceleration x>0, the predicted z is exactly
z_B(x)=z1+d(x-g1)(g2+B)/(x+B).
Its B derivative is d(x-g1)(x-g2)/(x+B)^2. Therefore it is strictly decreasing outside the anchor acceleration interval, strictly increasing inside it, and constant at the anchors. The endpoint values at B=0 and B=L give the sharp range; L is excluded because m=0 (A diverges), while zero is included in the comparator-extended family. This is a full family forecast, not error bars on a best fit. In particular, for a third acceleration outside the anchors, a nonconstant positive third z fits iff z_L(x)<z3<=z_0(x). For an interior target, the inequalities reverse with the appropriate endpoint flags. An exact third receipt pins B unless it coincides with an anchor. At fixed radius r, g solves r^2=z_B(g)/g, with z_B(g)/g strictly decreasing in g. All physical curves cross the same two anchors; for a fixed target radius the g values are inside or outside the same anchor acceleration interval across all B. The same endpoint ordering therefore gives sharp g (and v=sqrt(gr)) bounds. The m=0 endpoint is used only as a mathematical limit of z=m+N/(g+B), never as a physical zero-mass fit.

Example: (g,z)=(1,4),(2,3) gives B in [0,2). At g=4, z in (2,5/2]; at g=1/2, z in (24/5,6]; at g=3/2, z in [10/3,24/7). B=1 yields m=1,A=7,N=6. These are dimensionless synthetic units, not astronomical measurements.

## Conditioning and physical scope

Write C=e-d>0. B=-d(g3-g1)/C-g3. Holding first two readings exact, increase z3 by eta; C' = C+eta/(g3-g2), so B'+g3=(B+g3)C/C'. Exact inverse is ill-conditioned as C approaches zero. Explicit family m=A=1, B=1-epsilon and g=(1,2,3): C=2epsilon/[(1+B)(2+B)(3+B)]. Adding eta=C/10 to the third z changes B to (B+3)*10/11-3, still admissible for the six tested epsilons, and tends to 7/11 while original B tends to 1. A change tending to zero in readings induces a finite change in inferred B and A. A larger eta=C/2 yields an inadmissible B in these examples. Thus exact identifiability is not stable uniformly near Newtonian response, even with exact g in the perturbation contract. Real radius/speed errors move g and z jointly; do not interpret this one-coordinate perturbation as independent observational error.

Implementation: branch on Newtonian/unique/rejected, preserve the two-anchor interval until the next admissible reading, check exact residual rather than a score. A GURF output is a feasible parameter/prediction fibre; a BM handoff can carry its typed anchor receipt and conditional checks; a PM guard requires the same isolated exterior, fixed mass, common law and independently designated calibration/holdout. SHGD supplies only the candidate interpolant here; none of the other frameworks establishes its physical truth. An externally fixed A or independently measured M/H changes the prediction contract; no empirical data or unseen holdout was viewed in this run. No history-to-H map or relativistic completion inferred.

## Replay verification

Two independent exact BigInt rational solvers (closed divided differences and determinant/Cramer) agree on 21,920 triples including 1,920 generated and 20,000 arbitrary positive-reading triples. 1,440 known-A two-anchor recoveries; 5,760 held-out exact and 5,760 deliberately perturbed fourth-point checks. Of 20,000 arbitrary triples only 1,000 admitted (200 Newtonian); 11,660 rejected by their first pair; 6,340 nonconstant feasible initial-pair third-envelope comparisons agree. 15,810 exact intermediate pair-family predictions; 1,581 fixed-radius endpoint/midpoint comparisons and equation residuals in floating point (not exact arithmetic). Six near-Newtonian perturbation scales reproduce instability. Full record includes generated, arbitrary, pair and fixed-radius rows; compact excludes records. Both full replays exactly matched (2,828,546 ASCII bytes), and their compact projections matched the separate compact run. No raw human conversation or private sources in artifacts.

## Replay

Run node replay.js or node replay.js --full.
