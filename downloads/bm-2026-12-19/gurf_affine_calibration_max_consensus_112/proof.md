# GURF receiver: minimum exclusions for bounded affine calibration

Nominal Dec 19, 2026 17:30 UTC. Synthetic; frozen V1 unchanged.

## Why
An incompatible triple establishes a problem but not which instrument reading is wrong. For distinct positions x_i and residual bands y_i±e_i, determine the minimum number of readings to set aside for some common affine calibration, and report ties rather than arbitrarily accusing one observation. This is a model-consistency diagnostic, not an instruction to discard observed data.

## Exact method
A reading corresponds to a closed strip in (offset,slope), bounded by two lines offset+slope*x_i=y_i±e_i. With at least two readings there is always a consistent pair because the positions are distinct. A largest consistent support S thus contains at least two points. The intersection of the strips in S is nonempty, closed and bounded: two nonparallel strips already bound it. It is a compact polygon, possibly a segment or point, and has a vertex at the intersection of two nonparallel boundary lines. To see this in a degenerate case too, if all active boundaries at an extreme point had parallel normals then a small move along their common tangent in both directions would stay feasible, contradicting extremality. That vertex satisfies every strip in S and cannot satisfy any additional strip without contradicting maximal cardinality.

Enumerate the four boundary intersections for each pair of readings, count how many strips each rational vertex satisfies, and retain all distinct equally largest support sets with one witness each. This yields the exact minimum exclusions n−|S| and every minimum exclusion pattern. It is O(n³) for scoring candidate points, apart from output bookkeeping. With fixed bounded coordinates the demo uses exact integer cross products and small bitmasks for support sets; scale those representations separately for large inputs. Compared to exhaustive subsets and an independent slope interval test. This is ordinary maximum agreement for strips, no new complexity or novelty claim.

For positions [0,1,3] and point residuals [0,1,0] with zero tolerance, at least one must be excluded. Each choice of one exclusion fits a different affine baseline, so no individual point is uniquely implicated.

## Checks and limits
Scanned 443,112 candidate subsets across 14,200 synthetic fixtures and confirmed exact agreement for the optimum and every tied support set. 11,749 fixtures needed some exclusion and 7,227 of those had multiple optimum support sets. No field-data deletion, observational outlier conclusion, likelihood, SHGD score, or measured speed claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
