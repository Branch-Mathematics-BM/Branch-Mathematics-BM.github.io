# GURF receiver: exact minimum tolerated error without discarding readings

Nominal Dec 19, 2026 18:30 UTC. Synthetic; frozen V1 unchanged.

## Why
Removing readings to fit a calibration is not always appropriate. Quantify precisely how far an affine calibration model is from satisfying all reported deterministic error budgets, if all budgets may be scaled by one common factor. Inputs are distinct positions x_i, residual centers y_i and nonnegative error half-widths e_i. Seek the least lambda>=0 with |y_i−(b+m*x_i)|<=lambda*e_i. This is not statistical uncertainty calibration and assumes fixed relative error weights.

## Exact factor
For each ordered triple i<j<k take the affine-annihilating weights a=x_k−x_j, −b=−(x_k−x_i), c=x_j−x_i. Let residual D=|a*y_i−b*y_j+c*y_k| and available width W=a*e_i+b*e_j+c*e_k. The triple passes precisely when D<=lambda*W. Any zero-width nonzero residual makes the entire model infeasible at every finite factor; a zero/zero contrast imposes no restriction. Otherwise the exact minimum is max over positive widths of D/W, default zero. This is sharp because at that factor every triple admits an affine line through its bands and the whole family of convex strips in the two-dimensional offset/slope plane intersects by Helly's theorem. A maximizing triple certifies that the factor cannot be lowered. For two or fewer distinct positions the minimum is zero.

Independent construction: every pair bounds slope by [(dy−lambda*(e_i+e_j))/dx,(dy+lambda*(e_i+e_j))/dx]. Requiring every lower endpoint to be below every upper endpoint gives individual linear inequalities in lambda. The largest required factor must match the triple result. At the attaining slope choose any common intercept; the program returns one and checks all readings. This all-pair-of-pairs verification is deliberately slower than the triple formula. Both use exact integer cross-products in the small benchmark; arbitrary-precision implementations are needed beyond safe integer bounds.

For positions [0,1,3], measured centers [0,4,0], and unit errors, the minimum factor is exactly two. Offset two and slope zero attain it. A factor greater than one identifies disagreement with the declared error budget, not which reading is wrong, and does not justify silently inflating a valid instrument uncertainty.

## Checks
Compared 55,125 exact exhaustive/generated fixtures. 5,547 were impossible at any finite factor, 26,944 finite cases exceeded the nominal factor one, and 1,006 needed factor zero. All finite checks attained the exact contrast bound and validated a whole-record affine witness. Standard interval feasibility and affine contrasts; no observed-data cleaning, physics fit, novelty, or speed claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
