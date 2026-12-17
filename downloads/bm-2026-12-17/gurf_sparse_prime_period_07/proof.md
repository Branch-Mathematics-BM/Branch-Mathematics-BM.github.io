# Identifying which of two prime periods fits a sparse observation plan

Research run: 2026-12-17T05:30Z.

Why: test whether sparse scheduled measurements distinguish the candidate law, rather than whether a fit merely exists. Ground model: one noiseless binary sequence with unknown waveform and unknown phase absorbed into the residue values, promised exact least period either p or q, distinct primes p<q. The receiver only needs the period, not the waveform. Preselected integer observation times are exact; no cost for waiting and no risk or astronomy claim.

Graph construction: separate vertices for p-residues and q-residues, joining t mod p to t mod q at each sampled time t. Any pair of waveforms that agree on readings assigns one bit to each connected component (including unused residues); conversely any component assignment defines such a pair. For prime p or q exact period just means its waveform is nonconstant. Hence an ambiguous reading exists iff each side touches at least two components. For sufficiency pick two different components touched on each side and enforce inequality within each chosen pair; the two inequality edges, even if they share a component or repeat, are simultaneously 2-colorable. For necessity, a side contained in a single component would have constant waveform and violate the promise. This is an exact worst-case check independent of any probability on readings; for a concrete transcript one can instead directly test consistency of its residue labels and existence of a nonconstant completion.

Exact best arbitrary schedule: p readings. Sufficiency sample 0,q,…,(p−1)q, connecting all p-residues to a single q vertex. Lower bound: making any side all connected takes at least as many edges as vertices on that side, since its component contains at least one opposite vertex. Exact best consecutive schedule: p+q−1 readings, the coprime contiguous boundary of the [Fine–Wilf periodicity theorem](https://doi.org/10.1090/S0002-9939-1965-0174934-9). Direct proof in this setting: up to q consecutive readings, no q residue repeats and both sides touch multiple components. Between q and p+q−2 inclusive, every vertex is touched and connecting either side would force connectivity of the whole graph, but fewer than p+q−1 edges cannot connect all p+q vertices. At p+q−1, pairs of times t and t+q for t=0..p−2 connect the p residues along the q-step cycle with one edge removed, making them all connected. Translation of the time origin only relabels vertices. Advantage in sample count does not imply better wall-clock latency: the spaced schedule uses time through (p−1)q. Constant signals, harmonics with composite candidate periods, missing timestamps, and noisy data are not covered by this two-line component criterion. No novelty claim over periodicity graph methods.

Independent replay: explicit signature intersections over all nonconstant binary waveforms compared to graph components. Exhaustively verified all 50,240 time subsets for (2,3),(2,5),(2,7),(3,5), and consecutive/spaced probes for six prime pairs including (5,7),(7,11). Example p=3,q=5: three spaced readings at 0,5,10 separate the promised laws, but consecutive sampling requires seven. Synthetic checks, not observations of any real oscillator.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
