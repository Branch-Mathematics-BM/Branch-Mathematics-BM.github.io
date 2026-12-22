# Stable ideal optical reconstruction from noisy cumulative times

## Why this was run
Run 235 proved stability if the squared optical factor K is supplied directly. A cumulative travel-time record instead supplies integrals, so numerical differentiation can amplify noise. Test how a declared smoothness condition and the known surface compactness change the recoverable error.

## Deterministic error certificate
Use the same static spherical zero-radial-pressure toy model as runs 148 and 235, with g=sqrt(K)>0, cumulative T(x)=integral_0^x g(t) dt, and exactly known surface compactness s. Assume g is L-Lipschitz and g≥g_min>0. For a uniform grid of spacing Delta, suppose each reported cumulative time differs from T by at most epsilon. Use a forward or backward grid span h=m Delta available at the queried node (one-sided).

An estimate g_hat from the difference of its two noisy cumulative values divided by h has error at most E=L*h/2+2*epsilon/h. The first term follows by comparing the exact average of g over that span to g at its endpoint and integrating the Lipschitz bound; the second term is the endpoint error. The continuous span minimizing E for positive L, epsilon is h=2 sqrt(epsilon/L); choose a nearby available grid span and use its actual E, not the continuous optimum.

Construct K_tilde by linearly interpolating squares of these estimates. At any position in a grid cell, both endpoint estimates differ from the actual g there by at most E+L Delta. With rho=(E+L Delta)/g_min<1, their squares and hence their linear interpolation lie between (1−rho)^2 K and (1+rho)^2 K. The positive exterior-anchored inverse from run 235 therefore gives
((1−rho)/(1+rho))^2 ≤ (1−C_tilde)/(1−C) ≤ ((1+rho)/(1−rho))^2.
In particular the absolute compactness error is at most 4*rho*(1−C)/(1−rho)^2. This is a deterministic conditional bound, not a statistical error bar and not a guarantee that noisy reconstructed compactness or density is physically admissible.

## Why sampling error cannot disappear at arbitrary resolution
For general positive L-Lipschitz optical factors, not necessarily physical gravity profiles, consider two functions g_±=g0 ± L*(h−|x−x0|)_+ with an interior support of half-width h and g0>Lh. The perturbation has area Lh². Set h=sqrt(epsilon/L). A single reported cumulative curve g0*x stays within epsilon of both cumulative truths over the whole interval, even granting continuous observations. At x0 their optical factors differ by 2 sqrt(epsilon L), forcing at least sqrt(epsilon L) error for one of the two. Thus the square-root order in this optical-factor recovery problem is unavoidable under the stated abstract smoothness class; this lower witness is not asserted to satisfy the static field equations with a known exterior. Observing more samples without reducing measurement error does not remove this ambiguity by itself.

## Numerical control
Use 45 prior polynomial compactness profiles, three synthetic cumulative-noise amplitudes and 512-cell sampling. For C(x)=s[(1+a)x²+(b−a)x⁴−b x⁶], put A=s(1+a+|b−a|+|b|)<1. Then C≤A x², and the normalized static lapse integral bounds g≤exp(A/[4(1−A)])/sqrt((1−s)(1−A)), while g≥1. The derivative identity g'/g=(C'−C/x)/[2(1−C)] gives the Lipschitz bound embedded in the program. Simpson integration generates the synthetic cumulative curve; exact positive linear-cell weights integrate its reconstructed K. The reported numerical comparison is not a certified forward quadrature error analysis. The selected spans reduced mean absolute optical-factor error relative to one-cell differences in this synthetic workload, not a general latency or measurement claim.

Standard model context: [Boehmer and Harko, Einstein clusters](https://arxiv.org/abs/0705.1756). This retains all prior restrictions: no evidence about opaque interiors, actual black holes, dynamical stability, quarks or SHGD; no density stability result. Frozen V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.

The original raw result is preserved. A fresh Node replay was repeated twice byte-for-byte; Two floating-point means differed by at most 4.56e-18. All other values and check counts matched the original. The distinct Node output is included as result-node.json; numerical agreement is within 1e-12 absolute, not claimed byte-identical across runtimes.
