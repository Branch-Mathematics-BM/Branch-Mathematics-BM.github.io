# Run 742 — Unified typed finite execution engine v0.1

January 1, 2027 UTC. Why: the significance gate is an actual usable engine that combines deterministic, symbolic, stochastic and statistical mechanisms without losing their meaning, rather than accumulating unrelated equations. This is a first scoped executable for finite carriers and one persistent real parameter. It uses ordinary weighted automata, polynomial algebra, exact rational arithmetic and labelled transition kernels. Classical mathematical comparison: [Droste and Kuske, Weighted automata](https://www.informatik.uni-leipzig.de/theo/pers/droste/papers/Droste-Kuske-AutoMathA-neu.pdf), linear representations and weighted path products. BM's contribution here is the explicit typed execution/receipt contract and executable composition discipline, not exclusive expressive power or new algebra. Source cards from Runs 520–524, 637, 639, 739 and 741 are embedded in the program. Frozen V1 unchanged. Not a physical law, observed prediction or completed general-purpose unified engine.

## 1. Declared types and native Branches

A carrier consists of a schema id, carrier id, ordered ordinary states, policy name, law version, parameter identity and appended absorbing reject state !reject. Full carrier descriptors must match at a graft; policy/version/parameter must also match across each permitted rectangular route. Distinct state dimensions and identities are allowed when a route explicitly declares them. These are in-process consistency checks, not cryptographic authorization, persistent identity or a proof the named policy is honest.

Use a row-vector distribution x over a carrier. Each Branch a (input I, output J) has outcome-labelled matrices K_a^o(p) with entries in Q[p], the polynomial ring over rationals. Primitive weights in this implementation are q, qp, q(1−p) with rational q≥0, 0≤p≤1. A row can contain multiple entries to the same state and label; they add. Require symbolic equality Σ_{o,j}K_a^o(p)_{ij}=1 for every i. Positivity is guaranteed pointwise by the allowed primitive construction, not by checking polynomial coefficients are nonnegative (1−p contains a negative coefficient). Thus each complete matrix is row stochastic after any permitted specialization, and each selected outcome matrix is substochastic. Invalid weights, row sums, indices, types and reject labels fail admission. Deterministic partial maps are the special case with exactly one weight-one edge per ordinary input; undefined images map to the reject state. All Branches carry the reject state into the next reject state with unit weight and label @reject; no silent resurrection. An actual reject transition is different from an observation whose probability is zero.

An observation is a specific label or null meaning all outcomes. Define K_a^null=Σ_o K_a^o; label selection retains the event's joint mass, not an independently normalized row. Unknown labels give the zero matrix (an impossible observation under the declared model), not a fabricated state. Reject has an explicit receiver value, or the receiver can declare conditioning on nonreject; the condition is part of evidence. No outcomes or reject mass are silently discarded.

## 2. Compiled late-bound Root and running Seed

For a typed word w=((a_1,o_1),…,(a_L,o_L)), its compiled Root is the rectangular matrix

R_w(p)=K_{a_1}^{o_1}(p)⋯K_{a_L}^{o_L}(p).

The compiler does not need the initial distribution. Basis one-hot Seeds recover each row, so the matrix is a sufficient late-bound representation for all initial Seeds and all state receivers; equality of two such matrix functions is necessary for universal output equality because a differing entry is detected by a basis Seed and coordinate receiver. If receiver or future continuation is narrower, quotient or approximate representations may suffice; Run 739 gives a stronger finite map/code requirement, not a general minimality theorem for this polynomial representation.

The running Seed x_w(p)=x_0 R_w(p) is the unnormalized joint state distribution after the observed word. Roots compose by ordinary matrix multiplication, Seeds graft by row-vector multiplication; allowed rectangular types must match. Proof: for two stages, summing over each intermediate state gives (K_1 K_2)_{ij}=Σ_h K_1,ih K_2,hj, exactly the probability weight of all paths through h for the specified outcomes. Induct over word length. Associativity follows by finite sums and distributivity; an identity matrix is a zero-stage Root. For each allowed p, nonnegative substochastic matrices preserve nonnegative mass and cannot increase total mass. Wildcard stages conserve mass; selected outcomes reduce it according to their joint likelihood. Absorbing reject is one ordinary coordinate in the multiplication, but its distinct semantic tag persists. No row renormalization or hidden reset.

Evaluation at p=r in [0,1] is a ring homomorphism: evaluation of sums/products equals sums/products of evaluations, so specialization commutes exactly with composition and raw receiver moments. It does not commute with a replacement of a persistent parameter by redraws, or with nonlinear normalization under mixing. Root and Seed retain the ordered trace of canonical Branch declarations and selected outcomes as well as their typed descriptors. Repeating the same Branch declaration is allowed; conflicting definitions under one Branch id in a word are rejected. The identities are scoped to one declared typed law, not a trust or signing system. The compiled kernel can be reused at a later binding because the same parameter identity is retained. No arbitrary parameter changes are allowed in this engine; use a new declared model or introduce the mode into the carrier.

An in-memory sparse row stores pairs (target index, exact rational coefficient polynomial), dropping identically zero polynomials. Composition enumerates only stored intermediate products then adds canonical polynomial coefficients. This is a conventional sparse kernel implementation. BigInt rational arithmetic prevents integer overflow; numerator/denominator growth and polynomial degree growth remain real resource costs. No optimality claim for sparse format or representation of all dynamic systems.

## 3. A single statistical receiver for symbolic and numeric execution

For polynomial-valued readout h_i(p) and explicit admitted-state mask I (all states by default), define

Z=Σ_{i∈I}x_w,i,
M1=Σ_{i∈I}x_w,i h_i,
M2=Σ_{i∈I}x_w,i h_i².

Z is event mass, M1 and M2 are unnormalized moments; all are polynomials. At a permitted binding with Z>0, the exact conditional mean and variance are

μ=M1/Z, Var=(Z M2−M1²)/Z².

This follows by linearity and expanding E[(h−μ)²]. If Z=0, there is no posterior for that event; report zero-evidence rather than divide by zero or return a made-up distribution. Exact statistics for a finite *declared* distribution are not confidence about the real world. For empirical data, explicit nonnegative integer counts n_i with Σn_i>0 form the Seed x_i=n_i/Σn_i, and the same receiver produces empirical frequencies and population moments. The empirical Seed trace retains counts; it makes no assumption about IID samples or inference to unobserved populations. Sample variance with a degrees-of-freedom correction is not implemented. Arbitrary valid polynomial readouts are supported; test readouts have degree ≤1. The full path oracle independently computes the same finite moments by summing weights over actual native paths.

One parameter, identical across all Branches, is essential. Two observed yes outcomes of Bernoulli(p) have symbolic evidence p². For a persistent uniform p, the integrated evidence is ∫₀¹p² dp=1/3. If p is independently redrawn at each stage, evidence is (∫₀¹p dp)²=1/4. Either native model is mathematically valid; they are not interchangeable. A separate control has two equal-prior states, first producing yes with chance p, other with chance 1, indicator of first state as target. For a prior assigning probability 1/2 each to p=0 and p=1, separate conditional means are 0 and 1/2. Their simple average is 1/4 but the posterior of the mixture is 1/3: weighting by evidence gives (1/2·0+1·1/2)/(1/2+1). Correct mixture uses integrated unnormalized joint mass first. No continuous Bayesian solver is claimed; these exact controls prove noncommutation.

Order example: swap two states then observe gate yes only at first state. Starting first state, evidence zero. Gate then swap yields evidence one. A native partial map between carriers can give half ordinary and half reject mass; conditioning on acceptance explicitly gives evidence 1/2. Empirical counts (1,3,0) over two states and reject with readouts (0,2,0) give mean 3/2 and population variance 3/4, and a swap sends their empirical state masses to (3/4,1/4,0).

## 4. Callable API and worked example

The replay contains the actual engine and independent test harness in one Node-compatible CommonJS file. Importing it does not execute the harness. The returned API has VERSION, carrier/buildTypes, compile/select, identity/compose, seed/empiricalSeed, graft, readout, statistics, evaluate, compileWord, uniformIntegral. Rational input values are strings such as "1/3"; output polynomials are arrays of exact rational coefficients (internal BigInt pairs; the replay converts them to text). To use after downloading the file named replay.js, for example:

```text
const E = require("./replay.js");
const T = E.buildTypes([{
  schema: E.VERSION, id: "A", policy: "example", version: "1",
  parameter: "p", states: ["a", "b"]
}]);
const spec = {
  schema: E.VERSION, id: "swap", input: "A", output: "A",
  kind: "deterministic", map: [1,0]
};
const root = E.compileWord([spec,spec], T, [null,null]);
const s = E.graft(E.empiricalSeed(T.A, ["1","3","0"]),root);
const receipt = E.readout(s, [["0"],["2"],["0"]]);
console.log(E.statistics(receipt,"p","1/2"));
// {status:"ok",evidence:"1",mean:"3/2",variance:"3/4"}
```

All state indices are zero based; !reject is appended automatically. For stochastic instruments set kind:"instrument" and rows per ordinary input state. An entry {to:0,label:"yes",mode:"p",q:"1"} plus {to:1,label:"no",mode:"notp",q:"1"} is a complete row. Reject target needs label @reject, and ordinary targets cannot use @reject. Entry modes const/p/notp only. Node module import has no output by design; direct CLI runs tests. No dependency installation. No persistence layer or cross-process restoration of branded objects yet. Exported engine brands validate its own in-process objects and freezes them; not a security boundary against malicious code in the same process.

## 5. Verification and conventional comparison

146 synthetic fixtures: six explicit controls, 60 generated heterogeneous typed chains, 60 wildcard variants retaining all outcomes, 20 guided outcome words along native paths. Word lengths 1–4. For each fixture: compile left, compile right (associativity), compare ordered declarations and all running Seed versus Root products for mixed prior plus every basis Seed. Compare evaluated state masses to a separately assembled dense rational matrix calculation and literal path enumerator. For each prior, both inclusive and success-conditioned receiver modes evaluated at L+3 distinct rational p values, enough to cover mass degree≤L and affine-readout second moment degree≤L+2; exact symbolic streaming is also compared. For every positive evidence check nonnegative variance and the symbolic variance rational identity. 34,526 assertions, 3,249 positive-evidence and 4,851 zero-evidence receiver evaluations, 73,500 native path visits and 13,880 nonzero terminal path visits, 326,642 dense numeric multiply-add opportunities (repeated numeric checks, not comparable to symbolic loop counts). 22 explicit invalid input rejects; repeated Root and empirical count controls. Module interface separately checked through a CommonJS-style import in the V8 runtime: no replay emitted and empirical mean/variance returned exactly. Node direct replay is publication-gated.

Sparse Root matrix alone across all fixtures: 422 stored entries compared with 1,932 dense slots; 891 polynomial coefficient slots vs 2,401 dense slots encoding zero with one coefficient. Actual JSON matrix encoding including sparse column indices (excluding common type/trace metadata) totals 7,746 vs 14,884 ASCII bytes; sparse wins 133, loses 11, ties 2. Every fixture has fewer nonzero entries than dense slots, but actual bytes do not always win. Reused Root compared with conventional sparse streaming over the same mixed + basis Seeds: compilation 1,510 nonzero polynomial products plus 770 graft products versus 2,393 streaming; 70 fixture wins, 46 losses, 30 ties. Counting schoolbook coefficient products rather than polynomial products, compiled 3,345 plus graft 1,708 versus 5,284 streaming; 71 wins, 50 losses, 25 ties. Root compilation includes the identity prefix; common Branch compilation excluded on both sides. Neither count includes BigInt bit lengths, gcd/addition, allocations, full trace duplication or runtime. Not a wall-clock benchmark, asymptotic advantage proof, or proprietary BM advantage. Direct ordinary dense and path implementations agree with the same math; sparse methods also exist independently. The meaningful progress is a working typed engine with verified exact cross-mode composition and negative results.

This prototype does not derive continuous nonlinear/ODE flows, infer real world calibration laws, implement general many-parameter positive polynomials, fitted statistical models, proof assistant verification, arbitrary precision resource constraints, security enforcement, or physical SHGD. Extend only with typed contracts and independent checks. Next investigate a source-derived SHGD formation onset writer and genuinely independent observation readiness, without assuming a halo existed or forcing observed spin/rotation data into the hypothesis.

Run with Node.js: node replay.js for compact output, node replay.js --full for all inputs/compiled kernels/paths' aggregate certificates/per-binding receiver outputs/costs. Full byte count including final LF 1322101; Unicode in source pins makes UTF-8 length differ from character length. Exact replay below.
