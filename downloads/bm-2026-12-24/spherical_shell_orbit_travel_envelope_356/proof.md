# Run 356: sharp spherical potential and orbit-transit envelopes

## Why
Run 350 bounded the enclosed mass at a chosen radius from two force endpoints, one potential difference and a declared density cap. A more demanding question is whether a single admissible density profile can simultaneously attain extreme potential at every interior radius, and thus yield sharp bounds on a particle's passage through the shell. This is a test of what a measurement receiver can actually infer about orbital motion rather than an assumption that a halo or a new gravity law has been established.

## Model and constraints
Assume static spherical Newtonian gravity with nonnegative measurable density bounded by a declared positive rho_max on r∈[A,B], 0<A<B. Let t=r³, a=A³, b=B³, K=4πrho_max/3, x=M(A)/K≥0, q=(M(B)−M(A))/K, and f(t)=d(M/K)/dt∈[0,1]. Endpoint force measurements in spherical Newtonian gravity determine x and q. Use w(t)=t^(-1/3), J(s,t)=∫_s^t w(z)dz=3/2(t^(2/3)−s^(2/3)). From integration by parts, the exact measured normalized potential difference d=(Φ(B)−Φ(A))/(GK) gives P=∫_a^b w(t)f(t)dt=d−x(w(a)−w(b))+q w(b). The constraints are mass ∫ f=q and moment ∫ w f=P. For q∈[0,b−a], feasibility is precisely J(b−q,b)≤P≤J(a,a+q), by the outermost and innermost cap-saturated mass arrangements. If q=0 or q=b−a, f is uniquely zero or one almost everywhere in the shell; incompatible moments are rejected.

## Two simultaneous extremizers
For 0<q<b−a, there is a unique u∈[a,b−q] such that J(u,u+q)=P. Indeed this integral decreases continuously and strictly in u between the two feasible moment limits. Define f_middle=1 on [u,u+q], zero elsewhere.

There is also a unique l∈[0,q] such that J(a,a+l)+J(b−q+l,b)=P. This sum increases continuously and strictly in l, since its derivative w(a+l)−w(b−q+l)>0. Define f_tails=1 on [a,a+l] and [b−q+l,b], zero elsewhere. Both profiles satisfy precisely the same supplied mass and potential moment and density cap.

For every continuous convex function ψ of the variable z=w(t), these profiles obey
∫ ψ(w(t)) f_middle(t) dt ≤ ∫ ψ(w(t)) f(t) dt ≤ ∫ ψ(w(t)) f_tails(t) dt
for all feasible f. Proof for the lower bound: draw the affine secant L(z) of ψ between w(u+q) and w(u). By convexity ψ−L≤0 between the secant endpoints and ≥0 outside; on the middle t interval f−f_middle≤0, outside it f−f_middle≥0. The product is nonnegative. The integral of L(w)(f−f_middle) is zero by the two supplied moments, yielding the claim. For the upper bound use the secant between w(b−q+l) and w(a+l), i.e. the endpoints of the empty gap in f_tails. On the gap f−f_tails≥0, outside f−f_tails≤0; the product is nonpositive. Again the affine part cancels. The q=0/full cases are immediate. At either extreme moment both profiles coincide almost everywhere.

This is a bounded-density convex-order envelope. It holds for every convex test function simultaneously, not merely a separately chosen optimizer for one radius. The proof is elementary and self-contained, and no discovery of the general concept of convex order is claimed.

## Potential envelope and orbit transit
For c=r³∈[a,b], the partial normalized potential difference is
V_f(c)=x(w(a)−w(c))+∫_a^b max(w(t)−w(c),0) f(t)dt.
The integrand as a function of w(t) is convex (a positive-part function). Hence V_middle(c)≤V_f(c)≤V_tails(c) at every c, with exactly the two same profiles attaining the bounds everywhere. In particular the measured endpoint potential and both endpoint forces coincide in these extremizers. This is stronger than optimizing each partial potential independently.

Set Φ(A)=0 (a choice of additive constant) and Φ_f(r)=GK V_f(r³). Let E be the conserved specific mechanical energy and L the conserved magnitude of the specific angular momentum of a Newtonian test particle in this central field. For an uninterrupted radial leg through [A,B] with E>max(Φ(A)+L²/(2A²),Φ(B)+L²/(2B²)), every admissible profile permits the crossing: the derivative of effective potential Φ_f(r)+L²/(2r²) is (G M(r)r−L²)/r³, and M(r)r is nondecreasing for nonnegative M and density. The derivative changes sign from nonpositive to nonnegative at most once; the maximum is at an endpoint. The stated energy condition therefore guarantees strictly positive radial kinetic energy everywhere in the shell.

The transit time and absolute angular sweep are
T_f=∫_A^B dr / sqrt(2(E−Φ_f(r)−L²/(2r²))),
Θ_f=∫_A^B |L| dr / [r² sqrt(2(E−Φ_f(r)−L²/(2r²)))].
Both integrands increase pointwise with Φ_f. Therefore the exact sharp minimum and maximum for each output are obtained by f_middle and f_tails respectively. They are attained under the measurable-density contract. Convex mixtures of these two profiles retain the measurements; their potential is linear in the mixing parameter, so each transit quantity varies continuously between its endpoints and all intermediate individual values are attainable. This does not imply the pair (T,Θ) fills a rectangle. It bounds a crossing leg at fixed E,L, not a whole orbital period or apsidal precession when turning radii vary or lie beyond the measured shell. It is not an assertion about relativistic trajectories or event horizons. Extra smoothness restrictions could disallow these bang-bang density profiles and change attainability.

## Implementation and adversarial example
The replay uses normalized units GK=1, two monotone bisections for the shell profiles, and numerical Simpson quadrature for passage quantities. For A=1,B=3, x=1, q=12, and P=5.584929613579103, the filled middle region is t≈[4.73168349,16.73168349]. The filled tails are t≈[1,4.45077424]∪[18.45077424,27]. Both outer normalized potentials are approximately 2.25159628, but at r=2 the potential ranges from approximately 0.63816555 to 1.33326321. At E≈2.41659628,L=0.9, the transit time ranges approximately 1.36837725 to 1.58705208 and angular sweep 0.34805343 to 0.39195471. These are synthetic normalized quantities, not measured physical values.

In 2,600 deterministic random feasible synthetic shell contracts, 10,400 moment/mass equality checks, 106,600 sampled potential comparisons, and 1,492,400 convex secant sign checks pass. All 2,600 show a strict sampled potential range. In 650 contracts covering 1,300 time/angular comparisons all bounds enclose the sampled feasible profile. The largest relative time range in this fixture is approximately 17.8%, with a refined numerical integral also recorded. Six degenerate or boundary moment exercises verify agreement of the two profiles. A separate five-cell constant-density LP oracle enumerates vertices by selecting two free cell masses and assigning the other masses to lower/upper limits (two equality constraints imply at most two free coordinates at a vertex). In 400 finite-cell cases with 4,940 enumerated feasible vertex occurrences, all 29,640 potential checks fit inside the analytic continuous envelope. The finite-cell model is an inner subclass, not an independent proof of continuous sharpness. The exact proof is the secant certificate; all displayed roots and quadrature values are approximate, with floating comparisons. No observed new gravity law, empirical density cap, dark matter inference, or claim of mathematical novelty.

## Replay program


## Result
