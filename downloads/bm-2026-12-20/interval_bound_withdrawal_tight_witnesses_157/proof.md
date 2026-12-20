# Run 157: Exact survival of cached bounds after report withdrawal

December 20, 2026, 16:00 UTC. Finite synthetic Passport interval contract; frozen V1 unchanged.

## Why
Run 156 handled additions. If a source retracts a report, test whether the previous sharp upper and lower interval bounds remain valid without blindly trusting the closure or recomputing every source.

## Proof
Start from a feasible directed difference-constraint graph with exact distances d_s(v) from each source s. Keep the fixed binary adjacent edges; withdraw any batch of identified report edges. For source s, call a surviving edge u→v of weight w tight when d_s(v)=d_s(u)+w. The old value at v survives iff v is reachable from s through surviving tight edges. A tight path telescopes to the old value, and removing edges cannot decrease a distance. Conversely, if a surviving path attains the old value, the nonnegative slacks d_s(u)+w−d_s(v) along it sum to zero; each must vanish. Thus a reachable vertex has an exact retaining witness, and a nonreachable vertex must have a strictly weaker bound. The fixed adjacent edges ensure finite new distances.

To repair a partially affected row, seed every retained vertex with its exact old distance and every other vertex with infinity; relax surviving edges only into unretained vertices. A new shortest path has a last retained vertex (at least its source). The segment after that vertex needs only the unretained relaxations. The retained seeds already have their exact new distances. This proves selective repair; it is not a promise of subquadratic worst-case work for an entire closure. Upper interval bounds use the forward distance and lower bounds the negative reverse distance. Re-evaluating the alert still depends on its chosen windows and no-alert constraints.

The closure alone is not sufficient for withdrawal: on one binary slot a single report edge enforcing upper zero and two distinct copies of the same edge produce identical closures. Removing the named first edge raises the single-copy upper bound to one; in the two-copy graph it stays zero. Removing both at once raises it to one even though either deletion was individually safe before the batch. Retain edge identity and check the combined withdrawal.

## Verification
Use 3,000 deterministic synthetic graphs with known feasible completions and random batches of withdrawn report-bound edges. Confirm exact surviving keys and selective repair against full Floyd–Warshall recomputation. Compare 214,056 entries; 20,799 changed. Standard comparator: shortest-path tight-edge reachability plus relaxation, not a new general dynamic-graph bound. These are finite synthetic operation counts, not latency measurements or sensor data.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
