# Exact threshold alerts for affine data streams

Additive Branch Mathematics note, 10 December 2026. Frozen V1 is unchanged. This is a worked finite-state design and a specialization of standard automaton minimization, not a claim of priority.

## Contract

The exact model state is x in [0,1] and is initialized anywhere in that interval. Dry applies f(x)=ax; wet applies g(x)=1-b+bx, with 0<a,b<1. The processor starts in a state determined by x, updates that state from each event, and reports whether x>T before and after every event. It need not estimate x numerically. An exact truth value for this model is not an exact measurement of a physical sensor; implementations would need separately validated initialization and a calibrated model.

## Exact state count

For each finite word w, including the empty word, let F_w be its composition in event order. Whenever the equation F_w(c)=T has a root c in [0,1), include c in C. Roots outside this range give constant tests, including c=1, where strict inequality can never hold. Otherwise the test is precisely x>c.

If C has m distinct cuts, the minimum is m+1 states. In increasing cut order, the classes are the first interval from 0 to the first cut (both included) and successive intervals open on the left, closed on the right, ending at 1. A cut at zero makes the first class the singleton {0}. Each cut can distinguish two classes by feeding the corresponding word; identical starting states would then incorrectly return the same answer. Conversely, each class determines all future answers. This is preserved under either event because a future test after one event is the test for the word with that event prepended. So the class update is well-defined and attains the bound. If C is infinite, every finite subset gives an arbitrarily large lower bound. This is the future-continuation equivalence used in [Nerode's automaton construction](https://doi.org/10.1090/S0002-9939-1958-0135681-9), specialized here to monotone affine dynamics.

## Disjoint images: all thresholds classified

Suppose a+b<1. An inverse step at a point in [0,a] or [1-b,1] has at most one choice, since the images do not meet. Start from T in [0,1); stop when the cut is in the gap (a,1-b), when the next value is 1 (excluded, and its only predecessor is itself), or when a cut repeats. Every cut is on this inverse orbit: solving a composition for its inverse begins with the unique inverse of the last event in the word. T=1 is constant false and costs one state.

Let K be the intersection of the level-n unions of images of [0,1]. Each y in K has a unique infinite backward address: disjointness selects each branch, and contraction makes the nested address intervals shrink to one point. If T is outside K its orbit exits into the gap at a finite step, since otherwise it is in every level union. If T is in K, the orbit is finite exactly when the address is eventually periodic. A repeated point repeats the tail of the address, and repeated address tails give equal points by contraction. If the backward orbit reaches 1, that address is all wet thereafter, which also counts as eventually periodic.

The total length of level n is (a+b)^n, so almost every threshold has a finite machine. Nevertheless there are uncountably many thresholds that require infinite states, because K contains one point for each binary address and only countably many addresses are eventually periodic. There is no uniform finite bound even for the finite machines: any T in f^n((a,1-b)) visits exactly n+1 distinct cuts before stopping, and requires exactly n+2 states. This includes n=0.

## Worked model: three states, exactly, with two bits

Set a=33/50 and b=337/1000. More generally, for any disjoint pair, choose a^2 <= T < a(1-b). The only cuts are T and T/a. Inversion from T goes via dry to T/a. That point is in [a,1-b); it is either in the gap or at a, whose only inverse is the excluded 1. Thus three states are necessary. State 0 is x<=T; state 1 is T<x<=T/a; state 2 is x>T/a. Dry takes 0,1,2 to 0,0,1 because f stays below or at T/a; wet takes every state to 2. Report yes in states 1 and 2. For T=873/2000=0.4365 the second cut is 291/440. No raw event log is retained.

At the upper edge T=a(1-b)=0.43758 in this example, the third cut is 0: inverse dry gives 1-b, inverse wet gives 0, and inverse dry then repeats 0. Four states are necessary, even though the answer is still one Boolean and two bits still suffice. The added distinction is precisely x=0 versus a positive initial x no larger than T. After a wet then a dry, a zero start reaches T exactly and says no; every positive start goes strictly above it and says yes.

## An overlapping case with no finite exact machine

Set a=b=3/4 and T=1/2. Because the images cover [0,1], there is always at least one inverse. The two first-step values are 2/3 and 1/3. If a current cut is p/3^k with k>=1 and 3 does not divide p, either valid inverse has denominator 3^(k+1) in lowest terms: its numerator is 4p or 4p-3^k, neither divisible by 3. Thus the path yields arbitrarily many distinct cuts and cannot hit 0 or 1. Exact thresholding can be harder than estimating x to a nonzero tolerance.

The companion replay uses rational arithmetic. It checks the two small machines by forward evaluation, verifies the finite cut lists and the gap-preimage family, and illustrates the infinite-case denominator growth. The theorem, not the finite replay, establishes the infinite-state claim.
