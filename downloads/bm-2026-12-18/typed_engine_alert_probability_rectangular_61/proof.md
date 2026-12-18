# The same probability intervals give different alert bounds
Run 2026-12-18 16:00 UTC. Revision 61.1. Input: generated finite synthetic fixtures.

## Why
A typed alert engine must distinguish an uncertain independent forecast from a forecast that only bounds each conditional chance. Equal per-slot intervals need not give equal probabilities for an exact number of sustained low runs. An exact count is not monotone in the low bits: filling a gap can join two runs.

## Exact semantics and proof
For horizon n, B_t is a low bit. Count one alert each time a maximal run first reaches length k; target exactly j alerts. The online state is (r,c), with r the current suffix length clipped at k and c the count clipped at j+1. A zero resets r, a one increments r up to k, and an alert is added only when the old r equals k−1 on a one. Terminal score is 1 precisely when c=j.

Fixed model: choose one number p_t in each interval [l_t,h_t] before observations, then generate independent bits with those probabilities. The final event probability is affine in each p_t separately, as follows by summing product masses of the accepted words. The extrema are attained at endpoint vectors, not necessarily the all-low or all-high one. The interval between extrema is attained because the parameter box is connected and the probability is continuous.

History-conditional model: for each past word the probability of its next one may be chosen independently within the same time-specific interval; no assumption constrains choices across histories. Let V_0,V_1 be the extreme continuation probabilities of the two next states at a fixed time. The extreme at the current state is the corresponding min or max over p of (1−p)V_0+pV_1, attained at an endpoint. By backward induction every history's possible continuation is bounded by the value of its state, and a policy using only time and that state attains it, since decisions at distinct future histories are not coupled. This is standard rectangular [robust dynamic programming](https://doi.org/10.1287/moor.1040.0129); the fixture tests when that model's range should not be relabeled an independent forecast. The full history-conditional parameter box is connected as well. The fixed range is contained in the adaptive range; no implication is made about which range a real data source justifies.

## Implementation and stress tests
Enumerate independent endpoint assignments and full history trees of endpoint choices. Compute accepted words independently by counting maximal 1-runs in a string. The alert-state backward routine matched the history-tree extrema in 301 fixtures, across 1,213,568 history policies and 2,696 independent settings; all comparisons were integer exact using a common denominator. For three slots all in [0.2,0.8] and exactly one maximal run of positive length, the fixed interval is [57/125,117/125], versus [45/125,120/125] with history-conditional choices. The largest upper gap encountered was 16.32 percentage points in one four-slot synthetic fixture, not a universal maximum. No claim that any observed device has the assumed probability intervals. Frozen V1 unchanged.

[Replay program](replay.js) · [Recorded output](result.json)
