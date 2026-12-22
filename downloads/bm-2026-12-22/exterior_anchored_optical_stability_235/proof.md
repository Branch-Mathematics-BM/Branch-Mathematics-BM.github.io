# Exterior-anchored stability of an ideal static radial optical inverse

## Why this was run
Run 148 recovered the compactness profile of a mathematical static sphere from an entire ideal radial optical profile. Its center-based formula divides by a squared radius inside an integral; noise near the center needs extra conditions. The exterior mass and surface are separately known in the model. Test whether using that boundary information instead makes the inverse stable.

## Mathematical model and result
Use the same static spherical zero-radial-pressure control as run 148, dimensionless areal radius x=r/R, surface compactness s=C(1), local compactness C(x)=2Gm(r)/(rc^2), 0≤C(x)<1, and squared radial optical factor K=1/[N^2(1−C)] for lapse N. The standard model context is [Boehmer and Harko, Einstein clusters](https://arxiv.org/abs/0705.1756); we use the idealized balance equations, not observational halo evidence. Run 148 derived (C K/x)'=K'/x. Integrating from x to 1 and integrating by parts yields, for x>0,

1−C(x) = x/K(x) * [(1−s)K(1) + integral_x^1 K(t)/t^2 dt].

At x=1 this gives the known surface value. It differs from the center-based inverse by anchoring a known boundary and avoids differentiating K. The expression is invariant under a common positive scaling of K.

Let s be fixed exactly and 0<eta<1, and suppose the supplied optical factor K_tilde obeys (1−eta)K≤K_tilde≤(1+eta)K everywhere. The bracket in the inverse is a positive linear functional, hence its ratio to the true bracket lies in [1−eta,1+eta]. The denominator has the same relative bounds. It follows directly that

(1−eta)/(1+eta) ≤ [1−C_tilde(x)]/[1−C(x)] ≤ (1+eta)/(1−eta)

and |C_tilde−C|≤2eta(1−C)/(1−eta). No derivative of the optical profile and no additional center noise regularity bound are needed for this estimate on positive radii. The upper ratio is sharp for arbitrary continuous measurement perturbations: choose the multiplier 1−eta at a fixed interior radius, transition to 1+eta over a shrinking interval to its right, and retain 1+eta beyond. The bracket ratio tends to 1+eta while the point denominator remains 1−eta. The perturbed input need not itself be the optical factor of a physically admissible sphere, so this sharpness is a measurement-sensitivity result only.

## Replay and limits
Generate 75 smooth polynomial compactness profiles using the prior regular positive-density family and the exterior-normalized lapse integral. Reverse the accumulated integral using exact cell weights for linearly interpolated K; the weights are positive. The numerical replay independently compares reconstructed noiseless compactness to the input, checks common rescaling, and tests the ratio bound with 460,800 perturbed-radius comparisons. A shrinking one-node perturbation approaches the sharp bound. Numerical reconstruction errors describe these synthetic grids. There is no claim of stability for density (a derivative), extraction of K from a noisy cumulative curve, unknown exterior s, actual opacity, rotating interiors, horizons, or SHGD. This is a standard-model ideal inverse control, not evidence that such interior observations are available. Frozen V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
