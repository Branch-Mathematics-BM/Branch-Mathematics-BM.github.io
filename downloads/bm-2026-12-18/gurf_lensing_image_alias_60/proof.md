# A lens-image holdout can preserve an exact source-rescaling alias
Run 2026-12-18 15:30 UTC. Revision 60.1. Synthetic replay; not an empirical J2141 fit.

## Why
Before scoring held-out pixels, check whether a lens change can be absorbed exactly by nuisance source brightness. This is the classical mass-sheet degeneracy, not a Branch Mathematics discovery; see [Liesenborgs et al.](https://arxiv.org/abs/0801.4255).

## Pixel-identical control
For angular image-plane coordinate θ, reduced deflection α and a single source plane, the lens equation gives β=θ−α(θ). For λ>0, use α_λ=λα+(1−λ)θ. Then β_λ=λβ. If the source brightness is rescaled as S_λ(z)=S(z/λ), surface brightness evaluated in the image plane agrees pointwise: S_λ(β_λ)=S(β). Where the models share foreground, PSF, pixel integration, mask, and noise model, the predicted pixel means and likelihood agree, regardless of which pixels are held out. This needs both models to permit the transformed source. Artificially fixing one arbitrary source scale after changing the lens can spuriously make the models look distinguishable. This is an invariance of the imaging observation operator, not permission to ignore physical constraints on mass, source size, time delay, or external kinematics. A uniform mathematical sheet is a lens-plane idealization.

For the narrower question of one globally rescaled deflection plus one common physical sheet at two known different distance-efficiency factors w1 and w2, suppose w_i α is the original reduced deflection. Try physical α'=Aα+Cθ and allow separate source dilations λ_i. Pointwise equality of the resulting source maps requires λ_i=A and w_i C=1−A provided α and θ are linearly independent as vector fields on the modeled domain. With w1≠w2 this forces C=0 and A=1. This rules out only that common affine family, not more general lens degeneracies or incomplete coverage.

## Replay
An integer-arithmetic synthetic replay checks 1,734 map-plus-source identities, including 1,440 pixels whose prediction would differ if the old source were improperly held fixed under a nonidentity scale. A separate integer cross-multiplication check rejects 1,848 nontrivial shared sheets under unequal efficiency factors. The polynomial source is only an algebraic fixture, not fitted astronomy. Use the same justified source model and foreground treatment for any later data comparison, analyze equivalence before choosing scoring, and state which external information actually breaks it. No new-physics claim and no modification of frozen V1.

[Replay program](replay.js) · [Recorded output](result.json)
