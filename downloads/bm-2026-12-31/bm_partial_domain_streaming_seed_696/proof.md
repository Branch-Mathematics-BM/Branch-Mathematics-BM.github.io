# Run 696 — Exact partial-domain streaming Seed width
Date 2026-12-31 UTC. Verified staged, unpublished. Frozen V1 unchanged. Ordinary partial deterministic machines, graph coloring and finite functions; BM/Passport receiver and GURF completion-fibre boundary. No new algebra, physical, security or speed claim.

## 1. Promise and total extension
Fixed n, bit order, known stage, externally promised S⊆{0,1}^n and finite output f:S→Y. Terminal output recovered from Seed; invalid inputs don't care. Every totalized deterministic executor realizes an extension g|S=f; every extension admits the exact Run 693 residual quotient N_j(g)=#{g_u:|u|=j}. Mapping extraneous outputs to a valid label cannot increase residual count. For nonempty S:
  K*=min_{g:g|S=f} max_j N_j(g), B*=ceil(log2 K*).
Empty S has a one-state constant machine. Explicit invalid-input rejection is a different total function, potentially requiring more bits. Externally promised validity is not validated by this executor.

## 2. Live-prefix partitions
L_j is the set of prefixes with a valid completion. A deterministic executor partitions L_j by its register state. Terminal classes must share output; if u,u′ share a class and both ux,u′x live for bit x, their children must share a class at cut j+1. Conversely, such partitions define a unique transition per class/bit whenever a live child exists; otherwise choose an arbitrary next-stage state. Induction on valid prefixes establishes exact execution. Therefore K*=min_{terminal-homogeneous, transition-consistent partitions} max_j |P_j|. Terminal equal-output classes can be merged, weakening preceding constraints. Backwards enumerate partitions with matching defined child labels per bit, testing increasing peak state cap K. Known stage allows reuse of labels across cuts. This exact search and independent enumeration of total extensions are equivalent by the above necessity/sufficiency.

## 3. Local conflict graph
G_j joins live prefixes if some common valid suffix gives unequal outputs. Each state partition colors G_j, so K*≥max_j χ(G_j), with empty graph convention 1. Compatibility is not transitive: (0,*),(*,0),(1,*) form a chain, * unspecified. A local coloring is insufficient unless transitions can also be made consistent.

## 4. Derived counterexample
n=4, lexicographic order, partial truth table
  (1,0,0,1,*,1,*,0,*,*,1,*,1,*,1,*).
Cut2 residuals 00=(1,0,0,1), 01=(*,1,*,0), 10=(*,*,1,*), 11=(1,*,1,*). 00 conflicts with all others, which are pairwise compatible. Two states force 01,10,11 together. Bit0 then forces children 010 and 110 together. At cut3, 000=(1,0), 001=(0,1), 010=(*,1), 110=(1,*). 000 conflicts with 001; 010 conflicts with 000, so must share 001's color; 110 conflicts with 001, so must share 000's color. They cannot share one state. Yet every local cut is two-colorable: cut1 distinct colors, cut2 star, cut3 colors {000,011,101,110,111} and {001,010} (100 dead), cut4 output colors. Extension
  (1,0,0,1,1,1,1,0,1,1,1,1,1,1,1,1)
has residual counts (1,2,3,2,2). Thus exact K*=3, B*=2 despite local χ≤2. All 128 binary completions corroborate. Constant promise f(00)=f(11)=0 needs zero bits; explicit rejection of 01,10 needs one. Nontransitive control f=(0,*,*,0,1,*,*,*) gives §3 chain at cut2.

## 5. Verification
Embedded Run 693 original replay: 533 policies, compact2848 ASCII before LF, full6628988 including LF; 2650882 source assertions separate. All source length≤4 policies, first two available orders: 647 source-derived acquisition fixtures, full residual counts verified before omitting up to four positions. All binary partial tables n=0,1,2,3, 300 seeded ternary-output n4 partial tables, three controls. 175282 new assertions,7604 fixtures606396 exhaustive completions22936 partition candidates50617 graph color searches41960 valid simulations; all7604 independent optima match, none skipped. 2524 nontransitive,5 strict local state gaps including one bit gap,6256 strict explicit reject gaps,133 source width reductions,290 full domains5 empty. Full data preserve domain, graph/coloring, partition/transition, total extension and reject profiles. Repeats exact, compact3540 ASCII before LF/full6549442 including LF. No physical observations.
 
## 7. Standalone program
