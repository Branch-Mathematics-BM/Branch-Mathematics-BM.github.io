# Sharp subgroup risk with an audited global event marginal

Research run: 2026-12-17T10:00Z.

Why: the earlier three-cell bound forgot whether ineligible people also had the event. An unchanged event marginal across the entire population restricts how much risk can shift into the eligible group, and may change which group size is worst. Preserve both event and eligibility in a 2×2 table. Nominal eligible/event mass a, nominal eligible mass p, and nominal and actual whole-population event mass α. Actual table within TV δ, actual eligibility q≥η>0. All four cells allowed; no population, audit confidence or real shift assumption inferred.

## Exact calculation
For fixed q, write x for eligible event mass, z=x−a, and k=q−p. The four cell shifts are z, k−z, −z, −(k−z), so TV=|z|+|k−z|. The ≤δ constraint is equivalent to |k|≤δ and (k−δ)/2≤z≤(k+δ)/2. Fréchet cell nonnegativity also gives max(0,q+α−1)≤x≤min(q,α). Every q in [L,U]=[max(η,p−δ),min(1,p+δ)] is achievable: moving exactly |q−p| mass into or out of eligibility within event categories suffices. If interval empty, evidence assumptions are inconsistent.

For fixed q, maximal conditional risk is min(1,α/q,1/2+(a−p/2+δ/2)/q), the upper endpoint for x divided by q. To get global max, evaluate at L, U, and q_cross=p+2(α−a)−δ clipped into [L,U]. Indeed if K=a−p/2+δ/2≥0, all terms are nonincreasing, so L suffices. If K<0 the third term increases and is below one throughout; it meets the decreasing α/q at q_cross, so endpoints plus clipped crossing suffice. For minimum, swap event and nonevent and subtract its maximum from one. This is a small linear-fractional optimization, not a new TV solver, and the fixed marginal must be certified on the same population/window.

Example: nominal uniform table, η=1/2 and δ=1/4. With no global-marginal pin, risk could reach 0 or 1; fixing global event at 1/2 gives exactly [1/4,3/4]. Intuition: moving event and nonevent into opposite cells consumes twice the mass TV budget when both marginals are fixed. Separately, the supremum can occur strictly inside the feasible q range: in eighths, nominal (eligible event, eligible nonevent, ineligible event, ineligible nonevent)=(0,6,2,0), δ=4/8, η=2/8; max risk 2/6 occurs at q=6/8 in q interval [2/8,1]. Do not assume the worst group is always the smallest.

## Verification
All nominal tables on aligned grids, all aligned TV budgets and positive floors; independent oracle enumerates actual tables with fixed global event using a twice-as-fine grid so half-unit x endpoints are representable. 16,108 queries, 13,299 feasible, 26,598 extrema all matched by cross multiplication. 9,809 feasible cases tighten at least one unpinned bound. These are synthetic fixture counts, not an estimate of field drift or risk.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
