# Run 153: Exact joint quota frontiers for overlapping groups

December 20, 2026, 14:00 UTC. Finite synthetic Passport alert contract; frozen V1 unchanged.

## Why
Run 152 factored the live tally count when each missing reading belonged to precisely one report. When a reading contributes to multiple totals, componentwise quota checks can keep prefix states that no legal suffix can finish. Test an exact alternative and distinguish an impossible report from an alert outcome.

## Contract and proof
For each ordered missing slot i let v_i be its binary group-membership vector. A low adds v_i to the tally; a high adds zero. Known readings, if present, advance the alert automaton and add zero because quota totals cover only missing slots. Fix reported total q. At a cut let F_i contain all prefix subset sums of membership vectors and S_i all suffix subset sums. A prefix key p is extendible iff p∈F_i and q−p∈S_i. Necessity follows by splitting a legal completion; sufficiency follows by adjoining the corresponding independent suffix assignment. Supports can be built by F→F∪(F+v), or by grouping repeated membership vectors for reachability only. The latter must not reorder the alert stream.

Keep the minimum and maximum absorbing-run state of run 152 per extendible key. The high and low transitions are order-preserving; unions across legal predecessor keys preserve exact min/max by taking their extreme endpoints. Thus the final q key gives alert possible and no-alert possible. An empty initial frontier means the totals are inconsistent, not that there was no alert. The classical reference is multidimensional subset-sum support plus a monotone finite-state dynamic program; this is a scoped exact construction, not a general polynomial or wall-clock claim.

## Counterexample
With binary readings x,y,z, report x+y=x+z=y+z=1. Omitting any one report leaves two assignments. All three imply 2(x+y+z)=3, impossible. Pairwise consistency is therefore insufficient. The replay also counts prefix keys that pass independent suffix bounds but lack a joint completion. This does not imply a final false acceptance from an algorithm that computes all prefix sums exactly and checks q at the end: at the final cut independent bounds reduce to equality with q, so the corresponding all-cuts false acceptance count must be zero. The benefit here is exact earlier trimming and a separate inconsistency outcome.

## Verification
Enumerate all membership-mask words of length one through four on three groups, including slots in no group, and every coordinate-box report. Compare exact frontiers at each cut and both final alert possibilities against direct enumeration of placements. There were 467,419 alert comparisons and 257,820 intermediate ghost keys retained by coordinate bounds, counted across cuts and contracts. Packed coordinates use three bits each in this replay because no count exceeds four. This is not data from a deployed sensor or a claim of unique physical recovery.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
