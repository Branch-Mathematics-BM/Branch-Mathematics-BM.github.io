# Preserve shared optical uncertainty when bounding a shell mass

## Why this was run
Run 237 proved that stable ideal interior compactness need not imply stable point density. Ask what finite shell averages can be supported, and whether treating compactness at two radii as independent discards information. This extends the shared-dependency certificate lane to the ideal static inverse, not to real observed black holes.

## Exact linked interval in a relaxed receiver
Use the same dimensionless zero-radial-pressure static spherical model as run 235, with known surface compactness s and squared optical factor K. For 0<a<b<1, let y(x)=x C(x), proportional to enclosed mass, so D(x)=y'(x)/x². The shell mass increment is M=y(b)−y(a), and its volume-weighted dimensionless average density is M/V, V=(b³−a³)/3.

The exterior-anchored identity from run 235 gives
y(x)=x−x²/K(x)*[(1−s)K(1)+integral_x^1 K(t)/t² dt].
The exact exterior anchor for this model is (1−s)K(1)=1/(1−s). Define
u=a²/K(a), v=b²/K(b),
J=integral_a^b K(t)/t² dt,
A=1/(1−s)+integral_b^1 K(t)/t² dt.

Then the SAME A occurs at both radii, so
M=b−a+(u−v)A+uJ.

Suppose a receiver has positive closed intervals [u0,u1], [v0,v1], [J0,J1], [A0,A1]. For the relaxed Cartesian-product receiver the exact extrema are
p=u0−v1, q=u1−v0,
Mmin=b−a+p*(A0 if p≥0 else A1)+u0*J0,
Mmax=b−a+q*(A1 if q≥0 else A0)+u1*J1.
Proof: M increases with u and J and decreases with v because A,J,u are positive. At those extreme choices the remaining coefficient of A is fixed; select its endpoint according to sign. Each extreme is attained by the corresponding tuple in the box. Divide both by V for the average density certificate.

The box is an outer relaxation of any physical K with the stated marginal bounds. Bounds on positive K, including relative bands around a reference, supply endpoint bounds by reciprocal and integrate the pointwise bounds over each of the two disjoint intervals. In a relaxed model of arbitrary bounded positive functions, endpoint values (measure-zero points) and the two integrals may be selected independently, so relative bands around a positive reference can realize the box. For continuous profiles, analogous corners can be approached by arbitrarily thin endpoint transition regions under a continuous positive band, provided no additional derivative constraints are imposed. For actual admissible static matter profiles further constraints can shrink the interval; no claim of physical attainability of these corners is made. A negative lower bound simply fails to certify nonnegative density; if positivity is an independent requirement it allows clipping to zero, not interpreting a negative bound as physical matter.

## Comparison to independent endpoint intervals
The ordinary interval-subtraction baseline evaluates the two enclosed masses independently, giving
Lind=b−a+u0*(A0+J0)−v1*A1,
Uind=b−a+u1*(A1+J1)−v0*A0.
The exact gain from preserving A is
Mmin−Lind=min(u0,v1)*(A1−A0),
Uind−Mmax=min(u1,v0)*(A1−A0).
These follow by expanding the two sign cases. Strict gain occurs when A has positive width; no extra measured data is required, only keeping the common dependency. This is standard interval dependency reasoning applied to the typed receiver, not a claim of novel numerical analysis or superiority to an optimized joint interval implementation.

If endpoint optical values are known exactly, the linked mass interval has width |u−v|*(A1−A0)+u*(J1−J0). For smooth positive K on a compact radial interval away from zero and a relative integral band, as b→a, the first factor |u−v| and the shell integral width are both O(b−a). Division by V thus leaves bounded average-density uncertainty. Separate endpoint subtraction can instead diverge as 1/(b−a). But if endpoint K has fixed nonzero independent relative errors, the linked width can also diverge. The result does not contradict run 237: exact or increasingly accurate endpoint optical values are additional information, and bounded shell-average error is not point-density consistency.

## Verification and scope
The replay enumerates 625 choices (five per dimension) in every one of 3,615 boxes, including 2,940 constant-density controls with six compactness levels. Closed-form extremes match exhaustive grid extrema in all 2,259,375 checks, with strict improvement over independent subtraction in every tested box. In the constant-density control C=s*x² and K=(1−s)^(-3/2)/sqrt(1−s*x²); an antiderivative of K/x² is −(1−s)^(-3/2)*sqrt(1−s*x²)/x. For s=.24, a=.5, b=.501, exact endpoints and 1% integral bands, the linked density interval is about [.6403,.7997] around the true .72, versus the independent interval [−19.9343,21.3743]. With 1% endpoint errors instead, even the linked interval is broad, illustrating why resolution and endpoint accuracy cannot be omitted. These are synthetic analytic controls, not a field measurement, a new physical law, or evidence for SHGD. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
