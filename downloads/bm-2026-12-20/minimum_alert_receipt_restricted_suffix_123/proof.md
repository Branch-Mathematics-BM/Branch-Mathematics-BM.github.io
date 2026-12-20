# Minimum alert-count receipt for a restricted continuation family

Run 123 | 2026-12-19 23:00 UTC | Passport Mathematics / typed alert receiver | synthetic exact checks | V1 unchanged

**Why.** The exact alert replay carries the open low-spell length and accumulated alarm count. If only a restricted set of continuations can occur, some of those prefix states may be indistinguishable for the receiver's query. Find the exact minimum number of fixed-length receipt classes, while separating legal histories from an unrestricted state table.

**Model.** Encode low as 1. Count one alarm per maximal low run of length at least \(k\ge1\), counting when the run first reaches length \(k\). A prefix has accumulated count \(p\in\{0,\ldots,M\}\) and trailing low length capped at \(r\in\{0,\ldots,k\}\). Prefix length is unrestricted. All pairs except \((0,k)\) can arise: put \(p\) completed qualifying runs before the trailing run when \(r<k\), or put \(p-1\) before it when \(r=k\). The receiver knows the continuation word and wants the exact final count. The family of allowed binary continuation words is the same for every prefix, and is not a random model.

**Proof.** After the first zero of a continuation, all new alarms are independent of the prefix. For its first low run let \(L\) be its length clipped at \(k\). Up to a term known from the continuation, the final answer is \(p+\mathbf 1\{r<k, L\ge k-r\}\). Let \(d\) be the number of distinct clipped initial lengths in a nonempty allowed family. The indicator as a function of \(L\) is either the all-zero function (at least via \(r=k\)), one of the \(d-1\) nonconstant cuts between successive lengths (each threshold is realizable), or the all-one function if the smallest clipped length is positive. Hence if the accumulated count is already known, the exact incremental receipt has \(d+\mathbf 1\{\min L>0\}\) response classes for the full trailing-state table. That also holds when all increment-only prefix states are allowed across histories; for \(p=0\) fixed separately, exclude \(r=k\), which can remove the zero profile if \(\max L=k\).

If \(p\) is not known, each distinct nonconstant cut gives \(M+1\) response classes: its output minimum recovers \(p\), and its jump separates it from other cuts. The constant profiles yield constants 0 through \(M\), and possibly \(M+1\) via the all-one profile. In the legal domain constant zero disappears exactly when \(\max L=k\), because then only the illegal pair \((0,k)\) gives that profile. Thus the exact legal class count for the total is
\[
(M+1)d+\mathbf 1\{\min L>0\}-\mathbf 1\{\max L=k\}.
\]
An empty family has one class. Every answer-equivalent prefix may reuse one class; any prefixes in different classes differ on some allowed continuation and cannot reuse a class. Taking the ceiling of the base-two logarithm gives the minimum worst-case fixed bit width under this contract.

**Example and check.** With \(k=8\), \(M=3\), and continuations containing exactly two or eight initial lows and no further bits, there are eight legal total-count classes (three bits), versus nine if the impossible prefix pair is included. Direct concatenation and a separate regular-expression alarm count checked 10,216 contracts, including every clipped-length subset for thresholds through eight and seeded full continuation words. In 3,060 of the subset contracts the unrestricted table introduced a spurious class. This is a receiver equivalence result; it does not retain raw history, guarantee compression for every receiver, claim a new automata minimization method, or establish a hardware or runtime result.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
