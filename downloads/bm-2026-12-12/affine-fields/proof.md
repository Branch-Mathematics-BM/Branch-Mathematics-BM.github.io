# Binary versus ternary: exact continuation under an affine contract

Additive research, not a change to frozen V1. This compares an independent
reference calculation with ordinary finite-field observability and finite
state minimization; it does not claim a new Gaussian elimination algorithm.

## Contract and theorem

Let the native domain be the nonempty affine solution set X={x: Ax=b} over
GF(q), for q=2 or 3. A fixed, finite menu of total affine actions
T_a(x)=M_a x+t_a must each map X into X. A fixed receiver observes the
vector D x; it must keep returning exact observations after every finite
action word including the empty word. The decoder cannot consult the
original x in later steps. Inputs to the model and domain are assumed;
the checker does not establish the truth of measured or claimed inputs.

Let V be the smallest row space containing row(A) and row(D) that is
closed under right multiplication by every M_a. Then the smallest
deterministic continuing carrier, including arbitrary nonlinear
encodings, has exactly

    q^r labels,  r = dim(V)-rank(A).

Fixed-width binary storage for these labels needs ceil(log2(q^r)) bits.
Over GF(q) the reference chooses r independent labels and constructs
affine decoders for observations and affine updates for every action.

## Proof

Rows A M_a are in row(A): a homogeneous difference between two worlds
is sent by M_a to another homogeneous difference, since T_a preserves
X. Thus the closure of row(D) under all word pullbacks plus row(A)
is precisely V. Under a fixed word the difference of observations at
two starts x,y is the appropriate product of the M_a matrices acting
on h=x-y; all translations cancel. The starts are indistinguishable
for this contract exactly when every row of V annihilates h. Inside
ker(A) the annihilator has codimension r by rank-nullity. The affine
domain therefore has q^r distinct response-history classes. If any
encoder merges two classes, a word distinguishes them and the same
deterministic reduced state would have to give unequal outputs. This
establishes the lower bound even for nonlinear encoders. For attainment,
evaluate a basis of V modulo row(A) on x. Rows D and their updates are
decoded as fixed linear combinations of these labels and the known
constants b; the shifts t_a contribute only a known offset. Domain
preservation checks both the pulled-back row and its required constant.

This is the finite-field, action-menu counterpart of using observable
coordinates, with an explicit minimum for the receiver's contract.
Compare [Kalman's original observability treatment](https://www.control.utoronto.ca/~broucke/ece557f/kalman.pdf)
and [Hopcroft's finite-state minimization report](https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf).
The reference oracle below uses simple partition refinement rather
than Hopcroft's faster algorithm.

## Same job, not different physics or different requirements

A counter displays 0, 1, or 2 and advances modulo 3. Its exact
minimum is three live labels because the display already distinguishes
each value. GF(3) uses one native coordinate with update x -> x+1. A
two-bit implementation uses states 00, 10, 01 (written as coordinate
pairs), with 11 unused. Its ambient binary-affine update
(u,v) -> (u+v+1,u) has the same cycle and fixes 11. Restricting
to the three legal binary codes is essential: those codes cannot be a
single nonempty binary affine domain. This is an algebraic modeling
difference, not an inability of binary hardware to run the counter.

For eight independently readable counters the same exact job requires
3^8=6,561 live labels by the current response alone. A conventional
packed binary encoding uses 13 bits; eight separate two-bit fields use
16. The packing advantage over the separate fields is not a BM
advantage over standard binary packing. No native-trit hardware density
or runtime was tested. More generally a map preserving addition
between binary and ternary vector spaces must be zero: applying the
source characteristic to any vector gives zero; that characteristic
is invertible in the target. Nonconstant encodings exist, but cannot
preserve the two additions as if the fields were interchangeable.

## Where ternary affine stops

Let native states be all pairs in GF(3)^2 except (2,2). Observe the
first coordinate x. Offer the action y -> y+1 modulo 3 only if its
result is allowed, and expose unavailability as an outcome. The
eight-world native set is not an affine ternary domain (affine sizes
are powers of three). The immediate output has three classes, but the
minimum continuing carrier has exactly four. When x is 0 or 1 the
action is always available and the visible value never changes; each
of those two groups can merge. When x=2, the cases y=0 and y=1 must
stay separate because the next action is available for one but not
the other. Four continuing classes are not a power of three. An affine
system can still use extra coordinates and leave some codes unused,
but this single-domain rank theorem cannot certify or minimize that
guarded model. Finite partition refinement handles it exactly when
the native state set is small enough; it is not a general symbolic
solver for nonlinear rules.

## Replay

Run python3 verify_affine_fields.py (standard library). Exhaust all
affine domains and single affine actions in dimension two, testing
empty, all one-row observations, and an identity observation. Repeat
with a seeded sample of two-action menus and multiple observation rows.
The oracle enumerates native worlds, refines direct transition tables,
and compares actual partitions, response values and update labels.
Escape validation is checked against direct evaluation of the affine
equations. The packing and guard examples are replayed separately.
Regression counts are in results.txt; a proof, not a finite count,
supplies the all-word guarantee for the stated class.
