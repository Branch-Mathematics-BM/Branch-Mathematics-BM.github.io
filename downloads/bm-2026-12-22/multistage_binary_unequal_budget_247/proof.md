# Four-candidate optimum for multi-stage binary persistence under unequal budgets

## Why this was run
Run 246 established a finite candidate receiver for two independent binary stages with different marginal error allowances. Generalize to any finite number of independent stages, and test whether all 2^T rectangle vertices really need to be searched.

## Exact receiver
Let T≥2, 0<r<1. A persistent binary target assigns r to the all-one tuple and 1−r to the all-zero tuple. Independent stage success probabilities x_i in [a_i,b_i] obey individual marginal TV budgets d_i, with a_i=max(0,r−d_i), b_i=min(1,r+d_i). All intervals therefore contain r. Write P=product x_i, Q=product (1−x_i). The overlap to maximize is F(x)=min(r,P)+min(1−r,Q). Minimum joint TV is 1−max F. For r=0 or 1 the deterministic target itself is optimal.

There are at most four candidate policies:
1. x_i=a_i for all i;
2. x_i=b_i for all i;
3. if the surface P=r is feasible, x_i=clip(lambda,a_i,b_i) with product exactly r;
4. if the surface Q=1−r is feasible, set z_i=1−x_i=clip(lambda',1−b_i,1−a_i) with product exactly 1−r.
The best overlap among them is globally optimal. Surface feasibility is tested by products of box endpoints. Each lambda is found by monotone scalar inversion, with endpoint values used when the desired product is at either extreme. No enumeration of mixed box corners is required.

## Proof of optimality on the saturation surfaces
Both P and Q cannot simultaneously reach their respective target masses, since P+Q<1 whenever both are positive and T≥2: independent stages then have positive probability of a mixed tuple. On P=r one therefore maximizes Q. With z_i=log x_i the constraint becomes sum z_i=log r and the objective log Q=sum log(1−exp(z_i)). The summand is strictly concave for z_i<0 (its second derivative is −exp(z_i)/(1−exp(z_i))²); the bounds become log a_i≤z_i≤log b_i. Concavity and a pairwise equalizing exchange imply that free interior z_i are equal, while bound-clamped coordinates are exactly those whose interval does not contain the common value. More explicitly, transferring a small amount of z from a larger unconstrained coordinate to a smaller one improves the concave sum, unless the smaller is at its upper bound or the larger at its lower bound. The common clipped vector with the prescribed sum exists by continuity and monotonicity, and these exchange conditions are sufficient by concavity (or use the supporting tangent with common free slope and bound signs). Exponentiation gives the clipped lambda policy. Because r>0, no coordinate on this surface is zero. If any coordinate must be 1, Q=0 for all feasible choices with that forced endpoint; the clipping rule remains valid. If the clipped vector hits 1 only because the product is the upper box product, all coordinates must be at upper endpoints and there is no alternative. The Q saturation surface follows by complement.

## Proof that only two box corners need be checked
Take any global maximizer not on either saturation surface. If P>r, its objective is r+Q and is coordinatewise nonincreasing. Move coordinates toward their lower bounds until reaching P=r or the all-lower corner; no objective decrease occurs. If Q>1−r, analogously move up. Otherwise both products are below their caps and locally the objective is S=P+Q, affine in each individual coordinate. Move any free interior coordinate to an endpoint (or a first saturation surface) without decreasing the optimum. At a maximizer strictly below both caps, consider a mixed corner with a genuinely free lower-bound coordinate i and a genuinely free upper-bound coordinate j. Since every interval contains r, x_i≤x_j. Define A=product of the other coordinates and B=product of their complements (an empty product is 1). The two derivatives of S satisfy
D_i=x_j*A−(1−x_j)*B,
D_j=x_i*A−(1−x_i)*B,
D_i−D_j=(x_j−x_i)(A+B)≥0.
At a maximum that is strict below the caps, the feasible one-sided derivatives require D_i≤0 and D_j≥0, so both are zero. Move i to its upper endpoint or to the first saturation surface, staying at the same maximum while both products remain below caps because S is affine with zero slope in i. Repeat until the all-upper corner is reached or a surface is reached. If all genuinely free coordinates initially chose lower endpoints, the all-lower corner already applies; fixed coordinates cause no issue. This proves the four-candidate theorem. The common intersection of all intervals is essential to the mixed-corner argument; arbitrary nonoverlapping boxes are not covered.

At fixed numerical precision, the surface routine evaluates a length-T product per scalar inversion step; only two corner objectives and at most two surface objectives are needed. This is a structural evaluation count reduction relative to exhaustive vertex testing, not a wall-time claim or proof of superiority over other optimized box methods.

## Verification and scope
The replay evaluates all 268,204 vertices for 6,422 synthetic contracts with two to eight stages, plus 525,438 interior-grid candidates. All obey the four-policy optimum. It agrees with run 246's exact two-stage solver in 2,541 contracts, and with run 245's common-budget theorem in 286 equal-budget contracts. Averaging heterogeneous budgets produces a strict overlap upper-bound gap in 2,716 contracts; individually optimized identical-stage policies combined directly are strictly suboptimal in 2,895. These are counts on the synthetic ensemble, not empirical probabilities. For r=.8, d=(.1,.3,.4), the optimum is attained by x=(.9,.94280904,.94280904) on P=.8, with overlap about .80032708. In contrast for r=.6,d=(0,.3,.9), no saturation surface is feasible and the all-upper policy (.6,.9,1) gives exact overlap .54. Both demonstrate why the receiver must consider joint products. Numerical replay uses floating-point bisection and tolerances, not validated arithmetic. No physical claim, chronological independence claim for actual systems, or BM-specific novelty claim. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
