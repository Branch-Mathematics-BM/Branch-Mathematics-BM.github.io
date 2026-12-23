# Five- and six-clique Passport receipts attain the same exact width as K4
Date: 2026-12-23 20:00 UTC. Priorities: Passport Mathematics, mathematical discovery, adversarial verification and standard binary coding comparison.

## Why
Run 307 proved the all-encoder minimum m+3 bits for the K4 pair-erasure contract at n=2^m>=8. Does expanding the clique to five or six designated coordinates necessarily cost another bit? The straightforward approach of explicitly transmitting another coordinate before using the K4 construction is an upper bound m+4, not a lower bound. Search for a redesigned syndrome at m+3 and identify the boundary of its construction method without claiming an unresolved general lower bound.

## Contract
Arbitrary binary n-word, n=2^m>=8, known mask among empty, any singleton and all unordered pairs of q designated coordinates, with at most one unknown visible bit flip. Reliable deterministic fixed-width receipt from the original word only, perfect recovery on all legal events. For a linear binary receipt, let v_i be its column for coordinate i. As in run 296, sufficient and necessary column conditions are: all columns distinct nonzero, no three distinct columns sum to zero, and each designated pair XOR has exactly one unordered distinct-column representation. Indeed any weight 1,2,3 difference can be confusable; a weight-four difference is confusable iff it contains a designated pair, and no larger differences are. Conditions separate all such differences. This is standard binary syndrome coding; no distribution, cryptography or actual fault rate assumption.

## Explicit six-clique design of width m+3
Write the column group as Q × W where Q has dimension m-2, so |Q|=n/4, and W=F_2^5. Represent elements of W by the integer encoding of their five binary coefficients; addition is bitwise XOR. Fix a nonzero quotient u in Q.

Take B={0,1,2,4,8,16} in W and its translate C=10+B={10,11,8,14,2,26}. Assign the six designated columns (u,c) for c in C. Their fifteen pair sums in W are exactly the distinct weight-one and weight-two binary vectors; denote this set by F. Let
D={0,7,25,30},
V=2+D={2,5,27,28},
Z={27,28}.
D is a two-dimensional linear subspace of W: 7 XOR 25=30. All three nonzero elements of D have weight at least three, so D minus zero is disjoint from F. The translated C is disjoint from D by direct inspection, and V is a coset of D disjoint from D itself and hence from zero. Z is a subset of V with both elements of weight at least three, so Z is disjoint from F.

For the zero quotient coset put exactly the two ordinary columns (0,z) for z in Z. For each quotient q other than zero and u put four ordinary columns (q,v) for v in V. Total columns are
6+2+4(|Q|-2)=4|Q|=n.
The group dimension is (m-2)+5=m+3. This works also at n=8, where Q has only two elements and there are no other quotient cosets.

Proof of column conditions:
- All columns are distinct. The only zero-quotient columns have nonzero W values, so none is zero.
- Three ordinary columns have W components in the same affine coset V. The XOR of three of them remains in V, hence is not zero.
- One designated and two ordinary columns cannot sum to zero: the sum of two ordinary W values belongs to D while the designated W value is not in D.
- Two designated and one ordinary column have quotient sum equal to the ordinary quotient. If it is nonzero, the triple cannot vanish. If it is zero, the designated pair's W sum belongs to F while the ordinary W value belongs to Z disjoint from F.
- Three designated columns have total quotient u≠0.
- A designated pair has zero quotient and W sum in F, uniquely among the designated pairs. Any other representation of that zero-quotient sum must use two columns from a common quotient coset. The designated coset contains only its six designated columns; every other coset uses a subset of V, so any same-coset distinct pair has W sum in D minus zero disjoint from F. Thus no duplicate representation exists.

The general criterion then guarantees exact reconstruction under all K6 masks and one visible error. This is a direct construction rather than appending an independent raw coordinate to a K4 syndrome.

Run 307's encoder-independent lower bound for K4 applies to any graph containing a K4: demanding at least those masks cannot use fewer bits. Therefore, for q=4,5,6 and n=2^m>=8, the exact optimum over ALL deterministic fixed-width encoders is m+3. For K5 the K6 construction is simply stronger than necessary, since restricting allowed masks preserves correctness. For q>=7 no general exact width follows from this construction.

## A restricted construction boundary at seven designated coordinates
The preceding design relies on a six-point subset of W=F_2^5 with distinct pair sums, and a two-dimensional subspace D whose nonzero directions never occur among those pair sums. Can the very same local architecture be enlarged to seven points? Seven distinct points with all 21 distinct unordered pair XORs cannot have affine span of dimension below five: dimension four has only fifteen nonzero directions. Consequently some six of the seven points are affine independent and may be normalized by an affine bijection to {0,1,2,4,8,16}; pair differences and the subspace avoidance property are preserved by the invertible linear part. The seventh point must have weight at least four, otherwise one of its new pair differences duplicates a weight-one or weight-two direction from the six normalized points. There are six such candidates. For each, exhaust all 155 two-dimensional subspaces in F_2^5 (each determined by its three nonzero directions) and test avoidance of the 21 pair differences. All 930 cases fail: this particular choice of a full ordinary four-element affine coset with directions D cannot accommodate seven distinct-pair-sum designated points in a five-dimensional W.

This is a restricted architecture obstruction, NOT an all-linear or nonlinear lower bound for K7. Indeed at n=8 an alternative four-word linear kernel {0,31,231,248} has minimum distance five (the nonzero weights are 5,6,5). Its 64 cosets define a six-bit receipt after relabeling, and recover even under every possible pair mask, including K7 and K8. By the K4 lower this achieves the exact n=8 width for these graphs. It does not generalize the full-pair construction to larger n.

## Verification
Use the explicit K6 construction for n=8,16,32,64, check every designated pair sum is unique, and enumerate all weight-one through weight-four supports that are confusable, asserting nonzero syndrome. Check the local affine triple condition independently. Directly enumerate original words, masks and visible flips at n=8 for K5 and K6, and for the alternate distance-five kernel at K7 and K8. Check all 26 nonbase possible seventh vectors under affine normalization; precisely six are distinct-pair-sum cases, and all 155 candidate subspaces fail each.

All 64 local triple checks, 60 designated pair uniqueness checks, 82,360 confusable support syndrome checks, 207,360 decoding collision checks and 930 restricted seven-point subspace checks pass. Receipt widths for K5 and K6 are 6,7,8,9 at n=8,16,32,64. The all-encoder optimum is proved by the K4 subgraph lower bound plus the explicit upper construction. This is scoped coding mathematics; no assertion of novelty against all coding literature, or of speed, actual error tolerance beyond contract, or cryptographic security. Frozen V1 unchanged.
