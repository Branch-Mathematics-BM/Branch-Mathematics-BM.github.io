# Minimum-cost mixed-width Passport fault groups

Research run: 2026-12-17T08:00Z.

Why: equal coordinate counts do not choose among differently priced fault domains, especially when one group can deliver both bits for a price below two separate groups. Receiver wants (u,v) exactly under at most e group errors and s known group erasures. Each independently addressable group is chosen from fixed single parity u/v/u XOR v with prices sorted a≤b≤c (permutation symmetric), or a full two-bit symbol with cost g. Repetition by using new distinct groups is allowed without limit. A fault may replace a group's entire symbol; no independence assumption needed beyond the bounded number of affected groups. No other nonlinear report types, budgets by owner/domain, discounts, or actual operations.

## Formula
Let D=2e+s+1, required group distance by the previous indistinguishable-transcript argument. F full groups leave residual demand r=max(0,D−F). If single-parity multiplicities are X,Y,Z, their three pair sums are distances for the three nonzero target differences, so each pair sum must reach r. Cheapest all-single cost:
C(r)=r(a+b)+floor(r/2) min(0,c−a−b).
Proof: for Z=z≤floor(r/2), minimum X=Y=r−z meets all constraints, and cost is linear in z. For z≥ceil(r/2), optimal Y=max(0,r−z), X=r−Y (a≤b), yielding nondecreasing total as z increases, since c≥b. For odd r, moving from floor(r/2) to ceil(r/2) at those best X,Y changes cost by c−b≥0, so no loss from considering the first range only. r=0 costs zero. Thus total is min_F [Fg+C(D−F)], with 0≤F≤D, since F>D cannot help. This expression is affine separately on even and odd F, so test only {0,1,D−1,D} within range. Recover an implementation from the minimizing F and z; repeat selected parity types in distinct groups. This is a direct finite integer optimization of distance, not a distributional estimate or claim against optimized code design.

Example: each single report costs 3, a full group costs 5, and D=3 (one group error, zero erasures). All-single needs five groups costing 15, all-full needs three groups also costing 15; one full plus three parity groups costs 14 and attains distance 3. Grouping two copies in a single fault domain would not confer this distance.

## Replay
Independent brute-force enumeration of all quadruples of multiplicities through D, removing only componentwise dominated feasible candidates (positive costs). Across D=1..8, sorted single prices 1..7 and full price 1..12, exact minimum agreed for 8,064 price/requirement combinations. 87 strictly favor a mixed plan on that grid; not a market or deployment frequency.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
