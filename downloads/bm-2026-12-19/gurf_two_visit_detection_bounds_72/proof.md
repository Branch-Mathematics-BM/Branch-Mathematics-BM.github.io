# What two visits can identify when detection varies across sites
Run 2026-12-18 21:30 UTC. Revision 72.1. Synthetic probability laws only.

## Why
An organism or condition can be present without being detected. A second independent visit may separate occupancy from imperfect detection in a homogeneous model, but the independence must be interpreted relative to the site's detectability and the result can fail under heterogeneity. Establish what two-visit logs alone identify.

## Scope and sharp result
A site is occupied with probability ψ; unoccupied sites produce no detections. At an occupied site an unknown propensity P lies in [ℓ,1]. Given occupancy and P, the two visits are independent Bernoulli(P) and the state stays occupied. Define m1=Pr(detect on the first visit)=ψ E[P], m2=Pr(detect on both)=ψ E[P²]. The entire exchangeable transcript is (00,10,01,11)=(1−2m1+m2,m1−m2,m1−m2,m2). These are exact law-level quantities, not sample estimates. This is a finite moment control alongside the standard [repeat-survey occupancy baseline](https://pubs.usgs.gov/publication/5224176).

For any feasible m1>0 and m2>0 the exact occupancy range is
m1²/m2 ≤ ψ ≤ min(1, ((1+ℓ)m1−m2)/ℓ) when ℓ>0;
with ℓ=0 the upper endpoint is 1.

Proof: Jensen gives E[P²]≥E[P]², and since (P−ℓ)(1−P)≥0, E[P²]≤(1+ℓ)E[P]−ℓ. These give the endpoints. For any ψ in the proposed interval, let μ=m1/ψ and r=m2/m1. Feasibility of the observed law implies ℓ≤r≤1. The lower bound on ψ gives μ≤r≤1; when ℓ>0 the upper bound on ψ gives μ≥ℓ/(1+ℓ−r)≥ℓ. Thus μ is in [ℓ,1]. Holding μ fixed, a point mass at μ gives the smallest second moment μ² and an endpoint mixture of mean μ gives the largest, (1+ℓ)μ−ℓ. Mixing those two distributions fills the interval, which contains m2/ψ by construction. When ℓ=1 only P=1 is possible and ψ=m1=m2. When both observed moments are zero, ℓ>0 forces ψ=0, while ℓ=0 permits every ψ by putting all occupied site's propensity at zero. Homogeneous positive detectability collapses to ψ=m1²/m2 and P=m2/m1, not a general estimate when detectability varies.

## Counterexample and replay
The exact joint visit law (0.625,0.125,0.125,0.125) is consistent with ψ=0.5, P=0.5 for all occupied sites. It is also consistent with ψ=1 and occupied propensities 1/8 and 3/4 in proportions 4:1. If a reliable floor ℓ=1/4 is imposed, the same law instead has upper ψ=0.75, attained with the occupied population split 8:1 between P=1/4 and P=1. The observed law does not establish that floor. Independent integer computation of Bernoulli outcome masses verified the formulas and moment inequalities on 34,840 positive-moment finite fixtures. The result does not infer organism abundance, prove a habitat intervention, or permit treating a missed survey as a nondetection. Timing differences, correlated visits after conditioning, false positives, and changed occupancy need separate models or controls. No actual field data or frozen V1 change.

Standalone [program](replay.js) and [raw output](result.json).
