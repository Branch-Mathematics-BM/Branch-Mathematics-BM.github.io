# Run 365: Sharp threshold crossings for a shared odds-scale interval-law receiver

Nominal time: 2026-12-25 00:30 UTC. Lane: unified stochastic/symbolic execution and adversarial verification. Scope: exact finite mathematics, synthetic input only; V1 unchanged.

## Why

Earlier interval-law count receivers (346, 353, 357–358) and fixed-count odds receivers (344–345, 347) distinguish an uncertain joint law from its marginals. Test whether a single shared odds multiplier makes common-law feasibility probability monotone, or at least limits its threshold reversals. This matters when a receiver must certify a decision over a range of calibration laws rather than just its two endpoints. Build an exact polynomial receipt rather than enumerate all survivor masks, then construct a worst-case family.

## Model and exact receiver

There are n labeled nonempty closed intervals [l_i,u_i], partitioned into groups A and B. Let w_i>0 be base odds. Conditional on exactly k survivors (1<=k<=n), a set S of size k has weight prod(w_i:i in S) x^{J(S)}, where x>0 is one shared odds multiplier on A and J=|S intersect A|. This is the conditional law of independent Bernoulli variables before conditioning, not an assumption of independence after conditioning. Success means all retained intervals have a common point. Define denominator coefficients B_j as all k-set base weights with J=j and numerator coefficients A_j as the successful weights. Then

P(x)=A(x)/B(x), A(x)=sum_j A_j x^j, B(x)=sum_j B_j x^j>0.

The denominator follows from elementary symmetric coefficients B_j=e_j(A)e_{k-j}(B). For the numerator, order right endpoints by (u_i,id_i) and assign each successful set to its unique first right endpoint r. All remaining selected intervals must occur later in that order and satisfy l_i<=u_r. This is necessary and sufficient because their upper endpoints are at least u_r; thus u_r is a common point. Let active group polynomials E_g(z)=prod_{eligible i in g}(1+w_i z), truncated at degree k. At r, remove r itself, then for every j add

w_r [z^{j-g(r)}] E_A(z) [z^{k-1-j+g(r)}] E_B(z)

to A_j, treating negative indices as zero. Here g(r)=1 on A, 0 on B. Sweep right endpoints in increasing order, inserting each left endpoint when l_i<=u_r and removing each right endpoint immediately before computing its contribution. Induction: active intervals after removal are exactly eligible later intervals. Tied endpoints are handled by IDs, and closed endpoints are inserted before removal. Multiplication by (1+wz) uses descending coefficient updates; exact division uses ascending updates c_i <- c_i-w c_{i-1}. The receipt requires O(nk) arithmetic operations after sorting and O(k) working coefficients beyond the sorted input. This is an arithmetic count, not a bit-complexity or timing claim. Denominator and numerator arrays give all x queries exactly (rational x and odds via exact arithmetic). Ordinary elementary symmetric polynomial sweep and brute masks are the baselines; no claim that BM uniquely enables the speedup.

## Monotonicity and threshold certificate

For P=A/B, numerator of P' is

D(x)=sum_{i<j} (j-i)(A_j B_i - A_i B_j) x^{i+j-1}.

Consequently, if A_j/B_j is nondecreasing over nonzero B_j, P is nondecreasing (strict if at least one ratio increases), and analogously for nonincreasing. This is sufficient, not necessary. It is a condition on the count-conditioned success profile, not on individual odds.

Given a threshold h=p/q in [0,1], q>0, define C(x)=qA(x)-pB(x). At every positive x its sign is precisely the decision sign. If C is identically zero the decision is equality everywhere. Otherwise there are at most V(C) distinct positive threshold roots, where V is the number of sign variations after removing zero coefficients, by Descartes' rule (which additionally counts multiplicities); this is at most j_max-j_min with j_min=max(0,k-|B|), j_max=min(k,|A|), hence at most k. A single nonzero coefficient sign certifies the decision over the entire positive axis; two endpoint evaluations do not certify it without a monotonicity or equivalent sign certificate. For an arbitrary finite rational scale interval a full exact polynomial root-isolation procedure can certify the sign cells including tangencies; this replay implements coefficient construction, exact evaluations and sign-variation bound, not root isolation. Standard mathematical comparison: G. J. O. Jameson, "Counting zeros of generalised polynomials: Descartes' rule of signs and Laguerre's extensions", Mathematical Gazette 90(518), 2006, DOI https://doi.org/10.1017/S0025557200179628. Classical result, not a BM novelty claim.

## Sharp adversarial construction

For every k>=2, take k intervals in each group, indexed i=1,...,k, with identical within-group base odds w_i=Q^{k-i}, Q=binomial(2k,k)+1. At x_j=Q^{2j-k} for j=0,...,k, the unique maximum-weight k-set is the first j A items and first k-j B items. Indeed its least included scaled odds are Q^j, and the largest excluded odds are Q^{j-1} (at the extreme counts these bounds still hold). Exchanging any included item for an excluded item reduces weight by at least Q. If W is the top set weight and N=binomial(2k,k), all other sets combined have weight <=(N-1)W/Q<W, so this exact set has conditional probability greater than 1/2.

Choose A_i=[4i,4k+8] and B_i=[-12,4(k-i)+(-1)^{k-i}]. For odd k only, replace A_k by [-8,-4]. The top set at j=0 always succeeds; for 0<j<k its largest lower endpoint is 4j, and its smallest upper endpoint is 4j+(-1)^j, so it succeeds precisely for even j. At j=k all A intervals succeed for even k and fail for odd k (the modified last interval). All individual intervals are nonempty. Hence the sign of P(x_j)-1/2 is +,-,+,-,..., exactly k alternations at strictly increasing positive scales. Continuity gives at least one distinct root between every adjacent scale. The nonzero threshold polynomial has degree at most k, so it has exactly k positive roots, all simple, one in each bracket and no others. This attains the universal bound. It is a genuine interval compatibility event and one shared scalar, not an unconstrained constructed polynomial. The extreme odds are deliberately adversarial, not calibrated field values.

## Verification

Exact BigInt replay (Node.js replay.js; optional node replay.js --full emits every generated family's intervals, odds, count coefficients, derivative coefficients and exact grid probability ratios). A deterministic seed generates 1,000 synthetic families, checks all 46,184 eligible k-subsets by independent recursion against the sweep, 10,310 individual coefficients, 11,000 exact rational evaluations and derivative identities, and 9,000 threshold contracts (99,000 grid signs). The monotone-profile certificate holds in 812 families; 101 threshold contracts have matching nonzero signs at the outer tested scales yet reverse in between. Example n=10,k=2: A=(492,601,480), B=(908,2499,901), threshold 0.4; both x=1/32 and x=32 exceed the threshold, x=1 is below. The exact sharp construction is checked for every k=2..20 (228 top-set mass/sign certificates) and coefficient variation k in each. No claim that grid sampling alone establishes root counts: the alternating rational brackets and degree bound do that for the explicit constructed family. The proof applies to all k>=2; no empirical or physical claim. Inputs, seed, computed coefficients and optional detailed output retained for reproducibility.
