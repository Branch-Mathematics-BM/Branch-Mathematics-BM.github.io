# Run 408: Exact common-slack frontier for every pair-conflict budget

## Why
Run 406 verified the polynomial minimum-conflict algorithm for pair averages and singletons at a specified tolerance. Re-running that search for every candidate calibration slack would discard information. This pass integrates symbolic rational breakpoints and deterministic graph execution into one exact budget-to-tolerance receiver. It preserves the distinction between the number of original records and the number of signed traversals. The output supports future queries without recomputing the graph.

## Contract
Unrestricted real variables. Original row e=(u,v) is |x_u+x_v-b_e|<=d_e+t, where b_e is a rational fixed target and d_e>=0 is a rational baseline tolerance, and t>=0 is new shared additive slack in sum units. A loop is a singleton with coefficient two. Parallel rows are distinct identities. For original equal-weight averages all targets and tolerances can be multiplied by two; t is then twice the added mean tolerance. The shared slack is a nonnegative tolerance, not an estimated shared signed bias.

For any set S of rows let T(S) be the smallest t>=0 admitting a simultaneous fit. For budget h, define F_h=max over |S|<=h of T(S), including empty set with T=0. Thus no conflict of size at most h exists when t>=F_h, and a conflict exists when t<F_h. A query asking for the minimum conflicting subset size at a fixed t returns the first h with F_h>t, or no conflict. Equality is feasible: tolerances define closed inequalities.

## Exact derivation
The alternative theorem from Run 406 states that any infeasible subset contains a violated circuit of the endpoint-sum matrix. For a circuit dependence lambda, its critical slack is
R(lambda)=[sum lambda_e b_e - sum |lambda_e| d_e]/sum |lambda_e|.
Try both signs and take the maximum with zero. For any t>=0, a subset is infeasible iff some circuit supported within it has R(lambda)>t. Therefore F_h is exactly the maximum of zero and these ratios over circuits supported on at most h distinct rows. All circuits have at most n+1 rows, so the entire frontier is constant beyond H=min(m,n+1).

The circuit support classification established in Run 406 is an even cycle (including two parallel edges), or two odd cycles joined by a path, possibly meeting at a vertex. Their alternating signed closed walks have length equal to the number of distinct rows for an even cycle, and h+p for a handcuff of h distinct rows and p connecting path rows. The same sign appears on each traversal of a connector row. Consequently the denominator must be the number of signed traversal steps, not h.

Compute D_j(s,u,v) once, the maximum alternating target-minus-baseline-tolerance score of walks of length j from u to v with initial sign s. D_0(s,u,u)=0 and other endpoints impossible. Appending row e from w to v gives D_(j+1)(s,u,v)=max[D_j(s,u,w)+(-1)^j s b_e-d_e]. Backpointers retain original labeled edge and sign. For each exact budget h inspect:
- even closed walks D_h(s,u,u)/h when h is positive and even;
- odd a,b>=1 and p>=0 with a+b+p=h, the ratio
[D_a(s,u,u)+2D_p(-s,u,v)+D_b((-1)^(p+1)s,v,v)]/(h+p).
Take the maximum with zero and F_(h-1).

Why this does not overstate the frontier: the walk used by any candidate cancels endpoint sums, with distinct support at most h. Aggregating repeated signed occurrences can only reduce the sum of absolute penalties and the slack coefficient. A positive score divided by walk length is therefore no larger than the positive aggregate dependence ratio. For every nonnegative t strictly below the candidate ratio, the positive residual demonstrates infeasibility on its distinct support. That support has critical slack at least the candidate. Conversely all violated circuits appear among these shapes with their exact ratios and support sizes. Hence the computed frontier equals the mathematical maximum. At a positive frontier knot a returned maximizing walk proves infeasibility below it and its own distinct support fits at the knot, because a violation at the knot would yield a strictly larger budget ratio. A retained prefix maximum is still a valid witness. Query processing needs only the ordered frontier, using binary search for a fixed t, plus backpointers if the actual certificate is requested.

The table takes O(H n²) score memory, O(Hnm) score updates and O(H³ n²) split comparisons, plus rational score bit costs. The explicit copied paths in the reference incur extra polynomial work and storage. With rational inputs, scale all b,d by a common denominator of polynomial bit length; ratio comparison by cross multiplication is exact. No claim that this is the most efficient possible baseline is made.

## Independent oracle
The standard doubled difference-constraint representation has variables z_(v,+) and z_(v,-). Upper and lower constraints give arcs with base weight b_e+d_e or -b_e+d_e, each increased by t. Feasibility is exactly absence of a negative directed cycle, since symmetrization x=(z_plus-z_minus)/2 maps a feasible doubled solution to the original. If a negative cycle exists, a simple directed cycle is negative. Enumerate all simple directed cycles in small graphs, calculate minus base-weight sum divided by cycle length, and charge each original record once across arc occurrences. The max positive ratio among cycles using <=h original rows gives an independent exact oracle. Bellman-Ford and exhaustive subsets at each frontier knot and just below independently check the query layer and boundary convention.

## Verification and counterexample
4,096 exhaustive three-variable systems with absent or sum targets -1,0,1 on six possible loop/pair records; 600 seeded randomized graphs with loops, parallel rows, unequal targets and baseline tolerances; one worked frontier. 22,155 exact frontier cells compared to 94,497 simple directed cycles; 12,817 distinct rational query checks and 189,461 exhaustive subset checks; 13,554 witness boundary/below-boundary checks. All agreed. There are 482 systems with multiple strictly increasing positive frontier levels and 3,289 strict frontier increases supplied by a walk longer than the distinct-record budget. These are counts of test events, not unique input graphs.

Example: two loops on variable 0 have sum targets 0 and 2. On two independent variables 1,2, both loops target zero and their connecting pair targets 6. All baseline tolerances zero. F_1=0, F_2=1, F_3=3, F_4=3. The first two-row conflict disappears exactly at slack 1; three-row conflict vanishes exactly at slack 3. For the latter the connecting pair is visited twice, signed score 12 and four-step denominator, not three. The optional --full ledger supplies every frontier and witness path.

## Limits
This is a scoped exact deterministic and symbolic receiver; it does not solve arbitrary nonlinear constraints, general three-input minimum conflict, changing independent calibrations, or P vs NP. The doubled difference-constraint and signed circuit methods are classical baselines; the research contribution here is a verified frontier integration of the previously studied receiver, not a claim of priority or a universal BM speed advantage. Synthetic integer tests only.
