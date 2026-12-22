# Exact binary persistent-draw receiver with unequal marginal budgets

## Why this was run
Run 245 solved independent replacements for equal per-stage marginal TV budgets. Does averaging different budgets give the true optimum, and can the individually optimal common-budget laws simply be combined? Test the smallest nontrivial heterogeneous receiver without assuming a preferred answer.

## Exact two-stage binary theorem
The target shared binary law places mass r on (1,1), mass 1−r on (0,0), and zero elsewhere. Two independent output laws have success probabilities x,y and separate marginal TV budgets d,e in [0,1], so
x in [a,b]=[max(0,r−d),min(1,r+d)],
y in [c,f]=[max(0,r−e),min(1,r+e)].
Their overlap with the target is F(x,y)=min(r,xy)+min(1−r,(1−x)(1−y)); joint TV is 1−F.

For 0<r<1, a global maximizer is found in the following finite candidate set:
- all four corners of the allowed rectangle;
- intersections of either saturation curve xy=r or (1−x)(1−y)=1−r with any rectangle edge;
- either balancing point (sqrt(r),sqrt(r)) or (1−sqrt(1−r),1−sqrt(1−r)), when in the rectangle.
Ignore candidates outside the rectangle and divisions by zero. For r=0 or r=1 the deterministic target itself is feasible and attains overlap one.

Proof: for fixed y, F is a continuous piecewise-affine function of x with breakpoints only at the saturation curves. A maximum over [a,b] therefore occurs on a vertical edge or on a curve. On any vertical rectangle edge the same argument using y gives a corner or curve intersection. On the curve xy=r, AM-GM gives x+y≥2sqrt(r)>2r, so (1−x)(1−y)=1−x−y+r<1−r. Thus along the curve F=1+2r−x−y, maximized at the smallest possible x+y. Substitute y=r/x: the convex function x+r/x minimizes at x=sqrt(r), or, if that point is excluded, at an endpoint of the feasible curve segment (a rectangle edge). For the other saturation curve apply the same argument to 1−x and 1−y. The curves cannot meet in the open-probability case because the above strict inequality rules out simultaneous saturation. This proves completeness of the finite candidate test, including degenerate intervals where rectangle edges coincide.

## Comparison to common-budget rules
Let V(delta) be the maximum overlap from run 245 when both marginal budgets equal delta. The exact heterogeneous maximum lies between V(min(d,e)) and V((d+e)/2), by inclusion for the lower bound and averaged-stage AM-GM with the averaged budget for the upper bound. These are generally not exact. It is also feasible to combine the individual stage laws returned by the common-budget optimum for d and e separately, but that product is generally suboptimal. This distinction is the receiver result: marginal accuracy budgets cannot be exchanged or optimized independently without checking the joint target.

For r=.6,d=0,e=.3, the first law is locked at .6. The exact maximizing second law is .9 and overlap is .58 (joint TV .42); the common-minimum-budget overlap is .52, the average-budget upper bound .625, and the naïvely combined common-budget optima yield about .554919. For r=.5,d=.05,e=.4 the optimal overlap .54 is attained at x=.45,y=.10 (or by the complementary probabilities). Separate common-budget laws attain only about .520711. The separate law may need to exceed its own identical-stage root cap to compensate for the other stage's tighter budget; evaluating the joint saturation curve is necessary.

## Verification
Across 18,081 grid contracts spanning r,d,e in [0,1], the replay checks 5,225,409 grid candidate pairs and the explicit attaining witnesses, with no violations. 861 equal-budget contracts agree with run 245. The averaged-budget upper bound is strictly optimistic in 4,040 contracts; the common-minimum lower bound is strict in 4,000; combining individually optimized common-budget policies is strictly suboptimal in 3,768. Largest observed naïve overlap shortfall is about .0669873; largest observed averaged-budget bound gap .0857864. Counts are specific to synthetic grid, not empirical frequencies or guarantees about different n,T. The analytic candidate theorem establishes exactness; the replay uses ordinary floating-point with tolerances and does not certify arbitrary numerical comparisons. No performance or novelty claim over ordinary piecewise optimization. This is a stochastic receiver result only, not a physical or SHGD claim. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
