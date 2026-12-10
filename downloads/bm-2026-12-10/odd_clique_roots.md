# Odd complete graphs: a conflict can require every pair Root

**Scope:** one common request and one next step. Each shared successor is a fair bit. One Root is given per pair and prescribes its exact two-bit law. The receiver wants one joint law for all the bits. This is an additive BM result; V1 is unchanged.

## Fair-bit Roots and cuts

For fair bits U,V the pair law is fully determined by q = P(U != V): probabilities 01 and 10 both equal q/2, and probabilities 00 and 11 both equal (1-q)/2. Every deterministic bit assignment makes a cut, marking exactly its disagreeing pairs. Any joint law is therefore a mixture of cut vectors. Conversely a mixture of cuts gives fair bits by choosing each cut's orientation with an independent fair flip. The feasible edge vectors are precisely the classical cut polytope.

## A sharp all-pairs rejection witness

Take the complete graph on n=2m+1 vertices, m>=1, with E=m(2m+1) pair Roots. Give every pair the same disagreement q*=m/(2m-1).

- **Full set fails.** A cut of sizes s and n-s separates s(n-s) edges, at most B=m(m+1). The proposed total E*q*=B+q* exceeds B.
- **Every one-Root deletion passes.** Call its endpoints a,b. Uniformly choose m vertices from the other 2m-1 and place them opposite a,b. Orient the cut fairly. Every a- or b-to-other pair disagrees with probability m/(2m-1). For two other vertices the probability is 2*m*(m-1)/((2m-1)*(2m-2)) = m/(2m-1), when such a pair exists. The deleted pair always agrees. This supplies an explicit joint sampler for every proper subset.

Thus in the one-Root-per-pair model the trivial upper bound E is attained for every odd n. On three vertices it is a three-Root conflict. On five vertices it is a ten-Root conflict: every simple cycle is individually feasible because it is a proper subset of pairs. Checking more cycles cannot substitute for the violated complete-graph constraint. By contrast, on a graph with no K5 minor, the classical cut-polytope characterization uses edge bounds and odd parity inequalities on cycles.

## Two exact repair costs

Keep all single-bit marginals fair. Pair-table total variation distance is |q-q*|. Any feasible repaired vector has sum at most B, so the sum of pair distances is at least q*, and the largest pair distance at least q*/E=1/((2m-1)*(2m+1)).

- **Spread the change.** A uniformly chosen cut of size m versus m+1 with fair orientation gives each edge B/E=(m+1)/(2m+1), attaining both lower bounds.
- **Change just one Root.** The one-deletion sampler also attains the minimum sum, by moving that pair's disagreement from q* to 0 and leaving all other Roots untouched. If only one Root may change, this move is forced by the sum bound.

For five fair bits the requested disagreement is 2/3 per pair. Spreading the repair gives 3/5 per pair, a change of 1/15 on each; changing only one pair costs 2/3 on that pair. Both have the same total pair change.

## BM interpretation and scope

The Branch rules supply pair laws for this Interaction. Those laws are local Leaves. A receiver whose Passport requires exact simultaneous next outputs must check a shared joint law; the individual pair laws can describe real outputs separately without qualifying together as that Root. The negative certificate uses the maximum number of disagreeing jobs in one realized Tree; the positive constructions give sampling rules. This does not supply a continuation Seed, prove a result for every even clique, or generalize to arbitrary nonfair marginals. The complete-graph inequality and the excluded-minor cycle theorem are classical: [Barahona and Mahjoub, On the Cut Polytope (1986)](https://www.lamsade.dauphine.fr/~mahjoub/Papers/BM86.pdf). Here they are used with explicit deletion and repair samplers for a fixed receiver contract.
