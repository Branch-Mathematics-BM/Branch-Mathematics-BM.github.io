# Exact missing-reading envelopes under asymmetric rate caps

Research run: 2026-12-17T08:30Z.

Why: an independently missing time slot need not stay ambiguous if independently verified process bounds prohibit certain changes. Work with exact interval observations l_i≤x_i≤u_i on ordered time slots, uncertain/missing slots assigned an explicit allowed range, and known nonnegative rise/drop caps x_(i+1)−x_i≤a_i, x_i−x_(i+1)≤b_i. These caps are assumptions, not estimated from a NOAA archive or asserted for actual soil. No error model or physical claim.

## Two attainable envelopes
Write dist(j,i) for summed directed travel bound along the time chain from j to i (rise costs going right, drop costs going left). The upper profile is U_i=min_j(u_j+dist(j,i)); lower L_i=max_j(l_j−dist(i,j)). Every feasible x lies between them by path summation. Each envelope itself satisfies every directed difference constraint: for edge i→k of cost w, dist(j,k)≤dist(j,i)+w implies U_k≤U_i+w, and dist(i,j)≤w+dist(k,j) implies L_k≤L_i+w. Terms at j=i show U_i≤u_i and L_i≥l_i. Thus if L≤U, both are inside the box and feasible, proving feasibility and simultaneous attainment. If any L_i>U_i, no profile is feasible; do not call that receiver answer clear.
On a chain, one forward and one backward sweep give the formulas in linear arithmetic work, since nonnegative edge caps ensure no round trip improves a path. Integer inputs give integer extremal profiles. For any coordinatewise increasing objective f, min/max are exactly f(L), f(U); for decreasing swap them. Example receiver: below-threshold duration is decreasing; use the two complete envelope profiles to verify whether a run is forced, impossible, or still ambiguous. An arbitrary total alarm count is not monotone, so the envelope test is not justified for that target. Also exact total constraints need not preserve simultaneous extrema: x_1+x_2=1 with each slot binary has attainable paths 01 and 10, both longest-low length one; independent extrema 00 and 11 give wrong bounds if treated as attainable. This uses standard difference-constraint propagation, not a novel solver or timing claim.

## Replay
All interval assignments on four slots of integer values 0..2, and all independently chosen 0 or 1 directional one-step caps. Directly enumerate valid trajectories; compare exact per-hour extrema plus positive weighted sums and longest low run on all contiguous slices at thresholds one and two. Of 82,944 families, 46,080 feasible. Across 967,680 objective checks, exact agreement; ignoring verified rate caps left 323,320 determinate answers incorrectly unresolved on this grid. Counts are synthetic, not outage or model frequencies.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
