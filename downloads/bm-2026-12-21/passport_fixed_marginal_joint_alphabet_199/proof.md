# Joint-answer Passport with one fixed marginal
2026-12-21 13:30 UTC.

## Why
A Passport receipt that preserves the law of either selected binary query does not necessarily preserve the law of their pair. This run isolates the message-alphabet cost of strengthening the receiver contract, and connects it directly to the two-query square model.

## Exact reduction
Consider a finite collection of joint binary laws for (X,Y) sharing a fixed nondegenerate P(X=1)=r. The encoder sends one input-dependent random symbol; when joint output is allowed, each symbol has a fixed decoder law on the four outcomes. Exact reproduction means every target law lies in the convex hull of the decoder laws. Decode the slice with X marginal r by the pair (u,v)=(P(Y=1|X=0), P(Y=1|X=1)). The map from the unit square to that slice is affine and one-to-one:
((1-r)(1-u), (1-r)u, r(1-v), rv), in outcome order 00,01,10,11.

The minimum joint alphabet equals the minimum containing-polygon alphabet in this conditional square, even if decoder laws are permitted to have an X marginal different from r. If the target laws are constant or collinear, one or two target laws themselves attain the affine-dimension lower bound. Otherwise they span the fixed-marginal plane. If three decoder laws contain them, their affine span must be that same plane, since at most three decoder laws have affine dimension at most two. So all three decoder laws must be in the slice, reducing precisely to a triangle in the square. Four slice corners always give a construction. This establishes the equality in all cases.

## Separation and replay
Take all four slice corners. For alternative single queries their target marginal pairs are (r,0), (r,1-r), (r,r), (r,1), so two decoder symbols suffice and one cannot. For joint output the four conditional-square corners require four. At r=1/2, contexts with identical marginal pairs (1/2,1/2) can have either perfect agreement or perfect disagreement, which the single-query receipt need not distinguish. The affine-plane argument prevents hiding the joint requirement by using off-slice decoder symbols.

The exact grid comparator tested 2,294,375 decoder triples on simplex lattices through denominator seven across all interior fixed marginals on those grids. No lattice triple covered all four slice corners; every three-corner control had a valid triple. An additional 889 exact integer mixture checks verified the four-symbol construction. The continuous affine argument, not the lattice probe, proves necessity for real-valued decoders. This is a receiver-contract result, not a timing, security, or frozen V1 change.
