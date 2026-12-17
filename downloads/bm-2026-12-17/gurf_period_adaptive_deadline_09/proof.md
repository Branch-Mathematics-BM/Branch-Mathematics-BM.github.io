# Optimal chronological adaptive period discrimination

Research run: 2026-12-17T06:30Z.

Why: fixed schedules require more readings at short deadlines; test whether a single history-dependent observation can eliminate that tradeoff. Same promise of noiseless binary least period p or q, distinct primes p<q, time slots 0..N−1, chronological readings, one unit per read, deterministic worst case. No expected-cost or noise claim.

## Sharp theorem
The earliest feasible deadline remains N=p+q−1. At that deadline exactly p adaptive reads suffice, and fewer cannot guarantee identification at any deadline. For the lower count bound, an all-zero transcript after <p reads is consistent with each period: there is at least one unseen residue on both sides, where a 1 can be placed while sampled positions remain 0. Earliest deadline lower bound follows from the preceding residue-graph result: below p+q−1 even all available times have an ambiguous transcript, and adaptively taking a subset cannot resolve it.

For the strategy, first read times 0,…,p−2. Under the p-law these determine all residues except p−1. Consider the directed q-step cycle on p residues, deleting the outgoing edge from p−1. The remaining path has p−1 as final vertex; its p−1 known vertices form a connected prefix. For any remaining edge i→j with i in [0,p−2], time q+i is within the deadline. Under the q-law, output at q+i must equal the known output at i; under the p-law it equals the value at j.
- If the initial readings are not all equal, a consecutive pair of the known path vertices must disagree. Pick that edge with both endpoints known.
- If all initial readings are equal, exact prime period p requires the missing residue p−1 to be the opposite bit. Pick the edge ending there.
Either way, the two candidate laws predict opposite values at the chosen time; it is later than every initial read. This proof uses the period promise and disclosed sample times, not stagewise independence or fitting a sinusoid. Adaptive choice removes the fixed plan's sample-count/wait tradeoff in this narrowly defined case. It does not shorten the earliest feasible deadline.

## Replay
An exact dynamic program stores each candidate waveform and period, chooses the next allowed time, and minimizes 1+max(child costs), stopping only when all candidates have the same period. A separate list-based depth-bounded search verifies every deadline through 10 that appears in the five fixtures; fixed optimum recomputed by the previous connected-cover comparator. 67 deadline cases across (2,3),(2,5),(3,5),(3,7),(5,7). For p=3,q=5 earliest deadline N=7, 3 adaptive vs 4 fixed; p=5,q=7 at N=11, 5 adaptive vs 8 fixed. No synthetic tests of noisy or variable periods.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
