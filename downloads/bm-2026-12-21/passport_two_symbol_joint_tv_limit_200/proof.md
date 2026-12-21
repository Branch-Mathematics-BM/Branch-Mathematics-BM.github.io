# Sharp joint-law TV loss with two Passport symbols
2026-12-21 14:00 UTC.

## Why
Run 199 showed that two symbols can preserve either single-query marginal exactly even when four are needed for exact joint output. This run asks what worst-case joint error is unavoidable if the receiver has only two symbols, including decoder laws that need not share the prescribed marginal.

## Contract and exact answer
The targets are the four binary joint laws with P(X=1)=r, 0<r<1, and deterministic conditional Y separately for X=0 and X=1, taking all four combinations. One randomized symbol selects a fixed decoder law; mixtures along the segment between the two decoder distributions are allowed. The loss is worst-case total variation (half the sum of absolute coordinate differences), not worst single-query error.

The exact minimum with two symbols is min(r,1-r)/2. For the upper bound, keep the correct X marginal, reproduce the target's conditional Y on the more probable X value exactly, and use a fair binary output on the less probable X value. Two decoder laws suffice, one for each possible conditional value on the more probable group. The balance r=1/2 therefore needs TV 1/4 for two symbols. In contrast, a single decoder has worst-case TV at least 1/2 because two targets have disjoint supports, and the center of the four targets attains 1/2.

For the lower bound, project a law p to z=(p01-p00,p11-p10). This linear map cannot increase the ordinary L1 difference. The target projections are the four corners of the centered rectangle with semiaxes 1-r and r. Any two decoder laws project onto a segment in a line, possibly degenerating to a point. For any normal (a,b) of that line normalized by max(|a|,|b|)=1, the rectangle contains projections onto the normal at opposite extremes ±[(1-r)|a|+r|b|]. No line offset can put both extremes closer than this half-width. A change of size δ in total variation changes the normal projection by at most 2δ. Since the half-width is at least min(r,1-r), the desired lower bound follows even for off-slice decoder laws.

## Replay and scope
The independent comparator evaluates the exact L1 distance of each four-cell target to a segment at endpoints and all coordinate crossing breakpoints, which suffice for a piecewise-linear objective. Across 36 fixed-marginal cases and 360,504 decoder segments on simplex lattices through denominator nine, none beat the bound. The explicit optimal constructions at denominator 2D also replayed exactly. There is no claim here for the three-symbol tolerance, error on a different family, runtime, or frozen V1 change.
