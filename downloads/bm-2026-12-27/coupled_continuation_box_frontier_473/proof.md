# Sharp coupled quadratic continuation certificates (run 473)

## Why

The conditional Steadman vacuum-response bootstrap uses a scalar quadratic inequality plus a continuous path from an uncoupled state. Test whether retaining individual response entries, rather than just a weighted maximum row norm, can certify cases where the scalar route fails. Also test whether loss of strict branch separation genuinely allows escape, independent of any assumed physical vacuum. This is a mathematical extension of the existing continuation gate, not a replacement for the hypotheses of the original conditional theorem.

## General strict-box theorem

Let F:R_+^d→R_+^d be a finite vector of polynomials with nonnegative coefficients, including constants (degree two suffices here). Let a continuous nonnegative trajectory x(t) begin at zero and satisfy x(t)≤F(x(t)) componentwise throughout; a time-dependent envelope bounded above by F also qualifies. If a positive vector U satisfies F(U)<U in every component, the path never touches the boundary of [0,U]: at a first hitting component i, monotonicity implies U_i=x_i≤F_i(x)≤F_i(U)<U_i, contradiction.

Iteration of F from 0 increases and is bounded by U. Its limit p is a fixed point by continuity and is the least nonnegative fixed point by induction against any fixed point. Moreover p≤F(U)<U. Every subsolution x in [0,U] satisfies x≤p. Otherwise set theta=max_i (x_i-p_i)/(U_i-p_i)>0, at most 1. Then x≤p+theta(U-p), and each F_i is convex along that ordered segment (every monomial has nonnegative coefficients when expanded in theta). At an attaining coordinate i,
x_i≤F_i(x)≤F_i(p+theta(U-p))≤(1-theta)p_i+theta F_i(U)<p_i+theta(U_i-p_i)=x_i,
a contradiction. Thus p, not the larger certificate U, is the sharp componentwise upper bound. It is attainable over the envelope class: join each successive monotone iterate p_k to p_(k+1) by a straight segment, which consists of subsolutions since F(x)≥F(p_k)=p_(k+1)≥x. Parameterize the infinitely many segments in shrinking time intervals and take their limit p. Iteration downwards from U also converges to p, giving certified upper and lower approximations. The ordinary monotone polynomial fixed-point comparator is Esparza, Kiefer and Luttenberger, https://arxiv.org/abs/1001.0340; the result here concerns continuous inequality paths and their componentwise certificate, not a new fixed-point algorithm.

In dimension one F(r)=j+alpha*r² with alpha>0 and j<1/(4alpha), choosing a strict supersolution between the two roots recovers the established lower-root continuation result. Equality at the discriminant does not suffice: F(r)-r=alpha*(r-1/(2alpha))² is nonnegative everywhere. A continuous path of subsolutions starting at zero can go arbitrarily far. Pointwise inequality alone cannot choose a small branch.

## Exact three-block symmetric conditional bootstrap

Take three symmetric off-diagonal entries x=K12/gamma, y=K13/gamma, z=K23/gamma, for a common positive conditional curvature floor gamma. For the standard stipulated mixed-Hessian bootstrap K_BC≤(2 J_BC/c+sum over D different from B,C K_BD K_DC)/(2 gamma), divide by gamma and use fixed nonnegative upper normalized sources a for pair 12, b for pairs 13 and 23. Then the envelope is
F(x,y,z)=(a+yz/2, b+xz/2, b+xy/2).
Assume the continuous path starts at all-zero response. This uses the original mixed-Hessian envelope only under its actual curvature and source hypotheses; the derivation does not establish that they hold.

A strict supersolution U=(u,v,w) requires u<2 (add the second and third strict inequalities; b>=0). At u<2, the inequalities require v,w>b/(1-u/2): substitute one into the other. Thus strict box exists iff some u in (a,2) satisfies
h(u)=(u-a)(1-u/2)^2-b²/2>0.
Sufficiency follows by taking v=w just above b/(1-u/2). The cubic has its unique interior maximum at u*=(2+2a)/3 when a<2; its maximum before subtracting b²/2 is 8(1-a/2)^3/27. Hence the exact strict-box criterion is a<2 and
27 b² < 16(1-a/2)^3.
For b=0 this reduces to a<2. When it holds, the least fixed point is symmetric, (p,q,q), with p the first root h(p)=0 in [a,u*) (p=a for b=0), and q=b/(1-p/2). To see it is the least, iterate from zero; the least fixed point is in the strict box chosen at u*, is symmetric, and necessarily solves the cubic's first root there.

The condition is also necessary for a finite bound on all continuous subsolution paths. If it fails, first follow (ta,0,0), 0≤t≤1, and then the path (a+v²/2,v,v), v≥0. The first-coordinate inequality is equality on the second path; the other two reduce to v(1-a/2-v²/4)≤b. If a>=2 this is immediate. Otherwise the maximum of that cubic on v≥0 is attained at v²=(4/3)(1-a/2), and its squared maximum is 16(1-a/2)^3/27. Failure of the strict-box condition is precisely enough for the inequality at every v. This gives an unbounded continuous subsolution path, including at equality. It does not produce a physical response path or disprove an actual vacuum gap.

## A sharper positive weighted block-margin gate

Still assume all conditions of the ordinary block comparison hold, with common gamma. The corresponding normalized comparison matrix at the least fixed point is
R = [[0,p,q],[p,0,q],[q,q,0]].
Its largest eigenvalue is (p+sqrt(p²+8q²))/2, obtained by splitting the antisymmetric first-pair mode and the symmetric two-dimensional sector. A positive weighted margin requires rho(R)<1 iff p+2q²<1. Equivalently select first-pair weights 1,1 and a positive third weight t satisfying 2q<t<(1-p)/q when q>0; q=0 uses the obvious decoupled weights. A strict certificate matrix built from U bounds every actual normalized K entry on the small path. The ordinary conditional physical lower bound c*gamma*(1-max weighted row sum) remains conditional on the external block-gap hypotheses.

Since p=a+q²/2, p+2q²=5p-4a. Therefore a positive margin requires a<1 and p<(1+4a)/5. For a<1 the latter cutoff lies on the strictly increasing part of h before u*. The exact strict positive-margin gate is
a<1 and 250 b² < (1-a)(9-4a)^2.
Indeed at U_x=(1+4a)/5, the strict cubic condition permits U_y=U_z slightly above b/(1-U_x/2), and U_x+2 U_y²<1. Conversely reachable p violates the required positive margin when the condition fails (or paths can be unbounded); the branch bound alone then cannot certify a gap. Equality is not a positive margin. For instance a=b=3/8 gives p=q=1/2, exactly rho(R)=1 although the strict continuation box exists. This is a certificate limitation, not a physical zero-gap theorem.

Compare the scalar weighted source-row test eta<1/2 under the common-floor normalization. For source matrix with edges a,b,b, the best positive weighted maximum-row infimum is its Perron eigenvalue (a+sqrt(a²+8b²))/2, so the scalar criterion is a<1/2 and 2b²<(1/2)(1/2-a). It is sufficient but can lose an entire region even with optimally selected weights. At a=0.7,b=0.05 it fails for every weight (source eigenvalue≥0.7), yet the new strict box and positive-margin gate hold. The lower root is p≈0.702972154659 and q≈0.0770993; the exact cubic bound and rational strict box prove the conditional improvement without numerical root trust. At a=b=1/2 the continuation criterion is exactly critical, and the explicit unbounded path passes through (1,1,1). No global physical gap or continuum proof is being inferred.

## Reproduction and limits

Use exact rational arithmetic for both inequalities, independently evaluate the cubic at its stationary point, construct strict boxes by rational halving above the admissible lower boundary, bracket the first root, and use a separate floating-point monotone fixed-point iteration only as a comparator. Exhaust rational grid subsolutions inside sampled boxes and verify upper bounds. For the unbounded side, evaluate an explicit rational path with v=0,1/8,...,10, with the proof covering all v≥0. Additional asymmetric positive quadratic maps use arbitrary rational component coefficients, including diagonal, mixed and linear terms, and constructed boxes, exact upper/lower iterates, grid checks and subsolution polylines. The algorithm hands off a typed vector certificate, not a scalar guarantee divorced from its response domain. GURF feasible response bound, BM composable state/branch receipt, and PM authority/lawfulness can carry the stated domain; none proves the assumed physical inequality.

3,731 three-block contracts; 1,045 strict boxes and lower-root brackets (separate numerical iteration all matched); 2,686 unbounded-path cases with 217,566 exact sampled points. One exact branch-critical grid case; 535 positive-margin certificates, of which 330 fail even optimal scalar source norm; 205 scalar passes. One exact positive-margin equality. 37,908 sampled box-grid checks (1,666 subsolutions). 60 asymmetric maps, 45,360 grid checks (273 subsolutions), 2,400 polyline checks. Two full replays exactly equal (6,021,274 ASCII bytes), compact projection matches separate replay. Negative/no-certificate cases preserved. The general physical curvature/response hypotheses, true regulated vacuum, and regulator-uniform estimates remain open.

## Replay

node replay.js or node replay.js --full.
