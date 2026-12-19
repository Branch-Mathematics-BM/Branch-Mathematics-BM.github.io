# Typed execution engine: sparse cutoff-network closure over score changes

Nominal run: 2026-12-19 12:00 UTC. Synthetic; frozen V1 unchanged.

## Why
The explicit rank-by-rank minimum-cut reduction can be unsuitable when a range spans millions of ranks but each window's objective changes only a few times. Test whether unchanged ranks can be removed without ignoring signed cutoff constraints.

## Exact reduction
Use edges u→v of cost c for x_v<=x_u+c. Let D(i,j) be the minimum path cost, infinity if no path; a negative cycle is infeasible. A seed threshold x_j>=t implies the lower cone x_i>=t−D(i,j) for reachable i. This is the minimal induced lower bound: each cone satisfies all edge inequalities where finite by the path triangle inequality, and coordinatewise maximum of cones preserves the inequalities. Starting with all band lower bounds as seeds gives a finite least feasible candidate b_i=max_j(L_j−D(i,j)). If it exceeds any upper bound there is no schedule.

Create one closure node for each nonzero unary score change at a rank above b_i. A node at (j,t) is forbidden if its cone exceeds any upper bound. It implies every retained node whose threshold its cone reaches. Use the signed score changes as weights of the usual maximum-weight-closure cut network; steps at or below the baseline vector are constants. A legal schedule always yields an allowed closed selection. Conversely take the maximum of the baseline and the cones of selected nodes. It satisfies all bounds and edges, realizes all selected thresholds, and does not cross an unselected retained threshold, because one of the cones would have implied that node. Therefore its score matches the cut objective, including with negative and nonmonotone unary increments. Negating the increments obtains the minimum.

The reference uses ordinary all-pairs shortest paths and pairwise node implication checks, then a residual-network cut. There are O(n^3) preprocessing operations for shortest paths and up to quadratic edges in the number of retained breakpoints, not in the numerical width of the rank intervals. This avoids a dense rank expansion in sparse cases; a dense objective is not necessarily faster. Endpoints only, not exact score-set membership in the gaps.

## Verification
Compared 5,400 signed bounded networks to 413,132 exhaustive schedules (40,696 legal), with 2,970 feasible networks. All infeasibility and extrema matched. Illustration: two ranks each spanning zero through one billion with a fixed difference of seven and four score steps produce a four-node closure before source/sink, with attained score extrema zero and eight. No measured timing, field data, or novelty claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
