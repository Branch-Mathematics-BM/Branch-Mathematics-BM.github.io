# Exact finite-horizon cost of staying close to equal service

**Scope:** use the same two-mode schedule as the limiting-rate study. A round of A serves X,Y,X; a round of B serves Y,X,Y. Mode changes are allowed only after a complete round, insert one idle slot, and require a complete round before another switch. Start ready to run A, without a completed initial round. The receiver checks the prefixes from this fixed start and still requires service of both jobs in every three-slot window. This is an additive BM result, not a change to V1.

Let X(t) and Y(t) be cumulative service through slot t. Given horizon T, measure the maximum, over all prefixes t<=T, of both absolute errors |X(t)-t/2| and |Y(t)-t/2|. Equivalently, a budget M limits the permitted head start or deficit relative to half of all slots.

## Exact horizon

For a positive integer d=2M, the longest feasible horizon is

    T_max(d) = 3d^2 - 2d + 2,    d>=1.
    T_max(0) = 0.

Errors occur on a half-slot grid, so a budget not on the grid rounds down. For example, five slots of cumulative error can cover 282 slots, but no schedule covering 283 slots can stay within five. The optimal finite-horizon error is the smallest d/2 whose horizon contains T, and is asymptotic to sqrt(T/12). This is optimization separately for each horizon, not the best simultaneous bound for one infinite schedule.

## Proof by portal balances

At any prefix write j for idle switches so far, and b=X-Y. Then X+Y=t-j and the maximum of the two absolute errors is (j+|b|)/2. Thus after j switches the balance must satisfy |b|<=d-j.

An A-round increments b at its portal by one; a B-round decrements it by one. Inside each round the balance visits only the two endpoint values, so any admissible partial final round can be completed without exceeding the bound. Let s be the number of switches in the prefix once the last partial round, if any, is completed. Necessarily 0<=s<=d. Write b_i for the balance at switch i (unchanged by the idle slot) and b_* for the terminal portal balance. All switches i satisfy |b_i|<=d-i, and |b_*|<=d-s.

The round count is the sum of directed balance displacements. Starting at b=0, the direction alternates between +1 and -1, so each switch balance appears twice with the sign of the previous mode, and the final balance appears once with the current sign. Hence the number of rounds is at most 2 sum_{i=1}^s (d-i) + (d-s) = d+2ds-s^2-2s. Adding the idle slots yields length at most 3d+6ds-3s^2-5s. On integer s this is maximized at s=d-1: successive differences are 6d-6s-8 when advancing from s to s+1, so the last increase ends at d-1. The maximum simplifies to 3d^2-2d+2.

To attain it, take s=d-1 and aim before switch i for the extreme b_i = (-1)^(i-1)*(d-i). After the last switch, run to the extreme with current sign and magnitude d-s. Every run moves in its legal direction, never exceeding its budget; the endpoint of each switch satisfies the next tighter bound. For d=1 there are no switches, just one A-round. For d=0 the first slot already violates the bound. Every round and every isolated switch obeys the three-slot service requirement: inside a mode, across consecutive rounds and across either switching boundary, both jobs appear in every length-three window. A truncated optimal word provides a witness for every shorter horizon.

## What this adds to the rate result

The previous receiver could accept a growing schedule because its two average rates converge to 1/2. A stronger Passport asks whether every intermediate prefix remains within a stated cumulative imbalance. No fixed error budget can hold forever, even with unbounded phase memory, in this model. Nor does one sample replay prove finite-horizon optimality. The formula and constructive Leaf give the endpoint and an admissible schedule for the finite-horizon version of that contract. This does not establish the optimal all-horizon schedule, rates for different native loops, or a general scheduling theorem.

Related models distinguish windows and averages; see [Chatterjee et al., Looking at Mean-Payoff and Total-Payoff through Windows](https://arxiv.org/abs/1302.4248). The recurrence and exact budget above concern this particular scheduler and fixed zero-count start.
