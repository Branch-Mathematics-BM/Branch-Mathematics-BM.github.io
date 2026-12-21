# Robustness of the delivered-marginal restriction
2026-12-21 16:00 UTC.

## Why
Run 203 fixed the delivered X marginal exactly. This run bounds how much three-symbol joint accuracy can improve if the delivered, not decoder, marginal may deviate by a small amount. It keeps the constraints distinct from the per-decoder allowances of run 202.

## Bound
Let the four target joint laws have conditional-square corners and common marginal r, with 0<r<1, and use at most three decoder symbols. Allow each delivered law Q to satisfy |P_Q(X=1)-r|≤eta. Let gamma=min(r,1-r)/2 denote the exact-output limit. Then worst-target joint TV error is at least max(0,gamma-h), where h=(eta+sqrt(eta²+4eta))/2. This is a conservative continuity bound, not the optimal tradeoff.

### Proof
Let s be the largest decoder marginal minus the smallest. All decoder marginals lie within distance s+eta of r, since at least one allowed mixture exists within eta and belongs to that interval. Normalize each decoder to exactly r by retaining its two conditional laws and rescaling group masses (use any conditional in an absent group). The TV adjustment equals that decoder's marginal error, including absent-group cases, so every mixed vector changes by at most s+eta. The corrected three-symbol design obeys run 203, yielding loss at least gamma-(s+eta).

Alternatively, if s>0, take the signed difference v of extreme decoder laws, whose X-marginal difference is s and whose half L1 norm is at most one. Project each Q to Q+(r-P_Q(X=1))v/s. The displacement in half L1 is at most eta/s. Projection collapses the decoder triangle to an affine line or point because its direction space contains v, annihilated by projection. The projected points need not be probability laws, but the run 200 rectangle contrast still lower-bounds their approximation error by gamma: it uses only a normal to the image line and the half L1 norm. Therefore the original loss is at least gamma-eta/s as well. Combining gives gamma-min(s+eta,eta/s), or the normalization bound when s=0. Over all s≥0 the minimum-of-penalties term is at most h, by balancing s+eta=eta/s. Clipping at zero completes the claim; eta=0 directly agrees with run 203.

## Replay and scope
The independent integer replay checked projection/mixture commutation, the collapsed rank and the displacement inequality on 23,785 nonzero-span triples, including 9,883 signed projections. Another 343,497 exact split checks tested rational eta values with h=1/n and eta=1/[n(n+1)]. For balanced targets and eta=1/110 the theorem certifies TV at least 3/20; it does not say that error is attainable. No timing, security, or frozen V1 change.
