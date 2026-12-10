# Sharp growth threshold for a nonlinear continued state

## Setup and result

Let U=exp(hN), with N any finite real nilpotent matrix and h≠0. Let the code R be globally α-Hölder, 0<α<1, into a finite-dimensional Euclidean space. Exact continuation means R(Ux)=F(R(x)) for every native x. The update F can be nonlinear. Measure amplification on the **occupied range** S=R(X), meaning the smallest Lipschitz bound L_n of F^n restricted to S, when this bound is finite (L_0=1). The decoder and update do not get hidden access to the native state.

- If L_n=O((1+n)^β) for β<α, the code can only depend on x modulo im N, even for a nonlinear update. In particular it cannot carry any orbit motion.
- If N≠0, a finite-dimensional code and nonlinear update **can** carry orbit motion with L_n=O((1+n)^α). Thus α is the exact minimum growth exponent for carrying *any* motion for every nontrivial native nilpotent flow. On a depth-two native flow the witness can also recover the whole native state.
- With a two-sided snowflake-distortion requirement, c||x−y||^α≤||R(x)−R(y)||≤C||x−y||^α for full-state encoding, the exact exponent is α(d−1), where d is the smallest positive integer for which N^d=0. This last exponent is not a lower bound on all injective encoders without the stated lower distortion requirement.

These statements measure the accumulation of sensitivity, not runtime. There is no claim that a single scalar coordinate realizes the witness for a higher-dimensional native signal.

## The lower bound is a translated-increment test

Choose stencil coefficients c_j, j=0,…,d−1, with moments Σ c_j j^k equal to one for k=1 and zero for the other k between 0 and d−1. For any w and positive integer L,
```
Nw = Σ_j U^(jL) c_j w/(Lh).
```
For a summand and any intermediate base point y, write y=U^(jL)z. The codes of y and y+U^(jL)c_j w/(Lh) are the images under the same F^(jL) of codes whose distance is at most K ||c_j w/(Lh)||^α. Summing over j gives
```
||R(y+Nw)−R(y)|| ≤ K Σ_j L_(jL) ||c_j w/(Lh)||^α .
```
When β<α the right side tends to zero. So every translation by im N is invisible, and in particular R(Ux)=R(x). The case N=0 is vacuous.

More generally, if R has a global uniform modulus ω, and F^n on occupied codes has moduli Ω_n, it suffices that for every C>0 there be arbitrarily large L along which Σ_{j=0}^{d−1} Ω_(jL)(ω(C/L)) tends to zero. Uniformly equicontinuous forward iterates give this property; the individual iterations need not be Lipschitz and nothing about F outside occupied codes is needed. This formulation isolates the small-perturbation failure rather than assuming all nonlinear updates are unstable.

At depth two there is also a pointwise lower bound on the amplification of every large power when motion survives. Here the stencil is simply Nw=(U^n w−w)/(nh). If Δ=||R(y+Nw)−R(y)||>0 for some y,w, then
```
Δ ≤ K (1+L_n) ||w/(nh)||^α,
```
so L_n≥c_* n^α−1 with c_*>0 for each n. For greater depth a non-invariant code forces an analogous bound on a maximum over the finite stencil times, not a pointwise bound at each n from this proof.

## A finite-dimensional sharp witness

Euclidean space is doubling. [Assouad's snowflake embedding theorem, as stated and strengthened by Naor and Neiman](https://arxiv.org/abs/1012.2307), supplies a finite-dimensional H with
```
c||x−y||^α ≤ ||H(x)−H(y)|| ≤ C||x−y||^α .
```
Define F(H(x))=H(Ux). Injectivity gives a well-defined exact continuation, and its occupied-range powers satisfy
```
(c/C)||U^n||^α ≤ Lip(F^n|_S) ≤ (C/c)||U^n||^α.
```
For the lower inequality choose a unit direction attaining the Euclidean operator norm of U^n and compare its code with H(0). The same estimates apply to *any* full-state code meeting the two-sided distortion inequalities. Since U^n is a matrix polynomial of degree d−1 with nonzero leading coefficient when d>1, its norm is Θ(n^(d−1)). This proves the stated full-state threshold.

For any nonzero N, choose a nontrivial real Jordan block and keep only its last two native coordinates, a factor evolving by the two-coordinate shear (a,b)↦(a+hb,b) in a Jordan basis. Snowflake-encode that two-dimensional factor. It retains orbit motion but, for higher depth, need not retain the whole state. Its powers have norm Θ(n), so the exponent α is attained. For an arbitrary depth-two native flow the full-state construction already attains α. If F is required on the entire Euclidean wire space, extend this **one-step** F by [Kirszbraun's Euclidean theorem](https://www.mat.ucm.es/dazagrar/wp-content/uploads/sites/85/2024/06/KirszbraunViaExplicitFormula190202.pdf). The extension is Lipschitz and agrees on S, so all occupied-range power estimates remain valid. Its powers outside S are not covered by the claim.

## Connection to the recovery contract

The native Branch, its update Interactions, and the requested trajectory Response did not change. What changed is the Passport: an exact affine update with a globally α-Hölder encoder always collapses im N (the [all-depth affine proof](https://branch-mathematics-bm.github.io/research/dynamic-closure/#jordan-affine-depth)), whereas nonlinear continuation that allows the necessary growth can keep motion. A stable nonlinear update still collapses the same information if it satisfies the modulus test. In that stable class the previous quotient-only recovery radius ||T restricted to im N|| for a linear task remains exact when enough quotient code coordinates are available: the same antipodal lower bound and identity-update quotient construction apply. The full-state witness can instead recover exactly if the receiver accepts the larger wire and sensitivity contract. This explains where a cheaper Seed stops qualifying as a Root; it is not a solution of the unrestricted scalar Jordan minimax. Classical embeddings and extension theorems are credited; no priority claim.

The exact arithmetic replay checks the stencil and matrix growth comparisons. The finite-dimensional embedding step is an application of the stated classical theorem, not a computed embedding from the replay.
