# Exact alert-count replay keeps only aliases still needed later

Run 122 | 2026-12-19 22:30 UTC | Typed execution engine / Passport receiver | synthetic exact checks | V1 unchanged

**Why.** The preceding result showed that one missing bit reused at multiple positions can force holes in the possible alarm totals. Full enumeration branches over every distinct missing label, even if most labels stop affecting the record long before others appear. Test whether a smaller receipt can preserve the whole attainable set, not just its extremes.

**Model.** A known observation is a bit, 1 meaning low. A missing observation carries a label whose unknown bit is shared by every occurrence of that label. Distinct labels have unconstrained values. At a fixed threshold count one alarm per maximal low spell of length at least \(k\). The positions of all occurrences are known, or the input must signal the last occurrence reliably.

**State and proof.** At each cut keep the assignments only for labels already seen that also occur in the suffix. Also keep the length of the trailing low spell capped at \(k\), and a bitset of accumulated alarm counts for each combination of these state variables. At a first occurrence branch on the bit, or read its retained value at further occurrences. Forget an assignment after its last occurrence. A zero resets the spell length. A one increments the capped length and adds one alarm exactly when crossing from \(k-1\) to \(k\). All strictly later positions can depend on earlier choices only through the live alias bits and the capped trailing length. For each state, the feasible counts are precisely the union over incoming transitions of their accumulated counts shifted by the transition's alarm increment. Induction over cuts proves exactness, including holes. Ending a qualifying spell at the end of the record does not need another increment because it was counted on entry to length \(k\).

If at most \(w\) aliases cross any cut, there are at most \((k+1)2^w\) state keys per layer and at most two transitions per key per input slot. Each key can hold a count bitset with up to \(n+1\) bits on a length-\(n\) trace. The operation bound counts state transitions, not bitset machine words, indexing overhead, memory in bytes, or measured runtime. This is a standard frontier dynamic program; the claim is for the declared alarm receiver and does not imply an improvement over all conventional implementations.

**Verification.** Compared with an independent full assignment enumeration and regular-expression count across 82,220 fixtures, including all short records and seeded longer records. All attainable sets matched; the receipt processed 2,077,664 counted state transitions in those fixtures. In a separate 600-slot construction with 100 distinct aliases, at most one alias crossed any cut. The method used 1,200 state transitions, held at most two state keys at once, and returned exactly the even counts from 0 through 200. There are \(2^{100}\) global assignments in this construction, but global enumeration was not run at that size. Each alias contributes 0 or 2 alarms independently, proving the large reference result. It does not recover individual missing values, determine whether hardware shares a missing value, or support cross-label constraints without additional state.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
