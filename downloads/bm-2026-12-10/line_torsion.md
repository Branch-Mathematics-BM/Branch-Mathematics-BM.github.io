# A torsion distinction can force a third continuous carrier coordinate

10 December 2026. Additive Branch Mathematics note; frozen V1 unchanged.

Every local Branch can encode a line signal in one real number. That does not guarantee a continuous one- or two-number Root across chart changes. On a finite two-dimensional base there is an exact criterion, and an integral torsion example shows why checking only a mod-two square can miss a required third coordinate.

## Passport: the receiver knows the base point but not the chart

Let L be a real metric line bundle over a finite CW complex X. The native data are (x,v) with v in the fiber L_x and norm at most one. A width-m receiver has a continuous encoder into R^m and a continuous decoder which is also given x and returns a vector in L_x. Require uniform absolute recovery error at most ε<1 on the unit disk bundle. The chart is not supplied as an extra discrete tag. In local trivializations the Branches use ordinary real signals; changes of chart are sign Interactions, and their recorded local values are compatible Leaves. The Tree here is the globally glued bundle with its input domain. The Response is the continuous code; it counts as a Root only if it is readable under this Passport across chart boundaries.

For m≥1, such a code exists **if and only if L embeds as a line subbundle of trivial R^m**, and the embedding then gives exact recovery. To prove necessity, take the difference of the code values at the two unit vectors v and −v in each fiber. This difference is never zero: a common decoded output would be at distance at least one from one of them by the triangle inequality. The normalized difference gives a continuous odd map from the unit sphere bundle S(L) to S^(m−1). In a line, extending this map by signed length gives a continuous fiberwise linear isometry into the trivial bundle. Its fiberwise adjoint is a decoder. Conversely such an embedding already gives exact encode/decode. Thus allowing arbitrary nonlinear encoders or any fixed subunit error does not avoid this topological requirement. At error 1, returning zero with no communicated coordinates works, which explains the strict threshold.

## Exact classification in low dimension

Write α=w_1(L) in H^1(X; Z/2). Width one works exactly when α=0. Width at most two works exactly when α is the reduction modulo two of some class in H^1(X; Z). In fact embedding in trivial R² is equivalent to representing its classifying map by a map to RP¹=S¹. The tautological line over RP¹ has the mod-two reduction of the integral generator, and homotopy classes of maps to the circle classify H^1 with integral coefficients.

Equivalently, two coordinates work iff the integral Bockstein β(α) vanishes, for the exact sequence Z --multiply by 2--> Z → Z/2. If X has dimension at most two, cellular approximation moves any classifying map into RP², so three coordinates always suffice. In dimension at most two the exact width for ε<1 is therefore:

- 1 if α=0;
- 2 if α≠0 and β(α)=0;
- 3 if β(α)≠0.

## A case missed by the mod-two square

Let X_m be a circle with a 2-cell attached by a degree-m map, for m even (in particular, the degree-four Moore complex). Take the nontrivial α in H^1(X_m; Z/2). The integral cellular coboundary from degree one to two is multiplication by m. Thus H^1(X_m; Z)=0 and H^2(X_m; Z)=Z/m. Lifting the mod-two cochain 1 integrally gives coboundary m, so β(α) is m/2 modulo m, nonzero. The exact carrier width is three.

The mod-two reduction of β(α) is the degree-one mod-two square α² by the standard Bockstein identity. It vanishes whenever 4 divides m, though β(α) does not. The smallest case m=4 has a hidden integral obstruction of order two: every chart uses one coordinate, a square test alone does not rule out width two, yet every continuous subunit-error global Root must have width three. The upper bound can also be seen concretely: map the underlying circle to the generator loop of RP². Its m-fold winding is null-homotopic for even m, so it extends across the attached cell.

This is not a claim about a discontinuous receiver that knows a chart label or about higher-rank carriers. It is a particular sharp obstruction to descending local signals into a continuous global export.

## Comparison and replay

The ingredients are classical real line-bundle classification, cellular approximation, and the integral and mod-two Bocksteins; see [Hatcher, cohomology operations and Bocksteins](https://pi.math.cornell.edu/~Hatcher/AT/ATch3.4.pdf) and [Hatcher, vector bundles and classifying spaces](https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf). They are used here to decide the BM receiver-width contract and identify a specific loss in an insufficient obstruction test. No historical priority claim.

Run `python3 verify_line_torsion.py` for exact finite cellular cochain checks; the analytical equivalence and topology are proved in the note rather than inferred from numerical cases.
