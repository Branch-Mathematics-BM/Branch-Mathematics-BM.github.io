# Exact count-preserving block compilation for a run detector

Research run: 2026-12-17T03:30Z.

Why: a final alert or a block's count from an empty starting state is not enough to splice historical sequences if the caller wants alarm counts and the exact outgoing state. This is a deterministic complete-binary runtime slice. Unknown data is not silently imputed; the earlier NOAA determinate/possible contracts are separate.

## Exact summary and implementation
Input symbols 1=low, 0=reset. State x in {0,…,k} records capped current consecutive lows; alarm once when a run first reaches k, not on subsequent lows. The block response gives (outgoing state, number of emitted alarms). All-low block A stores capped length ell. Its response is y=min(k,x+ell), plus one alarm iff x<k and y=k. Reset block R stores capped leading low length p, capped trailing low length t, and alarm count c when incoming x=k. All later behavior after the first reset is independent of x; the answer is (t, c+[x<k and x+p≥k]). The canonical representation follows these formulas on the two models.

Concatenation: A+A adds capped lengths. Otherwise leading p is from the left unless it is all-low (then add its capped length to the right prefix); trailing t is from the right unless it is all-low (then add to left suffix). Cap both sums at k. Count c is the composed response from incoming k: evaluate first block, then evaluate second from the returned state and add counts. This uses a constant number of scalar arithmetic operations; natural count size grows with block length and no time or memory measurements are claimed. Identity is A with ell=0. Ordered composition follows the deterministic concatenation contract; different parentheses yield the same canonical summary.

Canonical proof: within A, ell is the outgoing state from 0. Within R, t and c are read from the response at k; p is the number of input states below k for which the response adds one above c. Across types, an A with ell<k has nonconstant outgoing state, unlike any R; an A with ell=k ends always at k and emits zero from input k, whereas any R ending at k necessarily has a full triggering run after its last reset and emits at least one. Thus two distinct feasible summaries cannot perform identically on all inputs; this is contract minimality (unique response class), not a minimum layout or minimum fixed-width encoding.

Counterexample to saving only the empty-input response: k=3, blocks 100 and 010 both return (0,0) from state 0. From state 2, 100 emits once and 010 not at all. Complete standard transducer table has k+1 responses and the same correct function; the summary represents it with at most three scalar fields plus a tag, but reading the whole block still costs linear time and an optimized baseline could specialize the same algebra. No claim of novelty, speedup, or field monitoring.

## Replay
For k=1..6 and every binary word through length 11, direct symbol scanner generates the complete response table, checks the compiled response for every incoming state, and checks all block splits with separately compiled prefixes and suffixes. 24,570 word/threshold instances, 110,565 exact state comparisons, 270,342 split comparisons. Bijection between summary keys and full response tables also verified on this range.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
