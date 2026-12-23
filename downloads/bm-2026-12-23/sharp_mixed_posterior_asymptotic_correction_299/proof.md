# Sharp first-order finite evidence correction to the limiting posterior band
Date: 2026-12-23 15:30 UTC. Priorities: stochastic execution engine, foundations, precision and verification.

## Why
Run 298 proved a noncollapsing asymptotic uncertainty interval when only two exact prior moments are known and derived a constructive O(log N/N) rate for each fixed model. Determine the leading coefficient and additive constant for the ACTUAL sharp finite-evidence extrema, not just a feasible witness. This also gives a stable high-count approximation without repeatedly solving increasingly high-degree moment polynomials.

## Contract
Retain the persistent latent Bernoulli and strict first two prior moments of runs 297–298. Fix a success proportion p in (0,1) and let N=k+l→infinity through integer counts with k/N=p (for an exact infinite such sequence p is rational). Both k,l>=2 eventually. Denote sharp upper and lower posterior predictions U_N,L_N. The optimizing prior may vary across N. Let V=nu-mu², a=(mu-nu)/(1-mu), b=nu/mu. For compatible two-atom priors, t in [0,a], u(t)=mu+V/(mu-t), lower weight w=(u-mu)/(u-t). At interior atoms define
ell(x)=p log x+(1-p) log(1-x);
g(t)=ell(u(t))-ell(t);
h(t)=log((1-w)/w)=2 log(mu-t)-log V.
Let t0 be the unique crossover g(t0)=0 from run 298, u0=u(t0), D0=u0-t0>0, c=-g'(t0)>0, j=u'(t0)=V/(mu-t0)^2>0. All these are fixed model constants and h(t0)=-log j. We will derive sharp asymptotic expansions in natural logarithms.

## Exact derivative and optimal posterior residual mass
The posterior probability on the higher atom is pi_N(t)=logistic(h(t)+N*g(t)). Then
r_N(t)=t+(u(t)-t)*pi_N(t)
and
r_N'(t)=(1-pi_N)+u'(t)*pi_N+(u(t)-t)*pi_N*(1-pi_N)*(h'(t)+N*g'(t)).
These equations are exact. Let t_N^U be the unique maximizing lower atom and t_N^L the unique minimizing lower atom (run 297). Both are interior for large N and both derivatives vanish.

The limiting result of run 298 gives U_N→u0 and L_N→t0. Since U_N>b>mu, its maximizing prior must lie on the side g>0, i.e. t_N^U<t0; posterior mean cannot exceed u(t_N^U)<=u0. As u is strictly increasing, t_N^U→t0 and its pi_N→1. Similarly L_N<a<mu implies t_N^L>t0, and the limiting lower mean forces t_N^L→t0 and pi_N→0. All derivatives are continuously differentiable in a neighborhood of the interior crossover.

For the upper optimizer, solve the stationary derivative equation for the small posterior lower-atom mass:
N*(1-pi_N) = [(1-pi_N)+u'(t)*pi_N]/[(u(t)-t)*pi_N*(-g'(t)-h'(t)/N)].
The right side tends to K_U=j/(D0*c). Therefore 1-pi_N=K_U/N+o(1/N). Likewise at the lower optimizer, solve for N*pi_N instead; the limit is K_L=1/(D0*c). This identifies the first-order residual posterior mass on the undesired atom, not just the prior's displacement.

## Sharp endpoint expansions
In the upper case logit(pi_N)=log N-log K_U+o(1), so
N*g(t_N^U)=log N-log K_U-h(t0)+o(1).
Since g'(t0)=-c, first this implies delta_U=t0-t_N^U=O(log N/N). A second-order Taylor remainder satisfies N*delta_U²=o(1), yielding
delta_U=[log N-log K_U-h(t0)]/(N*c)+o(1/N).
The limiting upper endpoint gap exactly decomposes into
u0-U_N = [u0-u(t_N^U)] + [u(t_N^U)-t_N^U]*(1-pi_N).
Use u0-u(t_N^U)=j*delta_U+o(1/N) and D0*K_U=j/c. Since -log K_U-h(t0)=log(D0*c), we obtain the SHARP expansion
u0-U_N = (j/c)*(log N + 1 + log(D0*c))/N + o(1/N).

At the lower optimizer logit(pi_N)=-log N+log K_L+o(1), so
N*g(t_N^L)=-log N+log K_L-h(t0)+o(1).
Then delta_L=t_N^L-t0=[log N-log K_L+h(t0)]/(N*c)+o(1/N), and
L_N-t0 = delta_L + [u(t_N^L)-t_N^L]*pi_N
        = (1/c)*(log N + 1 + log(D0*c/j))/N + o(1/N).
Each expansion applies to the actual sharp extremum, because the earlier two-atom uniqueness result and limiting bounds force the optimal atoms to the crossover; we have not assumed an arbitrary numerical stationary root is an optimizer. The remainders follow for fixed strict moments and fixed p from local smoothness. No uniform remainder over prior moments or varying p is claimed. The leading coefficients differ by j, making the convergence asymmetry explicit. For symmetric moments mu=.5 with p=.5, u0=1-t0 and j=1, so the leading upper and lower corrections agree as required by reflection.

Thus neither endpoint approaches its limit at a pure constant/N rate: an extra logarithmic displacement is required to make the undesired atom's posterior contribution order 1/N while approaching the equal-likelihood boundary. The constant terms quantify the optimal balance. These corrections are asymptotic, not a finite guaranteed bound without a separate explicit remainder inequality.

## Reproduction with stable odds
Use 27 fixed models: mu in {.25,.5,.75}, variance fraction V/[mu*(1-mu)] in {.1,.4,.8}, p in {.25,.5,.75}. N=256,1024,4096,16384,65536,262144. Compute crossover by log-likelihood bisection. Find near-crossover upper/lower stationary candidates by derivative bisection between the crossover and g=±4 log N/N. Evaluate small posterior probabilities separately (rather than subtracting a nearly unit floating probability), and compute endpoint gaps with the exact algebraic formula
u0-u(t)=V*(t0-t)/[(mu-t0)*(mu-t)].
The numerical tests are stationary witnesses, not exact global root isolation; they outperform the run 298 constructive g=±log N/N witnesses in every tested case. The sharp asymptotic expansion itself is proved for the globally optimizing law above.

All 324 stationary candidates and 324 constructive-witness comparisons passed. At N=256 the worst relative error of the stated first-order gap approximation across these cases is about 11.19%; at N=4,096 it has fallen below .843%; at N=262,144 below .0194%. The maximum absolute normalized residual after subtracting log N and the derived constant decreases from 1.7311 to .003485 over that range. The maximum relative discrepancy in the residual posterior mass N*(1-pi)/K_U or N*pi/K_L decreases from about .24845 to .000364. Stationary derivative residuals remain within about 1.35e-7 (unscaled) at the largest count. These are finite floating checks, not rigorous remainder estimates for arbitrary models.

Example mu=.5, V=.1 (nu=.35), p=.5: limiting band [.18377223398,.81622776602]. At N=256 the numerical stationary witnesses yield [.19064575414,.80935424586] and each gap is .00687352016 versus predicted .00697245787. At N=262,144 they yield [.18378531386,.81621468614] and gap .00001307988 versus predicted .00001308019. The data are generated from declared model moments; not observed behavior or a physical theory. Standard differentiation, local asymptotic analysis and prior moment duality are the mathematical tools. No claim of novel general asymptotic statistics or runtime superiority. Frozen V1 unchanged.

## Cross-runtime replay
Two fresh Node replays matched each other byte-for-byte. The stored original output differs in 32 floating values; maximum absolute difference 2.90933e-11. Original and Node outputs are supplied separately. Near-zero numerical residuals can have larger relative differences; no discrete count or structural mismatch was observed.
