# Sharp occupancy bounds from three repeat visits with a detectability floor
Run 2026-12-18 22:00 UTC. Revision 73.1. Synthetic moment laws only.

## Why
Two visits can leave a substantial ambiguity about occupancy when sites differ in detectability. Find out how a third visit narrows it without assuming all occupied sites are equally visible. This is a scoped moment analysis, not a field result or a replacement for the standard [repeat-survey occupancy model](https://pubs.usgs.gov/publication/5224176).

## Contract
Occupancy status is stable for all three visits. There are no false positives. For an occupied site, one propensity P in [a,1] is shared across conditionally independent visits, with a>0 known. Define m_j as the probability that the first j visits all detect, for j=1,2,3. These moments determine the exchangeable three-visit law (each particular pattern with k detections is E[P^k(1−P)^(3−k)] with absent sites treated as propensity zero). No finite-sample confidence interval is implied.

Let R be the occupied subprobability measure; its total mass ψ is the occupancy. For m1>0 define the size-weighted measure Q(dx)=x R(dx)/m1, of total one. Its mean and second moment are μ=m2/m1 and s=m3/m1. In reverse, R(dx)=m1 Q(dx)/x, so ψ=m1 E_Q[1/X]. Every Q supported on [a,1] with these moments corresponds to an admissible original law iff this ψ≤1 (fill the remainder with unoccupied sites).

## Exact interval
If s=μ² the size-weighted law is concentrated at μ and ψ=m1/μ. This covers means at either support endpoint. If m1=0, a>0 forces ψ=0. Otherwise, in the nondegenerate feasible case a<μ<1, define t=(s−aμ)/(μ−a), u=(μ−s)/(1−μ). Feasibility μ²≤s≤(a+1)μ−a ensures t∈[μ,1] and u∈[a,μ]. The mean-μ laws on {a,t} and {u,1} match s. Let H(l,r)=(l+r−μ)/(lr), the expected inverse under the two-point mean-μ law. The sharp occupancy interval is
[m1 H(u,1), min(1,m1 H(a,t))], provided nonempty.

To prove the extremizers, interpolate g(x)=1/x with a quadratic q agreeing at an endpoint e and a second point z, with matching first derivative at z. Its residual is g(x)−q(x)=−(x−e)(x−z)²/(e z² x): multiply by x, use the three roots with multiplicities and value 1 at x=0 to determine the polynomial. With e=a,z=t the residual is nonpositive on [a,1], giving an upper bound exact for {a,t}; with e=1,z=u it is nonnegative, giving a lower bound exact for {u,1}. Every Q with the declared moments has the same quadratic expectation. Mixing the extremal Q laws fills the range; intersect with ψ≤1. The formula uses positive a. A detection floor is a design assumption requiring independent justification, not something this algebra estimates.

## Replay
Direct finite weighted atoms produced 4,576 distributions for testing the sharp formula; 462 additional endpoint-distribution checks confirmed attainment. Floating-point fixtures agreed within 4e-15; the envelope proof is exact. With a=1/4, m1=0.30, m2=0.18, the two-visit range is [0.50,0.78]. Imposing m3=0.12 narrows it to [27/50,153/250]=[0.54,0.612]. The two distinct bounding models still produce the same three-visit law, so a third visit improves this example but does not identify a single occupancy value. No claim about actual detection, abundance, causal effects, or frozen V1 change.

Standalone [program](replay.js) and [raw output](result.json).
