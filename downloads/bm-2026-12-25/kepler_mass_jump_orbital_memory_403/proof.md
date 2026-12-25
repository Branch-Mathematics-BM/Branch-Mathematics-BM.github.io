# Run 403: Sharp orbital-memory receiver for positive Kepler mass jumps

## Why
Integrate and extend the December 24 parallel BM research example in which two equal central mass increments produce distinct final tracer orbits despite identical final source mass. Find exactly what final orbital eccentricities can occur when the amounts of mass increase are known but their orbital phases are not. This is a controlled mathematical test of path dependence under classical gravity, not evidence of a new gravitational law.

## Model and exact receiver
Use Newtonian central point mass with gravitational parameter mu=GM>0. A massless test particle moves on a bound noncollisional orbit with nonzero conserved specific angular momentum h. At finitely many instantaneous central mass increases delta_j>0, position and velocity are continuous; the time between increments is unconstrained and can include whole revolutions. The increments are changes in gravitational parameter, not matter flux. Define the scaled eccentricity vector A=v cross h - mu rhat, with h the angular momentum vector; the usual eccentricity is |A|/mu. Let q0=|A0|<mu0. Between jumps A is conserved; at jump j with direction n_j=rhat,

A_j = A_(j-1) - delta_j n_j, mu_j=mu_(j-1)+delta_j.

The identity follows directly by keeping position and velocity fixed in the vector definition. Energy changes by -delta_j/r, and hence each subsequent orbit is still bound. A nonzero angular momentum prevents radial collision. Every polar direction on each new ellipse is reached in finite time, so each n_j can be chosen freely by waiting; independently choosing angles does not require negative time. No fixed deadline, finite rate growth or observational inference is assumed.

For a given previous magnitude q, the range of |A-delta n| is exactly [|q-delta|,q+delta], by the triangle inequality and continuous rotation of n. If previous magnitudes form all of [L,U], the new range is

[L',U'] = [max(0,L-delta,delta-U), U+delta].

Indeed the continuous image of the connected domain [L,U] x [0,pi] is an interval; maximizing and minimizing the distance to the circle gives the stated endpoints. Thus starting from [q0,q0], the receiver is a two-scalar interval with O(n) updates. The closed form is particularly simple: put S=q0+sum_j delta_j, M=max(q0,delta_1,...,delta_n). Then

q_final in [max(0,2M-S), S] exactly,
e_final in [max(0,2M-S)/mu_final, S/mu_final].

To prove by induction, U=S, L=max(0,2M-S). The update substitutes to max(0,2M-(S+delta),2delta-(S+delta)), hence the same expression with M'=max(M,delta). S<mu_final follows from q0<mu0, so the entire interval is physically bound. Equivalently the scaled eccentricity vectors are sums of sides of freely oriented fixed-length polygons; the longest side controls the nonzero floor. Only the final magnitude is claimed; the initial A direction is fixed but no angle constraint is imposed on its successor.

Constructive attainability: store the interval for each prefix. For desired final magnitude t in the last interval, select previous magnitude p in [L,U] intersect [|t-delta|,t+delta], e.g. the maximum of its lower endpoints. The intersection is exactly nonempty by the recurrence. Reverse backtrack to q0 and then pick each polar angle from the cosine law (zero-side cases are immediate). The resulting phase sequence is realized by waiting on successive Kepler ellipses. This uses O(n) arithmetic for magnitude backtracking; it does not encode a time-optimal trajectory.

At fixed h and final mu, the apsidal radii are h^2/(mu+q) and h^2/(mu-q), so the interval gives exact conditional extrema of each. The periapsis decreases and apoapsis increases as q increases. A final circle after given positive increments is possible iff 2M<=S. For an initially circular orbit, any single jump has forced e=delta/mu_final, while two equal increases permit both final e=0 and the maximal total-jump magnitude. No need for a rotation-dependent source force, and no claim that gravity itself stores an extra physical state.

## Exact worked reproduction and extension
Set mu0=1,h=1, initial circular radius1 and q0=0. Take delta1=delta2=1/2. After first jump the orbit spans radii 1/2 and 1. If the second jump is at first periapsis, the final mu=2, q=0, e=0, both apsidal radii 1/2, E=-2. At the first apoapsis, mu=2,q=1,e=1/2, apsidal radii 1/3 and 1, E=-3/2. These are exact independent rederivations of the parallel December 24 example. More generally first increment a and second b from this circle give sharp e_min=|a-b|/(1+a+b), e_max=(a+b)/(1+a+b). If the same known total is divided into many increments, circularization is possible precisely when no individual increment exceeds half of the total. Example in a common mass unit: increments 1,1,7 force q>=5; increments 2,3,4 with the same total 9 allow q=0; both reach q=9. If the initial q0=4 and increments 1,2 total 3, q>=1; increments 2,2 permit zero. Knowing total added mass alone can therefore fail to bound the sharp minimum unless the individual amounts are retained.

## Verification
Exact quarter-unit grid: every sequence of one through six increments in quarter-unit lengths {1,2,4,8} and initial q in {0,4,12} (same units), 16,380 contracts. An independent discrete dynamic program computes reachable integer-grid magnitudes by explicitly testing the triangle inequalities for every candidate, then compares to closed interval and backtracking. For integer-unit endpoints and requested grid magnitudes, the backtracking intersection endpoints are also integer-unit, so this grid oracle checks all grid values for each finite contract. 468,285 grid comparisons, 450,084 constructive paths, 2,580,208 verified triangle steps, 15,646 zero floors and 734 strictly positive floors. Eighty-one final increments dominate all earlier lengths. Continuous theorem proved above, not inferred from enumeration.

Independent rational physical replay with h=1: choose exact rational Cartesian unit vectors via stereographic parameterization; from current mu,A and n compute inverse radius u=(mu+A dot n), radial velocity -A dot tangent, tangential velocity u. Compute E=|v|^2/2-mu/r directly; update mu,A and verify same position, velocity, energy jump, conic identity |A|²=mu²+2E, fixed energy between jumps and sharp magnitude range. 750 seeded histories/4,097 actual mass jumps; 4,097 velocity checks, 8,194 energy and 8,194 conic checks, and every resulting magnitude in the sharp interval. For 256 positive pairs of jump amounts, independent exact energy calculation at both initial apses verifies eccentricity and two turning points (1,536 checks). The rational-phase replay samples legal angles, not a proof of full continuous reachability; the interval proof supplies that guarantee. Compact output is deterministic; --full emits detailed interval endpoints/witnesses and rational physical histories.

## Limits and comparison
Classical Kepler eccentricity-vector mechanics plus elementary polygon geometry, not historical priority or new physics. This receiver abstracts the set of possible magnitude outcomes only under unrestricted phase choice. For a named physical time or a deadline, one must retain state/phase; equal final source masses give equal instantaneous central force at every common radius but may leave different particle trajectories. No result on collective self-gravity, non-spherical mass, continuous finite-rate growth, relativity or actual galactic observations. The broader fixed spherical background bound in the December 24 parallel research remains a separate verification task. The proof and software are additive to frozen V1.

## Reproduction
Node.js; exact rational and integer calculations, deterministic seed. Run normally for summary or with --full for detailed ledgers.
