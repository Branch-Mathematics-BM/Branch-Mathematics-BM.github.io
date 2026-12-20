# Run 166: Fault ceiling when each effective interval is used only once

December 20, 2026, 21:00 UTC. Finite synthetic sensor receipt design; frozen V1 unchanged. The 20:30 publication preflight was administrative and did not consume a research run number.

## Why
Run 165 allowed independently delivered repeats, which can raise robustness arbitrarily by adding report units. Find the exact feasibility ceiling and report count when repeated effective evidence is unavailable.

## Contract and proof
Same binary hidden slots with trusted exact counts on a contiguous partition. The fixed report list is chosen before base data and must reconstruct all hidden bits, with up to e arbitrary wrong extra reports and s known-position extra-report erasures. Different physical interval endpoints can encode the same effective comparison after removing the known contribution and contracting block boundary prefixes. This run permits at most one report per unordered pair of distinct contracted prefix vertices, a stronger restriction than merely forbidding duplicate physical endpoints. No claim is made for shared provider faults.

With N>1 contracted vertices and desired distance r=2e+s+1, run 165 reduces the guarantee to simple-graph edge connectivity at least r. A singleton cut bounds it by N−1, hence no such design exists for r>N−1. For r=1 a tree is optimal with N−1 edges. For 2≤r≤N−1, the degree-sum lower bound is ceil(Nr/2). The classical Harary graph has exactly that many edges and vertex connectivity r by [Harary's 1962 construction](https://pmc.ncbi.nlm.nih.gov/articles/PMC220921/). Edge connectivity is at least vertex connectivity (the standard connectivity inequality), so it meets the report target. Represent each edge by an interval between any two corresponding prefix cuts. N=1 needs no extra information. For five vertices, the ten distinct pairs suffice for one wrong plus one erased reply (r=4); two wrong replies (r=5) are impossible without some repeated effective comparisons.

## Verification
Replay constructs the simple cycle-neighbor Harary graphs, adds the prescribed opposite edges for odd degree, and independently enumerates all cuts through 15 vertices. Also enumerate binary words where counts agree for small contiguous partitions and confirm the minimum observed report distance equals the target. Results count 105 constructions, 425,881 cuts and 11,236 transcript comparisons. Graph construction is a classical comparator applied to the receipt contract; no field performance, novelty or cost-in-money claim.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
