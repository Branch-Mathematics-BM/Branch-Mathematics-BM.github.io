# Run 396: Exact two-target bounded modular receiver with parity-aware elimination

## Why
Run 395 established a modulus-independent receiver for absolute interval bounds on modular relative readings. Its independent target intervals cannot establish whether two outputs can coexist in one underlying state. This pass addresses the shared-state boundary constructively, including integer holes inside the real relaxation, without enumerating either the counter phases or the absolute state space.

## Contract
Use the connected common-modulus graph of Run 395, with exact equations x_v−x_u=a_uv modulo M and finite integer bounds L_v<=x_v<=U_v. The two named targets are y=sum q_v x_v and z=sum t_v x_v, where q_v,t_v are signed units or zero and sum q_v=sum t_v=0. Both targets must be attained in the same assignment. The scope is exact integer mathematics under the declared contract, not a claim about clock accuracy, security, or new physical laws.

## Exact reduction and proof
Check graph-cycle consistency and compute vertex offsets p_v with the root offset zero. Every modular solution is x_v=p_v+r+M k_v with a shared residue r in [0,M−1]. The lift intervals are ceil((L_v−p_v−r)/M) through floor((U_v−p_v−r)/M). As in Run 395, sorting the at most 2n changing endpoints partitions r into at most 2n+1 cells with constant lift intervals. Drop any cell containing an empty lift interval. The two target offsets C_y=sum q_v p_v and C_z=sum t_v p_v are independent of r because both rows are balanced.

A requested pair must have integer normalized coordinates X=(y−C_y)/M and Y=(z−C_z)/M. In a feasible cell, every nonzero column (q_v,t_v) is one of four directions up to sign: (1,0), (0,1), (1,1), (1,−1). Group by direction, negating the lift interval when the column is the negative of the listed direction. Each grouped sum is an independent contiguous integer interval because the sum of arbitrary integer intervals is contiguous and groups partition the lift variables. Zero columns can use any feasible lift. Denote the four grouped sums a,b,c,d, with corresponding inclusive integer bounds [a0,a1], [b0,b1], [c0,c1], [d0,d1]. Empty groups have interval [0,0]. Maintain eight endpoint sums and the count of empty lift intervals during the event sweep.

The exact normalized equations are X=a+c+d and Y=b+c−d. Let P0=X−a1, P1=X−a0, Q0=Y−b1, Q1=Y−b0. These equations are solvable iff there are integers c,d with their original bounds and P0<=c+d<=P1, Q0<=c−d<=Q1. For any c, d must belong to the interval

max(d0,P0−c,c−Q1) <= d <= min(d1,P1−c,c−Q0).

Pair every lower with every upper. Three inequalities hold automatically because d0<=d1, P0<=P1 and Q0<=Q1. The remaining six, intersected with the original c bounds, give

Clo=max(c0,d0+Q0,P0−d1,ceil((P0+Q0)/2)),
Chi=min(c1,P1−d0,d1+Q1,floor((P1+Q1)/2)).

If Clo>Chi there is no integer solution; otherwise choose c=Clo and d=max(d0,P0−c,c−Q1). Reconstruct a=X−c−d and b=Y−c+d. The elimination is necessary and sufficient by all nine lower/upper comparisons, not a relaxation. Because the original lift groups are independent, each reconstructed group sum can be realized by starting at each signed lower endpoint and distributing the remaining nonnegative integer increment up to the available capacities. Choose any r in the same cell, invert the signs, and reconstruct the absolute x values. This gives an actual assignment satisfying both targets, every original modular equation and every bound. A union over feasible cells is exact for simultaneous queries, not merely their separate marginals.

For fixed two balanced signed-unit targets, compilation costs O(n+e+n log n) arithmetic operations, retaining eight grouped endpoints per feasible cell plus its root interval; each membership query scans O(n) cells with constant work per cell. Recovering an actual assignment from a successful cell takes O(n) more arithmetic operations. Integer bit complexity is additional. The replay uses exactly representable safe-range integer JavaScript numbers; general larger values need exact integer arithmetic. The reduction uses ordinary grouping and integer interval elimination, not a novelty claim. It does not extend unchanged to arbitrary weights, nonbalanced rows, extra target rows, or mixed moduli.

## Worked counterexample
Take four zero-relative-offset vertices, M=5, bounds [0,5],[0,0],[0,5],[0,0]. The two targets use q=(1,−1,1,−1) and t=(1,−1,−1,1). The root residue is forced to zero by the fixed vertices. The only possible target pairs are (0,0),(5,5),(5,−5),(10,0). The proposed pair (5,0) belongs to both individual target sets and lies inside the real convex hull. But normalized c+d=1 and c−d=0 require c=d=1/2. The integer receiver rejects it. Neither independent exact sets nor real-valued linear feasibility suffices.

## Verification
An independent oracle enumerates all absolute integer assignments, checks every original edge equation directly, and records feasible residues and actual target pairs. The replay checks all residues and all congruent pairs in the rectangular bounds induced by each target separately, plus an off-congruence test where graph consistency permits. Every positive receiver answer is lifted to an original integer assignment and independently checked. 600 seeded random graphs and the worked example give 601 fixtures, 294,288 enumerated assignments, 1,988 valid assignments and 2,123 pair queries. All exact acceptance and witness checks pass; 719 small queries have constructive witnesses. The separate exact marginal sets falsely admit 249 of the tested pairs. The real relaxation with the same cell and congruence checks falsely admits five. These counts are for the generated fixtures, not population rates.

The large synthetic case uses 512 vertices, M=1,000,000,007 and broad intervals with varied endpoints. All 1,024 endpoint events are distinct, producing 1,025 feasible cells despite more than a billion possible phases. Two hundred independently constructed legal states produce joint targets, all accepted with independent reconstructed witnesses. This checks feasibility and scaling structure, not performance timing or universal real-world accuracy. No raw observations were used. The compact replay result is deterministic; --full adds the small fixtures and their exact receipts/attainable pairs plus the large fixture and generated target pairs.
