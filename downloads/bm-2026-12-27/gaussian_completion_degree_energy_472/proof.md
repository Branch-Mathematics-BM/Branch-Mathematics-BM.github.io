# Gaussian completion-fibre energy by Hermite degree (run 472)

## Why

The Steadman conditional smoothing argument requires the transformed physical energy and the variation within omitted completion fibres to remain accounted for. Test precisely how much energy an observable can hide in a completion, and whether a fixed coarse energy metric can represent all observable shapes. This extends the finite Gaussian comparative audit without assuming that a true Yang–Mills vacuum is Gaussian. It also tests the BM/GURF/PM handoff distinction between the visible response and a lawful continuation.

## Contract and ordinary mathematical baseline

Let X be a d-dimensional standard Gaussian, d finite, d>=2. Let M be a fixed symmetric positive definite real matrix defining the energy E(f)=E[(grad f)^T M grad f], with operator H=-tr(M Hess)+ (Mx) dot grad. If an original invertible coordinate transformation is used, M is the transformed mobility; it must not silently be replaced by the identity. Observe only Y=u dot X for a fixed unit vector u. Given h(Y), minimize E(f) over all Gaussian Sobolev functions with E[f|Y]=h(Y). The physical gap of the complete Gaussian model is lambda_min(M); the variational marginal energy is a different object, not an assertion that observed Y is a Markov diffusion.

Classical Gaussian OU/Hermite decomposition: see the review by V. I. Bogachev, https://www.mathnet.ru/links/f16c2b06577fbd029bda4095f4ec3724/rm9812_eng.pdf, and finite-dimensional OU survey https://pmc.ncbi.nlm.nih.gov/articles/PMC7658741/. This is a scoped application of ordinary Gaussian spectral and Schur-complement algebra, not a novelty or fundamental-force claim.

## Exact projected energy

After rotation let u be the first coordinate. Write normalized probabilists' Hermite polynomials e_n(Y)=He_n(Y)/sqrt(n!). The n-th homogeneous chaos is finite-dimensional, invariant under H, and orthogonal to other degrees in both inner product and energy. Conditional expectation sends its basis to zero except for the single vector e_n(Y). This follows from independence of the remaining standard Gaussian coordinates. Thus for target e_n, n>=1, all unrelated degrees can be removed from a minimizer, and its n-th degree vector F must satisfy <e_n,F>=1.

On that degree H_n is SPD. The energy Cauchy–Schwarz inequality gives E(F) >= 1/<e_n,H_n^{-1}e_n>, attained uniquely by F=H_n^{-1}e_n/<e_n,H_n^{-1}e_n>. Define k_n to equal that minimum and rho_n=k_n/n. For an arbitrary target h=sum h_n e_n, the exact relaxed energy is sum(n*rho_n*|h_n|^2) over n>=1 (and zero for constants). Orthogonal minimizers give equality: since M SPD, finite summed energy implies finite Gaussian Sobolev norm for the mean-zero completion and convergence. If the sum is infinite, no finite-energy completion. Mere marginal variance or one scalar energy normalization does not determine the energy for different h unless the following scalar spectral distribution is degenerate.

Diagonalize M in an orthonormal eigenbasis with positive eigenvalues lambda_j. Put p_j=|<u,v_j>|^2. By the multinomial Hermite expansion (from exp(t u dot X-t²/2) and independence), the squared projection of e_n onto a product of normalized eigen-coordinate Hermite polynomials with counts alpha is n!/(prod alpha_j!) prod p_j^alpha_j. That product has H_n eigenvalue sum alpha_j lambda_j. Therefore
rho_n = 1 / E[1 / ((Z_1+...+Z_n)/n)],
where Z_i are independent artificial draws from the finitely supported spectral distribution Pr(Z=lambda_j)=p_j. They are a computational representation, not physical independent trajectories. Equivalently k_n is the reciprocal multinomial-weighted inverse eigenvalue. This gives an exact finite formula for any degree and any orthogonal hidden coordinate count.

Let a=E[Z]=u^T M u and s²=Var(Z). The energy of the restricted visible-only function e_n(Y) is n*a. Degree one has rho_1=1/(u^T M^{-1}u); for block M=[a,b^T;b,C], this equals a-b^T C^{-1}b, the standard Schur complement. Unless the spectral distribution is concentrated on a single eigenvalue (equivalently u is an eigenvector), the visible-only cost overestimates the minimum for every finite degree, and rho_1<rho_2<...<a. To prove monotonicity: for n+1 samples, the full sample mean equals the average of its n+1 leave-one-out sample means. Apply strict convexity of x↦1/x then expectation. If Z is not constant, with positive probability the leave-one-out means differ, yielding a strict inequality; reciprocate to obtain strict growth. Bounded positive Z and the law of large numbers give limit a. In the degenerate case every rho_n=a.

Quantitative finite-degree check. With l=min(lambda)>0, L=max(lambda), write T=(sum Z_i)/n. The identity 1/T=1/a-(T-a)/a²+(T-a)²/(a²*T) yields
a-rho_n = (rho_n/a) E[(T-a)²/T].
Using l<=rho_n<=a and l<=T<=L gives l*s²/(n*a*L) <= a-rho_n <= s²/(n*l). These bounds are valid even if l or L includes eigenvectors with zero receiver weight, although then they may be loose. For fixed positive spectrum the exact leading correction is n(a-rho_n)→s²/a: use the boundedness away from zero, E[(T-a)²]=s²/n and |E[(T-a)²/T]-s²/(n*a)|<=E|T-a|³/(a*l)=O(n^{-3/2}) by the fourth-moment bound for iid bounded variables. This limit is not uniform when l approaches zero.

## Independent direct generator

In the unnormalized Hermite product basis P_alpha=prod He_alpha_i(X_i), |alpha|=n, squared norm prod alpha_i!. For a column alpha, H_n has diagonal sum alpha_i M_ii and coefficients alpha_i M_ij to basis alpha-e_i+e_j (i!=j), obtained by Hermite differentiation and recurrence; second-derivative terms cancel. Solve H_n x=e_first by exact rational elimination, normalize x so its first component is one. The target then has unit coefficient of He_n(Y), norm squared n!. Its energy divided by n! is k_n. An independent gradient calculation uses orthogonality of degree n-1 products, derivative coefficients, and the same retained metric M. The code compares both to the multinomial formula and independent finite convolution accumulation. No truncation of unobserved coordinates within tested degrees.

## Witness and relevance

With independent standard Gaussian visible and hidden coordinates and M=[[1,b],[b,1]], |b|<1, every visible marginal and both local diagonal energy scales are unchanged. Yet at b=0.9 the normalized relaxed energy by degree n is 0.19 (n=1), 0.3193277311 (n=2), 0.4672972973 (n=3), 0.8975367348 (n=10), and 0.9832398375 (n=50). All visible-only costs have normalized value 1; full model gap is 0.1. At b=0.99, rho_1=0.0199 while rho_10≈0.8082077161. A fitted constant scalar mobility matching the degree-one response cannot match nonlinear higher-degree responses; using the visible-only scalar instead misses the completion relaxation. This is a counterexample to any coarse receipt that transmits only marginal and local restoring values and claims to preserve the entire variational energy. It does not contradict correctly typed smoothing/variance identities. The exact spectrum-weighted receipt or the relevant declared degree coefficients can represent the relaxed observable energy; the full physical dynamics or gap may require more. BM provenance should retain the metric or typed energy coefficients; GURF sees the energy fibre; PM requires the allowed completion family and exact task. No physical RD current, mass-gap proof, or SHGD force established.

## Verification

72 rational SPD models in dimensions two and three (rational Householder eigenbasis, positive rational eigenvalues); 792 spectral/convolution comparisons; 684 independent direct rational generator solves and independent gradient-energy checks; 72 affine harmonic/Schur checks; 487 strict growth and 233 flat transitions; 536 strict differences between relaxed and visible-only mobility; all 792 variance bounds. Four additional two-dimensional concrete witness series through degree 50, direct rational checks through degree 10. Full ledger records matrices, eigenvalues, weights, degree, exact costs, spectral terms and direct witnesses when solved. Full replay twice exactly matched (893,646 ASCII bytes), compact projection matches separate run. All finite synthetic examples; ordinary Hermite algebra is the classical comparison.

## Replay

node replay.js or node replay.js --full.
