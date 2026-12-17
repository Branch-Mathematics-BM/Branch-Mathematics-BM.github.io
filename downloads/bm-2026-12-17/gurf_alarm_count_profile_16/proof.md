# GURF: exact compatibility of sensor alarm marginals and count distributions

Research run: 2026-12-17T18:30Z.

Why: A receiver can know each alarm probability without knowing which alarms coincide. Test whether a proposed distribution of the total simultaneous alarms is compatible with exact per-sensor marginals or with interval-valued marginals. This is about simultaneous binary flags, not a time-run alert or a fitted sensor claim.

Contract: n binary flags with unknown dependence. Proposed count profile q_j is a nonnegative mass on j=0,...,n; total M; p_i is mass on sensor i flag 1. Unnormalized units are allowed; divide by M for probabilities. For exact inputs require 0<=p_i<=M, and for Box inputs valid lower/upper bounds L_i,U_i in [0,M]. No independence, pairing assumptions, or claims that marginal intervals have statistical confidence.

Exact rule: Require sum(p)=sum(j q_j). Sort p descending, require every k-prefix to have sum at most sum(q_j min(k,j)). Necessity follows because at most min(k,j) of the named k sensors can be on in any count-j world. Sufficiency: flow from count class j with total supply j q_j, edges to each sensor of capacity q_j, and sensor demand p_i. The cut condition for a subset of k sensors is the stated bound and the worst such subset is the k largest p_i. On any positive class, normalize flows by q_j to get a vector in [0,1]^n summing to j. It is a mixture of size-j binary vectors: a fractional vertex would have at least two fractional coordinates and admit opposite perturbations, impossible at a vertex. Joining these class mixtures gives a compatible distribution. In integral tape units, one may instead use q_j rows of degree j with unit-capacity edges to sensors, giving an integral construction by max flow. Established baseline: [Ryser's original zero-one matrix work](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S0008414X00044734#page=1), the Gale–Ryser degree criterion.

Box extension: First check whether required expected count mass mu=sum(j q_j) is in [sum(L),sum(U)]. Choose one common level lambda such that clipped p_i*=min(U_i,max(L_i,lambda)) sums to mu, possible by continuity. This is the least concentrated vector in the box with that total: for thresholds t>=lambda, every positive excess (p_i*−t)_+ is forced by L_i; for thresholds t<=lambda, every positive deficit (t−p_i*)_+ is forced by U_i. Equal totals convert deficits to excesses. Thus p* minimizes the sum of excesses for every threshold. Because the k-largest sum equals the minimum over t of k t+sum((p_i−t)_+), p* minimizes each sorted prefix, and the exact rules at p* decide whether any vector in the box can be compatible. If raw bounds are integer but p* is rational, a compatible integer tape still exists: split count classes into unit rows and use sensor lower and upper degree bounds in the integral flow; the rational solution already proves fractional feasibility there. The replay uses exact common denominators, not approximate floating search. It does not claim the water-fill principle or degree theorem as new.

Simple rejection with matching mean: q=[1,1,1,1], p=[4,2,0] in mass-four units. Both expected totals are six, but a sensor that is always on demands mass four, while the count profile permits a flag in at most three states' worth of mass. The top-one cut certifies failure. Valid interval receipts without this failure imply consistency, not identification of dependence.

Verification: Enumerated 4,206 integer tapes in two grids with 3 or 4 sensors and total mass four. Compared 48,125 exact-marginal/profile queries and 118,125 box/profile queries against independently aggregated tapes; all agreed. 2,106 exact requests failed a concentration cut despite matching total expectation. Includes genuine fractional water-fill levels, without relying on rounded probabilities. No timing or real sensor claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
