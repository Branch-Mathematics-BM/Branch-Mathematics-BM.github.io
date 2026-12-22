# Optical stability does not imply interior density stability

## Why this was run
Runs 235–236 establish error bounds for ideal compactness recovery, not for local density, which involves a radial derivative. Test whether the distinction persists even for smooth positive-density static profiles with the same known exterior.

## Exact counterfamily
Use the prior zero-radial-pressure static spherical model, dimensionless areal radius x in [0,1]. Fix s>0 and a>0 such that s+a<2/3 and 3s>a(3+pi). For integer m≥1 define

C_0(x)=s x^2,
C_m(x)=s x^2 + (a/m)x^2(1−x^2) sin(2 pi m x^2).

These functions are smooth even radial profiles at the center, satisfy C_m(1)=s, are O(x²) as x tends to zero, and 0≤C_m≤s+a<2/3. The dimensionless density proportional to the mass derivative is D=(C+x C')/x², with its continuous central limit. Direct differentiation gives

D_m(x)=3s+(a/m)(3−5x²) sin(2 pi m x²)+4 pi a x²(1−x²) cos(2 pi m x²).

The perturbation is bounded in magnitude by a(3/m+pi), so density remains positive. At the fixed radius x0=1/sqrt(2), the sinusoidal term vanishes and D_m(x0)−D_0(x0)=pi*a*(-1)^m. Hence the density difference there never tends to zero in absolute value. Both profiles have the same mass and radius and satisfy the same adopted static radial balance; no dynamical stability or realistic matter equation-of-state claim is made.

Let K_m be the squared optical factor with the exterior-normalized lapse, as in run 235. The forward relation is log K_m(x)=−log(1−s)−log(1−C_m(x))+integral_x^1 C_m(t)/[t(1−C_m(t))] dt. Since |C_m−C_0|≤a x²/m and every compactness is at most cmax=s+a, the difference in the local logarithm is bounded by a/[m(1−cmax)], and the difference in the integral by a/[2m(1−cmax)²], by the mean value theorem and integral of t. Thus the full log optical profile converges uniformly to that of C_0, as does the optical factor g=sqrt(K) and its cumulative travel curve. The exterior is unchanged and compactness converges uniformly; the density at x0 does not. Without extra regularity on local density, no uniform density reconstruction guarantee can follow merely from arbitrarily close full optical curves in this class.

## Verification and limits
The program evaluates forward lapse integrals by Simpson quadrature and cumulative curves by a trapezoid rule on oscillation-resolving grids. It checks 81 synthetic profiles, continuous analytic admissibility bounds, and the exact fixed-radius density difference. At s=.24,a=.01,m=256 the numerical optical log discrepancy is about 1.115e-5 while the dimensionless density discrepancy at x0 remains pi*a≈.0314. These numerical values are not certified observed errors; the analytic construction proves the separation without them. Standard-model context: [Boehmer and Harko, Einstein clusters](https://arxiv.org/abs/0705.1756). No claim about actual black holes, opacity, quarks, dynamics, observability or SHGD. Frozen V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.

The original raw result is preserved. A fresh Node replay was repeated twice byte-for-byte; One cumulative floating-point error differed by 1.12e-16. All other values and check counts matched the original. The distinct Node output is included as result-node.json; numerical agreement is within 1e-12 absolute, not claimed byte-identical across runtimes.
