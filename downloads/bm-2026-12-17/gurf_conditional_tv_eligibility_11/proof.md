# Exact conditional-risk bounds under population drift

Research run: 2026-12-17T09:30Z.

Why: an old risk estimate is not a current exact answer when both the event rate and who qualifies can change. Find the sharp modeled bound under joint total variation drift and a separate certified lower bound on current eligibility. Nominal categories (eligible event, eligible nonevent, ineligible) have masses (a,b,1−p), p=a+b. Candidate actual category law is within TV δ, with actual eligible mass q≥η>0. All three cells are permitted, including new mass in a cell with zero nominal probability. No independence or sampling claim. If a full joint law is modeled instead, aggregation gives a sound bound; sharpness there requires realizing the coarse shifts without further restrictions.

## Result and proof
Set q*=max(p,η). If q*−p>δ the assumptions are incompatible. Otherwise exact conditional-risk interval is [max(0,q*−b−δ)/q*, min(q*,a+δ)/q*]. Both endpoints can be attained at the same chosen cohort mass q*, not necessarily the smallest allowed mass. For any feasible q≥p, eligible-event mass x≤a+δ, so conditional risk ≤ min(1,(a+δ)/q), nonincreasing for q≥p. For q<p, eligible-nonevent mass ≥b−δ gives ratio ≤1−max(0,b−δ)/q≤1−max(0,b−δ)/p, which equals the upper formula at q*=p when this branch is feasible. For attainment at q*=max(p,η), set x=min(q*,a+δ). Both q*−p and x−a are in [0,δ], so their difference (the eligible-nonevent shift) is in [−δ,δ]; the remaining change is out-of-cohort mass −(q*−p). For three categories, TV equals the maximum absolute cell shift, since the signed shifts sum to zero. Therefore the proposed law is feasible. Swap event and nonevent for lower endpoint. Convexity and continuity for q≥η imply all intermediate ratios are attainable (already within the constructed q* slice). Infeasible evidence must not pass as zero risk.

Witness: nominal (0,0.75,0.25), TV budget 0.5 and eligible minimum 0.5. Fixing eligibility to its minimum gives upper 1/2, but keeping eligibility 0.75 gives upper 2/3. A calculation that automatically takes the smallest denominator can understate risk because changing the denominator also consumes drift. This formula is a closed form for an ordinary three-cell linear-fractional calculation, not a claim that a real distribution stays within a certain δ. Confidence-qualified δ or η requires reporting joint confidence/scope separately; this theorem cannot manufacture such evidence.

## Replay
All probability triples on grids of size 4,8,12,20, all grid radii and nonzero grid eligibility floors. Independent oracle enumerates feasible triples using full half-L1 distance and compares conditional extrema by integer cross multiplication. 114,756 queries, 10,585 inconsistent; 208,342 attained endpoint checks agreed. Synthetic counts.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
