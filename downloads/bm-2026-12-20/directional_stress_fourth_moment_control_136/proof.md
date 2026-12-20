# Directional constituents can share an averaged stress but differ at fourth order

Run 136 | 2026-12-20 05:30 UTC | SHGD/GURF hypothesis control | exact toy-model check | V1 unchanged

**Why.** A hypothesis about line-like microscopic structure needs an observable consequence not already reproduced by another arrangement. Before attempting dense matter or gravity, check whether the idea by itself changes even the averaged spatial stress. This is an algebraic identifiability control, not a model of actual quarks under extreme compression.

**Declared toy model.** Take a unit axis \(\mathbf n\) in three spatial dimensions. Attach a local spatial stress \(S(\mathbf n)=p_\perp I+(p_\parallel-p_\perp)\mathbf n\mathbf n^T\), in the ordinary pressure convention (positive pressure, negative tension). All constituents are assigned the same energy density and the same axial and transverse stress, and their axes are averaged with normalized nonnegative weights. Assume no averaged energy current. Neither a change in the dimension of spacetime nor an identification of quarks with literally one-dimensional objects is made. For physical context only, [Yanagihara et al.](https://arxiv.org/abs/1803.05656) computed a stress profile around a static quark–antiquark pair in lattice SU(3) Yang–Mills theory. That is not a high-density many-body calculation or a black-hole interior measurement.

**Result.** The average is determined by \(Q=\mathbb E[\mathbf n\mathbf n^T]\). If \(Q=I/3\), the mean stress is isotropic with pressure \((p_\parallel+2p_\perp)/3\). When the two constituent pressures differ, equal \(Q\) is also necessary for two such ensembles to have equal averaged spatial stress. The trace, and therefore the isotropic part of the stress, is unchanged by reorientation; the trace alone does not determine directional stress.

Two exact controls match \(Q\) but have different fourth moments. One ensemble weights the six signed Cartesian axes uniformly; the other weights the eight signed body diagonals of a cube uniformly. Both have \(Q=I/3\), but \(\mathbb E[n_z^4]\) is \(1/3\) for the axes and \(1/9\) for the diagonals. For a uniform spherical ensemble it is \(\frac12\int_{-1}^{1}u^4\,du=1/5\). These are the sharp bounds over all ensembles with isotropic second moment: for any unit probe direction \(\mathbf v\), the variable \(X=(\mathbf n\cdot\mathbf v)^2\) is in \([0,1]\) with mean \(1/3\). Then \((\mathbb E X)^2\le\mathbb E X^2\le\mathbb E X\). Rotate the two controls to attain the endpoints for any probe, and mix them to attain the entire interval. Thus a receiver depending only on the averaged rank-two stress cannot distinguish these ensembles. A proposed response that genuinely couples to fourth order could distinguish them, but neither its physical existence nor its coefficient follows from this construction.

**Verification and next gate.** Exact integer cross-products checked 595 second/fourth moment comparisons and 2,380 directional stress contractions across 119 signed-permutation orientation families. No real QCD records were fit. Before any astrophysical interpretation, specify a microscopic or effective dynamical model that predicts the stress parameters and their density dependence, checks energy–momentum conservation and stability, and gives a measurable response beyond a matched rank-two baseline. This does not establish a new gravity law, an interior configuration, quark overlap physics, a halo, or any empirical SHGD score.

Replay: save as `replay.js` and run `node replay.js`. No downloads.

## Standalone replay

Standalone replay reproduced the stored output byte-for-byte. See [program](replay.js) and [raw result](result.json).
