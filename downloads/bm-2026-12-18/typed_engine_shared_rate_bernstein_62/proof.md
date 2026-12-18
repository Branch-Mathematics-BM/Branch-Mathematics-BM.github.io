# Exact alert-risk certification for a common unknown Bernoulli rate
Run 2026-12-18 16:30 UTC. Replay revision 62.1. Deterministic synthetic fixtures.

## Why
If all readings share a single unknown rate, taking the low or high endpoint at every time is not the same as ranging over independent slot parameters. Which contract controls the alert probability, and can a worst case lie strictly inside its rate interval?

## Exact calculation
For a fixed common p, conditionally generate n independent low bits with probability p. Count maximal low runs of length at least k, and request exactly j alerts. Let A_h be the number of accepted words with h ones. Every such word has probability p^h(1−p)^(n−h), so the total is F(p)=sum_h A_h p^h(1−p)^(n−h). Count A_h by augmenting the finite streaming state with the number h of low bits so far: a 0 clears the current suffix; a 1 grows its clipped length and increments h, and increments the clipped alarm count only on reaching k. Summation at the terminal count j gives the coefficient array. For a stochastic draw of a latent common p, conditional independence still yields the prior expectation of F(p), not generally F(E[p]); without a supplied prior this run ranges over p only. It is neither the independent box model with distinct preset p_t nor the model with history-specific conditional interval choices.

For n=4, k=1, j=2, there are exactly three accepted words with two ones and two with three ones. Thus F(p)=3p²−4p³+p⁴, maximized on [1/4,3/4] at p=(3−sqrt(3))/2≈0.63397 by differentiation. Its value is about 0.34808, above either endpoint (about 0.12891 and 0.31641). The corner-only shortcut for distinct parameters does not survive tying them together.

## Exact enclosure algorithm
Divide A_h by binomial(n,h) to obtain degree-n Bernstein coefficients, since those basis polynomials sum to 1 and are nonnegative. On each subinterval, the largest coefficient bounds the maximum from above, while its endpoint values give a feasible lower bound. After taking the maximum across subintervals, the two values bracket the global maximum. Use the classical [Bernstein range bounding method](https://www-home.htwg-konstanz.de/~garloff/pamm_gss.pdf) and midpoint de Casteljau subdivision. The code stores all coefficients over a common denominator; at depth k of the averaging triangle the numerator is an unscaled sum, then left-shifted by n−k so sibling polynomials share the original denominator times 2^n. The quarter-to-three-quarter domain is made of two dyadic cells. Output exact fractions; displayed decimals are rounded convenience values. The algorithm asserts the maxima enclosures, not an exact maximizer or direct finite sample estimator for general n.

## Replay
Independent full word scans matched 3,850 integer coefficients across 440 cases. Two certified numerical maxima are emitted, including a bracket checked against the closed-form four-slot value and a ten-slot, two-low, two-alert case. This is evidence for model and implementation, not evidence for real sensor independence or a performance advantage. Frozen V1 unchanged.

[Replay program](replay.js) · [Recorded output](result.json)
