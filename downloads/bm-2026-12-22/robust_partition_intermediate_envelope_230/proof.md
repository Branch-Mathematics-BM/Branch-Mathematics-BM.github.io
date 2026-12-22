# Intermediate group shapes can be uniquely optimal under uncertainty

## Why this was run
Run 229 exhibited switches between a highly unequal singleton-tail shape and a balanced shape. It is not clear whether only those two extremes need comparison. Search over small symmetric probability-box contracts without prescribing which intermediate shape must win, then certify the first strict example with exact arithmetic.

## Affine reduction
Use the fixed deterministic partitions and law-adaptable conditional decoders from run 229. The box has common bounds 1/n−delta and 1/n+delta, 0≤delta≤1/n. For a size shape sorted s_1≥...≥s_L, each group starts with mass s_j(1/n−delta). The additional mass to allocate is n*delta. The capacity in group j is 2*s_j*delta; hence the descending allocation fills m_j=min(2*s_j, n−sum_{i<j}m_i) units of delta in group j. These m_j are independent of delta. With c_j=1−s_j^(1−T), exact worst TV is the line A+B*delta, where A=sum s_j*c_j/n and B=sum (m_j−s_j)*c_j. The optimum among shapes is the lower envelope of these affine lines. This construction evaluates a given shape directly and does not claim a polynomial-time enumeration of all possible shapes. The optimum is piecewise affine; rational crossings and pairwise comparisons at segment endpoints can certify an entire interval.

## Discovered and exactly checked seven-category example
For n=7,L=3,T=3, the four sorted shapes have the following exact lines written as (intercept numerator+slope numerator*delta)/25200:

- (5,1,1): 17280 + 48384*delta.
- (4,2,1): 18900 + 33075*delta.
- (3,3,1): 19200 + 22400*delta.
- (3,2,2): 20400 + 10500*delta.

The minimax optimum is (5,1,1) on 0≤delta≤15/203, (3,3,1) on 15/203≤delta≤12/119, and (3,2,2) on 12/119≤delta≤1/7. The bordering shapes tie at the two crossings; the minimum is unique by size shape in the open intervals. Thus neither endpoint shape is optimal throughout the uncertainty range. The intermediate shape (3,3,1) wins strictly over both on a nonzero interval. Verification of the line comparisons uses integers, not just the floating search: each candidate's difference from the selected line is affine and nonnegative at both ends of each selected segment, so it is nonnegative everywhere on that segment. A strict midpoint check supplies strict inequality throughout each open segment against other shapes. Symmetry of the mass box makes identities within a given shape interchangeable.

## Replay scope
Enumerated integer shapes in 623 parameter triples (n from 4 through 22, L from 2 through min(n−1,6), T from 2 through 8) and 99 interior half-widths each, yielding 744 sampled points where an intermediate shape beats both extremes. These are sampled comparisons, not exhaustive continuous regions across all n; the seven-category envelope itself is exact. Only fixed deterministic grouping is considered, not mixtures over groupings, field deployment, a new priority claim or physical laws. Frozen V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
