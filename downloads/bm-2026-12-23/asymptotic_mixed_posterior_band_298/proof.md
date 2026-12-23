# Noncollapsing asymptotic posterior interval under two prior moments
Date: 2026-12-23 15:00 UTC. Priorities: stochastic mathematical discovery, Passport Mathematics, adversarial verification.

## Why
Run 297 proved that arbitrary mixed evidence under a persistent latent Bernoulli model and exact first two prior moments admits unique two-atom optimizing laws. Does a long, balanced observation history necessarily narrow the robust posterior prediction to the observed success fraction? We examine the limit of the sharp uncertainty interval itself, preserving the distinction between a prior fixed in advance and optimization over all priors compatible with moment metadata.

## Contract
One latent X in [0,1], with conditional iid Bernoulli trials and exact strict prior moments mu,nu (0<mu<1, mu²<nu<mu). Let a=(mu-nu)/(1-mu), b=nu/mu, V=nu-mu². For k,l>=1, let N=k+l, p_N=k/N. The robust lower and upper are the minimum and maximum next-success prediction among all compatible priors. We allow the optimizing prior to differ by evidence sequence, as required for sharp worst-case uncertainty with only these moments known; this is not estimation of a single fixed prior. Model and likelihood conditions remain those of run 297.

Every extrema candidate is a compatible two-atom prior, possibly a principal boundary law. Parameterize by lower atom t in [0,a], upper atom u(t)=mu+V/(mu-t), and lower weight w=(u-mu)/(u-t). This continuous family has u increasing from b to 1, and both weights remain bounded away from zero for fixed strict moments, since a<mu<b. Conditional posterior mean at a finite interior t is
r_N(t)=t+(u(t)-t) * logistic(log((1-w)/w)+N*g_p(t))
where g_p(t)=ell_p(u(t))-ell_p(t), ell_p(x)=p log x+(1-p) log(1-x). The principal laws at t=0 and t=a give r=b and r=a, respectively, for mixed evidence. The log-odds representation avoids underflow at long counts.

## Exact crossover and universal finite outer interval
For every p in (0,1), there is a unique t_p in (0,a) with g_p(t_p)=0. Write u_p=u(t_p). As t→0+, g_p→+infinity because ell_p(t) diverges while u→b; as t→a-, g_p→-infinity because u→1 while t→a. At any zero one must have t<p<u: ell_p is strictly increasing below p and strictly decreasing above p, so equal values at distinct endpoints must straddle p. Throughout the interval where t<p<u(t),
g_p'(t)=ell_p'(u)*u'(t)-ell_p'(t)<0
because u'>0, ell_p'(u)<0 and ell_p'(t)>0. That straddling region is one interval since t and u are both strictly increasing. Outside it both atoms are on the same monotone side of p and the sign cannot cross zero. Hence existence, uniqueness, positive g before t_p and negative after t_p.

For N with k/N=p, all compatible posterior means are strictly within (t_p,u_p). To prove this using run 297's sharp reduction:
- If t<t_p then u(t)<u_p and r_N<=u(t). Since g>0 the posterior weight on the upper atom increases relative to its prior weight; thus r_N>=mu>t_p.
- If t>t_p then t>t_p and r_N>=t. Since g<0 the posterior mean is at most mu<u_p.
- If t=t_p the likelihoods tie and posterior mean is exactly mu. The principal endpoints also fit strictly because t_p<a<mu<b<u_p.
Each actual finite-N extremum is a two-atom law, so all priors obey this strict outer interval (not just two-atom ones). In particular this is a true finite-evidence bound, although not generally the exact finite-N endpoints.

## Sharp asymptotic interval
If N→infinity with p_N→p in (0,1), the robust lower tends to t_p and the robust upper tends to u_p. First, t_p,u_p depend continuously on p: take any sufficiently small bracket about the unique root, then its strict opposite signs persist for nearby p, trapping the nearby root. Hence the shifting finite outer interval tends to the stated endpoints. Second, fix any t<t_p sufficiently close to it. Then g_(p_N)(t) tends to a strictly positive value, so N*g diverges positively and that compatible prior's posterior tends to u(t), as close to u_p as desired. Analogously a fixed t>t_p produces posterior tending to t, as close to t_p as desired. This proves the sharp limits via matching attainable witnesses. The interval always has positive width because t_p<mu<u_p. It straddles p but generally is not centered at p.

For fixed exact p repeated at larger integer counts, the finite upper strictly increases when the original k>=2: the unique interior upper optimizer is greater than b>mu (run 297), hence its g is positive, so increasing N strictly raises its prediction and the new optimum cannot be lower. The lower strictly decreases for l>=2 by reflection. This is widening of the worst-case envelope over the prior class, not contradictory behavior of one known posterior. When prior support and its density are supplied, stronger posterior concentration statements may apply; they cannot be imported from the two-moment contract alone.

### Balanced closed form
For p=1/2, equal log-likelihoods imply t(1-t)=u(1-u). Distinct atoms then satisfy t+u=1; their product from the moments is mu-nu. Therefore
t_(1/2)=(1-sqrt(1-4(mu-nu)))/2,
u_(1/2)=(1+sqrt(1-4(mu-nu)))/2.
This depends on mu-nu, not solely the prior mean. Strict moment interior ensures both roots are interior and distinct. For mu=.5,nu=.3 the long balanced-history sharp range is [.27639320225,.72360679775]; the observed fraction .5 does not identify a single posterior under this limited prior contract.

## Constructive finite witnesses and local convergence rate
For fixed moments and p, choose t_N^- with g_p(t_N^-)=log(N)/N and t_N^+ with g_p(t_N^+)=-log(N)/N. Such solutions exist for N>1 by continuity and endpoint signs, and approach the unique crossover as N grows. Then the first witness's posterior upper-atom odds equal N*(1-w)/w; the second equals (1-w)/(N*w). Since the weights stay bounded away from zero, the first witness is within O(1/N) of its own upper atom, the second O(1/N) of its lower atom. Near the crossover g_p' is strictly negative and continuous, so the inverse function estimate gives |t_N^±-t_p|=O(log(N)/N). The upper atom is differentiable there. Combining with the already proved finite outer interval bounds yields an O(log(N)/N) approach of sharp endpoints to their limits for fixed strict moments and p. Constants may be poor near degenerate moments or extreme evidence proportions; no uniform rate over all moments or p is asserted. The constructed witnesses need not be the finite-N optimizers of run 297.

## Replay and scope
Enumerate all 12,870 rational grid priors (eight mass units over nine nodes), including 12,854 strict interior laws and 2,091 unique moment pairs. For p in {.25,.5,.75}, locate the crossover by log-likelihood bisection (6,273 roots), compare balanced roots to the closed form (2,091 checks, maximum discrepancy 4.22e-15), then evaluate the direct prior posterior at N=8,32,128,512,2048,8192 using stable log sums (231,372 direct-law checks). All predictions lie within the exact analytical crossover interval to numeric tolerance. Largest root log-likelihood residual approximately 1.26e-11. Construct 75,276 finite witnesses using the prescribed positive/negative log advantage. Their average gap to the limiting endpoint decreases from about .1505 at N=8 to .000649 at N=8192 over this fixture distribution; worst gap at N=8192 is about .06384, illustrating nonuniform practical convergence. These are witness distances, not actual sharp finite interval error measurements. Some witness choices are poor at small counts; no claim of an optimal finite search algorithm.

For mu=.5,nu=.3,p=.5, at N=8192 the two constructed predictions are approximately .276939 and .723061, close to the proved limit. For p=.25 the limit is [.0413143,.6090071], and p=.75 gives the reflected interval [.3909929,.9586857]. These are model-conditional examples; none is a measured phenomenon or a statistical confidence interval. The fixed two-moment class includes distributions with gaps in support, so it is not a full-support prior concentration setting. Standard moment optimization and likelihood comparison are used; no broad novelty or empirical physics claim. Frozen V1 unchanged.

## Cross-runtime replay
Two fresh Node replays matched each other byte-for-byte. The stored original output differs in 9 floating values; maximum absolute difference 2.17201e-13. Original and Node outputs are supplied separately. Near-zero numerical residuals can have larger relative differences; no discrete count or structural mismatch was observed.
