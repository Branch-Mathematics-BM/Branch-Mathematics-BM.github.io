# Noisy joint Seed gluing: three different exact state budgets
Additive Branch Mathematics research note, 10 December 2026. Frozen V1 is unchanged.

Two local Trees may each emit a fair, independent stream while their joint outputs contain a hidden cycle. Making every joint output possible at every phase does not remove the hidden cycle. For a cycle of least period d, the exact budgets are **4d native Seed states, d hidden generator states, and infinitely many finite-history predictor states for d > 1**. These answers retain different information and should not be interchanged.

## Contract

Let p be a periodic sequence in (0,1) of least period d. The native Markov state is (i,x,y), with phase i modulo d and current pair of bits (x,y). On each tick advance the phase and generate a fresh fair bit X and an independent Bernoulli parity Z with bias p at the new phase; emit (X,Y)=(X,X xor Z). Draws are independent conditional on phase. The two projections (i,x) and (i,y) are lawful native local Trees: each projected kernel advances the phase and refreshes a fair bit, and neither marginal output law reveals phase. A deterministic native Seed for one local Tree needs just two states if it must retain the current bit. There are no forbidden pairs at any joint phase.

## A. Native Seed: current pair plus future law

A deterministic code of the native joint state must retain the pair and preserve the joint future law from each native state. Different current pairs cannot merge. For equal current pairs, different phases cannot merge either: distinct cyclic shifts of p differ at some future position, where future parity probabilities differ. The pair and phase attain the bound of 4d. If the pair is handed over separately, every one of its four possible values still needs d possible phase tags. If a redundant longer period was specified, reduce the phase modulo d first.

## B. Hidden generator: match stationary output law only

Use uniform initial phase and emit from its pair law before advancing. This is a d-state hidden Markov generator for the stationary pair process. To see it is smallest, group parity observations into blocks of length d. Conditional on initial phase i, these blocks are IID with ordered mean vector v_i, the cyclic shift of p. The v_i are distinct. There is a linear score on a block with conditional mean m_i taking d distinct values: for instance select coefficients (1,t,...,t^(d-1)) with t avoiding the finitely many roots of pairwise difference polynomials.

At a cut separating two adjacent stretches of d-1 whole blocks, let f_k on the left be the product of the scores of its first k blocks, and use g_l defined the same way on the right, for k,l=0,...,d-1 (empty product 1). The two stretches have the same phase alignment. Their cross-moment matrix is G[k,l]=(1/d) sum_i m_i^(k+l), hence is the Gram matrix of an invertible Vandermonde matrix and has rank d. For any k-state hidden Markov generator, the hidden state at the cut separates past from future, so this cross-moment matrix is a sum of at most k rank-one matrices. Thus k >= d. Observing the pair, not only its parity, does not evade this lower bound. For d=1 the constant score argument is replaced by the trivial one-state bound.

## C. Deterministic observer: predict exactly from finite observed history

Start from uniform phase, and require a deterministic finite-state observer of observed pairs to give the conditional future law following every finite history with positive probability. For d>1 there is a whole parity word w of length d whose likelihood L_i is not constant across phase: otherwise the full block laws and hence their mean vectors would all coincide. Choose one specific pair word with parity w. Its likelihood at any phase is L_i/2^d; the common factor cancels in Bayes' rule. After n exact repeats of that pair word, the probability of the next parity block being w is S_(n+1)/S_n, where S_n=sum_i L_i^n. All L_i are positive, and the ratios strictly increase since S_n S_(n+2)>S_(n+1)^2 by strict Cauchy-Schwarz. These histories must occupy distinct deterministic observer states. No finite observer suffices, even though d hidden generator states suffice. For d=1 the output is IID, so one observer state suffices. This is a finite-history exact claim, not an approximation bound or a statement about the cardinality of the states conditioned on infinite pasts.

Example: with p=(1/4,3/4), parity 01 has probabilities 9/16 and 1/16. Repeating the particular pair block (00,01) n times leaves the chance of parity 01 in the next block equal to (9^(n+1)+1)/(16(9^n+1)). This takes infinitely many values. The two Trees separately still have two current-bit states each, the native joint Seed has eight states, and the generator has two hidden states.

## Relation to earlier work

The companion deterministic-parity example restricts the native joint support to two pairs per phase. This note keeps full support and compares three distinct exact information contracts on the same process. The rank argument uses standard finite-state realization and grouped-product separation, and lower bounds by distinct predictive histories are standard. See [Vandermeulen and Scott, grouped-sample mixture identification](https://arxiv.org/abs/1502.06644) and [Shalizi and Crutchfield, predictive equivalence](https://arxiv.org/abs/cond-mat/9907176). No novelty or priority claim.

Run `python3 verify_noisy_joint_seed.py`. The exact-rational replay compares native partition refinement with the formula, checks cross-moment ranks and finite-history forecast separation on binary-valued bias words, and separately checks the displayed two-phase example. Enumeration is a check of the proof, not its basis.
