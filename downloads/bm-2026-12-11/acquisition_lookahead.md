# Exact lookahead for an unread dry/wet event

Start from a scalar state x in [0,1]. A dry event gives f(x)=ax and a wet event gives g(x)=1−b+bx, with 0<a,b<1. At each slot either label is allowed, regardless of past labels or state. A read reveals only the current label; an unread label is not revealed later. The receiver must give the exact alert after every update: high for state at least θ, where 0<θ<1. This is a synthetic model, not a calibrated sensor or a claim about battery savings.

## Exact minimum future witness

Suppose the receiver skips one reading, even with the present state x known. The two possible updated states are l=ax and h=1−b+bx, with l≤x≤h. Consider how many common future labels are needed to expose the difference to the alert.

- If l<θ≤h, no future slots are needed: the first alert differs.
- If θ≤l, the minimum is the first integer n≥1 with a^(n+1)x<θ. The witness is n dry events. After n dries the low alternative is a^(n+1)x; the high alternative is at least a^n x, which is still ≥θ by minimality. No shorter suffix can take the low alternative below θ: repeatedly choosing f minimizes the state at every depth since f≤g and both maps increase.
- If θ>h, the minimum is the first integer n≥1 with 1−b^(n+1)(1−x)≥θ. The witness is n wet events. At that time the high alternative crosses and the low alternative is no more than g^n(x), still <θ by minimality. Repeated g maximizes the state at every depth, so a shorter suffix cannot work.

The labels of those future events are the same on the two possible histories. Reading every future label cannot recover the skipped distinction in time. The formulas remain true when the two map images overlap.

## Uniform lookahead and read count

Let N_D be the least n≥0 with a^(n+1)<θ, and N_W the least n≥0 with 1−b^(n+1)≥θ. The exact least lookahead that suffices to expose any skipped read, uniformly over the current state, is max(N_D,N_W). The bounds follow from x≤1 and x≥0 in the preceding formulas; equality in the dry and wet bounds is attained at x=1 and x=0 respectively.

Consequently an exact receiver for an unlimited sequence must buy every reading. With a known initial state and a finite horizon H it must buy at least max(0,H−max(N_D,N_W)) readings on every path, since those slots have enough future alerts left for a witness. This is a uniform lower bound, not an exact finite-horizon count for every parameter or state. The separate [extrema recursion](https://branch-mathematics-bm.github.io/research/dynamic-closure/#sensor-acquisition) computes the exact count for a specified horizon.

At a=0.660, b=0.337, θ=0.5 the uniform lookahead is one slot. For a=b=0.9 and θ=0.5 it is six slots: the failure can be delayed even though it is unavoidable. Endpoint thresholds are excluded deliberately: at θ=0 the alert is constant high, and at θ=1 a state known to be strictly below 1 never reaches 1 under either map.

## A different contract that permits positive savings

For comparison, suppose a separate trusted process resets the state to 1 before every odd slot and to 0 before every even slot, with no hidden reset timing. Return to a=0.660, b=0.337 and θ=0.5. On odd slots both labels give high and the following reset discards any unseen difference. On even slots a dry label gives low and a wet label gives high, so a label read is necessary. Exactly half of all labels can be skipped over complete pairs, with exact answers. This counts only label reads; the reset is an extra input with its own real-world cost. It is a counterexample to a model-independent no-saving claim, not a proposed irrigation regimen.

The distinction is whether the receiver can lawfully continue without the missing information. See [Bertsekas and Rhodes on set-membership estimation](https://faculty.engineering.asu.edu/bertsekas/wp-content/uploads/sites/129/2020/03/RecursiveStateEstimation.pdf) for the classical uncertainty representation; the explicit lookahead here comes from the anchored maps and the continuation requirement.
