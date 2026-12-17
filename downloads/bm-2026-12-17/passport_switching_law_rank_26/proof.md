# Passport width under persistent and switching linear laws

Research run: 2026-12-17T01:30Z.

Why: distinguish robustness to an unknown but fixed law from robustness to freely changing laws. Builds on the earlier action-monoid and late-law cases; the new question is the sharp width and horizon gap, not whether composition can matter at all.

## Model and results
State x in GF(2)^d, d≥2, nonzero binary output row c; laws are two d×d binary matrices. Seed is written before the receiver knows the schedule, and the receiver is told the applied schedule when it requests the output. Fixed-law contract allows only repeats of either single law; switching contract allows all words. Output only, no demand to rebuild native state or identify the law. Under a schedule the query is a row times x (row product order reversed from chronological state updates). Let W_f be the span of cA^j,cB^j and W_s the span of all product rows, including c. Minimum fixed-width Seed bits are the respective ranks, even allowing nonlinear encoding: two inputs may share the code iff their difference annihilates the entire row span. There are 2^rank distinct equivalence classes; send the basis evaluations to attain the bound.

For either one-law row span, horizons 0..d−1 suffice: iterating row multiplication gains dimension at each nonstable step and once stable is invariant. Likewise for switching, start W_0=span(c) and use W_(i+1)=W_i+W_i A+W_i B. Equality is absorbing, so W_(d−1)=W_s. If W_f had rank one, cA,cB would already lie in span(c), hence W_s=W_f. Thus the extra switching width is at most d−2. Sharp example: c=e_0 and for 0≤i<d−1 set row action e_i A=e_(i+1) for even i, e_i B=e_(i+1) for odd i; all other row actions zero. Repeating one law yields only e_0 and e_1, while alternating generates the entire basis. Difference e_(d−1)^T first distinguishes at horizon d−1, so the switching horizon bound is sharp too. This argument uses standard linear observability and quotient counting; not a new control-theory algorithm.

## Verification
With c=e_0 and d=3, exhaust all 262,144 ordered matrix pairs and all 8 native XOR differences. The rank method uses row-space closure, and an independent oracle applies matrices to column differences, enumerating reachable states by horizon through length 5 for either schedule model. Exact agreement on 2,097,152 comparisons; 24,576 pairs need one more switching bit than fixed-law bits; all 24,576 have a difference first visible at horizon two and never under a constant law. These exhaustive synthetic fixture counts are not frequencies for real law changes.

## Reproduce

`node replay.js`

[Program](replay.js) · [Exact output](result.json)

Inputs are embedded or deterministically generated in the standalone program.
