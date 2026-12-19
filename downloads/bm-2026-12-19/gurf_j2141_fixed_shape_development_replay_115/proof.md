# GURF J2141: fixed-shape DEIMOS development replay

Nominal Dec 19, 2026 19:00 UTC. Observed input, deliberately simple phenomenological controls; no fitted SHGD or V1 change.

## Why and fixed test
The earlier synthetic operator checks did not fit any measured velocity. A fixed descriptive comparison on a known development galaxy can show whether a realistic measurement operator automatically improves prediction when the velocity shape is simplistic. Before computing scores, fixed the six exterior gas points of [SWELLS II Table 4](https://arxiv.org/html/1101.1622v2) and its reported errors. These Keck II/DEIMOS data are reduced folded line-of-sight velocities, not intrinsic circular speeds. A prior project pilot used J2141, so this is not a blind or independent test.

Use the three previous fixed exponential-rise shapes with turnover scales 0.5, 1, and 2 arcsec, plus the previously fixed illustrative aperture geometry (emissivity scale 1.51 arcsec). Compare inclination-only point projection against a symmetric seeing/slit forward kernel. Do not fit turnovers, geometry, warps, uncertainty rescaling, or any other nuisance. For each fold, fit only a nonnegative amplitude to the other five radii by inverse reported-variance weighting and predict the held-out radius. The design values at unit amplitude (converted from the earlier 280 km/s responses) are embedded so the replay is standalone; they carry the scope limitations of that numerical forward model. Report raw descriptive errors and no significance test.

## Results
Held-out MAE (point / aperture, km/s): turnover 0.5: 6.273 / 4.666; turnover 1: 4.143 / 10.935; turnover 2: 21.293 / 25.481. The weighted squared-error descriptive scores moved in the same directions. Thus the physically motivated aperture correction helped one fixed shape and hurt two; the correction does not rescue poor shape assumptions by itself. This is not evidence that point sampling is the correct physical operator, a ranking of gravitation laws, a comparison to the source authors' model, or a novelty claim.

Closed-form least-squares amplitude and independent derivative-free convex search agreed in held-out predictions within 0.000001 km/s across 36 folds. Source model uses approximate emission and only one side beyond about 3.5 arcsec because of a warp; this symmetric development control does not model that. Quoted point errors are weights, not independently established sampling/likelihood errors, and the overlapping training folds are not independent observations. No lensing/image score or claim about SHGD.

## Program

Standalone [program](replay.js) and [raw output](result.json).
