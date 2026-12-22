# Strict coordinatewise optima can be arbitrarily far from joint optimum

## Why this was run
Run 249 supplied an exact conditional optimizer for one stage while all other independently executing stages remain fixed. Attack the tempting claim that repeatedly applying these exact local updates necessarily solves the global joint-law problem. Look for a counterfamily with a quantitative gap, not merely a tie or stalled numerical heuristic.

## Exact strict fixed-point family
Consider T≥2 independent binary replacement stages, with unrestricted per-stage marginal allowances (delta=1). The persistent target is r on all ones and 1−r on all zeros. Let
1/2<r<1−2^(-T),
ell=1−(1−r)^(1/T),
h=r^(1/T).
Then 0<ell<1/2<h<1. Take the policy with every stage success probability ell. Its overlap is
F_low=1−r+ell^T,
because the all-zero product exactly equals 1−r and the all-one product is below r.

Hold T−1 stages at ell, and vary the remaining stage to z∈[0,1]. Write A=ell^(T−1), B=(1−ell)^(T−1). Since A<r and A<B, the one-stage overlap is exactly
A*z+(1−r) for z≤ell,
A*z+B*(1−z) for z≥ell.
Indeed the all-one term never saturates for any z in [0,1], while the all-zero product meets its cap exactly at z=ell. The first expression has strictly positive slope A and the second strictly negative slope A−B. Hence the unique conditional maximizer is ell. This is true at every coordinate: even a perfect single-stage optimization routine must leave this bad state unchanged. No tie-breaking ambiguity, numerical failure, or approximate gradient is needed. Any nontrivial change to just one coordinate strictly worsens the objective.

The globally optimal overlap is attained at every stage h:
F_high=r+(1−h)^T.
This follows directly from the common unrestricted budget theorem in run 245: sort r>1−r, fill the first root cap h, and assign the remaining probability to the other category. The residual is within its root cap since r^(1/T)+(1−r)^(1/T)≥1. For completeness define H(s)=s+(1−s^(1/T))^T. Its derivative is 1−((1−s^(1/T))/s^(1/T))^(T−1), which is strictly positive for s>2^(-T). Our chosen range has r>1−r>2^(-T), hence H(r)>H(1−r). In this notation F_high=H(r) and F_low=H(1−r). The strict coordinate fixed point is strictly suboptimal globally.

## Arbitrarily poor loss guarantee
For T≥3 choose r_T=1−2^(1−T), which obeys the strict family conditions. Then ell_T=1−2^((1−T)/T)<1/2. Thus
F_low=2^(1−T)+ell_T^T < 3*2^(-T),
F_high≥1−2^(1−T),
F_high−F_low > 1−5*2^(-T).
The gap tends to one as T grows, the largest possible total variation difference. Equivalently the bad fixed point has joint TV tending to one while the global optimum TV tends to zero. The overlap ratio F_low/F_high also tends to zero. Therefore exact one-stage conditional optimality alone gives no nonzero uniform quality ratio in this family. The example does not establish the behavior of a particular initialization strategy, a global search, a simultaneous-block update, or a physically observed stochastic system.

## Verification and scope
The replay checks 429 strict contracts over stages two through twelve, via a complete one-coordinate piecewise-affine optimizer and 429,429 scalar candidate values. For strictness it checks the algebraic loss formula A*(ell−z) or (B−A)*(z−ell), which remains mathematically positive even when ordinary floating-point subtraction rounds a tiny difference to zero. The analytic proof establishes strictness without relying on numerical margin thresholds. A further family through T=40 checks the explicit asymptotic lower gap. At T=8, r=.9921875, the strict coordinatewise fixed point overlap is about .00964124 while global optimum overlap is about .9921875, a gap .98254626. The corresponding TV errors are about .99036 and .00781. This is an adversarial control of an exact local optimization strategy, not a claim that all alternating methods fail on all tasks. No novelty or physical/SHGD inference. Frozen V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
