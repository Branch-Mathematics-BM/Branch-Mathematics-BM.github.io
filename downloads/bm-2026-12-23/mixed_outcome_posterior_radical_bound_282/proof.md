# Mixed-outcome posterior bounds and a new exact radical witness
Date: 2026-12-23 07:00 UTC. Priorities: independent Passport Mathematics, unified stochastic engine and adversarial discovery.

## Why
Run 281 found two fixed latent-bias witness laws that sharply bound every all-success conditional horizon. Do those same witnesses bound posterior predictions after mixed successes and failures? They need not: failure removes the upper witness's atom at one, changing the relevant optimization. This pass establishes exact one-sided limits and an algebraic sharp upper bound for two successes and one failure, with a distinct pair of extremizing atoms.

## Contract
Same declared Bernoulli mixture: a single latent p in [0,1], conditional iid trials, unknown mixing measure with exact mu=E[p], nu=E[p²], 0<mu<1 and mu²<nu<mu. Consider k successes and l failures in the same persistent draw, k,l>=1, in any specified order. The next-success prediction is
r_(k,l)=E[p^(k+1)*(1-p)^l]/E[p^k*(1-p)^l].
The denominator is positive: E[p(1-p)]=mu-nu>0 ensures positive mass inside (0,1), and all these likelihood weights are positive there. If nu=mu², the law is known p=mu; if nu=mu, there are only endpoint atoms and mixed evidence is impossible. As before, this is an identification region over all compatible laws, not a particular inferred prior or a finite-exchangeability claim.

## One-failure and one-success bounds
Let a=(mu-nu)/(1-mu), b=nu/mu. After one success and one failure define Q by dQ=p(1-p)dP/(mu-nu), where P is the prior mixing measure. It is supported in (0,1). Exact reconstruction of the interior prior is dP=(mu-nu)dQ/[p(1-p)], with remaining endpoint masses 1 and 0 respectively
mu-(mu-nu)E_Q[1/(1-p)] and
1-mu-(mu-nu)E_Q[1/p].
Both must be nonnegative; conversely these two reciprocal moment bounds reconstruct a normalized law with the correct first two moments. Thus the mixed posterior mean obeys a<=E_Q[p]<=b by Jensen applied to reciprocal functions. The principal laws from run 281 attain a and b because mixed evidence removes their endpoint atom. These bounds are exact for k=l=1.

For k successes and one failure, the posterior is Q tilted by p^(k-1). Its mean is nondecreasing in k (successive moment ratios are log-convex by Cauchy-Schwarz). Hence the sharp lower endpoint is a for every k>=1, attained by the upper principal prior {a,1} because the failure suppresses its atom at one. By symmetry, the sharp upper endpoint is b for one success and any l>=1 failures, attained by {0,b}. But the band [a,b] itself does not extend to arbitrary mixed counts.

## Sharp upper endpoint after two successes and one failure
Let q=sqrt(nu), S=q*(1+q)/(q+mu), T=S*mu-nu. Define t,u as the smaller and larger roots of x²-S*x+T=0. The exact maximum of r_(2,1) is
r_star=2*S-1 = 2*sqrt(nu)*(1+sqrt(nu))/(sqrt(nu)+mu)-1.
It is attained by a two-interior-atom law on {t,u}, with mass w=(u-mu)/(u-t) at t and 1-w at u. The sharp minimum is a. This upper endpoint is strictly greater than b in the interior moment case: r_star-b=(q-mu)*(1-b)/(q+mu)>0. Thus neither run 281 principal witness attains the new upper endpoint.

### Construction and certificate proof
For any S strictly between b and 1+a, set T=S*mu-nu. The polynomial x²-S*x+T has positive value at 0 and 1, negative value mu²-nu at mu; its roots therefore satisfy 0<t<mu<u<1. The two-atom law with those roots and the mass above has exact mean mu and second moment nu because its support satisfies p²=S*p-T. The range extends continuously to the lower principal law {0,b} at S=b and upper {a,1} at S=1+a. Let V=nu-mu². The third and fourth moments of this family are M3=S*V+mu*nu and M4=S²*V+nu². Its posterior mean after two successes and one failure is (M3-M4)/(nu-M3), with strictly positive denominator even at the two endpoint laws. Ask that this mean equal 2S-1. At S=b the actual posterior is b>2b-1, whereas at S=1+a it is a<1+2a. Thus an interior solution exists. The equation rearranges to
V*S²-2*nu*(1-mu)*S+nu*(1-nu)=0.
The polynomial is positive at b and negative at 1+a (it equals the denominator times the posterior-minus-(2S-1)); hence the smaller root is the unique root inside that interval. Its discriminant term simplifies to nu*(mu-nu)², and rationalizing yields S=q*(1+q)/(q+mu). This proves the constructed roots and weights are valid.

Set f(x)=x²(1-x)(x-r_star). The polynomial
Q(x)=f(x)+(x-t)²(x-u)²
has degree at most two: leading fourth-degree terms cancel, and the cubic coefficient collapses because 2(t+u)=1+r_star. Thus Q>=f pointwise, with equality on the constructed two-atom support. Every compatible prior has the same E[Q] (fixed first two moments). On the constructed witness E[f]=0 by the defining ratio, so E[Q]=0. Consequently E[f]<=0 for all compatible priors, and dividing by the positive likelihood proves the universal upper bound. Equality is attained by the interior witness. Mixtures of the lower and upper extremizers give every intermediate conditional probability by continuity. This is an exact joint-moment certificate, not a separate interval division.

## Longer mixed evidence
For every fixed interior moment pair and any u in (b,1), choose t=(u*mu-nu)/(u-mu), which is strictly between 0 and mu, and weight w=(u-mu)/(u-t). This valid compatible two-interior-atom law approaches the upper principal support as u approaches one. For one failure after k successes, its posterior concentrates at u as k grows, so the supremum of r_(k,1) tends to one (the universal lower endpoint remains a). Similarly the infimum for one success and growing failure count tends to zero. We have not established an exact finite upper formula for k>2,l=1 or arbitrary mixed counts; that optimization remains open here. The proof is a limit of possible compatible priors, not a selected statistical estimate.

## Reproduction and limits
Exhaust the same 12,870 rational eight-atom grid distributions as run 281: 12,861 have positive mixed evidence. Across 462,996 mixed conditional checks (k,l=1..6), the old principal-law posterior band fails in 142,500 cases. All 77,166 one-failure lower and 77,166 one-success upper inequalities hold. For k=2,l=1, compare the exact radical bound using rational squaring only when its right side is positive, for all 12,861 cases; 1,953 exceed the earlier b endpoint. For all 2,091 distinct nondegenerate moment pairs encountered, construct both interior roots and weights numerically and verify moments, posterior equality and the quartic certificate at 17 points (35,547 checks, maximum witness residual about 5.2e-15). The theorem supplies exact radical values; root/witness checks use ordinary floating arithmetic.

Example mu=.5,nu=.3 gives a=.4,b=.6. For k=2,l=1 the sharp upper is approximately .61821954, attained with t=.16142988, u=.64767989, mass .30371185 at t and remainder at u. A different compatible prior with upper atom u=.99 and t approximately .397959 already gives next-success posterior about .9899979 after twenty successes and one failure. Since the known moments agree, the original [a,b] band cannot serve as a general mixed-evidence Passport.

Classical external context: bounded moment principal representations, Dette and Schorning, https://arxiv.org/abs/1306.4872; the specific polynomial certificate here is derived directly. No novelty assertion over existing moment inequalities, empirical prior, data observations, or real predictive calibration. Frozen V1 unchanged.
