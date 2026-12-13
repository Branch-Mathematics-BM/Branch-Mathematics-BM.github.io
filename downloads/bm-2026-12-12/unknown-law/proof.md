# How many observations certify an affine law?
Additive research, not an edit to frozen V1. We use noiseless point
queries on the full cube F_q^n, for q=2 or 3, with deterministic,
scalar field-valued output. The algorithm must be exactly right, not
merely confident. The assertions below are for this contract only.

## Result

Give every function its reduced polynomial representation (individual
exponents from 0 to q-1). If it is externally guaranteed that the
total degree is at most d, let N_d count the exponent vectors in
{0,...,q-1}^n whose sum is at most d. Assume d>=2 and the class contains
a nonaffine function. Exactly N_d point queries are needed in the worst
case both to identify the law and to decide whether it is affine.
The lower bound applies even to adaptive deterministic queries. If
the trusted promise is already affine, n+1 queries identify the law
and zero are needed to decide the promised property. Without a degree
promise, the exact worst-case budget is all q^n points.

## Proof

The reduced monomials are independent as functions on the cube:
successively use that a univariate polynomial of degree less than q
vanishing on all q field elements is zero; or use invertibility of the
product evaluation basis below. The degree-at-most-d space therefore
has dimension N_d.

For the upper bound, query at the grid points with nonnegative
canonical coordinates whose sum is at most d. Use basis
B_b(x) = product_i binomial(x_i,b_i), interpreted over F_q through
the falling-factorial polynomial; denominators b_i! are invertible.
Its leading monomials have nonzero diagonal coefficients. Ordered by
total degree with any same-degree tie order, evaluations at these
points form a triangular matrix with diagonal 1: B_b(a)=0 when some
b_i>a_i, and distinct points of equal total degree have such a coordinate.
Back substitution identifies the polynomial and hence the affine verdict.

For the lower bound follow the adaptive algorithm on the identically
zero oracle. Suppose it stops after k<N_d distinct queries at Q.
If Q affinely spans F_q^n, then no nonzero affine polynomial vanishes
on Q. The k homogeneous evaluations have a nonzero kernel on the
N_d-dimensional space, so that kernel contains a nonaffine law.
If Q does not affinely span, choose a nonconstant affine form L
vanishing on Q (including the empty case). For q=3, L^2 vanishes on
Q and is nonaffine, as seen by restricting to a line on which L
ranges over F_3. For q=2, nonaffine cases have n>=2. Choose an affine
form K with independent linear part; LK vanishes on Q, and is
nonaffine, as an invertible affine coordinate change makes LK the
product of two coordinates. Thus the same transcript always has a
nonaffine completion. The zero law and the completion require
different answers. For full degree the degree space is all functions
and N_d=q^n; equivalently one unqueried point may differ. Identifying
the law has at least the same lower bound on the larger promise class.
With an affine promise alone, the values at 0 and each e_i specify
all coefficients; fewer evaluations cannot distinguish all coefficients.

## Why it matters for a continuing Root

Take two binary coordinates (x,y); the receiver sees x. Compare
T0(x,y)=(0,y) with T1(x,y)=(xy,y). Sampling the three inputs (0,0),
(0,1),(1,0) cannot distinguish these actions. T0 has two exact
continuing classes, one per current observation, since the next
observation is always 0. T1 has three: the x=0 class can still
merge, but (1,0) and (1,1) yield unequal next observations. A perfect
affine fit on the samples can therefore understate exactly how much
information is needed after the update. This is an example of the
receiver consequence, not a speed benchmark.

With ten inputs the proven degree-two budgets are 56 binary and 66
ternary queries, versus 1,024 and 59,049 unrestricted. These are
point counts, not runtimes. A promise must be justified separately;
a fit on the queried points does not prove it. The result is
standard finite-field interpolation and indistinguishability applied
to an architecture decision, not a priority claim. Approximate
randomized checking under distance promises is a different contract;
compare [Blum, Luby and Rubinfeld's original self-testing paper](https://people.csail.mit.edu/ronitt/papers/selftestcorrect.pdf).
Restricted reachable sets, noise, side access to source code, and a
receiver decision that can be certified without deciding affinity
for the whole model are outside the bound.

## Reproduce

Run python3 verify_query_budget.py (standard library). A Newton-basis
calculation is compared against direct monomial models, and independent
ranks in the monomial basis check the existence of both completions
for small observation subsets. The continuation example is checked
by direct partition refinement. Test counts are in results.txt.
