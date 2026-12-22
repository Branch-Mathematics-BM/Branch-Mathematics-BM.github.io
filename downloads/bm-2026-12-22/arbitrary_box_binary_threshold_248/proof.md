# Sorted threshold receiver for arbitrary binary probability boxes

## Why this was run
Run 247 reduced heterogeneous independent-stage binary persistence to four policies when all marginal probability intervals share a common point. Relax that assumption: each stage may have a separately calibrated or constrained probability interval that need not overlap any other. Determine exactly when mixed corners matter and avoid exponential enumeration.

## Exact receiver and candidate count
Let T≥2 independent binary stages have success probabilities x_i in arbitrary closed intervals [a_i,b_i] contained in [0,1]. The persistent target gives r to the all-one tuple, 1−r to the all-zero tuple. As before F(x)=min(r,P)+min(1−r,Q), P=product x_i, Q=product (1−x_i); joint TV=1−F. For r=0 the all-lower corner maximizes Q, and for r=1 the all-upper corner maximizes P.

For 0<r<1, sort coordinates in nondecreasing lower endpoint a_i (any consistent tie break), and form T+1 prefix corners: select b_i for the first k coordinates and a_i for the remainder, k=0,...,T. Also evaluate the two feasible product-saturation policies from run 247: clipped common success probability on P=r, clipped common failure probability on Q=1−r. The maximum across these at most T+3 candidates is globally exact. Crucially, the surface concavity proof does not require the intervals to share a point. For any positive product surface the logarithms give a sum constraint and a concave sum of log(1−exp(z_i)), maximized by clipping a common log value to the given bounds. The endpoint degeneracies are handled as in run 247.

## Why sorted prefix corners suffice
When a global maximum has P>r, move coordinatewise downward without decreasing r+Q until a surface or the all-lower corner. When Q>1−r, move upward analogously. Positivity of simultaneous products and independent mixed-tuple probability exclude both caps being met at once for 0<r<1. Otherwise both products are strictly below caps. The objective locally equals S=P+Q, affine in each coordinate. At a global maximum any interior coordinate can be moved to a box endpoint or to a first saturation surface without decreasing the objective. Thus if no maximizing surface point exists, there is a maximizing box corner.

Among maximizing box corners choose one with the greatest number of nonfixed coordinates at upper endpoints. At any lower-chosen free coordinate i and upper-chosen free coordinate j, let A and B be the products of the other success and failure probabilities, respectively. The derivatives obey
D_i=x_j*A−(1−x_j)*B,
D_j=x_i*A−(1−x_i)*B,
D_i−D_j=(x_j−x_i)(A+B).
The local maximum has D_i≤0,D_j≥0. If x_j≥x_i this forces both derivatives to be zero (including A+B=0). Moving i toward its upper endpoint then does not change S before the first cap. Reaching a cap would give a maximizing surface point, excluded in this case; reaching the upper endpoint instead contradicts maximality of the number of chosen upper endpoints. Therefore, when both groups of genuinely free coordinates occur, every upper-chosen value b_j is strictly smaller than every lower-chosen value a_i. Since a_j≤b_j, the sorted list of lower endpoints places all upper-chosen free coordinates before all lower-chosen free coordinates. Fixed coordinates can be placed on either side of a split without changing their values. This proves that some maximizing corner is a prefix corner unless a maximizing surface already exists.

This generalizes the common-intersection result: if all free intervals share a common point, strict separation of mixed choices is impossible, so all-lower or all-upper suffices whenever there is no maximizing surface. For arbitrary boxes it need not hold.

## Efficient evaluation and counterexample
For sorted coordinates, compute suffix products of lower probabilities and their complements. Traverse k with prefix products of upper probabilities and their complements. Their products give P,Q of all T+1 corners in one linear sweep after sorting, without dividing by potentially zero factors. The two surface policies require monotone scalar inversion; at fixed precision this uses a length-T product per iteration. This is a candidate-count and algorithmic structure result, not a wall-time measurement or proprietary advantage.

With r=.5 and two intervals [0,.3] and [.7,1], neither saturation surface is feasible (P,Q≤.3). All-lower and all-upper give overlap .3; the mixed prefix (.3,.7) gives overlap .42, the exact maximum. The common-box four-candidate rule would thus overstate optimal joint TV by .12 if misapplied. Independent constraints can break the simple same-side policy even for two stages.

## Verification and scope
The replay evaluates 8,352 synthetic boxes of two to nine stages, 539,408 exhaustive vertices and 1,067,012 interior-grid points. All are bounded by the sorted-prefix optimum, with 8,352 feasible attaining witnesses. In 3,739 common-intersection cases the old four-policy result agrees exactly to tolerance. On arbitrary boxes the old rule is suboptimal in 141 sampled cases, largest observed overlap gap .12. The analytic argument proves the general optimum; numeric tests use ordinary floating-point products and bisection with tolerances, not exact directed rounding for arbitrary large T. No physical inference or BM-specific novelty claim. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
