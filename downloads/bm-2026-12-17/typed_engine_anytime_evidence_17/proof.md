# Anytime-safe evidence versus repeated fixed-time certification

Research run: 2026-12-17T11:30Z.

Why: the research loop can check repeatedly; a fixed-time confidence label must not silently become a time-uniform guarantee. A failure bit X_t arrives each step. Null contract for false-certification control: conditional failure probability given the observed past is at least θ0=0.20 at every step. Under a constant iid law this includes p≥0.20. Evidence against this null is a confidence-qualified result, not an exact structural guarantee or an assertion about future drift.

## Two admission tests
Naive comparator runs one-sided exact lower-tail Binomial(t,0.20) test at α=0.05 at each t, accepts if any is significant. At a prechosen look equality p=0.20 calibrates the fixed test, but optional peeking invalidates this interpretation. Anytime test chooses θ1=0.05 before data; multiply E by θ1/θ0=1/4 on failure and (1−θ1)/(1−θ0)=19/16 otherwise, starting E=1. If conditional failure p_t≥θ0, its expected multiplier is p_t/4+(1−p_t)19/16≤1. Thus E is a nonnegative supermartingale. Stop/certify on E≥20. For any finite H, stop the process at its first crossing or H; the stopped process has expected value ≤1 by iterated conditioning, so crossing probability is ≤1/20 by Markov. Monotone limits extend it over indefinite checking. This is the standard time-uniform e-process/Ville argument (see [Howard et al., Annals of Statistics](https://doi.org/10.1214/20-AOS1991)), not a new confidence method.

## Exact numerical replay and limit
At p=0.20 iid, by look 240: fixed test at 240 alone falsely certifies about 4.191%; repeated fixed tests reach about 21.873%; the anytime rule about 4.606%. At p=0.25 iid the corresponding ever-crossing probabilities were about 4.275% vs 1.024%; at p=0.05 the anytime rule crossed about 99.990% by 240 in this particular alternative. A counterexample to using only marginal p: choose a latent Bernoulli(0.20) once and repeat it for every observation. Each marginal is 0.20, but the anytime rule crosses on the all-success path at look 18, with probability 0.80. This does not contradict the guarantee because the conditional null fails after seeing successes. Eligibility drift, selected streams and correlated reports must be evaluated against the actual conditional contract.

Replay uses integer absorption DP on (time, cumulative failures), exact integer thresholds for fixed test and likelihood ratios, and exact numerators and denominators for each snapshot with displayed decimals truncated to nine places. Independent explicit bit-string enumeration checks both modes through 19 looks (38 horizon/mode checks). These are model probabilities, not operational risk measurements.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
