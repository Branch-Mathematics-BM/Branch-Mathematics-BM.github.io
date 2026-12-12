# Exact all-time threshold checks for two decaying real modes

Additive research. Frozen V1 is unchanged. The calculations use ordinary
Markov-chain and spectral algebra. See [Rabin's probabilistic-automata
baseline](https://doi.org/10.1016/S0019-9958(63)90290-0) for stochastic
actions and cutpoints, not for a priority claim about these worked examples.

## Use and assumptions

A receiving Tree asks if the conditional probability of failure F, given
scope A, ever exceeds q. Fix the initial law, a single time-homogeneous
kernel, the receiver, and the rational threshold q. Require F to be a
subset of A and separately certify positive mass of A at every finite step.
If P(F)-q P(A) has a certified rational spectral expression of the form
s(n)=c+a*l^n+b*m^n with nonzero rational l,m of magnitude less than one,
its supremum is exactly computable over all finite n>=0. It can check a
fixed threshold or an unconditional error/mass bound; it does not infer
the model, estimate probabilities from data, or return every reachable law.
Zero modes can be handled separately at step 0, and equal modes combined.
Repeated-root polynomial factors, complex modes, more than two observed
decaying modes, switching among kernels, and observation-based control are
outside this result.

## Proof

First take 0<m<l<1. Dividing the first difference s(n+1)-s(n) by l^n
leaves A0+B0*(m/l)^n, with A0=a*(l-1) and B0=b*(m-1). This expression is
constant or monotone in n. If its sign at n=0 and its limiting sign are
opposite, find the first integer k where it vanishes or reaches the
limiting sign, by doubling and then binary search using only rational
arithmetic. Termination follows from absolute convergence and A0 != 0.
The extrema on the closure of the sequence are among n=0, n=k, n=k+1
(the second covers a tying next point), and the limit c. Otherwise the
sequence is monotone, allowing an initial zero difference, and the first
and limiting values suffice. For signed modes split n into even and odd:
each subsequence uses the positive squared bases. If those coincide the
subsequence has one mode and is monotone. Apply the procedure on both
subsequences. This is an exact decision for a *weak* upper or lower
bound, not a blanket test of strict inequality or finite attainment when
only a limit is on the threshold. Search uses exact powers; no claim is
made that arithmetic cost is logarithmic in bit complexity.

Because P(A)>0 at finite steps, P(F|A)<=q is equivalent to s(n)<=0 at
each of those steps. The supremum test is exact even if the limiting
margin is not attained; a positive limiting margin implies a finite
violation. If A has zero mass at a finite step, the ratio is undefined,
not zero. When the kernel is strictly positive and A is nonempty, every
step n>=1 gives A positive mass; check the initial law separately.

## Why the receiver can be checked even without a finite hull

Let pi=(1,1,1)/3, u=(1,-1,0), v=(1,1,-2), and let the positive row
stochastic kernel be 11^T/3+uu^T/4+vv^T/24. The vectors u,v are orthogonal
and have eigenvalues 1/2,1/4. Start at pi+(u+v)/12. At step n the law
is pi+(x*u+x^2*v)/12 with x=2^(-n). In the affine coordinates (x,y),
the linear functional y-2*x0*x is uniquely minimized at each orbit point
x0 (and at the limit 0 for x0=0), because adding x0^2 gives (x-x0)^2.
The compact orbit plus limit has compact convex hull. Its infinitely
many exposed points rule out any exact finite polytope for the full hull.

Nevertheless, for failure in states 1 or 2 (states indexed 0,1,2), in
full scope, risk is 2/3+(x-x^2)/12. A first/last-only check sees 2/3,
but the exact worst risk is 11/16 at step 1. A receiver can check its
specific threshold without representing that infinite hull. The three
coefficients for the threshold plus the two bases and the scope proof are
sufficient for this calculation under the declared model; they do not
replace proof of the representation or the conditioning assumptions.

## Replay

Run python3 two_mode_check.py (standard library). It uses 858 exact
conditional threshold comparisons against direct matrix multiplication and
1,296 exact signed-mode tests against direct summation. The test baselines
check monotonicity of each remaining tail rather than assuming that a
finite prefix captures the extrema. The proof, not the tests, supplies
the infinite-horizon guarantee under the stated assumptions.
