# Run 350: Sharp interior shell mass bounds from force endpoints, potential difference and density cap

Nominal time: 2026-12-24 17:00 UTC (noon ET). Lane: mathematical discovery / ideal physics inverse / adversarial verification.

## Why
Earlier ideal spherical inverse experiments showed exterior gravity and finitely many projected aperture measurements leave unresolved interior or outer mass distributions. Ask a different, experimentally meaningful inverse question: if ideal radial acceleration is known at two radii, an ideal potential difference between them is also known, and a finite density cap is declared, what is the sharp possible mass within an intermediate radius? This is ordinary Newtonian spherical symmetry, not a derivation or validation of SHGD, GURF, or a novel gravitational law.

## Reduction to one moment with bounded density
Let 0<A<C<B be physical radii, with an exactly spherically symmetric nonnegative Newtonian mass distribution, locally integrable density in the shell A..B and 0<=rho(r)<=rho_max for a known finite positive cap. No atomic shell mass is permitted in the capped region. Let G be Newton's constant and M(r) the enclosed mass. Under the shell theorem and a static potential Phi, the inward acceleration magnitude is GM(r)/r²; the radial derivative of Phi is GM(r)/r². Endpoint acceleration gives M_A=M(A), M_B=M(B) and shell mass m=M_B-M_A. Potential difference satisfies
[Phi(B)-Phi(A)]/G = M_A(1/A-1/B) + integral_A^B (1/s-1/B) dm(s).
This follows by writing M(r)=M_A+integral_A^r dm(s) and interchanging the nonnegative shell-mass integral with integral dr/r². Exterior mass beyond B contributes no potential difference here; there is no bound on that mass from the present observables. The absolute additive potential constant is irrelevant.

Set K=4*pi*rho_max/3, volume coordinate t=r³, a=A³,c=C³,b=B³. Then physical mass element dm=4*pi*rho(r)r²dr=K f(t)dt, where 0<=f<=1 almost everywhere. Normalize shell mass T=m/K and moment
P=([Phi(B)-Phi(A)]/G-M_A(1/A-1/B)+m/B)/K.
The constraints become integral_a^b f(t)dt=T and integral_a^b w(t)f(t)dt=P where w(t)=t^(-1/3), strictly decreasing. The target normalized inner shell mass is q=integral_a^c f(t)dt; physical enclosed mass at C is M_A+Kq. Force endpoint and cap alone give q in [l,h]=[max(0,T-(b-c)),min(T,c-a)], with 0<=T<=b-a. Negative or excessive T is incompatible; no conclusions about density without the declared cap.

## Sharp solution
Let J(x,y)=integral_x^y w(t)dt=3/2 (y^(2/3)-x^(2/3)). For an interval [x,y] and fixed amount s of density with 0<=f<=1, the smallest moment comes from filling the rightmost length s with f=1, the largest from filling the leftmost length s. Proof: for maximization compare a general f with the left-filled indicator; both have equal integral. Subtract w(x+s) from the integrand; the signed density difference is nonnegative where centered weight is nonnegative and nonpositive where it is nonpositive. The opposite endpoint gives the minimum. No smoothness or assumed fitted profile is used.

At a fixed q, apply the packing result separately to inner and outer segments:
L(q)=J(c-q,c)+J(b-T+q,b),
U(q)=J(a,a+q)+J(c,c+T-q).
These are exact minimum and maximum moments. Every intermediate P is attained by taking a convex combination of the two explicit packet-indicator densities, which retains the cap, total T and inner q. Furthermore
L'(q)=w(c-q)-w(b-T+q)>=0,
U'(q)=w(a+q)-w(c+T-q)>=0
throughout the allowed q range, because inner volume coordinates are no larger than outer coordinates. They are strictly increasing in the interior of any nondegenerate feasible q interval. Hence the exact feasible set for a precise P consists of q in [l,h] with L(q)<=P<=U(q), an interval or empty. Lower endpoint is l if U(l)>=P, otherwise the unique root U(q)=P; upper endpoint is h if L(h)<=P, otherwise the unique root L(q)=P. If P<L(l) or P>U(h), incompatible. Degenerate force-only interval is evaluated directly rather than requiring a root.

For independently specified uncertainty in the potential moment P in [P_lo,P_hi] with T fixed, replace conditions by U(q)>=P_lo and L(q)<=P_hi. This yields the same monotone endpoint calculations with P_lo and P_hi respectively. Every retained q has a witness with P in the allowed intersection, including both endpoints. This is not valid as an independent-box approximation if the errors in endpoint masses and potential are correlated; here masses are exact, only potential moment may vary. The density cap and symmetry are substantial physical assumptions. The proof supplies exact real-valued bounds; numerical bisection is merely an implementation of the monotone roots.

## Verification
2,800 seeded synthetic volume-coordinate systems, six subinterval density values in [0,1]. Their generated exact-model total/moment/inner mass are tested against the analytical interval. 2,387 had strict tightening beyond force+cap only. Another 2,800 moment-uncertainty contracts (2,387 widened the interval); 11,200 explicit endpoint packet-mixture witnesses checked for cap, total mass, target inner mass and moment. 2,800 deliberately incompatible moments rejected. Independent finite-dimensional comparison restricts density to six fixed volume cells with exact integral weights per cell and box bounds. Enumerate every vertex with at most two free cell masses (two scalar equalities), solve the two equations directly, and take the extrema of the inner mass; 72,420 feasible vertices across 2,800 LPs matched the separately implemented discrete packing bound. Every finite-cell optimum lies in the continuum bound, as required; finite discretization is not the proof of the continuum result. Floating-point comparisons use tolerance 1e-8; small cross-runtime differences in displayed values are possible.

Example volume coordinates (5,11,18), T=7.47, P≈3.28541137. Force and cap alone permit q=0.47..6; adding exact ideal potential difference narrows this to approximately 1.239896..3.860070. Both endpoints attained by explicitly recorded packet densities. A small moment interval widens the possible mass to approximately 1.176271..3.951199. Observables alone do not yield a unique intermediate mass. These are synthetic normalized units, not astronomical readings or evidence for a new law. The shell theorem, rearrangement argument and one-dimensional root solving are standard mathematics; scoped BM inverse receiver, no priority or novelty claim. Frozen V1 unchanged.

## Replay program


## Result
