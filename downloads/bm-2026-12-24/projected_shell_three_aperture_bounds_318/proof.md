# Run 318: Sharp three-aperture projected shell compatibility

## Why
Run 317 uses two projected-aperture fractions to bound a spherical exterior-only mass distribution. The next unknown boundary is whether a third aperture can independently take any value in its two-aperture interval once the first two values are fixed. This tests a joint receiver against marginal checks and supplies attained witnesses rather than predetermined physical conclusions.

## Scope and exact theorem
Let a nonnegative finite spherical shell mass measure, normalized to probability, be supported in radii [r_min,r_max], with 0<R1<R2<R3<r_min<=r_max<infinity. The fraction inside the cylinder of projected radius R on a shell of radius r is 1-sqrt(1-(R/r)^2), by spherical cap area. Set x=1-sqrt(1-(R1/r)^2), a=x(r_max), b=x(r_min), q=(R2/R1)^2, p=(R3/R1)^2. Write F_j(x)=1-sqrt(1-j*x*(2-x)). All functions are smooth on [a,b], and 1<q<p. The receiver knows m=E[x], n=E[F_q(x)] and asks for sharp bounds on E[F_p(x)]. The total mass is assumed known for these normalized fractions.

If a=b or m is an endpoint, the measure is concentrated at one radius. Otherwise compatibility of (m,n) is exactly F_q(m)<=n<=L_q(a,b;m), where L_j(l,r;m) is the linear interpolant of F_j at l,r evaluated at m. At the lower boundary strict convexity forces the point mass m; at the upper boundary it forces the endpoint mixture.

For an interior n, there are unique t in (m,b) and u in (a,m) with
L_q(a,t;m)=n=L_q(u,b;m).
The mixture on {a,t} with mean m attains the lower third-aperture fraction L_p(a,t;m); the mixture on {u,b} attains the upper fraction L_p(u,b;m). Every intermediate fraction is attained by mixing these two measures, since the first two moments remain fixed. The root searches are scalar monotone bisections. This is an exact joint interval; not merely the intersection of independent pairwise checks.

## Proof
F_j'(x)=j(1-x)/sqrt(1-j*x*(2-x)), and F_j''(x)=j(j-1)/(1-j*x*(2-x))^(3/2)>0. For fixed a<m, L_q(a,t;m)=F_q(a)+(m-a)(F_q(t)-F_q(a))/(t-a) increases strictly with t from m to b by strict convexity. For fixed b>m, L_q(u,b;m)=F_q(b)-(b-m)(F_q(b)-F_q(u))/(b-u) decreases strictly with u from a to m. Thus both roots exist and are unique for an interior n.

The ratio G=F_p''/F_q'' equals p(p-1)/(q(q-1)) times [(1-q*x*(2-x))/(1-p*x*(2-x))]^(3/2), which is strictly increasing, since x*(2-x) increases and the inner ratio has positive derivative with respect to x*(2-x).

For the lower certificate choose h(x)=F_p(x)-A-B*x-C*F_q(x), with h(a)=h(t)=h'(t)=0. Solving gives C=[F_p(a)-F_p(t)-F_p'(t)*(a-t)]/[F_q(a)-F_q(t)-F_q'(t)*(a-t)]. By Taylor's integral remainder C is a strictly positive weighted average of G over (a,t), weights (s-a)*F_q''(s). Hence G(a)<C<G(t), h'' changes sign exactly once in (a,t), and h''(t)>0. The function h already has three zeros counted with multiplicity, a and double t. Another distinct zero would imply at least two distinct zeros of h'' by Rolle's theorem applied with the double root, contradicting the single crossing. Thus h is strictly positive on [a,b] apart from a,t: it is positive on both sides of t locally, and cannot change sign elsewhere. Taking expectations proves E[F_p]>=A+B*m+C*n with equality on the lower witness.

For the upper certificate use h(b)=h(u)=h'(u)=0. Now C is a weighted average of G over (u,b), weights (b-s)*F_q''(s), so h''(u)<0 and h'' has exactly one zero in (u,b). The same zero-count argument proves h<=0 everywhere, with equality exactly on {u,b}. Taking expectations proves the upper bound. This is an elementary two-moment extremal argument from the curvature ratio, not an assertion of novelty over classical moment-space methods.

## Implementation and adversarial verification
The runnable JS below constructs the two principal witnesses, checks both reproduce the known second fraction and contain the known mean, checks sampled arbitrary five-shell mixtures, evaluates both analytic certificates on 33 points per case, and independently enumerates all three-point supports of a 13-point grid for 2,400 moment pairs. In the latter test the feasible grid extrema must be inside the continuous interval; it is an independent finite comparator, not a proof of the continuum. Boundary cases include endpoint and Jensen/chord equalities. The exact analytic proof establishes the result; the floating bisection is a numerical implementation, not an outward-rounded interval certificate. Results worse than 1e-9 trigger an error.

For radii 4..10 and apertures 1,2,3, the same first fraction 0.01838336317 and second 0.07640700946 admit third fractions from 0.18581750632 to 0.18654441800. Two distinct shell mixtures attain the endpoints. Therefore exact projected fractions at two radii do not identify the third in this model, even with fixed total mass/support. No observational black-hole or galaxy inference is made. Thin shells and spherical projection are ideal geometric controls, not a physical model of halo generation or a new gravity law.
