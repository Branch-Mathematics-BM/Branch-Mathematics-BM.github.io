# No universal concentration optimum for larger balanced grouping sets

## Why this was run
Run 233 showed that one balanced pair draw majorizes every other feasible pair law, simultaneously optimizing all Schur-concave entropy objectives. Test whether this robust conclusion survives when more than two categorical identities can be isolated.

## Contract
The shared grouping draw selects a k-subset of n categorical identities as singleton groups; all remaining identities form a tail group. Balance requires every identity to have inclusion probability k/n. For a tail of size at least two, this equal marginal condition gives the uniform-law worst-case guarantee by the same concavity and gradient argument as run 232. The present result concerns the draw distribution itself.

## Counterfamily
For every integer k≥3, set n=2k+1. No feasible balanced law on k-subsets majorizes every other feasible balanced law.

Every individual subset probability is at most k/n by the inclusion requirement. This cap is attained: choose one fixed k-subset X with probability k/n. Its members are then fully supplied, so no other positive-probability subset can contain a member of X. The complement Y has k+1 members. All remaining subsets have size k and omit precisely one member of Y. Each complement member must be omitted with unconditional probability 1/n, because the complement-choice total is (k+1)/n but its inclusion probability is k/n. Consequently every law attaining the cap, regardless of the identity of X, has the sorted probability vector (k/n, followed by k+1 copies of 1/n). Its largest three entries sum to (k+2)/n.

Construct a different feasible law as follows. Use k−1 common identities O, two distinct extra identities a and b, and a remaining set Z of size k. Choose O union {a} and O union {b} with probability k/(2n) each. Choose Z alone with probability (k+2)/(2n). Distribute the remaining probability k/(2n) uniformly over subsets consisting of a,b and k−2 of the k members of Z. An O identity receives total k/n from the first two sets; each extra identity receives k/(2n) there and k/(2n) in the last family. A Z identity receives (k+2)/(2n) plus [k/(2n)](k−2)/k, exactly k/n. All probabilities sum to one and the sets have size k.

The alternate law's largest three entries sum to (3k+2)/(2n), strictly larger than (k+2)/n for k>2. Yet its largest entry (k+2)/(2n) is strictly smaller than the attainable cap k/n. A universally majorizing law would have to attain the cap, but every such law has the smaller three-entry prefix, contradicting universal majorization. For k=3,n=7 the two vectors are (3,1,1,1,1)/7 and (5,3,3,1,1,1)/14. Their first and third prefixes order in opposite directions. The k=2 control retains equality of these prefixes, consistent with run 233.

This rules out a single law that wins every sorted-prefix concentration comparison. It does not determine the minimum Shannon entropy for k≥3; an entropy-specific optimum may still exist. Maximum individual probability and concentration of the three largest choices answer different questions.

## Verification and scope
The program constructs both laws for k=3 through 65, including the k=2 control. All balances, probability normalization, and prefix separations are checked using integer numerators. The proof supplies the infinite counterfamily; no field, novelty, timing, or physics claim. Frozen V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
