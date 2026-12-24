# Run 353: quadratic-size common-law probability receiver under arbitrary dependence

## Why
Runs 338, 339, 344–347 handled independent Bernoulli outages, fixed survivor counts, conditional odds and sensitivity. A fixed count and individual survival marginals do not determine the dependence between observations. This run investigates a sharp probability receiver that does not assume independence or exchangeability, while avoiding an exponentially large list of all surviving sets.

## Contract
There are n identified nonempty closed bounded intervals I_i=[l_i,u_i] of compatible common scalar values. Exactly k IDs survive (0≤k≤n). The distribution of the survivor set S is otherwise arbitrary subject to P(i∈S)=p_i. The common-law event A is ∩_{i∈S} I_i≠∅; by convention the empty intersection of constraints is feasible. The inputs are fixed-count conditional marginals, not unconditioned Bernoulli odds. If the supplied p_i are inconsistent, report infeasibility, not a probability. In isolation, p is feasible exactly when 0≤p_i≤1 and Σp_i=k: the fixed-cardinality hypersimplex is the convex hull of the incidence vectors of all k-subsets, as proved by perturbing any two fractional coordinates while preserving their sum.

A direct finite LP has variable w_S≥0 for every size-k survivor set, Σw_S=1, Σ_{S∋i}w_S=p_i, and objective Σ_{S∈A}w_S. Minimizing and maximizing give sharp bounds, but there may be binomial(n,k) columns.

## Canonical groups
Order IDs by increasing upper endpoint u_i, breaking ties by ID. For nonempty S, let a be its first surviving ID in this order. Thus every other surviving interval has upper endpoint at least u_a. A holds exactly when every other survivor has lower endpoint ≤u_a. If that condition holds, u_a belongs to every surviving interval. If it fails, a surviving interval lies wholly to the right of u_a, so its intersection with a is empty.

For anchor a let J_a be all later IDs, G_a={j∈J_a:l_j≤u_a}, and H_a=J_a\G_a. Divide all survivor sets into two canonical types per anchor:
* success: a forced, k−1 additional IDs from G_a;
* failure: a forced, k−1 additional IDs from J_a, at least one from H_a.
Discard impossible groups. These groups partition the entire collection, including endpoint ties. For k=0 use one success group with no IDs. For k=1 failure groups are impossible.

## Exact polynomial-size LP
For each group g introduce λ_g≥0 (its probability) and z_gj for its permitted nonanchor IDs j (joint probability of the group and that ID surviving). For a group with r=k−1 additional IDs, impose 0≤z_gj≤λ_g and Σ_j z_gj=rλ_g. For failure groups add Σ_{j∈H_a}z_gj≥λ_g. Require Σ_g λ_g=1 and for each original ID i,
p_i=Σ_{g:anchor(g)=i}λ_g + Σ_{g:i permitted} z_gi.
The desired sharp lower and upper values are the minimum and maximum of Σ_{g success}λ_g. The formulation has at most 2n groups and O(n²) variables and constraints (one bound per permitted coordinate apart from nonnegativity, plus the displayed equations/inequalities). Rational inputs permit standard rational LP algorithms. No claim of a specific implementation complexity for exact bit arithmetic is made.

Proof of exactness: any genuine joint distribution supplies a feasible point by canonical grouping. Conversely, for a group with λ>0, divide its coordinate masses by λ. In a success group these normalized values belong to the cardinality hypersimplex, whose vertices are binary. A failure group has the additional partition quota Σ_bad z≥1. All vertices of that polytope are binary too. If at least two fractional coordinates lie in the same part (bad or good), a small opposite perturbation preserves both cardinality and quota, contradicting extremality. If there are fractional coordinates in both parts but at most one in each, the fixed total forces exactly two. If the bad quota is slack, opposite perturbation between the two parts contradicts extremality; if it is tight, the sum of the bad coordinates is the integer 1, incompatible with exactly one fractional bad coordinate. A single fractional coordinate is impossible by the integer total. Thus every feasible normalized vector is a convex combination of allowed binary sets, and multiplying the mixture by λ realizes the group. Groups of zero mass contribute nothing. Combining the group mixtures produces a genuine joint distribution with precisely the supplied marginals and objective. The lower and upper LP bounds are attained. The same proof allows interval uncertainty on p by replacing each marginal equality with its allowed lower and upper inequality; additional dependence constraints such as pairwise marginals are not generally captured by these variables.

## Baseline and exact adversarial example
As an intermediate comparison, success groups can use the same canonical anchor, while failures can use any disjoint pair of intervals as two forced IDs, plus k−2 others from all remaining IDs. That cover gives an exact LP by the simpler hypersimplex proof. Failure group membership may overlap; assign each genuine failure to just one witness pair. This uses O(n³) variables. The canonical partition and single quota above reduce the variable bound to O(n²). These are classical convex-hull/cardinality and interval-order facts applied to a specific receiver, not a claim of novel linear programming or universal speed.

For I₀=I₁={0}, I₂=I₃={1}, k=2, p_i=1/2, the lower bound is zero (choose {0,2} or {1,3} equally) and upper bound is one (choose {0,1} or {2,3} equally). Both have identical individual marginals and survivor counts. Uniform fixed-count sampling gives 1/3 instead; it is one possible model, not a forced probability.

## Implementation and verification
Deterministic synthetic closed intervals and feasible marginals from mixtures of size-k sets. In 240 families with n=2–8 and k=0–n, all 3,066 survivor masks satisfy both cover and canonical partition membership checks. Both minima and maxima agree between the full enumeration LP, the disjoint-pair-cover LP, and the quadratic anchor-quota LP (960 comparisons to the full LP). Reconstruct genuine distributions from the quadratic solution by repeatedly subtracting an allowed vertex mixture. If the normalized bad quota is active, a selected vertex has exactly one bad ID; if slack, its removal must leave enough remaining bad mass. Explicit reconstructed distributions contain 1,125 support atoms in total and independently match all marginal and objective constraints. Numerical tolerance is 2×10^-6 for these LP checks. The algebraic polyhedral proof is exact; the JavaScript simplex and its output are floating-point checks, not formal rational certificates for the random optima.

37 of 240 families have genuinely differing approximate lower/upper bounds; 41 have lower bound strictly between zero and one, and 54 have upper bound strictly between zero and one. Summed small-instance variables: full enumeration 3,066, pair-cover 8,744, anchor-quota 3,313. The new formulation is actually smaller than full enumeration in only 40 small cases; polynomial size does not promise lower overhead on tiny examples.

Larger deterministic fixture families report formulation sizes without solving the large LPs: n=32,k=8 gives 10,518,300 full columns, 7,430 pair-cover variables, 731 anchor-quota variables. At n=128,k=32, full columns 1,477,806,921,502,280,666,682,474,774,300, pair-cover variables 468,290, anchor-quota variables 11,415. These are exact structural counts, not timings, memory benchmarks, or empirical observations. The program uses an explicit small dense two-phase simplex for reproducible comparisons only. No observational outage dependence, physical calibration, or novelty claim.

## Replay program


## Result
