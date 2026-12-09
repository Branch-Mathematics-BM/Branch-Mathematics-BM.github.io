# Four-state switch across the overlap boundary

9 December 2026 · Branch Mathematics research supplement · Frozen V1 unchanged

Let f(t)=at, g(t)=1−b+bt. A deterministic four-state
predictor for arbitrary starting t in [0,1] has exact
worst absolute error W/2, where

    W = min{b, a²(1−b)/(1−a²b)}

on the entire closed rectangle [.619,.687]×[.325,.381].
There is no assumption on which side of a+b=1 the
rates lie or which side of 1/3 the width lies. For
example (.670,.325) is disjoint with width .325, while
(.675,.334) is overlapping with width .334. The
proof opens the previously missing part of the elementary
switch formula without claiming the whole rate plane.

## One reset construction across both sides

Let s=1−b, v=max{a,s}, and define four hulls in order

    L=[0,b], C=[max(0,av−b),av],
    B=[max(0,v−b),v], H=[s,1].

Use the f table (L,L,C,B); every g transition goes to H.
The construction works whenever

    v−as ≤ b,     av ≤ 2b,     a²v ≤ b.

Indeed f(H)⊆B by the first condition and a≤v.
The contraction f sends B into C and C into L by the
lower-endpoint formula and the third condition; f preserves L.
C meets L by the second condition, B meets C since
v−av≤v−as≤b and av≤v, and H meets B since v≥s and
v−b≤1−b=s. Thus the four hulls cover [0,1], including
when H itself overlaps other states.

On the stated rectangle v≤.687, so a²v≤.687³<.325
and av≤.687²<2·.325. If v=a then v−as=ab≤b;
if v=s then v−as=(1−a)s≤(1−.619)(1−.325)<.325.
All three conditions hold. Decode each state's midpoint.
This proves W≤b on the whole rectangle rather than just
where the reset branch wins.

The same argument gives a sufficient reset construction
with any N≥3 states. Between L and H use the N−2 chain
hulls [max(0,a^(j−1)v−b),a^(j−1)v] for 1≤j≤N−2,
in reverse order next to L. Replace the last two inequalities
by a^(N−3)v≤2b and a^(N−2)v≤b. Neighbor overlap farther
along the chain follows from (1−a)a^(j−1)v≤(1−a)v≤b.
The value b is then optimal *within all-g-reset realizations*
because g([0,1]) must fit in a single state. This is not a
general N-state lower bound for other tables.

## Competing partition

Put z=(1−b)/(1−a²b), y=az, x=a²z. The partition with cuts
x,y,z has f table 0012 and g table 2333 (zero-indexed).
The equalities f(y)=x, f(z)=y and g(x)=z reduce the other
constraints to a≤z and y≤1−b. These follow throughout
the rectangle from a_max(1−a_min² b_min)≤1−b_max and
a_max≤1−a_max² b_max. All widths are at most x by
a≥1/2, a+a²≥1 and a²≥b. Thus W≤D=x.

## Uniform contradiction below the two candidates

Use closed reachable hulls l_i,u_i for a putative width
W<min(b,D). Pad with copies if fewer than four states.
Because W<.381<1/2 the intersection graph has a simple
chain of k=3 or 4 hulls from an interval touching 0 to an
interval touching 1. Label those first, l_0=0,u_(k−1)=1.
Test the 4^8 possible table pairs, with a dynamic fourth
state available even when k=3.

The constant g table to k−1 has width ≥b. Three other
exceptional table pairs for k=4 have f=0012. If g=2333
then u_2≥g(u_0) and u_0≥a²u_2, hence u_0≥D. For either
g=2233 or g=3233, the same proof works for both: g[1]=2
in table notation, so u_2≥g(u_1)≥g(a u_2), while
u_0≥a²u_2. This gives
u_0≥a²(1−b)/(1−ab)≥D. Since l_0=0 each exception violates
the hypothesized width.

For other table pairs, impose all endpoint inclusions,
width ≤ b_max, valid endpoints in [0,1], and both
overlap inequalities across each pair of adjacent chain
hulls. The uniform monotone lower maps for f, f⁻¹, g, g⁻¹
on [0,1] are a_min t, t/a_max, 1−b_max+b_max t, and
1+(t−1)/b_min. Thus the least certified endpoint bounds
are increased synchronously by all incoming maps:
u_{f(i)}≥f(u_i), l_i≥f⁻¹(l_{f(i)}), analogous g conditions,
u_i≥l_i, l_i≥u_i−b_max and u_i≥l_j for chain neighbors.
Initial values are zero except u_(k−1)=1.
If a bound exceeds one, or l_0 exceeds zero, the table
is impossible. The exact BigInt replay proves that all
65,280 nonexceptional pairs for k=3 contradict a cap by
16 sweeps, and all 65,277 for k=4 by 19. Nothing is ruled
out just because a stopping horizon was reached.

For relation to preceding results, the earlier exact
overlap catalogs give a finite all-rate envelope, and the
earlier switch proof had an elementary formula in the
disjoint part of a smaller rectangle. The present result
gives a simple two-term value and explicit short witnesses
throughout a larger band, including its disjoint portion.
The [BM research map](https://branch-mathematics-bm.github.io/research/)
and [Hochbaum–Naor on two-variable inequalities](https://epubs.siam.org/doi/10.1137/S0097539793251876)
provide context. The [finite rational certificate](verify-four-state-prediction.js) is
standalone; no new general LP result or priority claim
is made.
