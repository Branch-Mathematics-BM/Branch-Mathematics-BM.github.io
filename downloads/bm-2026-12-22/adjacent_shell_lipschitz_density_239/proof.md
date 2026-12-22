# Exact point-density compatibility under a declared Lipschitz prior

## Why this was run
Run 237 demonstrated instability of ideal local density without regularity, and run 238 supplied linked averages over finite shells. Now test exactly what a local density can be when two adjacent shell-average intervals and a common explicit smoothness prior are available. The prior is assumed, not inferred from optical data.

## Receiver contract and exact theorem
Let 0≤a<x<b≤1. Let D:[a,b]→[0,H] be L-Lipschitz, with H>0 and L≥0 known. On each of [a,x] and [x,b] a receiver supplies a closed interval [l,h] for the volume-weighted average of D, where the weight is t² dt. Assume the two reported intervals are the only average constraints. This is a local mathematical receiver; full physical feasibility may impose additional equations, common measurement couplings or boundary conditions.

For a candidate point value d in [0,H], define
Fmin(t;d)=max(0,d−L|t−x|),
Fmax(t;d)=min(H,d+L|t−x|).
Each is admissible and every admissible D having D(x)=d lies pointwise between them. For each shell S, write m_S(d), M_S(d) for their respective volume-weighted averages. They are continuous, nondecreasing functions of d. A candidate d is feasible for shell S exactly when m_S(d)≤h_S and M_S(d)≥l_S. Necessity follows by integrating the pointwise bounds. Sufficiency follows by choosing any average in the intersection of [m_S(d),M_S(d)] and [l_S,h_S], then taking a constant convex mixture of Fmin and Fmax that realizes it. Convex mixtures preserve the prior and the value at x.

Consequently the feasible d set on one shell is a closed interval (possibly empty), obtained by taking the smallest d with M_S(d)≥l_S and the largest d with m_S(d)≤h_S. Intersect the two intervals to get the exact joint feasible set. The sufficiency of intersection is special to these adjacent shells: independent convex mixtures on the left and right meet at the same d, so their stitched function remains globally L-Lipschitz. Indeed a cross-boundary difference is at most L|t−x|+L|x−u|=L|t−u|. This proves both existence and attainment of every d in the intersection and rules out all others. The ordinary baseline of checking each shell separately can falsely accept both as compatible.

No extrapolation outside the two shells follows. More shell constraints on the same side, global mass/compactness, and correlations among measurement bounds may narrow the set; physical density claims require independent justification of the priors and all equations. If two shell intervals are outer bounds from run 238, the theorem is exact for those interval constraints and gives a sound outer bound for the full receiver, not a guarantee of actual static GR solution attainability.

## Implementation and replay
On each shell the clipped envelopes are piecewise affine. Integrate each affine segment q+mt against t² to obtain q*(r³−l³)/3+m*(r⁴−l⁴)/4, using factored differences in the implementation. Breakpoints come from crossings with 0 or H. Invert the monotone envelope functions by bounded bisection. The theorem is exact; the replay uses floating-point arithmetic and stated tolerances, not directed-rounding certified numerical endpoints. It compares analytic segment integrals against a midpoint-based weighted sum with provable error bound L*shell_width/(2*N), evaluates candidate values directly, and builds convex-mixture witnesses at the joint interval endpoints and midpoint. These are deterministic synthetic controls, not physical observations.

In 13,500 interval pairs, 6,002 were individually feasible but jointly incompatible. For a=.2, x=.5, b=.8, H=1, L=1, the left reported average [0,.15] allows d only up to approximately .258609 and the right [.85,1] requires d at least .677326; no common density profile satisfies the declared prior. By contrast left [.32,.35] and right [.54,.57] yield exact relaxed joint endpoints approximately .367326 and .459615. Tests cover 4,752 integration comparisons, 553,500 direct candidate checks, and 359,904 witness segment checks. No BM-specific novelty claim, actual black-hole inference, or evidence for SHGD. Frozen V1 unchanged.

## Reproducibility
See the standalone replay program and raw result in this directory.
