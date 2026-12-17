# GURF: bounded affine calibration rejection certificates

Research run: 2026-12-17T14:00Z.

Why: When a receiver does not know the common sensor gain or offset, checking observations two at a time can falsely approve a candidate response law. Determine the smallest worst-case rejection certificate and extract one without enumerating all triples.

Contract: Each candidate input x_i has independently specified closed output interval [l_i,u_i], with l_i <= u_i. All must admit the same gain g in a given nonempty closed finite interval and the same real intercept c, such that l_i <= gx_i+c <= u_i. Individual intervals are assumptions, not fitted confidence statements. Fits establish consistency only. The replay uses gain [1,3] and small integers for exact safe integer cross products; production numerical routines and changing gains are not validated.

Exact certificate: At fixed g a common c exists iff every lower line l_i−gx_i is at most every upper line u_j−gx_j. Thus each ordered pair imposes g(x_j−x_i) <= u_j−l_i; intersect their one-sided bounds with the gain interval, checking zero coefficients explicitly. If bounds cross, the union of their attaining observation pairs supplies at most four observations (a prior gain endpoint uses zero). For exact rejection, shrink just this witness: try deleting each row if the remainder still rejects. Feasibility is monotone under deletion. Planar Helly applied to the convex strips in (g,c), each already intersected with the common gain constraint, ensures every inclusion-minimal rejection has at most three observations. Therefore shrinking a four-row candidate takes only constant extra feasibility work. This proof is a specialization of classical elimination and Helly, not a claim of new convex geometry or an advantage over optimized linear programming. Classical attribution: E. Helly, 1923, Jahresbericht der Deutschen Mathematiker-Vereinigung 32, 175–176; [research application of the planar theorem](https://ntrs.nasa.gov/api/citations/19670003768/downloads/19670003768.pdf?attachment=true#page=12).

Sharp fixture: (x,y)=(0,0),(1,1),(2,4), each with exact intervals. The three two-row fits use gains 1, 2, and 3, all allowed, but no single gain fits all three. Hence pairwise approval is unsound. This does not imply that three preselected probes always suffice, only that infeasibility of the full record has a short witness.

Verification: Independent oracle tries gain endpoints and all intersection abscissas of original intercept boundary lines. Their ordering is fixed between consecutive intersections; if a closed feasible region touches such an interval then its closure reaches an endpoint. Across 16,384 test cases both methods agreed; 1,010 consistent cases included checked feasible rational witnesses. Of the rest, 15,313 yielded a two-observation certificate and 61 a three-observation certificate; 126 initial witnesses used four rows before shrinking. Every retained infeasible subset and its one-row deletions were checked with the independent oracle. Observed certificate frequencies are properties of this grid, not field rates.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
