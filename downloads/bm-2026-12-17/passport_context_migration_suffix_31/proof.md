# Append-only repair of Passport tags after receiver context widens

Research run: 2026-12-17T11:00Z.

Why: distinguish a code that can be redesigned for broadened context from an already-issued tag that downstream cannot overwrite. Use the prior pentagon two-symbol contract: under old shared edge context 15 native pairs are possible and four tags suffice; new receiver allows independent contexts, so all 25 pairs are possible, with the strong-square conflict graph. A migration encoder knows the native pair and appends one suffix. Previously admissible pairs must keep their four-tag assignment; newly admissible pairs can be assigned any of the four prefixes. Decoder sees prefix and suffix plus new context. No rewrite, errors, security or permissions claimed. If actual migration lost the pair already, this construction does not recover it.

## Criterion and witness
For fixed suffix alphabet size B, code assignment is exact list coloring of the new conflict graph: old pair with prefix a has allowed colors {(a,0),…,(a,B−1)}; new pair has all 4B choices. Given a coloring, conflict pairs never get the same combined tag, so decoder lookup is unique in each new context. Conversely exact decoder implies a proper list coloring. If there are no newly admitted vertices, optimum suffix is simply max chromatic number of the conflict subgraphs induced by the old prefix classes (independent suffix labels per class). Newly admitted pairs must also pass the global extension check.

A sound old four-tag assignment has prefix 3 on the five oriented off-diagonal pairs (0,4),(1,0),(2,1),(3,2),(4,3). They form a 5-cycle in the new conflict graph, so two suffix values cannot repair that prefix; three are necessary. The concrete old assignment and 3-value extension are in raw output. Another old assignment of the same width admits two suffixes; four prefix values times one suffix cannot cover the enlarged contract requiring five total tags. Thus even a minimum-width old tag can carry different migration cost depending on its assignment. It is not a limit on a fresh new five-tag encoder.

## Exhaustive verification
For each valid four-coloring of the old diagonal cycle, each shared context's other two pairs must use the two remaining colors (two orders independently). There are (3^5−3)·2^5=7,680 labeled old minimum-width plans. Exact backtracking selects a remaining vertex with smallest currently legal color list and enumerates its allowed choices. It first establishes lower bounds on old-only fibers then explicitly adds new vertices, seeking the first B. 7,440 plans need exactly two suffix values, 240 need three. Of these, 240 of the two-suffix plans need no extra suffix for old vertices alone but still must accommodate new inputs; broadening the domain is a distinct check. Every constructed extension was checked directly for frozen prefixes and all graph conflicts; an odd-cycle witness supplies a mathematical lower bound for the three-suffix example. Synthetic exhaustive counts, not real migration frequencies. Standard list-coloring baseline, no novelty claim.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
