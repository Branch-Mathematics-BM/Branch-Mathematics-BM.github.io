# Phase-aware receiver Passport for scheduled law changes
Run 2026-12-18 01:00 UTC. Replay revision scheduled-receiver-1.0. Synthetic GF(2)/GF(3) inputs, seed 0x563bf30e, and explicit witnesses only.

Why: arbitrary-word observability can demand more information than the receiver needs under a schedule. Identify the smallest exact report, the latest necessary check, and the cost of an encoder that cannot see the schedule phase.

Contract: fixed d-dimensional linear state, deterministic public policy phase s in a finite set of Q phases, partial next-phase map g(s,a), and fixed linear law A_a for each permitted label a. Phase transitions depend only on s and a, not on the physical state. At phase s the receiver observes scalar row c_s on the state, with zero rows for no read. Exact field, no noise. Both candidate states start in the same phase; they are compared over every legal future word including empty. This does not identify unknown or state-dependent phases.

Proof: start U_s^0=span(c_s). Iterate U_s^(t+1)=U_s^t + sum over legal a of U_g(s,a)^t A_a. By induction this spans receiver rows for exactly all permitted readouts up to horizon t. Its annihilator is the set of invisible differences. The tuple of spaces is nested, and one unchanged round implies stability; otherwise the sum of their dimensions goes up by at least one. With initial total rank R>0 and capacity dQ, length dQ-R suffices, hence at most dQ-1. With R=0 no read can distinguish anything. Closure also proves admissible deterministic update: starting differences invisible at s remain invisible after A_a at g(s,a). This is standard observability of a finite policy lift, not a novelty claim; compare Mihály Petreczky, https://doi.org/10.1016/j.sysconle.2007.04.006 (including admissible switching sequences). Exhaustive state-by-phase search is the independent oracle.

Sharpness: create Q cyclic phases 0 through Q-1, only the last one reads e_d^T. Every edge uses the identity except the last-to-first edge, which takes e_j to e_(j+1), and e_d to zero. Starting at phase 0 with difference e1, first readout difference is after exactly dQ-1 steps. Thus the one-phase horizon d-1 cannot be reused even though physical state dimension is unchanged.

Exact tags over GF(p): let r_s=dim U_s at closure. If encoder and receiver know the phase, p^r_s tags are necessary and sufficient at s by quotienting by the annihilator; reuse a common alphabet of size p^max(r_s) across phases. If only the receiver knows the phase at decoding and the same initial tag must serve every phase, its equal-tag pairs must belong to all phase annihilators. This is the annihilator of the span of the union, so exactly p^dim(sum U_s) tags are required and sufficient for that initial report. This pooled guarantee does not promise the same encoding can be updated without a phase label. Explicit case: two terminal phases respectively read x_1 and x_2 in GF(2)^2. A phase-aware encoder needs a two-value alphabet; a phase-blind encoder needs four.

Verification: all 154,520 direct state-by-phase BFS comparisons over 2,000 seeded fixtures matched the first nonzero horizon. The pooled alphabet was strictly larger in 164 of those fixtures. Additional sharp construction checked all 16 combinations d,Q in 2 through 5, independent of seeded cases; BFS verified first difference exactly dQ-1 for a witness. No timing or physical claims.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
