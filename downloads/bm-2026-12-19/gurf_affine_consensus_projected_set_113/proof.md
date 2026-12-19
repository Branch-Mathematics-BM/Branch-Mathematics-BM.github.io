# GURF receiver: predictions shared by tied best affine calibrations

Nominal Dec 19, 2026 18:00 UTC. Synthetic; frozen V1 unchanged.

## Why
The prior test obtains every equally large consistent reading set under bounded affine calibration. Taking a single tie winner can falsely identify a reading or predict a value. Determine exactly which values at a specified position are compatible with any maximum-support calibration, without filling its possible gaps.

## Exact projection
Each reading strip is the set of (offset, slope) satisfying |b+m*x_i−y_i|<=e_i, where positions x_i are distinct and errors e_i nonnegative. With at least two readings, each maximum support includes two nonparallel strips, so its intersection is a nonempty compact polygon, possibly a segment or point. Projecting this region by b+m*x_target gives a closed interval. Its extremes occur at vertices from intersections of two boundary lines, which the preceding exact support scan already enumerates. Any vertex in the polygon has precisely this support set: an extra strip would contradict optimal cardinality. Hence accumulate the extremal target values at the arrangement vertices grouped by each maximum-support mask. The exact answer is the union of those intervals, not their common intersection or the outer min/max range. If the receiver wants one sharp global min/max, the extreme interval endpoints provide it, but do not imply all interior values.

Concrete example: exact readings [0,1,0] at positions [0,1,3]. Any two can be retained and one must be set aside. At position four the three tied calibrations predict −0.5, zero, and four. Values such as two are not compatible with any optimum, despite lying within the overall range. No extrapolation claim beyond the chosen affine model; a full all-reading calibration may be impossible.

## Verification
Compared exact rational vertex intervals with exhaustive support sets and independent feasibility at a pinned target value: fixing its value converts every retained strip to a slope interval, and the intersection test does not require enumerating arrangement vertices. Tested target breakpoints and open-cell midpoints in 133,170 queries across 4,300 synthetic fixtures. In 1,836 the exact projected set was disconnected. Standard affine geometry and interval union; bounded small integers/bitmasks in the reference code. No observed data deletion, instrument estimate, astrophysical fit, measured speed, or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
