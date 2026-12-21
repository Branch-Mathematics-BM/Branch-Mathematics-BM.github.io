# Exact Passport grouping by counts of repeated private-mass types
2026-12-21 19:30 UTC.

## Why
Run 210 showed that sorting contexts and grouping adjacent ones can produce a worse answer, while exact subset search grows with every individual context. This run tests a valid reduction when many different contexts have the same private mass.

## Exact reduction and recurrence
Keep the shared-background, disjoint-private-support setting and use deterministic assignment to decoder groups at fixed TV tolerance. Group feasibility depends only on the multiset of private masses, not on support names, by the run 208 criterion. Represent each group by its counts g_j of contexts with private mass a_j; precompute which nonempty count vectors are feasible at the given tolerance. Maintain a state c of remaining counts. For a fixed index j with c_j>0, some group in any partition includes a context of type j. Therefore minimize 1+F(c-g) over feasible templates with g≤c and g_j>0, with F(0)=0. Swapping equal-mass identities never changes feasibility. Conversely a count partition can be assigned to distinct private-support identities by taking any unused contexts of each required type, using the one-decoder witness on each resulting group. Context identities are not merged in the delivered distributions.

If there are d types with counts C_j, there are S=product_j(C_j+1) count states. The implementation checks each feasible nonempty template at most once per state and stores optimal predecessor choices; with T accepted templates, work is O(d S (1+T)) and state/configuration space O(S+d T). This is classical configuration dynamic programming and does not imply tractability when the number of types increases.

## Replay and case
The independent identity-subset baseline tests decoder feasibility by scanning all total private masses in each input grid. It matched each of 2,200 seeded cases. The count solver represented 49,379 states in that suite versus 834,910 identity states. For 100 contexts at private mass 0.7 and 100 at 0.8 with TV tolerance 0.5, exactly 75 decoder groups suffice: fifty (0.7,0.7,0.8) triples and twenty-five (0.8,0.8) pairs. No group of four fits, and a triple needs at least two lower-mass contexts. Thus at most fifty triples fit and 200 contexts require at least 75 groups. The replay reconstructs this result from 10,201 count states. The numbers are state and group counts, not measured timing, a claim about randomized assignments, or a frozen V1 change.
