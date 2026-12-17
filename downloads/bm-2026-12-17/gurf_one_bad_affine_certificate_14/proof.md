# GURF: sharp calibration certificate with one bad reading

Research run: 2026-12-17T14:16Z.

Why: Separate rejection of a response law from rejection of one questionable observation. Scope: bounded positive gain, common real offset, indexed closed report intervals with known inputs. Allow discarding at most one report, not an entire sensor, time block, or correlated fault group. A fit establishes consistency only. Not a statistical confidence statement, hardware calibration, or physical-law test.

Result: If no shared calibration fits after dropping at most one row, some six or fewer rows already witness this. Six are sometimes necessary even with distinct inputs and equal nonzero uncertainty radii.

Proof: Ordinary infeasibility has a core of at most three reports by planar Helly; intersect each strip in gain-offset space with the shared gain constraint before applying Helly. A single deletion repairs the full family iff the deleted index is in every ordinary core. Choose an inclusion-minimal family of k cores with empty intersection. Each core has a distinct witness index not in that core but present in every other core. Since every core has at most three elements, k−1≤3, and the union has at most k+k(3−(k−1)) elements, at most six for k=2,3,4. The union has no deletion that repairs it. This is the calibration specialization of established tolerant Helly methods; see [Kim and Lew, Leray Numbers of Tolerance Complexes](https://link.springer.com/article/10.1007/s00493-023-00044-5).

Sharp equal-radius case: gain in [1,4]. Three clusters at inputs (0,2), (20,22), (40,42), center readings (0,4), (30,34), (100,104), all radius three. Any two clusters fit the line through their first centers with gain 1.5, 2.5, or 3.5; the second points differ by at most 3. Any triple with one row from each cluster would need gain at most 40/18 from the first two but at least 60/22 from the last two. Every one-deletion choice retains all clusters, so full record rejects. Any five have a singleton cluster that can be deleted, leaving a consistent four.

Implementation: For an ordinary core, intersect all pairwise projected gain bounds then shrink their at-most-four-row witness. For a one-deletion rejection, test each member of one ordinary core, at most three full-record calls. If none works, union that core with cores that remain after each attempted deletion and shrink on this constant-sized union. O(n²) pair-bound operations, no wall-clock or optimized-baseline advantage claimed. Independent oracle enumerates intersections of original boundary lines and gain endpoints, then checks maximum interval depth at lower endpoints. Between intersections order stays unchanged; closedness means any inlier set feasible there remains feasible at an endpoint.

Verification: Across 46,656 grid records, the extraction and depth oracle agreed. 1,002 allowed a fit; 35,011 used a three-row rejection certificate and 10,643 a four-row one. The separate sharp example required six and had maximum inlier count four both originally and after each single deletion. Checked exact minimality against the oracle. Counts describe synthetic fixtures only.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
