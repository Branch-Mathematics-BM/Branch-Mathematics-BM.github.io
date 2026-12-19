# GURF receiver: exact three-point certificates for affine calibration drift

Nominal Dec 19, 2026 17:00 UTC. Synthetic; frozen V1 unchanged.

## Why
A pair contrast removes an unknown common additive zero point, but does not remove one that may also drift linearly with position. Test the residual information from measurements at known distinct positions x_i. The candidate predicts a response, with residual center y_i and deterministic error half-width e_i>=0, so the candidate is explainable by affine calibration exactly when |y_i−(b+m*x_i)|<=e_i simultaneously. No distribution, shot noise independence, or bias estimate is assumed.

## Result
For a triple x_i<x_j<x_k, let weights a=x_k−x_j, −b=−(x_k−x_i), c=x_j−x_i. They kill both a constant and a linear trend. The three strips intersect iff |a*y_i−b*y_j+c*y_k| <= a*e_i+b*e_j+c*e_k. Indeed the range over the three input intervals of this signed linear contrast is exactly centered at the observed contrast with that summed half-width. Zero contrast means one affine line passes through the selected three values. For any number of positions the full set of affine calibration parameters is feasible iff every triple passes: each individual bound is a convex closed strip in a two-dimensional parameter space, so the standard finite Helly theorem applies. Two distinct positions always admit an affine fit. Thus an impossible calibration has a certificate with at most three requests, and three can be necessary, e.g. x=[0,1,3], y=[0,1,0], errors zero. No statement about nonlinear drift or repeated sample coordinates.

For a constructive ordinary alternative, each pair imposes slope range [(y_j−y_i−e_i−e_j)/(x_j−x_i),(y_j−y_i+e_i+e_j)/(x_j−x_i)]. Their intersection is necessary and sufficient, because at that slope all the intercept intervals overlap pairwise, hence have a common point on the real line. This computes a witness or rejects after a quadratic scan; checking all triples is cubic but gives a short contrast certificate. Exact cross multiplication is safe for the tested integer ranges; larger inputs need suitable arbitrary precision.

## Verification
Compared triple certificates to the independent slope-interval and intercept construction in 50,625 exhaustive four-position fixtures and 6,500 generated irregular grids. All 32,596 infeasible cases gave a genuinely infeasible triple. Standard affine contrasts, Helly, and interval intersection are baselines. This prepares an additional nuisance control for aperture comparisons, not a fitted J2141 result, instrument model, observation, or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
