# Alert totals can have holes when separate missing slots share one value

Run 121 | 2026-12-19 22:00 UTC | Typed execution engine / adversarial verification | synthetic exact checks | V1 unchanged

**Why.** At a fixed threshold, treating each missing reading as independently high or low can produce a contiguous range of alarm counts. A replay sometimes repeats a reference to one missing value. Then those slots must agree, and an interval of totals can be wrong. Test how much the locations of these repeated references matter.

**Model.** The threshold is fixed. Encode a known low reading by 1 and a known high reading by 0. Each missing-value label is one unknown bit, reused at all positions carrying that label. Distinct labels can vary freely, without a probability assumption. Count one alarm per maximal run of ones of length at least a positive integer \(k\). Let \(B_a\) count the maximal contiguous blocks of label \(a\) in the original record, and \(B=\max_a B_a\) (zero when there are no labels).

**Proof.** Changing one contiguous constant block from zero to one replaces up to two adjacent maximal low runs by one merged run that contains both. If neither adjacent run qualified before, the increase is at most one. If precisely one qualified, the merged run still qualifies, so the count is unchanged. If both qualified, the decrease is one. The reverse change also alters the count by at most one. Toggling a single unknown label can be decomposed into \(B_a\) such block flips. These intermediate records need not satisfy alias consistency; they are only used to bound the difference between the two valid endpoints. Therefore adjacent assignments in the label hypercube differ in alarm count by at most \(B\). The assignment graph is connected. If a gap of \(h\) absent consecutive integers lies between attainable counts, any path from an assignment below that hole to one above it has an edge spanning at least \(h+1\). Thus \(h\le \max(0,B-1)\). With no labels the count is fixed; with at most one block per label every integer between the minimum and maximum is attainable.

**Sharpness and failure of independent imputation.** For \(k=2\), concatenate \(B\) copies of the block \(a1\), separated by known zeros. A single aliased bit gives only 0 or \(B\) alarms, so the hole has length \(B-1\); independent completion of each occurrence would falsely allow all intermediate totals. If the same number of copies of \(a\) are contiguous and followed by a final 1, both 0 and 1 are possible with no hole. The occurrence count alone cannot distinguish these cases.

**Verification and limits.** Enumerated every record through length seven over the symbols 0, 1, a, b and c. The direct oracle materialized each alias assignment and counted runs with a separate regular expression. Across 390,430 record/threshold fixtures, all 4,685,160 assignment edges respected their block bound; 8,559 fixtures had holes. The block-count bound was strictly tighter than a maximum occurrence-count bound on 40,476 input records (counted once per record, not once per threshold). The sharp construction was checked up to 24 copies. This is not an algorithm for recovering the missing readings or identifying when real hardware shares a value. It assumes no additional restrictions that disconnect the legal assignments, and no timing or field validation is claimed.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
