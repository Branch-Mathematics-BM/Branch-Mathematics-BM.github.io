# Exact two-symbol tolerance for a thin Passport target set
2026-12-21 13:00 UTC.

## Why
Run 197 showed that an exact answer law can require four encoder symbols even when the set of target probabilities has arbitrarily small area. This run asks exactly how much per-query error lets the same family use just two symbols.

## Contract and result
The four target probability vectors are (0,e), (e,0), (1,1-e), and (1-e,1), with 0<e<1/2. One of two alternative binary queries is asked after encoding. A rectangle of allowed error means maximum absolute coordinate error, uniform over all four source contexts; for a binary answer law this is also total variation. The exact minimum error with two decoder symbols is e/2. With one symbol it is 1/2, because both coordinates individually span zero to one and the square center attains the lower bound. No minimum-tolerance claim is made for three symbols in this run.

For the two-symbol upper bound, decoder vectors (0,0) and (1,1) span the diagonal. Encode each target (x,y) so that the second decoder symbol occurs with probability (x+y)/2. This attains the diagonal projection and changes each coordinate by e/2.

For the lower bound, any segment of decoder outcomes lies on a line whose normal (a,b) can be normalized by |a|+|b|=1. A uniform coordinate error δ changes each normal projection by at most δ. Center the target set at (1/2,1/2). It is symmetric under negation, so any line offset still requires δ at least the maximum absolute centered projection H. Evaluating the two antipodal pairs gives
H = ((1-e)|a+b| + e|a-b|)/2.
Since max(|a+b|,|a-b|)=|a|+|b|=1 and 1-e≥e, this is at least e/2. The argument also applies if the two decoder points coincide, by using any line through that point. Therefore the construction is optimal for real decoder points, not merely lattice choices.

## Exact replay and scope
On 49 choices of e=m/D with D through 15, direct rational segment-versus-error-box intersections checked 692,853 lattice decoder segments. None could achieve the next lower tested tolerance (m-1)/(2D); the diagonal always achieved m/(2D). Independently verified the projection identity and inequality for 30,576 integer normal/family combinations. This is an arithmetic probe plus continuous proof, not a claim about joint-query correlations, runtime, or changes to frozen V1.
