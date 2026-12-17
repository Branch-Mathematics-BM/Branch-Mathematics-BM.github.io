# Exact read-budget versus deadline frontier for two prime periods

Research run: 2026-12-17T06:00Z.

Why: the previous minimum-measurement plan can wait much longer than consecutive sampling. Distinguish elapsed slots from acquired readings, using the same noiseless unknown binary waveform and distinct prime least-period promise p<q. Allowed read times are 0,…,N−1, each at unit cost. Find minimum worst-case count among fixed, preselected plans, not adaptive strategies.

## Exact cost reduction
In the available bipartite residue graph, take all p vertices as terminals. Each q vertex has a neighborhood set in the p residues. Let j_p be the smallest number of such sets whose union covers all p terminals and whose intersecting sets form a connected cover; if impossible, cost is infinite. Then cheapest plan connecting every p residue costs exactly p+j_p−1. For the lower bound any successful plan has a component containing all p terminals and j connected q vertices, and at least p+j−1 edges; their available neighbor sets cover and connect the terminal residues, so j≥j_p. For sufficiency choose the cover, take its connected bipartite graph on all p terminals and the j_p chosen vertices, and read the times on any spanning tree. Degree-one opposite vertices never help a minimum cover with p≥2, so their sets can be removed in implementation. Solve symmetrically for q; take min of the two side costs by the previous graph criterion. This is a restricted Steiner-tree formulation using standard graph methods; enumeration of opposite subsets is exact but exponential in count of opposite vertices.

No fixed plan is possible below N=p+q−1; retaining every allowed sample would already fail. Earliest possible p-read plan needs N=(p−1)q+1: budget p forces one q vertex connected to all p residues, requiring p times with a common residue modulo q, and times 0,q,…,(p−1)q attain the deadline. In between there are genuine tradeoffs. For (p,q)=(3,5), at N=7 four reads {0,1,5,6} suffice instead of all seven, but three cannot suffice before N=11. For (5,7), successive improvements (slots,reads) = (11,8),(15,7),(16,6),(29,5). This is not a temporal performance guarantee for a physically sampled signal.

## Verification
Independent brute force: enumerate actual timestamp subsets and explicitly intersect nonconstant binary waveform signatures at each subset; independently recover each cumulative deadline optimum. Agreement for 50,236 nonempty schedules across p×q≤15, and exact graph frontiers for six pairs total. During implementation this oracle caught an off-by-one tree-size mistake (p+j rather than p+j−1); the preserved replay uses corrected edge count. Larger graph-only fixture outcomes are not claimed independently enumerated.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
