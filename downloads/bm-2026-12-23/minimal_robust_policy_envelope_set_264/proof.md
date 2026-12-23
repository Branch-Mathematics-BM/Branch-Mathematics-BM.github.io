# Exact minimum retained policy collection for all uncertainty budgets

## Why this was run
Run 263 established the exact parametric robust-cost envelope for a fixed feasible design family. Ask which designs must be retained for future uncertainty-budget queries: pairwise signature dominance is safe, but can a policy be globally unnecessary even when no single alternative dominates it? This tests collective rather than pairwise redundancy.

## Exact finite coverage characterization
For finite candidate designs with identical required context-demand target and shared upward uncertainty Gamma in [0,K], K≥1 an integer, let C_i(Gamma) be each design's robust-price function from run 263. Partition every integer band into open cells at all pairwise line intersections within that band. On an open cell I the affine functions have fixed relative order; any equalities throughout the cell are identical line pieces. Let M_I be the nonempty set of designs attaining the lowest value on that cell, evaluated at a rational midpoint.

A retained nonempty subset S preserves the exact optimum value for EVERY Gamma in [0,K] if and only if
S intersects M_I for every open cell I.
Necessity holds because if no retained candidate is a minimizer on a cell, their finite minimum is strictly greater at a midpoint. Sufficiency holds because a retained minimizer in M_I attains the original envelope throughout I. All endpoints and integer knots are also preserved by continuity: both finite minima are continuous and every boundary has a one-sided approach from an open cell (except a zero-length total domain, for which only the single-point minimum matters). Thus isolated ties do not require extra designs.

The smallest retained collection is exactly a minimum hitting set for the distinct sets M_I. It can be computed by finite subset enumeration in this implementation, and a chosen design attaining any requested budget can be recovered from the retained collection. No polynomial-time or optimal engineering implementation claim is made. Pairwise prefix-signature dominance is a valid sufficient deletion rule over this budget interval, since dominance at all integer knots implies dominance throughout affine bands. Yet a mixture of different competing designs can collectively cover another design's feasible region, so pairwise deletion need not attain the minimum collection. The contract preserves optimal cost and the existence of an attaining design at every Gamma, not the list of all tied designs, alternative objective values, or feasibility for future outside shared-token purchases. Such additional queries require retaining the corresponding distinctions.

## Counterexample to pairwise completeness
For Gamma in [0,1], take three robust cost lines:
A=4+2*Gamma, B=8*Gamma, C=5.
No single design dominates A over the full range: A is cheaper than C at Gamma=0, and cheaper than B at Gamma=1. Likewise B and C do not dominate each other. But min(B,C) is strictly below A throughout: before their intersection 5/8, B≤5 and at the crossing A=5.25; after it C=5 and A increases above 5.25. More explicitly B<A for Gamma<2/3 and C<A for Gamma>1/2, covering the entire interval. Thus A is redundant even though it survives all pairwise dominance checks. B and C are both needed (one wins near each end); exact minimum collection size two. All three lines are realized by valid nonnegative base prices and one upward deviation, not arbitrary negative or unbounded prices.

## Verification
The replay constructs rational open cells and their minimizer bit masks in 1,201 synthetic finite design collections. It enumerates candidate subsets to find a minimum hitting set, then checks the exact original and retained envelopes at every cell endpoint and midpoint (21,594 comparisons), and at 146,903 additional rational grid points. It explicitly rejects 4,701 smaller subsets that fail coverage. All checks agree. In 98 collections the exact minimum collection was strictly smaller than the pairwise-dominance-pruned collection, with maximum three fewer designs on this ensemble. The exact counterexample above confirms why the pairwise test is insufficient. The mathematical proof determines exact behavior throughout each interval; finite arithmetic checks use small integer numerator and denominator values. Ordinary affine lower envelopes and hitting-set search applied to a robust-design receiver; no timed advantage, BM-specific novelty, actual cost estimates or physical inference. Frozen V1 unchanged.

## Replay (JavaScript)
