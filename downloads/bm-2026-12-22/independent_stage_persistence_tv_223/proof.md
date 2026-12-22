# Exact loss when two simulation stages cannot share a draw

## Why this was run
A stochastic Passport may preserve the distribution of a reading at each execution stage yet lose the fact that two stages are reusing one draw. This run isolates that issue in a finite categorical simulation and asks for the best possible independent replacement, even when the replacement is allowed to change its marginal distributions.

## Result and proof
Let the target law draw i with probabilities pi_i and report (i,i). The replacement draws from two independent categorical laws p and q. Total variation from the target equals one minus the overlap sum_i min(pi_i,p_i q_i), because only diagonal cells contribute. Put x_i=sqrt(min(pi_i,p_i q_i)). Then x_i≤sqrt(pi_i) and sum_i x_i≤sum_i sqrt(p_i q_i)≤1 by Cauchy–Schwarz.

Sort the caps c_i=sqrt(pi_i) in descending order and greedily allocate mass one, filling whole caps until the remainder fits in the next cap. Call the resulting vector g. Its j largest coordinates sum to min(1,sum of the j largest caps), which upper-bounds the sum of the j largest coordinates of any feasible x. It maximizes sum x_i^2: for every t≥0, sum_i (x_i-t)_+ is the maximum of a leading sorted prefix sum minus its length times t, so it is no larger than the same expression for g. Integrating twice the hinge sum over t≥0 gives the sum of squares. The upper bound is attained by using p=q=g in the cap order with independent draws, since g is normalized and g_i^2≤pi_i. An actual shared draw from pi has zero error.

For a uniform n-category target, put k=floor(sqrt(n)). The exact best independent TV is 1-k/n-(1-k/sqrt(n))^2. With n=4 it is 1/2 even allowing altered marginals; enforcing both original marginals gives 3/4. The latter constraint changes the optimization, so the better unconstrained result does not imply it preserves single-stage outputs. There is no claim here for shared latent mixtures, time-varying dependence, or non-diagonal target laws.

## Verification and scope
The replay compares the continuous bound with independent pairs on rational grids and verifies the continuous attaining construction. The grid can fall short of the continuous maximum; the analytic proof, not enumeration, supplies exactness. Synthetic finite simulation only, no field, timing, novelty or physical claim. V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
