# Run 480: Compact-product Hessian and centered-score identity audit
Nominal 2026-12-27 09:30 UTC (04:30 ET). Priorities 01, 04, 05, 06, 08. Independent mathematical audit of conditional Steadman vacuum identities; manufactured test potentials only.

## Why

The conditional block response argument uses a ground-state transform, a covariant mixed Hessian equation, an integrated lower bound relying on conditional (not global) gaps, and a centered score equation. Check their actual signs, curvature terms and source couplings independently. In particular test whether dropping curvature or the exterior source changes the answer, and distinguish deriving an exact identity from solving the unknown physical vacuum. A known positive constructed ground state is a valid control, not validation of a real Yang–Mills system.

## Definitions and exact transform

Let X be a finite product of compact connected Riemannian manifolds without boundary, with product metric. Let W be a smooth real scalar, Omega=exp(-W/2)>0, c>0, H=-c Delta+V, using Delta=div grad (nonpositive spectrum). Write u_B=grad_B W, F_BC=grad_B grad_C W as a mixed tensor from C tangent space to B, and L_W=Delta-grad W dot grad on scalars with rough covariant version on tensors. Assume sufficient smoothness for the derivatives and integrations below. If H Omega=E0 Omega, differentiation gives

c Delta W/2-c |grad W|²/4+V=E0,

and multiplication of a smooth f by Omega yields Omega^-1(H-E0)(Omega f)=-c L_W f. Conversely if defining V=E0-c Delta W/2+c |grad W|²/4, then Omega satisfies the equation by construction. Weighted integration gives <Omega f,(H-E0)Omega f>=c integral |grad f|² Omega², so on the compact smooth product the manufactured Omega is a ground state, not just an arbitrary eigenfunction. This is not a procedure for independently finding W for a specified Wilson potential; the direction of construction matters.

## Mixed Hessian and integrated certificate

Differentiate the scalar identity in C. The standard commutation Delta^nabla grad_C W=grad_C Delta W+Ric_C grad_C W gives L_W^nabla u_C=Ric_C u_C-(2/c)grad_C V. Taking a derivative in a distinct B block commutes with C-factor curvature itself (product geometry). The derivative of rough Laplacian contributes Ric_B acting on the B slot, while differentiating drift contributes the mixed Hessian products. Thus

L_W^nabla F_BC=Ric_B F_BC+F_BC Ric_C+sum_D F_BD F_DC-(2/c)V_BC.

Both Ricci terms and rough connection are required with this convention. Define S_B=Ric_B+F_BB. Rearrangement gives T_BC F_BC=(2/c)V_BC-sum_(D != B,C) F_BD F_DC, T_BC F=-L_W^nabla F+S_B F+F S_C.

Let nu proportional to exp(-W) volume, and let each conditional measure on B for fixed exterior have a uniform Poincaré lower gap lambda_B>0 (gradient Dirichlet form). For fixed exterior and fixed C component in an orthonormal C frame, F_BC is the gradient_B of that component of u_C. The weighted integrated Bochner identity for a scalar f on B is

integral (L_B f)^2 dnu_B =
integral (||Hess_B f||²+ <grad_B f,(Ric_B+Hess_B W)grad_B f>) dnu_B.

Reference for the classical weighted Bochner relation: https://pmc.ncbi.nlm.nih.gov/articles/PMC11180641/ (weighted Hodge/Bochner formulation); the scalar identity also follows by integrating 1/2 L_B |grad f|² over the conditional measure and integrating the gradient L_B f term by parts. The bound on its left follows from Cauchy-Schwarz on integral grad f²=-<f-Ef,L_B f> with Poincaré: if the gradient energy is positive then (integral (L_B f)²)>=lambda_B integral |grad f|², otherwise trivial. Sum over C components and integrate exteriors. Similarly exchange B,C; derivatives in other blocks contribute nonnegative gradient energy. Therefore

< F_BC,T_BC F_BC >_nu >= (lambda_B+lambda_C)||F_BC||²_(nu,HS).

No assumption of global gap was used. By Cauchy-Schwarz on the right and dividing only for nonzero F,

(lambda_B+lambda_C)||F_BC||_2 <= (2/c)||V_BC||_2+sum_(D != B,C)||F_BD F_DC||_2.

This proof uses that F is an actual mixed derivative on a product, not an arbitrary block tensor. A uniform lower gap at each regulator still needs proof; the identity alone cannot establish it. On a flat compact torus a strictly positive pointwise Hessian W_BB>=gamma I for every point and gamma>0 is impossible, since integral Delta_B W=0 on that block. The integrated proof does not require such a pointwise condition. On other manifolds Ricci can help, but this does not establish uniform pointwise curvature for a specific physical family.

## Centered score and source term

Let E_B be conditional expectation in B. With exterior fixed, u_C is valued in a fixed C tangent space; Ric_C independent of B. Define s=(I-E_B)u_C. Since E_B L_B u_C=0 by weighted integration and L_B E_B u_C=0, splitting L_W^nabla=L_B+L_(B^c)^nabla and centering the differentiated relation gives

(-L_B+Ric_C)s=(I-E_B)[(2/c)grad_C V+L_(B^c)^nabla u_C].

Call right side G. On mean-zero B functions with those tensor values, -L_B>=lambda_B I and Ric_C>=r_C I imply the inverse norm bound 1/(lambda_B+r_C) only provided lambda_B+r_C>0. Equivalently take inner product with s and Cauchy-Schwarz; if s=0 the estimate is trivial. With the conditional Lipschitz score bound from run479, get C_BC<=||G||_2/(sqrt(lambda_B)(lambda_B+r_C)) under that same positivity premise, then take the required exterior/direction supremum. If the sum is zero or negative one cannot infer a positive lower operator bound from these assumptions. E.g. abstract B circle has mean-zero mode cos(x) at eigenvalue1, and shift r_C=-1 (as on unit negative curvature two-dimensional C) can cancel it. This is an operator-bound counterexample, not a claim that the actual vacuum score must be a kernel mode. The Ricci factor lives in the exterior; no claim of such a mode for a particular W. Keeping the positivity proviso repairs any reading that would divide by a nonpositive denominator. Exterior source is required by the equation, not optional.

## Independent flat-torus and nonflat controls

Flat product torus with one circle per coordinate (dimension 2 or 3), W=P/32 where P is finite real trigonometric Fourier polynomial represented by pairs of conjugate integer complex Laurent coefficients. Define scaled potential U=4*32²*(V-E0)/c=-2*32 Delta P+sum_j (partial_j P)^2. Exact BigInt complex polynomial addition, multiplication and differentiation (multiply coefficient by i k_j) verify transform, mixed Hessian, rearranged bootstrap and uncentered score relation for each distinct ordered coordinate pair, coefficient by coefficient. No numerical cancellation is treated as exact proof. Independent real-mode derivatives and periodic midpoint grid on a subset compare integrated energies and conditional score identities. Density proportional to exp(-W); valid conditional comparison gap lambda=exp(-4 sum hypot(real,imag)/32), from range bound on W plus uniform circle gap1 (as in run479). Pointwise and conditional tests check centered G, conditional means and inverse bound. Also test the wrong omission of exterior source: all 66 numerical grid executions (64 models, two refinements) have a nonzero resulting centered residual. First 3D case omission max conditional RMS 0.64705 while full equation residual below 4e-16. This is synthetic counterevidence to dropping a term, not evidence of an actual gravity model.

Curved control: X=S^d x S^d with unit spheres, d>=2, x,y unit ambient vectors, t=x dot y; W=a t, a real scalar. Sphere identities Hess x_j=-x_j g, Delta x_j=-d x_j and rough Delta^nabla grad x_j=-grad x_j. Let P_x=I-xx^T, P_y=I-yy^T. The mixed tensor F=a P_x P_y (restricted to C tangent vectors). For tangent test u at x and v at y, F(u,v)=a u dot v. Rough laplacian on the product equals -2F; differentiation along grad W contributes -2a²(u dot y)(v dot x) to drift, so L_W^nabla F=-2F+2a²(u dot y)(v dot x). Ricci terms contribute 2(d-1)F; Hessian-product terms -2at F. Constructed V/c=(E0/c)+d a t+(a²/2)(1-t²). Its mixed derivative divided by c is (d a-a²t)(u dot v)-a²(u dot y)(v dot x). Substitute into right side of mixed identity and recover left exactly. Dropping Ricci gives a residual of 2(d-1)F, generically nonzero. Numeric check uses independent embedded tangent projections from stereographic unit samples, avoiding chart singularity. 519/520 samples give nonzero Ricci term; the remaining tangent test is effectively zero. This directly verifies a non-flat control, though arbitrary geometry still relies on the product hypotheses and covariant proof above.

## Verification and implementation

160 symbolic torus models; 160 ground-state polynomial cancellations and 480 each mixed/center source/bootstrap coefficient identities exact. 66 numerical quadrature executions (64 separate models plus 2 refined grids), 319,296 product samples, 12,096 conditional slices verifying conditional coercivity/centered score and inverse bound; 66 integrated Bochner/source norm checks all pass. 520 curved sphere-product directional contractions checked, 519 show nonzero omitted Ricci. Max absolute discrepancy across compared floating integrations/contractions 1.24e-13; tolerances in replay and separate pointwise centered residual check are explicit. Exact symbolic tests independent of quadrature. Compact and full each repeated identically, 680 full model/control records, 312270 bytes including newline. Public-safe, synthetic mathematical controls only. This validates conditional identities and their assumptions; does not recover the physical vacuum, a universal conservation law, temporal drag, or a continuum mass gap.

## Replay

Node.js; node replay.js or node replay.js --full. No external inputs.
