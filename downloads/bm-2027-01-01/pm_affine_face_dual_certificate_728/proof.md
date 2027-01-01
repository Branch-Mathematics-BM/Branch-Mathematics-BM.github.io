# Run 728 — Sparse dual certificates for receiver affine faces

January 1, 2027, scheduled 12:30 UTC. External comparison and consolidation. Source-pinned to Run 727's corrected 103 finite probability inequality contracts and its exact effective-affine-hull theorem, including its documented correction of Run 725's source normalization. The aim is a proof-carrying receiver admission check which does not require the verifier to enumerate every vertex. This is a conventional linear programming/Farkas dual certificate and rational linear algebra, not a new theorem of linear programming, cryptographic assurance, physical law, or measured runtime advantage. Frozen BM V1 unchanged.

## 1. One receiver contract, two certificates

Let p be a vector of n probabilities, A p=b exact constraints including 1^T p=1, and C p>=d inequalities including nonnegativity. All entries are rational. Define augmented row vectors a_k=(A_k,b_k), c_i=(C_i,d_i), and let e=(0,...,0,1) in R^(n+1). Evaluation against (p,-1) gives zero on equality rows and nonnegative slack on inequality rows.

An emptiness certificate consists of a rational free vector lambda and y>=0 such that
A^T lambda+C^T y=0, b^T lambda+d^T y=1.
If a feasible p existed, multiplying its equalities and inequalities by the declared multipliers would give 0>=1, contradiction. Conversely Farkas' alternative for real linear equalities and inequalities gives multipliers with strictly positive right side whenever the system is infeasible, and positive rescaling makes the right side one. Rational data admit rational multipliers (e.g. solve a rational feasible cone system using an independent generating set after projecting out equality rows, as below). The certificate works even if equalities themselves are contradictory; y may then vanish.

A nonempty effective-face certificate consists of one feasible p*, a set J of always-tight rows, and rational free lambda,y>=0 satisfying
A^T lambda+C^T y=0, b^T lambda+d^T y=0,
supp(y)=J,
C_j p*=d_j for j in J and C_i p*>d_i for every i outside J.
For any p in P we get 0=sum_i y_i(C_i p-d_i), a sum of nonnegative terms. Thus all J are tight at all p. The strict slack at p* proves no other row is always tight. Moreover it gives a relative neighborhood of p* in {p: A p=b, C_J p=d_J}, so that set is exactly aff(P). When J is empty, zero multipliers suffice, provided the strict witness satisfies every inequality.

This certificate replaces all-vertex enumeration for verification. It does not by itself prove dyadic feasibility. Pass the certified effective equations E=[A;C_J], f=[b;d_J] to Run 727's reduced RHS and column lattice test; exact finite H, timing and joint disclosure remain separate.

## 2. Existence and sparse individual witnesses

For nonempty compact P each always-tight j has maximum slack max_{p in P}(C_j p-d_j)=0. Ordinary strong linear programming duality applied to that maximization yields free lambda' and mu>=0 with
A^T lambda'-C^T mu=C_j^T, b^T lambda'-d^T mu=d_j.
Then lambda=-lambda', y=mu+e_j give the zero augmented-row sum and y_j>0. Conversely any such multipliers with y_j>0 certify j always tight. For every j in J take one such certificate; every positive contributor must itself be always tight. Summing gives joint y with exactly support J. A strictly slack witness p* exists by averaging one feasible witness per non-J row that attains positive slack (or any feasible point when there are no such rows). Hence the complete certificate always exists. Rational witnesses suffice; the present code uses the rational vertex mean to construct p* but the verifier need not know its origin.

Let U=span_R{a_k}, write pi for the quotient map R^(n+1)->R^(n+1)/U, q=n+1-rank{a_k}. Then emptiness iff pi(e) belongs to cone{pi(c_i)}. For j, a normalized y_j=1 tightness certificate exists iff
-pi(c_j) in cone{pi(c_i): i != j}.
A zero projected target can be represented by the empty sum. For a nonzero target expressed as a nonnegative linear combination, any dependent positive support can be reduced: take a nonzero linear dependence among its generators, reverse sign to make at least one coefficient positive, subtract the largest nonnegative multiple that preserves all current coefficients nonnegative, and at least one coefficient becomes zero. Repeat to obtain independent support. At most q inequality coefficients are needed for emptiness and at most q+1 (including j) for one tight row. Solve the linear combination exactly in the original coordinates to recover lambda. With rational source rows, independent rational systems yield rational coefficients. The joint certificate may require every always-tight row positive by design, so do not apply the q+1 bound to it.

This is a system-building distinction: retain a proof of exactly which receiver constraints remove degrees of freedom, not an exhaustive list of states or a claimed bit width. The augmented quotient is ordinary linear algebra, not a new definition of BM or Passport. It supports the same PM law check and BM receiver distinctions used in Run 727.

## 3. Worked examples

(a) Two probabilities and integer inequalities 3p1>=1, -3p1>=-1. The two augmented inequality rows are opposites. With y=(1,1) on the two rows (zero on p>=0), lambda=0, the sum vanishes; p*=(1/3,2/3) has both probabilities strictly positive. Therefore exactly these two inequalities are always tight. Their effective affine constraint 3p1=1 has odd lattice index 3, so no finite fair-bit distribution satisfies it exactly. Checking only support would miss this obstruction.

(b) Two probabilities and p1>=3/4, -p1>=-1/4. Multipliers 2 and 2 on the two rows sum to zero normal and RHS 1, so the receiver is impossible for every real probability, not just dyadic ones. No search over bit depth can repair the discrepancy.

(c) A simplex with no added inequalities has p*=uniform strictly positive and J empty. The zero joint multiplier certifies that no nonnegativity row is forced tight. A non-dyadic uniform witness is valid for face certification; it does not imply a non-dyadic obstruction on the whole face. At the other extreme, four paired binary margin constraints force probabilities (1/3,1/6,1/6,1/6,1/6); the all-eight support joint certificate and the one vertex are both correct, but the certificate has more numerical entries.

## 4. Independent exact comparison and limitations

Re-executed the unchanged Run 727 program and reproduced its 319,316-byte full output, including the 103 inequality records. Embedded those exact public-safe contracts, prior vertex lists and prior tight sets as comparison fixtures. All source normalization rows are checked (sum p=1, denominator positive). Add ten controls including inconsistent equalities, repeated/opposite rows, a zero-dimensional face, a full simplex, impossible constant inequality and coupled zero support. One implementation uses rational Gaussian elimination and active row combinations to recover primal vertices independently of Run 727's determinant solver. A second finds dual certificates by projecting the augmented rows and enumerating independent cone supports by increasing size; it does not consult primal vertices or the prior answers when finding dual support. It checks original unprojected identities exactly and constructs one joint cert. Compare all vertex sets, emptiness and tight sets, and independently verify one strict primal point for each feasible system.

113 contracts (103 inherited +10 controls), 22 empty, 91 nonempty. All 103 inherited classifications and exact vertex lists agree. 1,715 primal active-basis candidates, 238 feasible vertices; 626 cone calls, 21,533 cone support candidates, 157 successful cone certificates. 135 individual tight-row certificates, 80 for non-coordinate input inequalities, 22 emptiness certificates including one equality-only contradiction, 91 joint feasible-face certificates. Maximum observed individual inequality support 3, maximum empty support 2, joint support 8. 2,452 exact assertions. No numerical tolerance and no data unblinding.

Comparison of representation size counts only rational values: p* has n coordinates; count nonzero lambda and y entries, with their locations assumed identified, against n times number of vertices. It omits row/column index encodings, rational bit lengths and the vertex enumeration completeness proof. On the 91 feasible fixtures, the one primal-plus-dual numerical certificate is smaller in 44, larger in 27, tied in 20; 263 primal coordinates and 286 nonzero dual entries across ALL 113 (including empty certificates), versus 742 feasible vertex coordinates. The compact proof is not uniformly smaller; dense redundant constraints can make joint support large even for a singleton. The direct enumerative dual constructor tested more than twelve times as many candidate supports as the primal constructor tested active bases in this cohort (21,533 vs 1,715; these operations do not have equal cost). Retain this negative comparison. No runtime superiority claim. Ordinary LP solvers may find the same sparse witnesses without exhaustive cone enumeration; verify their outputs exactly rather than trust floating solver tolerances. This was not a benchmark against a production LP solver.

A verifier needs only the source matrix, one p* and multipliers, or one empty certificate: direct matrix-vector products and inequalities, O((r+m)n) rational arithmetic operations for dense r equality/m inequality rows, excluding rational bit complexity, subsequent lattice test and generation. Verification proves the entire face, not merely missed counterexamples. No physical source or SHGD prediction involved. Run 725 source correction remains prominently linked through Run 727, preserved rather than overwritten.

## Reproducible program (Node.js or equivalent ES2022 runtime)
