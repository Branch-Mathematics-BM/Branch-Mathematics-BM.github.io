# Exact continuous bounds for a sustained-alert grid gap
2026-12-21 03:30 UTC.

## Why
Run 178 showed a six-unit input grid could miss a feasible three-consecutive-low alert probability. This follow-up tests the unknown boundary: what is the actual maximum without any grid constraint? The answer matters when an execution engine must distinguish exact probability bounds from discretization artifacts.

## Contract and proof
Seven binary slots use 1 for low; an alert is any three consecutive 1s. The first slot is fixed at 1. The six adjacent-pair tables, in 00, 01, 10, 11 order, have integer numerators (0,0,1,5), (0,1,4,1), (0,4,1,1), (0,1,3,2), (1,2,1,2), and (2,0,2,2), all divided by six. No independence or Markov assumption is imposed. Any word using a zero-mass pair has probability zero. There are 24 legal words after excluding these and enforcing the first slot.

Index pair features by 4i+2b_i+b_(i+1), with i starting at zero. On each legal word, twice the alert indicator is at most the sum of feature indicators at 2, 7, 15, and 19 with respective weights 1, 2, 1, and 1. The expected weighted sum is (1+2×1+2+2)/6=7/6, so the alert probability is at most 7/12. The non-alert indicator is at most the sum of feature indicators 2, 14, and 18; expectation is (1+3+1)/6=5/6, giving alert probability at least 1/6. The replay checks both pointwise inequalities on every legal word using integers only.

Two explicit uniform 12-unit mixtures, represented by the word codes in the raw result (first slot is the least significant bit), reproduce all six tables exactly and attain the endpoints 1/6 and 7/12. Convex mixtures attain every intermediate value. Separate direct enumeration finds 58 compatible multisets on the original six-unit grid, with maximum 3/6. The earlier 18-unit example achieves 10/18, but is not the unrestricted optimum. The sharp maximum exceeds the six-unit maximum by 1/12.

## Implementation and scope
A conventional packing linear program suggested sparse nonnegative indicator weights. The certificate and verifier do not depend on the solver or numerical tolerances; the exact verifier and the direct grid comparator are below. This is one synthetic probability contract, not a general denominator theorem, observation, timing claim, or change to frozen V1.
