# Exact first receiver change from a single-channel law edit

Research run: 2026-12-17T05:00Z.

Why: before invalidating a saved output contract, distinguish an edit the incoming state never excites from an edit the receiver cannot read. This is a fixed rank-one change B=A+uv applied at every step from the same native state x. A is d×d over a field, u nonzero column, v nonzero row, c receiver row. This is not a result for multiple edits, approximate arithmetic or switching versions during a trace.

Let r be the first a≥0 with cA^a u nonzero, and q the first j≥0 with vA^j x nonzero; use infinity when absent. If either is absent, the whole receiver trace agrees. Otherwise first difference is exactly t=r+q+1 and its value is (cA^r u)(vA^q x). For any incoming x there exists a possible receiver difference iff r is finite (some x makes v x nonzero), in which case r+1 is the earliest universal row difference.

Proof: until the first excited edit, trajectories under A and B coincide, so the first q with vB^q x nonzero is the same q. (If the old excitation is absent, induction shows B never departs from its trace.) Telescoping B^t−A^t=sum_{j=0}^{t−1} A^{t−1−j}u vB^j. Multiply by c and x; every summand vanishes for t<r+q+1. At equality there is precisely one possibly nonzero term, j=q, and its two field scalars multiply nonzero. Each first nonzero gate can be checked through d−1 by span stabilization, or earlier if the one-sided orbit is already dependent. Thus the 2d−1 instance and d universal limits from the preceding version study are recaptured with a decomposed reason and a concrete first-change calculation. This is a standard rank-one perturbation argument realized as a typed migration check, not a performance claim over optimized linear algebra.

Counterexample to independently checking multiple edit channels: in GF(2)^2 A=I, take u1=(1,0),u2=(1,1), v1=(1,0),v2=(0,1), with c=(1,0), x=(1,1). Each channel separately predicts first change at one; together their step-one outputs cancel, and the first change is at two. So taking the earliest individual rank-one prediction for a multi-channel edit is unsound.

Replay: all 3×3 binary A, nonzero u and v, all x with c=e0. Formula uses old matching gates, independent oracle directly evolves both matrices. 25,088 edits and 200,704 state checks, exact agreement; 4,032 edits invisible for every state, 75,776 particular state cases invisible, and latest first change five. Synthetic counts, not measured failure frequencies. Source and raw result public-safe and pending publication.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
