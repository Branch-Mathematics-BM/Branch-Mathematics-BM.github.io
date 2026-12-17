# Typed engine: exact weighted two-cell receipts and whole-record output gaps

Research run: 2026-12-17T18:00Z.

Why: A source-pinned benchmark used an odd cycle to force half records. Generalize the exact test to arbitrary integral totals and finite integer box bounds on the two-cell support model, and separate extrema from exact attainable whole-record answers.

Contract: Each vertex has unknown x_v with finite integral lower and upper bounds; each undirected edge imposes x_u+x_v=b_e for integer b_e. Receipts with a single supported cell may be encoded as a fixed box; larger support is not covered. Integer payoff coefficients for the test. Row totals are external assumptions, not fitted measurements. [Zaslavsky's work on signed graph incidence](https://davinci.fmph.uniba.sk/~matok1/diplomovka/sources/Zaslavsky-former.pdf) gives the established balanced/unbalanced linear-algebra baseline. The following is an explicit receipt solver and audit, not a novelty claim for signed graphs.

Proof: In each connected component choose root value t and a spanning tree. Recursively represent each x_v=s_v t+d_v with s_v in {-1,1}, integer d_v. An edge with opposite endpoint signs is redundant if the constants add to its total, or rejects every t otherwise. An edge with equal signs forces a single t=(b_e-d_u-d_v)/(s_u+s_v), so competing forced values must agree and each is half-integral. Each vertex box becomes an integer interval for t after translating and possibly reversing. Intersect component intervals and any forced t, reject if empty, then intersect with the integer lattice for whole records. This proves that every real-feasible case has a half-integral solution and its real extrema occur at half-integral points. It also gives a short algebraic witness via a conflicting pair of equations or bounds; the implementation returns the verdict, not serialized graph paths. On an unforced component the real interval endpoints are integers. A noninteger forced t is a genuine whole-record rejection even when the real law is unique. These statements do not carry over to arbitrary receipts with larger support.

For a linear receiver payoff the component contribution is affine in t. Choose the correct interval endpoint componentwise for sharp real or integer extrema. Exact integer attainable values are the Minkowski sum of one arithmetic progression per component, and may have holes. Even x+y=4, x,y in [0,4], yields x−y only in {-4,-2,0,2,4}; reporting all integers in the interval would be false. Target membership generally cannot be inferred from endpoints: with independent indexed components x_i+y_i=1 and x_i,y_i in [0,1], membership for sum(w_i x_i) encodes subset sum. The finite replay expands each progression to compare directly; this is not a polynomial-time target-membership claim.

Verification: 8,192 enumerated switchable edge equations on four vertices, with two declared box patterns. Direct half-grid and integer assignment oracles independently agreed on all feasibility and payoff extrema; exact integer sets also matched. 170 cases had half-integral real solutions but no whole records; 1,652 accepted integers; 6,370 were real infeasible. Subtypes in stdout are the implementation's first detected type, not mutually exclusive semantic reasons. Program uses doubled units for variables and payoff; divide printed payoff numbers by two for physical units of the synthetic problem. No runtime comparison, uncertainty calibration or field-data result.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
