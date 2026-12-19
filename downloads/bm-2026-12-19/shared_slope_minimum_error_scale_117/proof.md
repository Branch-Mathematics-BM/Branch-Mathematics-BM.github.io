# Exact minimum error allowance for a shared slope and separate offsets

Run 117 | 2026-12-19 20:00 UTC | Passport Mathematics / adversarial verification | synthetic exact arithmetic checks | V1 unchanged

**Why.** Rejecting the zero-error calibration contract is not enough: two sensors may disagree only by a tolerable amount. Find the first allowance that makes their data jointly possible, give a small replayable witness, and distinguish finite disagreement from an impossible contract involving exact readings.

**Model.** Each row is \((g_i,x_i,y_i,r_i)\), where \(x_i,y_i\) are fixed real positions and measured centers, \(r_i\ge0\) is a fixed tolerance weight, \(g_i\) is a known group, and \(t\ge0\) is the common error scale. Require \(|s x_i+b_{g_i}-y_i|\le t r_i\) for an unrestricted real slope and unrestricted separate real offsets. Zero weight means an exact reading.

**Result and proof.** For a candidate slope and scale the admissible offsets are closed intervals, so pairwise overlap within each group is equivalent to a common offset. For rows at the same position, overlap requires \(|y_j-y_i|\le t(r_i+r_j)\). For an increasing-position within-group pair \(a\), let \(d_a=x_j-x_i>0\), \(v_a=y_j-y_i\), and \(R_a=r_i+r_j\). It permits slopes in \([(v_a-tR_a)/d_a,(v_a+tR_a)/d_a]\). All these closed intervals intersect if and only if every lower endpoint is at most every upper endpoint. In particular, for each ordered pair \(a,b\) of such restraints, possibly from different sensor groups, require
\[
v_a d_b-v_b d_a\le t(R_a d_b+R_b d_a).
\]
These inequalities and the repeated-position inequalities are exhaustive. Each is \(N\le tD\) with \(D\ge0\). If any has \(D=0<N\), there is no feasible scale. Otherwise the exact minimum is the maximum of zero and \(N/D\) over positive denominators. At that scale, take any slope in the intersection (or any real slope if there were no slope constraints), then take the greatest allowed offset lower endpoint in each group. A positive optimum is forced by at most four readings attaining the maximum. An impossible case likewise has a certificate of at most four readings, all with zero weights. This reference implementation compares all lower/upper pairs; no performance advantage over ordinary feasibility methods is claimed.

**Four are necessary.** At positions 0 and 1, group A reports 0 and 0 while group B reports 0 and 1. All weights are 1. Their slope intervals are \([-2t,2t]\) and \([1-2t,1+2t]\); they first meet at \(t=1/4\). Delete any one row and the optimum drops to zero. A positive certificate says which rows and assumptions force the necessary allowance, not which reading is wrong.

**Verification.** An independent direct-offset solver at fixed scale tries each intersection of endpoint lines and slope zero. Closedness ensures a feasible cell has a feasible endpoint unless it is the entire line. Across 139,968 synthetic integer cases it checked every finite answer for feasibility, every positive answer immediately below the optimum, and the returned witness at that smaller scale. For these fixtures every candidate minimum has reduced denominator at most 64 by the displayed formula; thus no other candidate lies between the answer and the probe 1/8192 below it. For impossible cases it separately checked the rigid rows and rigid witness. Witness size bins are returned sizes, not the minimal size for every fixture. No estimated noise distribution, physical acceptance criterion, empirical result, algorithmic novelty, or change to V1.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

Standalone [program](replay.js) and [raw output](result.json).
