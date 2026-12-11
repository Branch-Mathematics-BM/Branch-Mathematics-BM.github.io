# Buying the reading versus forwarding the result

The same scalar alert can have very different memory and measurement costs. In this model a dry or wet event occurs in each slot. Before the event is revealed, the receiver may buy a reading that tells it the event label exactly, or skip that reading. It must output the exact threshold alert after the update. It has no other observation of the true state or of past skipped labels. Both events are always possible, independently of history in the sense of allowed continuations; no probability distribution is assumed.

Each event applies a known increasing scalar map. Use high for updated state ≥θ, and low otherwise. The task here is physical label acquisition in the model, not measuring every event and suppressing some transmissions.

## Exact state for deciding to read

A finite set of possible current states S has realizable extrema l,h. Under a known event map e, the next extrema are (e(l),e(h)). Under a skipped event, the next extrema are the minimum of e(l) and maximum of e(h) over both maps. These extrema are attainable, not interval relaxations: each endpoint was reachable and either event is legal from it. Missing states between the two endpoints do not matter for this threshold. An alert is determined exactly when both endpoints give the same answer.

For n remaining slots let V_n(l,h) be the minimum worst-case additional reads while maintaining accuracy, with V_0=0. For each prospective action:

- Skip: update by the union rule. The cost is V_(n−1) on its resulting endpoints if the immediate alert is determined there, and infinity otherwise.
- Read: update by each observed label separately. The cost is one plus the maximum of the two next values, provided each resulting interval has a determined immediate alert; otherwise infinity.

Take the minimum. This is exact by finite-horizon induction: the endpoints give both the current output test and the next endpoints under each possible observation, and a skip can reveal no extra fact through an alert that is already forced. A read need not rescue an earlier skip; a current label can still leave the post-update state ambiguous. The optimization is over worst-case count, not average count, and the two numbers are exact values, not a constant-bit memory claim.

## A safe alert is not necessarily a safe skip

Use dry f(x)=0.660x, wet g(x)=0.663+0.337x, x in [0,1], θ=0.5. From x=1, the first updated state is either 0.660 or 1, so the first high alert requires no reading if it is the final alert. But if a second alert is required and the next event is dry, the updated state is either 0.4356 or 0.660. Reading the second label does not resolve the first skipped label. Therefore the first reading is mandatory for a two-slot horizon even though it cannot change the first alert.

More generally, **every nonfinal slot must be read** in any policy promising exact answers on all event strings in this model at θ=0.5. If a reachable state satisfies x<25/33, skipping allows an immediate conflict: f(x)<0.5≤g(x). Otherwise take any reachable x≥25/33. Skipping leaves f(x) and g(x) possible from that same prefix. If the next label is dry, f(f(x))≤0.4356<0.5, while f(g(x))≥f(g(25/33))>0.5. The observations still agree, so the next output cannot be exact on both histories. This holds even if all later labels are read. With a known initial state, always-read is lawful and the all-dry path forces even the final reading whenever the horizon is at least two: after the first dry update x≤0.660. Hence the exact worst-case read count is the full horizon, although a final skip is possible on some paths. For an infinite policy a physical read is required at every slot.

## A broader test for separated maps

Suppose the dry and wet images of the invariant interval are separated in order. If some finite common suffix pulls the alert threshold back to a point strictly between the two images, then skipping a nonfinal reading is unsafe whenever enough horizon remains for that suffix. Even if all suffix labels are observed, the states immediately after the skipped dry/wet branch lie on opposite sides of the pulled-back threshold. This supplies a simple certificate of no indefinitely safe skip. It does not classify thresholds with no such pullback point.

## Provenance and scope

The physical sensor is an example setting. These are exact synthetic calculations for stipulated maps and a stipulated reading, not a measurement of soil, battery savings, radio traffic or calibration error. The cheaper streaming representation remains a separate result because it assumes the event label arrives. Reference for the classical state-estimation framework: [Bertsekas and Rhodes, Recursive State Estimation for a Set-Membership Description of Uncertainty](https://faculty.engineering.asu.edu/bertsekas/wp-content/uploads/sites/129/2020/03/RecursiveStateEstimation.pdf).
