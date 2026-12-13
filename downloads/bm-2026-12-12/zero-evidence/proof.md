# Zero detected failures: what a statistical BM Passport can certify

Additive research. Frozen BM V1 is unchanged. A statistical handoff can
justify a practical decision without proving a failure impossible. It
must say which tests count, how well the detector could see a true
failure, what probability it bounds, and when it expires.

## Exact time-uniform statement

Before test t, let the observable history F_(t-1) include the choice of
test and any context known before it runs (allow a fresh context stage
between tests). Let D_t be whether a failure was detected and let
r_t=P(D_t=1 | F_(t-1)). The hazards can differ and depend on history;
no independence of detections is assumed.

With probability at least 1-alpha, simultaneously at every finite time
n reporting no detections,

    product_(t<=n) (1-r_t) > alpha.

Non-strict versions of the implied upper bounds are also valid.
In particular, the historical mean of the conditional detection
probabilities is at most 1-alpha^(1/n). If a true failure would be
detected at conditional sensitivity at least eta>0 on every included
trial, the historical mean true failure hazard is at most
min(1, [1-alpha^(1/n)]/eta), simultaneously while the record is clean.
This conditions on observed history and the chosen tests, not on
hidden failure outcomes. It is not an upper bound on a future test,
every individual trial, the unconditional marginal frequency under
dependence, or a different population or set of actions.

Proof: start M_0=1; multiply by (1-D_t)/(1-r_t) until a detection,
then keep M=0. If r_t=1 assign M_t=0 on that step (survival has zero
conditional probability). The conditional mean multiplier is 1 for
r_t<1, otherwise 0, so M is a nonnegative supermartingale. A fresh
pre-test context does not change M before the next test. Stopping at
the first M>=1/alpha, the stopped expectation up to any finite
deadline is at most 1 and hence crossing probability is at most alpha.
Take increasing deadlines. On a clean trace, M is the reciprocal
of the displayed product. The arithmetic-geometric mean inequality
bounds the product above by (1-mean(r_t))^n. If E_t is a true failure,
r_t >= P(D_t=1,E_t=1 | F_(t-1)) >= eta P(E_t=1 | F_(t-1)).
Detected false positives do not weaken this inequality, but they stop
the clean-record procedure.

## A practical threshold with different detector sensitivities

To rule out a model claiming a conditional true failure probability
of at least q at every counted trial, predeclare alpha and keep the
validated sensitivity floors eta_t. On a clean trace the exact
criterion is product(1-eta_t*q) <= alpha. Under that persistent-risk
null the same nonnegative-supermartingale proof works with
eta_t*q in place of r_t. This tests a persistent conditional floor,
not an arbitrary null that only assigns elevated risk outside the
chosen tests. Sensitivity floors must be justified independently
and known before each trial; using estimates as if exact invalidates
the stated level unless their own uncertainty has been accounted for.
At eta_t=0 for all t, no number of clean tests proves the threshold.

At the 95% level, a 1% persistent floor needs 299 perfectly observed
clean tests, or 748 at conditional sensitivity 40%. These are exact
binomial-limit calculations in constant cases, not facts about any
physical trial count. For 300 independent clean trials with a common
risk and perfect detection the bound is 0.9936%; at 40% detection it
is 2.4840% for true risk. If the 300 reports are just ten identical
readings in each of 30 independent blocks, with a shared failure
status within each block, the bound on block risk is 9.5034%. Do not
report the smaller bound on marginal block risk by counting duplicates.

## What to carry forward

Write down the target event and action population, the unit of
evidence, the detection conditions, the confidence threshold and the
decision to which it applies. In this zero-event procedure one
detected event stops the certificate; it does not reset the record to
zero or identify the cause. A change in operating conditions calls
for checking whether the certificate transfers, not silently reusing
it. A truly untested stratum can have high risk even when observed
strata look clean. These statistical bounds cannot adjudicate a
singular historical or theological claim from unspecified trials.

The fixed independent zero-event comparison is [Hanley and Lippman-Hand](https://doi.org/10.1001/jama.1983.03330370053031).
The time-uniform method uses standard nonnegative-supermartingale
reasoning; see [Howard et al.](https://arxiv.org/abs/1808.03204).
This is a receiver contract and an exact replay, not a claim that BM
invented either method.

Run python3 verify_zero_evidence.py. It sums the exact crossing
probability over all adaptive clean paths in a bounded two-stage
context tree, using two simultaneous-bound criteria and five alpha
levels. The proof, not the finite replay, supplies the time-uniform
guarantee. The worked examples are synthetic.
