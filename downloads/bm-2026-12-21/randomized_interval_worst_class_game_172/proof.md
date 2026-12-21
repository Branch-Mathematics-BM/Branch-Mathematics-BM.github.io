# Exact minimax gains from mixing fixed interval designs

December 21, 2026, 00:00 UTC (December 20 Eastern). Synthetic sensor-design game; frozen V1 unchanged.

## Why
Run 171 protected the worst class with one fixed report list. Ask whether drawing a list at random, independently of the initial evidence, can reduce the worst class's expected ambiguity without requesting more reports.

## Contract
Use the existing 12-slot mask, six hidden slots, trusted half totals, and 21 effective interval types. One or two distinct extra intervals are announced as a single preselected list, drawn without inspecting the initial evidence or responses. For each visible-reading/half-total class, assume words are equally weighted within that class. Payoff is its fraction of ambiguous words; the worst class can depend on the distribution over lists, but not on the particular draw. If the class can react to the draw, or conditional word weights are arbitrary, these values do not apply. This is an expected ambiguity objective, not a per-word guarantee.

## Exact verification
Build the entire payoff matrix by direct grouping of identical report vectors, in integer ninths. A floating simplex proposes two mixed strategies; convert their weights to ratios of integers. Prove optimality independently of solver arithmetic: the planner weights give an upper bound by checking every class separately, and the class weights give a lower bound by checking every fixed design separately. Cross multiply to check equality of the maximum and minimum expected payoffs in integer arithmetic. For numerical proposals, one can shift payoffs up by one and choose nonnegative scaled design weights, maximizing their sum subject to each class's weighted shifted payoff being at most one; normalize the proposed solution and dual. The exact rational certificate, not the solver, is the basis for every claimed optimum. Already decided classes have payoff zero and cannot create a worse value.

With two reports, target three improves from 6/9 worst-class ambiguity to 13/27 expected. The two targets jointly improve from 6/9 to 1/2. A single report for the joint task improves from 1 to 5/6. Six games are reported with checkable interval and class weights. The comparator is a finite zero-sum matrix game with primal/dual bounds. Synthetic uniform-within-class weights do not describe the NOAA stations or justify randomizing a real alert mechanism.
