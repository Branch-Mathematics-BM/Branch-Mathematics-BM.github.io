# Sharp Passport alphabet tradeoff with a shared component
2026-12-21 17:00 UTC.

## Why
Run 205 used disjoint target laws. Many receivers see a common background with a small context-dependent part. This run asks whether a flexible decoder can exploit the common background more efficiently by changing its mass across symbols.

## Exact answer
Let target i be P_i=(1-alpha)R+alpha S_i for 0≤alpha≤1, where R has support C disjoint from all private supports A_i, and the K laws S_i have pairwise disjoint supports A_i. With at most L decoder symbols, the minimum worst-target joint TV is exactly alpha times [1-1/ceil(K/L)]. Decoders need not preserve the common mass, conditionals, or even the union of supports.

For the lower bound take alpha>0 and any TV guarantee delta<alpha (larger delta is already above the claimed floor). For the mixture Q emitted for target i, let t=Q(C complement)>0. Using the events A_i and (C union A_i) complement gives Q(A_i)≥alpha-delta and Q(A_i)≥t-delta. Dividing by t gives Q(A_i)/t≥1-delta/alpha: when t≤alpha use the first inequality; when t≥alpha use the second. The conditioned private part of Q is itself a convex mixture of the decoder laws conditioned outside C, reweighted by their private masses. At least one conditioned decoder therefore assigns probability at least 1-delta/alpha to A_i. A decoder can meet that threshold for at most floor(1/(1-delta/alpha)) disjoint supports, yielding the lower bound by counting. A zero-private-mass decoder is simply absent from that conditional mixture.

For attainment, partition the K contexts into L groups as evenly as possible, keeping common component mass 1-alpha on R and putting the remaining mass on the uniform mixture of the group's S_i. The encoder sends its group symbol. The TV for group size g is alpha(1-1/g) by disjointness and exact preservation of the common component. The cases alpha=0 and L≥K are exactly representable. For example 256 targets sharing 99% common mass and 64 symbols have sharp maximum joint TV loss 3/400. With 255 symbols that floor is 1/200.

## Exact replay and scope
The direct integer comparator enumerated 1,759,650 candidate decoder segments for 105 common-atom contracts with two symbols, computing exact L1 optima at coordinate breakpoints without constraining decoder common mass. None beats the bound. It checked 14,204 conditional ratio cases and 83,160 group-size terms over broader alphabet sizes. The argument is for a single common separated component and equal private mass; it makes no claim for arbitrary overlapping supports or unequal private masses, timing, or a frozen V1 change.
