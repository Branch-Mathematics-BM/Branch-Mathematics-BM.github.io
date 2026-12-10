# Exact affine Jordan recovery: the oscillatory sector vanishes, and parity sharpens the orbit bound

10 December 2026. Additive Branch Mathematics note; frozen V1 unchanged.

Let U=exp(hN), where N is a finite real nilpotent matrix and h is nonzero. Let R be globally α-Hölder on the entire native vector space, 0<α≤1, with values in a finite-dimensional real code. The affine update is F(z)=Az+b. This note concerns global regularity and an affine update. It does not solve the separate unrestricted scalar minimax.

## 1. An exact encoder cannot use any eigenvalue except 1

Assume R(Ux)=F(R(x)) exactly. Since U fixes 0, write r=R−R(0); it obeys r(Ux)=Ar(x). Project onto the generalized eigenspaces of A (complexifying if needed). The off-unit-circle components vanish by the previously established spectral separation: forward native orbits grow at most polynomially, as do backward ones, while powers of a stable matrix forward and powers of an unstable matrix backward decay exponentially up to a polynomial. Stable eigenvalue zero is covered by iterating the recurrence forward from U^(-n)x; no inverse of A on that space is needed.

On a generalized eigenspace for |λ|=1 with λ≠1, first quotient by the image of A−λI. The resulting encoder obeys the same global Hölder condition and the exact update is multiplication by λ there. Such an encoder is invariant under every translation by v=Nw, as follows. Let Q be any nilpotence bound with N^(Q+1)=0. For Q≥1 choose coefficients c_0,...,c_Q such that the sum of c_j j^k equals 1 for k=1 and zero for every other k from 0 to Q. These are ordinary Vandermonde or finite-difference weights. Then, for every L>0,

    v = sum_j exp(j L h N) [c_j w/(Lh)].

Take L to be a positive integer. For any base y, the increment along the j-th summand is bounded by K||c_j w/(Lh)||^α, by moving the increment back by U^(-jL) and using |λ|=1. The sum tends to zero. If N=0 the invariance is immediate.

Because Ux−x lies in im N, the quotient encoder is both unchanged and multiplied by λ under U. It is therefore zero. Its unquotiented component takes values in im(A−λI); restrict A to this smaller invariant subspace and repeat until the image is zero. In particular even arbitrarily large oscillatory Jordan blocks cannot carry any nonconstant exact output. Only the generalized eigenspace at 1 can survive after centering.

## 2. Comparing opposite times removes the highest even native power

On the surviving space put J=A−I; it is nilpotent. On a fixed trajectory x, r(U^n x)=A^n r(x) is a polynomial of n, including for negative integers. The native forward bound forces its degree to be at most αq, where q is the degree of exp(thN)x. In addition, the highest nonzero **odd** power of the code polynomial has degree at most αq_odd: subtract the values at n and −n, and apply the Hölder inequality to the corresponding native displacement, whose highest odd degree is q_odd. If that displacement is identically zero, the odd part of the code polynomial is zero.

A concrete consequence: **if N³=0 and α<1, every exact finite-dimensional affine encoder is fixed along each orbit**, even for nondiagonalizable A. At any x the ordinary degree bound gives code degree ≤1 (since 2α<2); the opposite-time bound gives odd degree ≤α<1. Thus the code polynomial is constant. In particular R factors through the quotient by im N, by applying the same finite-difference argument with identity update. This is stronger than using only one-sided growth, which ceased to rule out linear code motion at α=1/2. The endpoint α=1 cannot be included: for the unit length-three Jordan chain with h=1, R(x)=(x_2,x_3) obeys the nonconstant update F(z)=(z_1+z_2,z_2) and is globally Lipschitz.

Separately, for arbitrary finite nilpotent N, a **globally bounded exact encoder** is fixed along each orbit for any α in this contract: by part 1 its centered code trajectory is polynomial and bounded on the integers, hence constant.

## 3. Local quantitative version for a fixed square-zero code update

Assume N³=0, J²=0, and A=I+J. Suppose R is globally α-Hölder, α<1, and the closure defect is bounded by δ at every native input. Center at R(0): the new recurrence error is bounded by ε=2δ (the original error at zero is a constant term). For every integer n≥1,

    ||J r(x)|| <= K (2 |h| ||Nx||)^α n^(α−1)/2
                  + ε [1 + ||J|| n/2].

Indeed, telescope the centered recurrence both forward and backward. The summed error is bounded by ε(2n+||J||n²) because the forward powers use exponents 0,...,n−1 and backward powers use −1,...,−n. Subtract the two orbit equations: the code term is 2n J r(x), and the two native points are exactly 2nhNx apart. Taking n=ceil(δ^(-1/(2−α))) for 0<δ≤1 shows that on each fixed bounded native set the one-step centered code drift is O(δ^((1−α)/(2−α))). This is an upper estimate, not a claim that the quantitative exponent is sharp or extends to higher code blocks.

## Context and replay

The off-circle part and the finite-difference idea were used in earlier BM notes. Classical context: [Fornberg, finite-difference formulas](https://people.sc.fsu.edu/~jburkardt/m_src/differ_arbitrary/fornberg.pdf) and [Beyn and Rottmann-Matthes, dichotomy and boundary-value estimates](https://sfb701.math.uni-bielefeld.de/preprints/sfb05016.pdf). The new scope here is elimination of all exact oscillatory generalized eigencomponents and the opposite-time argument for sub-Lipschitz regularity on length-three native chains. No priority claim.

Run `python3 verify_jordan_parity.py`. The replay checks the rational stencil identity across chain lengths and times, the opposite-time equality, the Lipschitz counterexample and the telescoping constant with independently generated exact recurrence errors. The replay checks the algebra, not the analytic limiting steps.
