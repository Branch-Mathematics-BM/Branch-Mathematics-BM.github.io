# Exact affine updates cannot carry nilpotent orbit motion below Lipschitz regularity

## Classification of the handoff

Let N be any finite real nilpotent matrix, h≠0, and U=exp(hN). The native Branch updates a vector x on the whole Euclidean space by x↦Ux. A finite-dimensional receiver gets a globally α-Hölder code R, 0<α<1, and requires an exact affine update:
```
R(Ux) = A R(x) + b    for every x.
```
Then **R factors through x modulo im N**, and its occupied code values are fixed by the affine update. Conversely every globally α-Hölder code on that quotient is realized with the identity update. Thus the quotient is the complete native information available under this exact contract, regardless of how many code coordinates the receiver buys. This settles arbitrary finite nilpotence depth for this contract, not arbitrary nonlinear updates or merely continuous codes.

## 1. Spectral reduction (included for completeness)

Center r=R−R(0), so r(Ux)=Ar(x). The native powers U^n in both time directions grow at most polynomially, and global Hölder gives a polynomial bound on r(U^n x) at fixed x. Project onto generalized eigenspaces over C, using bounded linear projections. A generalized eigencomponent with |λ|<1 vanishes by applying the n-step update to U^(−n)x then sending n forward; exponential decay beats the polynomial bound, including eigenvalue zero. A component with |λ|>1 vanishes by applying A^(−n) on that generalized eigenspace to r(U^n x) and taking n to infinity.

For a generalized eigenspace on the unit circle with λ≠1, first project its code into the quotient by im(A−λI) on that space. The quotient encoder s obeys s(Ux)=λs(x). Here is a translation fact valid for this scalar unit-modulus update on any quotient code space, including λ=1. Take rational stencil weights c_j for j=0,…,d−1 when N^d=0, satisfying Σ c_j j^k=1 at k=1 and zero at all other k=0,…,d−1 (for d=1 there is no im N to check). For every positive integer L and every w,
```
Nw = Σ_j U^(jL) c_j w/(Lh).
```
For any base point y, the increment of s along any one summand is at most K||c_j w/(Lh)||^α, by transporting its two endpoints by U^(−jL) and using |λ|=1. Telescope these finitely many bounds and let L increase. Thus every such s is invariant under translations by im N. Since Ux−x belongs to im N, its quotient update is also identity. For λ≠1 this forces the projected quotient to vanish. Repeat inside the image of A−λI, which strictly reduces the nilpotent block depth at each step. Only the generalized eigenspace at 1 remains. On it write A=I+J with J nilpotent. The stencil construction is classical; see [Fornberg's original article](https://people.sc.fsu.edu/~jburkardt/m_src/differ_arbitrary/fornberg.pdf).

## 2. Native quotient induction and balanced orbits

Prove by induction on native nilpotence depth that Jr=0 for all unipotent code updates. If N=0, this is the update equality at each fixed point. Suppose N has higher depth. For u∈ker N, the difference code on the parallel orbits of x and x+u satisfies
```
r(U^n(x+u)) − r(U^n x) = (I+J)^n [r(x+u)−r(x)].
```
It is bounded uniformly in n by K||u||^α because U^n u=u. A bounded polynomial in n is constant, so its first step implies J[r(x+u)−r(x)]=0. Therefore Jr descends to X/ker N. On that quotient its Hölder constant is inherited by choosing orthogonal representatives; it obeys the same unipotent update with the induced nilpotent flow. The induced N has smaller depth. Induction forces the descended Jr to be invariant along its whole sampled orbit, giving J²r=0 on the original space.

The code Jr now has identity update, so the stencil above with λ=1 shows that Jr cannot change within a coset modulo im N. We may choose a different representative of a given coset for every n. Let
```
G(z) = Σ_{k=0}^{d−1} z^k/(k+1)! ,
x_n = G(nhN)^(-1)x.
```
This inverse is a finite polynomial with constant term one because G(nhN)−I is nilpotent. Therefore x_n−x belongs to im N and Jr(x_n)=Jr(x). The exact identity U^n−I=nh N G(nhN) gives
```
U^n x_n−x_n = nh Nx.
```
The native displacement now grows only linearly, irrespective of original depth. Since J²r=0, the code displacement equals nJr(x_n)=nJr(x). Hölder gives n||Jr(x)||≤K(|nh| ||Nx||)^α. Divide by n and let n grow: Jr vanishes. As r itself has identity update, another application of the stencil proves it factors through X/im N. The range conclusion for the original affine update follows by undoing centering.

The endpoint α=1 is different: for (x,y)↦(x+hy,y), the identity vector code on the native space is globally Lipschitz and has a nonconstant affine update. Extra wire coordinates cannot help at α<1, but at α=1 even this smallest Jordan chain can carry orbit motion.

## 3. Exact recovery cost for a linear task

Let T be any linear map from the native space to a normed space (for example a time trajectory in L²) and measure worst recovery error in that norm on the Euclidean unit ball at input. Require the exact affine/Hölder encoder contract globally as above. With enough code coordinates to represent X/im N, the exact minimum possible worst-case error is
```
|| T restricted to im N || .
```
Indeed opposite unit vectors in im N have the same code; any decoded result has maximum error at least ||T v|| on that pair by the triangle inequality. For the matching scheme let P be orthogonal projection onto (im N)⊥. Encode its value z by z/(1+||z||) in quotient coordinates. This bounded Lipschitz injection is globally α-Hölder (use Lipschitz for distances ≤1 and boundedness for larger distances), and has identity update. Recover z from the code on its image and decode Tz. On the unit ball, the |code|≤1/2 range lets the decoder extend continuously to all code inputs by radial clipping at radius 1/2 before inversion. This gives error exactly bounded by the displayed norm. In particular zero error is possible under this Passport exactly when T annihilates im N, assuming enough quotient coordinates. Dimension of the quotient is sufficient here, not always necessary for a particular T.

For the four-coordinate unit Jordan chain, the task is the first component's unit-horizon trajectory T(x)(t)=x1+t x2+(t²/2)x3+(t³/6)x4. The quotient has only x4, so one scalar code coordinate suffices for the above optimum. Squared error is the top Gram eigenvalue of the functions 1,t,t²/2, the largest root of 8640z³−11952z²+921z−1. It lies strictly between 1.30149 and 1.30150. This is the exact answer for the declared global sub-Lipschitz affine contract. It does not replace the separate unrestricted scalar problem.

## BM interpretation

The realized Tree can return a quotient-dependent Response as a state that continues under identity. If the requested Response also needs orbit motion, a universally Hölder encoder plus exact affine continuation discards it before the handoff. That is a Passport incompatibility, not a defect an extra state coordinate can repair under the same rule. The construction and exact recovery radius distinguish a genuine impossibility from a failed search. The replay checks stencil and balancing identities, induced lower-depth quotient behavior, and the exact Gram polynomial; it does not replace the analytic limits. This note makes no literature priority claim.
