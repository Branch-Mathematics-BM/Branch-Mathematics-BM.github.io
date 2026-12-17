# Typed engine: one binary axis gives integral repair of three marginal receipts

Research run: 2026-12-17T17:00Z.

Why: The previous exact three-receipt solver assumed two binary endpoints. Ask whether two are necessary for whole-record feasibility and sharp linear-event bounds. One binary axis suffices; the remaining axes may have arbitrary finite sizes.

Contract: Exact pair receipts (A,B), (A,S), (B,S) from the same joint draw, with A binary (any axis can be relabeled), and known nonnegative masses. Check same-axis marginal consistency and grand totals first. B and S have no extra structural constraints beyond the supplied pair masses. Separately valid receipts with matched one-axis marginals can still lack a joint law. For whole-record interpretation the receipt counts must be integers.

Reduction: Let U_sb=(B,S) mass, R_s=(A=1,S) mass and C_b=(A=1,B) mass. Choose z_sb in [0,U_sb] with row sums R and column sums C; its complement U_sb−z_sb supplies A=0. This bijection proves equivalence to a capacitated transportation problem. Build a network with source-to-row capacities R, row-to-column U, and column-to-sink C. A flow of total sum(R)=sum(C) gives exactly a lawful joint completion. For a flow deficit a cut with reachable rows I and columns J has capacity R(outside I)+U(I,outside J)+C(J) below demand, a short rejection witness that preserves the difference between incompatible and uncertain. Network flows with integer capacities supply integer optimal flows, so feasibility over reals implies existence of whole-record completion in this scope.

For an event or any linear payoff with weights w0,w1 on the two A layers, payoff is sum(w0·U)+sum((w1−w0)·z). Maximize or minimize via min-cost integral flow with reversed cost for maximization. No independence model, marginal multiplication, or sampling is needed. Established baseline: [Ford and Fulkerson, Maximal Flow Through a Network](https://www.cs.yale.edu/homes/lans/readings/routing/ford-max_flow-1956.pdf); the binary-layer elimination is a transportation reduction, not a new network-flow algorithm. [De Loera and Onn's broader construction](https://cris.technion.ac.il/en/publications/all-linear-and-integer-programs-are-slim-3-way-transportation-pro/) is a reason not to assume integrality for arbitrary three-valued layered receipts. This replay does not establish the smallest nongeneric failure, test nonbinary layers, or benchmark wall time.

Witness: U has unit capacity only at (0,1) and (1,0); R requires one from row 1, C requires one into column 1. Every row and column demand is locally within its capacity, and one-variable marginals agree after filling the A=0 complement, but row 1 cannot feed column 1. Residual reachable sets I={1}, J={0} certify zero against demand one.

Verification: Independently enumerated all 19,683 tables for unit-capacity 3×3 pair fixtures and grouped by their exact margins. Checked 32,816 equal-total, locally bounded margin requests, including 14,976 failed with explicit cuts; the remaining 17,840 passed. Both extrema of three signed receiver objectives agreed with direct enumeration on 53,520 comparisons. Counts are synthetic, not estimates of occurrence.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
