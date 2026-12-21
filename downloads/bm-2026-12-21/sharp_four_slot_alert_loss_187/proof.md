# Sharp loss from excluding the first transition in a four-slot alert
2026-12-21 07:30 UTC.

## Why
Run 186 gave a weighted cover bound on missed alerts. This experiment asks when the bound is actually sharp and what information it ignores, without changing the observed adjacent pair tables.

## Contract and result
Let x0,x1,x2,x3 be binary with 1 denoting low. The full alert accepts any three consecutive lows; the safe alert ignores windows crossing the first edge only. The lost alert event is exactly 1110, since 1111 also has the unmarked final three-slot window. Write q=P(x1x2=11), a=P(x0x1=11), b=P(x2x3=10), u=P(x0x1=01), v=P(x2x3=11). Given any three consistent adjacent tables, the exact attainable loss interval is [max(0,q-u-v), min(q,a,b)]. The cover bound uses min(a,q); it overestimates the sharp maximum exactly when b<min(a,q).

## Proof
Within the central 11 group of mass q, the subset with x0=1 has allowable mass [max(0,q-u),min(q,a)]. Its complementary-left mass is at most u, and the remaining x0=1 mass fits in the x1=1 group outside the central group. The analogous subset with x3=0 has range [max(0,q-v),min(q,b)]. There is no table constraint directly linking these two subsets. To attain the upper endpoint, take both largest subset sizes and nest the sets; to attain the lower endpoint, take both smallest sizes and overlap only as much as necessary to fit in mass q. This gives max(0,q-u-v) after simplification. The leftover left bits can be allocated within the other central pairs with the right x1, and leftover right bits within those with the right x2. They can be coupled arbitrarily within each central pair because no observation links x0 directly to x3. Mixtures of the extremal full laws fill the interval. Integer input tables also admit integer endpoint allocations by the same overlap construction. Reversing order handles excluding the last edge rather than the first.

## Replay and example
Direct enumeration of all 245,156 word multisets with denominators one through seven matched both endpoints for all 55,175 distinct table/denominator contracts. The cover bound was loose in 12,078 contracts. With denominator three, tables [0,1,0,2], [0,0,1,2], [1,0,1,1] in 00/01/10/11 order allow losses between 0 and 1/3, while the cover gives 2/3. The lower witness is {1100,0110,1111}; the upper witness is {0100,1110,1111}. The extra narrowing comes from the need for the final reading to be high, not merely for the first three to be low. Synthetic probability only; no timing, novelty, or frozen V1 claim.
