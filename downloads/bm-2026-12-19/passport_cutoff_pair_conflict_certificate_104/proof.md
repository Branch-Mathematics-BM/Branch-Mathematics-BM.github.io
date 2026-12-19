# Passport receiver: at most two band requests explain an optimum conflict

Nominal run: 2026-12-19 13:30 UTC. Synthetic; frozen V1 unchanged.

## Why
A receiver that rejects proposed cutoff bands should explain which requests conflict with the existing optimum, not merely return a refusal or ask the user to remove requests one by one. The original signed difference constraints and separable optimum are fixed. A request per coordinate is one closed interval, and all must hold.

## Exact result
Any infeasible optimum-preserving band request has a conflict consisting of at most two of the individual coordinate bands. Thus if all singleton and pair requests work at the old optimum, the whole request works. This does not say that individually accepted requests are compatible.

Use the earlier sparse residual reachability test. Carry one provenance label on each propagated lower bound, the request whose lower endpoint generated its maximizing cone (or no request if original). A direct violation of an upper bound uses at most that lower source and the request imposing the upper bound. Any forced threshold node is activated by one lower-bound source, because lower cones combine by maximum. Its residual reachability consequences retain that same source: reachability from a set is the union of reachability from each seed and never requires two seeds jointly. If the sink is reached, a single lower request already forces an impossible optimum. Otherwise the reconstructed least schedule again uses the maximum of single-source cones. If that schedule violates an upper request, identify the source of the maximizing lower cone and the upper request. Keeping just these at most two coordinate requests retains the violation. A request label can be omitted when an original bound suffices. The original optimum is feasible, so a rejecting witness cannot have zero request labels. This produces a small conflict, not necessarily a globally smallest conflict when another smaller one exists.

Example: maximize x−y under binary x<=y. Each of x=0 and y=1 can occur at optimum zero, but the pair forces score minus one. The certificate identifies exactly the two pins. The property relies on one interval per cutoff and conjunction only; disconnected options, new score terms, or more general cross-variable constraints are different contracts.

## Verification
Added provenance to the residual cut and shortest-path cone algorithm. Against exhaustive original schedules, every returned singleton/pair independently failed at the optimum. Across 5,200 synthetic networks, 454,350 candidate schedules and 61,290 band queries, 22,697 were feasible; 34,777 rejection certificates used one request and 3,816 used two. In 187 returned pairs the two requests individually worked, so both labels were necessary for that particular conflict. Standard reachability and difference-bound accounting are baselines; no measured timing, empirical, or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
