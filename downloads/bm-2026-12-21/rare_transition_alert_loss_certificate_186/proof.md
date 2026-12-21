# One-sided alert error certificate for rare transitions
2026-12-21 07:00 UTC.

## Why
The prior support-aware engine uses actual zero-mass transitions. A small positive probability is not a zero. This run checks what can be guaranteed if a receiver elects not to trust runs that cross selected rare 11 transitions, without altering the original table contract.

## Contract and proof
Let A be a k-consecutive-low alert on a binary word, with k≥2. Mark selected adjacency positions. Define A_safe to report an alert only on a k-slot all-low window containing no marked edge. Both are evaluated under the same arbitrary word law matching the original adjacent tables. The safe event implies the full event. To implement it, on a marked 11 transition start a new trusted run of length one at the destination low reading; do not relabel that reading as high.

Call a window affected if it contains a marked edge. Choose any fixed edge set H hitting every affected window, including unmarked edges if useful. If a word loses an alert, at least one affected window is all low. Its edge in H must have pair 11, so the loss probability is at most the sum of the reported 11 masses at edges of H, clipped at one. Taking the minimum over H can only improve the clipped sum over all marked edges, since that marked set is one feasible H. The inequality applies to each feasible law, so the unrestricted infimum and supremum of the full alert probability are each between the corresponding safe extremum and that extremum plus the cover cap. This is an upper error certificate, not a claim that the cover is generally the sharp probability loss.

## Sharp scoped example and implementation
At length three with k=3 and both edges marked, use mass 1-ε on 000 and ε on 111. Both adjacent 11 masses are ε. The only affected window contains both edges, so one selected edge certifies loss at most ε, attained by this law. A plain union of marked transitions only certifies 2ε when ε≤1/2. Thus truly tiny nonzero mass can produce a genuinely missed alert. Giving both cells zero would change the original observation constraints, not solve the original problem.

Replay enumerates cover choices, computes direct word losses independently by checking affected and clean windows, and enumerates complete word multisets. Checked 3,854,816 law/threshold/mark instances across 17,956 multisets; the cover cap was strictly tighter than the clipped marked-edge sum in 2,020,036 instances, counting configurations rather than distinct observed tables. Tested all 2-unit multisets for lengths three through seven and all 3-unit multisets through length five. This is a synthetic one-sided certificate, not timing, deployment advice, or a change to frozen V1.
