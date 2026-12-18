# Sharp conditional discrepancy bounds for a probabilistic Passport
Run 2026-12-18 20:00 UTC. Replay revision 69.1. All inputs synthetic exact finite masses.

## Why
Two exported models may have small unconditional discrepancy and agree on the probability of a rare observation. How far apart can they still be after that observation is received? Conversely, when does a large unconditional discrepancy force a conditional discrepancy?

## Exact envelope
Let P and Q be probability laws on a common finite carrier, let E have positive masses a=P(E) and b=Q(E), and let ε be the unconditional total variation distance on the joint carrier. Put m=min(a,b), M=max(a,b). The exact attainable interval for d=TV(P(·|E),Q(·|E)), over arbitrary finite carriers compatible with those numbers, is

max(0,1−(1−ε)/m) ≤ d ≤ min(1,ε/M),

with feasible inputs M−m≤ε≤1. This is a certificate about the joint laws, not just their two marginals. It uses the usual overlap representation of total variation (see [Levin and Peres, Markov Chains and Mixing Times](https://www.cs.cmu.edu/~15859n/RelatedWork/MarkovChains-MixingTimes.pdf)).

Proof: total unnormalized overlap is 1−ε. Write s for overlap inside E. Outside overlap is at most 1−M, making s≥max(0,M−ε). After normalization the overlap inside is at least s/M and at most s/m by bounding each pointwise minimum. Since s≤1−ε, these inequalities imply both bounds.

For the upper extreme, use three inside atoms: let both laws put s=max(0,M−ε) on the shared first atom; put their excesses on disjoint atoms. Place outside overlap 1−ε−s on a fourth shared atom and excess off it on disjoint atoms. Normalized inside overlap equals s/M. For the lower extreme let s=min(m,1−ε), t=s/m; the inside conditional laws share mass t on one atom and put the remaining mass on disjoint atoms. Undo normalization by multiplying by a,b; inside unnormalized overlap is s. As above, outside share 1−ε−s and split excess. The required outside overlap lies between 0 and 1−M in both constructions. Mixing the two extremal pairs on disjoint labeled carrier blocks preserves a,b,ε and linearly interpolates their conditional distances. Thus the entire interval is attainable when the carrier is unrestricted. Known carrier restrictions can tighten it; zero evidence mass makes the relevant conditional law undefined, not zero discrepancy. A common stochastic observation receiver can also apply the bound if its joint unconditional TV is known or bounded; conclusions based only on evidence rates do not substitute for that input.

## Verification
Independent integer overlap calculation on 827,924 pairs of six-atom laws checked the envelope. Another 493,640 exact six-atom endpoint constructions checked attainability for rational inputs up to denominator 40. One exact fixture hides a jump from 0.5 percentage points of unconditional TV to 50 percentage points after a 1% observation, even with equal evidence rates. A separate witness reaches the nonzero lower bound. Both are mathematical controls, not real risk estimates. No benchmark speed, physical inference, or change to frozen V1.

[Replay program](replay.js) · [Recorded output](result.json)
