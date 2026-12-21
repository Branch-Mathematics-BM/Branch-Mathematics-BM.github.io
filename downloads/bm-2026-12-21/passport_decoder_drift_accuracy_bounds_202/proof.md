# Decoder drift versus three-symbol joint accuracy
2026-12-21 15:00 UTC.

## Why
Run 201 compared the endpoints of a design choice: strictly fixed decoder marginals versus unrestricted decoders. This run asks whether a small positive drift allowance helps, and what worst joint error can be bounded in between.

## Bound and construction
Use the same four balanced joint targets from the fixed conditional square. Let 0≤u≤1/2 bound the deviation |P_decoder(X=1)-1/2| for each of three decoder laws. Let E(u) be the infimum worst-case joint total variation. Then
max(0,1/4-u) ≤ E(u) ≤ 1/4 - [2u/(1+2u)] min(u,(1+2u)/(4(1+4u))).
The upper construction is strictly better than 1/4 for every u>0. The bounds coincide at u=0 but the interior optimum is not claimed. The constraint is on each decoder law, not merely on the output mixture.

For the lower bound, normalize each decoder to balanced X while retaining its two conditional laws; when a group had zero mass its new conditional can be arbitrary. The TV change is exactly its original marginal drift. By convexity the mixed output on each context changes by at most u. Applying the fixed-decoder lower bound of 1/4 from run 201 and the triangle inequality gives the stated lower bound.

For the upper bound choose v=min(u,(1+2u)/(4(1+4u))). In 00,01,10,11 order take H=(1/4-u/2,1/4-u/2,0,1/2+u), A=(1/2+v,0,1/2-v,0) and B=(0,1/2+v,1/2-v,0). All three drifts are within u. Use A or B alone for the two targets whose X=1 outcome has Y=0, giving error v. For the other two, mix the appropriate A or B with H at weight t=1/(1+2u) on H. This makes the 11 cell exactly 1/2; the captured other target cell yields TV 1/4-2uv/(1+2u). The choice of v makes the latter at least v, so it is the uniform bound. This family has error 7/30 at u=1/10, 3/16 at u=1/4, and 1/6 at u=1/2.

## Replay and scope
810 rational allowance cases through denominator 55 verified each exact law, normalization cost and realized error. The proof holds for real allowances. No optimum is claimed for positive allowances, and this is not a bound on repeated-query behavior, runtime, or a frozen V1 change.
