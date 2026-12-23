# Sharp raw-reading Helly bound for shared affine calibration
Date: 2026-12-23 10:00 UTC. Priorities: unified foundations, adversarial verification, external mathematical comparison and Passport Mathematics.

## Why
The earlier shared-slope proof (one common coefficient plus local offsets) showed why every three-reading test can pass while four readings jointly fail. Generalize this to d common affine coefficients and g separate receiver offsets, distinguish the exact worst-case number of raw readings from the number of derived constraints, and attack the convexity assumption. This does not presuppose a physical calibration cause.

## Contract
Reading i belongs to group h(i) among g nonempty groups. Its declared predictor vector v_i is in R^d and measured ordinate is y_i. One common vector beta lies in a fixed nonempty convex set K in R^d; each group has an unrestricted real offset c_h. Require
|y_i - v_i dot beta - c_h(i)| <= epsilon
for every reading, with one common fixed epsilon>=0. Write T=2epsilon. Finite observations, d>=1, g>=1. No distribution, additional unknown predictor, law switching, integer constraints or independent group slope. Groups with removed readings retain an irrelevant free offset.

## Exact general upper bound
The infeasibility of any finite such contract has a witness of at most
H(d,g)=min(d+g+1, 2d+2)
raw readings, under the same fixed K. In particular, if every subset of up to H(d,g) readings is feasible then the complete system is feasible.

First proof: each raw reading defines a convex strip in the (beta,c_1,...,c_g) space R^(d+g). Intersect with the fixed convex domain K × R^g. Apply the finite classical Helly theorem to those strips and the domain: if the intersection is empty, some at most d+g+1 convex sets already have empty intersection. If the domain is one of those sets there are fewer strips; if not, adding the domain does not restore feasibility. Thus at most d+g+1 raw readings suffice.

Second proof: for a fixed beta, each group's offset fits iff the residual values y_i-v_i dot beta have range <=T. This follows by intersecting the allowed closed intervals for the offset. Equivalently each same-group pair i,j contributes the convex slab
|(y_i-y_j) - (v_i-v_j) dot beta| <= T.
Apply Helly now in the d-dimensional beta space, using K and these pair slabs. At most d+1 pair slabs suffice to witness infeasibility, which originate from at most 2d+2 raw readings. Recollecting their raw readings can only add further pair constraints, so those readings remain infeasible. Combining the two bounds yields H. These are ordinary applications of classical finite Helly, not a new general convexity theorem. The distinction between raw records and pair slabs is material: the raw-record number is larger than d+1 and depends on offset sharing.

## Sharpness for every d and g
Take K=[-1,1]^d and choose T=2, epsilon=1. Define d+1 predictor vectors a_i: e_i for i=1,...,d and a_(d+1)=-sum_i e_i. Thus their only independent linear relation is sum_i a_i=0. Define h_i=0 for the first d and h_(d+1)=1 (these h_i are constants, not group labels).

For 1<=g<=d+1 partition these d+1 vectors arbitrarily into g nonempty groups. In each group include a reference reading with predictor zero and ordinate zero. For each vector a_i include one reading with predictor a_i and ordinate T+h_i. There are exactly d+1+g readings.

The difference against each group's reference forces a_i dot beta >= h_i (the upper side also exists). Summing these lower inequalities gives 0>=1, impossible. Nevertheless any one reading can be removed and the rest made feasible:
- If a nonreference vector a_j is removed, choose beta with a_i dot beta=h_i for all i!=j and a_j dot beta=h_j-1. This is consistent since the prescribed values sum to zero, and the first d entries define beta in [-1,1]^d. Every remaining nonreference residual is T and each reference residual is 0, so ranges equal T.
- If the reference of group G is removed, let s=|G| be its number of vector readings. Prescribe a_i dot beta=h_i-1/s for vectors in G and h_i otherwise. Again these values sum to zero, determining beta in the declared box. Remaining residuals within G are all T+1/s, while other groups contain residuals 0 and T. All ranges fit.

Every proper subset lies inside a one-deletion feasible system; hence the entire family is inclusion-minimal infeasible and needs exactly d+1+g readings. If g>d+1, use d+1 groups each with one vector and reference to make the 2d+2-reading core, then add g-(d+1) groups each containing one arbitrary reading. Singleton groups impose no restriction on beta and cannot make a smaller contradictory core. Thus H is sharp for every positive d,g.

Examples: d=1,g=1 needs three readings; d=1,g>=2 needs four. d=2 gives four readings for one group, five for two groups, and six for at least three groups. d=3 with at least four groups can need eight. This gives the exact worst-case boundary under the specified affine contract, not identification of a true physical coefficient.

## Attack convexity: arbitrarily large raw conflicts even in d=2
If allowed beta values are an arbitrary finite nonconvex set, the bound fails without limit. For m>=3 let K consist of beta_j=(j,j²), j=1,...,m. Use m groups of two readings, T=m², epsilon=T/2. In group i let the reference be (v=0,y=0) and the vector reading v=(2i,-1), y=i²-1-T.
The induced slab is
i²-1-2T <= (2i,-1) dot beta <= i²-1.
At beta_j its central linear value is i²-(j-i)². The lower bound holds for every j since (j-i)²< m², and the upper bound excludes exactly j=i. Thus the complete family excludes every allowed beta_j. Removing either raw reading in group i removes its slab and beta_i satisfies every remaining group. All 2m raw readings are necessary. For nonconvex finite mode choices, smaller-subset compatibility is not sufficient at a fixed dimension. This is distinct from changing the common beta independently per group.

## Implementation and testing
Use the explicit sharp construction for every distinct set partition of d+1 vector indices, d=1..7. All 5,294 families satisfy summed contradictory lower inequalities, and all 61,961 one-reading deletions are verified by the constructive rational beta and group residual extrema (672,164 raw value checks). The rational witnesses obey the box.

Independent randomized check: 480 small synthetic systems with d=1..3, variable group count, integer predictor vectors, ordinates and tolerance, shared box [-2,2]^d. Form same-group pair inequalities and box constraints. Compare exact rational vertex testing using integer determinant ratios against independently implemented Fourier-Motzkin elimination in the projected d-dimensional space. The box ensures a nonempty feasible polytope has a vertex, even when lower dimensional. Accepted vertices are additionally checked against raw group-offset intervals. On each infeasible system greedily delete redundant readings, then verify every one-reading deletion of the reduced core is feasible. All 4,165 feasibility comparisons agree. 370 systems are infeasible, 34 minimal cores attain the bound; no minimal core exceeds it. Greedy deletion yields an inclusion-minimal core, not necessarily a minimum-cardinality core; the theorem bounds every inclusion-minimal one. Products fit safe integer arithmetic for these bounded fixture sizes.

Finally test the nonconvex construction for m=3..50: all 1,272 allowed-point checks reject the full contract, and all 2,544 one-reading deletion witnesses pass. These finite checks supplement the general algebraic proofs.

Classical comparison: the finite Helly theorem is given in the Georgia Tech optimization lecture notes, convex sets section, Theorem 1.2.3, https://www2.isye.gatech.edu/~nemirovs/OPTIII_LectureNotes2015.pdf#page=22 (source used for the standard theorem; the grouped sharpness and nonconvex construction here are derived explicitly). An alternative implementation could retain a Farkas infeasibility certificate or use ordinary LP; no claimed general novelty or speed advantage. Synthetic mathematical model only, no claim about astronomical observations or actual calibration. Frozen V1 unchanged.
