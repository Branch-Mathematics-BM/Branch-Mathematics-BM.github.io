# Minimum horizon-limited alert receipt
2026-12-21 05:30 UTC.

## Why
Run 182 minimized state for arbitrary continuations. A receiver with a known remaining horizon may need still less information. This run asks exactly which distinctions can be dropped while preserving selected alerts and last-bit outputs for adjacent constraints.

## Exact quotient
The requested output is the attained threshold count and last bit after the current nonempty prefix and each common suffix of length at most h, including the empty suffix. In the prior state (j,r), j is attained threshold count, r trailing low run; after saturation keep just the last bit. For unsaturated j, keep r=0 separate. Among positive r, retain each value with distance t_(j+1)-r≤h to the next threshold; merge all farther values. Before its first high, a suffix of length≤h cannot promote either far state. If a high occurs both trailing counts reset together; otherwise both last bits stay equal and neither promotes. Conversely different j values or last bits distinguish immediately. For 0<r<s with s within reach, t_(j+1)-s appended lows promote only the larger run. The quotient is therefore minimal. A low takes a far state to another far state with horizon reduced by one, since both distance and horizon decrease by one.

For arbitrary nonempty prefix lengths the count is 2 + sum_i [1 + min(h,t_i-1) + 1(h<t_i-1)]. At a fixed prefix length n, count only reachable classes. Before any threshold, r≤n exactly characterizes reachability within the state range. After a nonfinal threshold t_j, if r≥t_j then r≤n suffices because the trailing run attains the threshold. If r<t_j, an earlier run and a separating high require n≥t_j+1+r. Padding on the left with highs proves sufficiency. The saturated low and high states require n≥t_J and n≥t_J+1 respectively.

## Independent validation
Ordinary finite-depth partition refinement on the full longest-run automaton and direct prefix enumeration agreed for all 255 nonempty threshold subsets of 1 through 8: 16,894 fixed-length/horizon cases, 66,564 full-state signatures and 174,250 prefix visits. For lengths 2 and 8 after seven readings, one remaining reading needs five states; unrestricted continuation needs ten at that same layer. Raw per-contract records contain the threshold list, one arbitrary-prefix-width row, and fixed-length rows n=1 onward. Width rows encode one base36 digit per horizon h=0 onward. This is an information-count result, not a timing, field, or frozen V1 claim.
