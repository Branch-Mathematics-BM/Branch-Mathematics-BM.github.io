# Balanced batches maximize one evidence measure, not necessarily detection power
Run 2026-12-18 03:00 UTC. Replay revision batch-layout-roc-1.0. Synthetic exact finite model only.

Why: keeping batch IDs helps when matching pair IDs are lost. If only B batch labels can be retained for N pairs and every batch must be nonempty, should those batches be as even as possible? Compare two different design criteria on the identical shuffled-sign contract.

Contract: true independent pairs have density 1+θ AB relative to two fair independent signs, 0<θ<1. Partition N pairs into B fixed independent batches before observing data; one stream is uniformly shuffled inside each. Compare χ² against independence, and exact optimal power for a specified false-positive rate, permitting randomized rejection at the likelihood-ratio boundary. No arbitrary matching, missingness, or physical or sensor claim.

Proof: the previous one-batch symmetry formula gives 1+χ²=G(u)=Σ_{k=0}^u r^k for size u, where r=θ²; independence gives product over batches. Ratios G(u+1)/G(u)=1+r^(u+1)/G(u) strictly decrease with u. For a>=b+2, moving one row from a to b increases the product since G(b+1)/G(b)>G(a)/G(a-1). Therefore balanced sizes maximize χ², uniquely up to ordering. Conversely, for any layout with two sizes greater than one, moving one row from the smaller to the larger strictly decreases the product (same ratio argument). The minimum is one large batch and B-1 singleton batches. Neither extremizer is a theorem about the ROC at a specific size: the second moment weights the likelihood-ratio distribution differently from its upper tail.

Counterexample at 5% false positives: θ=1/5, six pairs and three batches. Balanced (2,2,2) has the larger second moment 275894451/244140625, yet optimal power is 244593/2500000 = 9.78372%. Layout (1,2,3) has strictly smaller second moment 275487576/244140625 but strictly larger power 61443/625000 = 9.83088%. The difference is small; the result is a precise ordering reversal, not practical impact in an untested setting. Another reversal occurs with four pairs/two batches at 50% false positives.

Implementation and baseline: compute each batch's null and alternative joint count masses using hypergeometric overlap, then combine independent likelihood-ratio histograms by convolution. Multiply integer likelihoods and randomize only at the exact Neyman–Pearson boundary to use all of the size budget. Independent explicit shuffle enumeration checked 4,092 signed transcripts at batch sizes 1–5. All 411 layouts checked across three rational signal strengths and total sizes 2–10 preserved the product extremizers. Across 2,055 exact layout/size comparisons, balanced lost 266 times. The counts are synthetic and depend on the tested grid. Baselines: classical likelihood-ratio testing and Paslev/Huleihel's unlabeled dependence setting, https://arxiv.org/abs/2311.05874 . No superiority over conventional testing or claim of a globally optimal power layout.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
