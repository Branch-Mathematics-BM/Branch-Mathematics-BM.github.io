# Exact unequal-private-mass loss when one Passport symbol is missing
2026-12-21 17:30 UTC.

## Why
Run 206 required equal private masses. This run asks whether allowing arbitrary encoder mixtures helps when the joint target laws differ in how much context-specific probability they carry.

## Contract and theorem
Let P_i=(1-alpha_i)R+alpha_i S_i with 0≤alpha_i≤1, a common law R disjoint from all private supports, and pairwise disjoint private laws S_i. Sort alpha_1≤...≤alpha_K. With L<K decoder symbols, worst-target TV is at least alpha_(K-L+1)/2 (indices start at one). When L=K-1, this is sharp: the exact answer is alpha_2/2. No equality is claimed for fewer symbols in general. Decoder laws and encoder randomization are otherwise unrestricted.

## Affine-dependence proof
For any L+1 target contexts, their emitted laws Q_i all lie in the affine span of at most L decoder laws. Thus there are real coefficients, not all zero, with sum zero and weighted sum of Q_i equal to zero. Split positive and negative coefficients and divide by their equal total magnitude. This yields two convex mixtures of emitted laws supported on disjoint nonempty sets of target labels that agree exactly. In either group, replacing each Q_i by its target P_i changes the mixture by at most the worst-target TV delta. The two resulting target mixtures therefore have TV at most 2delta.

The private supports of those target mixtures are disjoint, and their common laws have the same shape R. If their total private masses are u and v, their TV is exactly max(u,v): the L1 difference equals u+v+|u-v|. Of the chosen L+1 contexts, only one can have private mass strictly smaller than the second-smallest. At least one mixture omits that context and thus has private mass at least the second-smallest. Choose the L+1 largest private masses to obtain the stated lower bound.

When L=K-1, give each of the K-2 largest contexts its own decoder and use the midpoint of the two smallest targets for the remaining decoder. Their pairwise TV is alpha_2; each midpoint error is alpha_2/2. This attains the bound with no input randomization required.

## Independent replay
For three contexts and two symbols the exact comparator scanned 3,546,971 rational decoder segments across 494 sorted mass contracts, using direct TV at segment endpoints and coordinate breakpoints. None beat half the second-smallest private mass, and midpoint controls attained it. Also verified the private-mass identity for 12,000 pairs of disjoint-group mixtures and 24,000 midpoint distance checks. The affine argument covers continuous decoder laws and arbitrary alphabet sizes for the lower bound. No claim about arbitrary support overlap, timing, or frozen V1 change.
