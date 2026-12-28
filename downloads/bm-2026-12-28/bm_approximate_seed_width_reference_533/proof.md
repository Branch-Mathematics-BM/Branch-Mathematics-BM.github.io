# Run 533 — Forced approximate Branch Seed width: static future queries versus deterministic execution
Dec 28 2026, 11:00 UTC. Mathematical derivation and exact independent replay. No claim of faster universal algorithm, physical prediction, or invention of standard automata or graph theory.

## 1. Native contract and question
The owner asks what forces 2-bit, 3-bit, 4-bit BM, not arbitrary naming of formats. Run 508 and later references cover exact state distinctions. This chapter derives the approximate scalar version and isolates the additional cost of a Seed that must execute the next Branch using only its current code. Pinned source BM frozen V1 §§2–6,22, https://branch-mathematics-bm.github.io/branch-mathematics.html . Let X be a finite nonempty native world set of n states, A a finite alphabet of total deterministic maps f_a:X→X, named scalar targets t_j:X→R (finite nonempty list), and absolute tolerances ε_j≥0. For a word w=a_1…a_l let f_w=f_{a_l}∘…∘f_{a_1}, empty word identity. Every x can be an initial state. Receivers must answer each named scalar independently, not return a valid native state or estimate Euclidean vector in a coupled ball. Targets and exact updates fixed; no unknown law or stochastic action.

Three distinct contracts:
1. Current-only receipt h:X→{1,…,N}, decoder g_j(h(x)) estimates current t_j(x) to ε_j.
2. Static future query: same initial h(x) and supplied entire action word w, decoder g_{w,j}(h(x)) estimates t_j(f_w x) to ε_j. No requirement to update the code itself, and the word is supplied separately.
3. Canonical dynamic Seed: h:X→code, deterministic update F_a(code) and current decoder g_j, exact update h(f_a x)=F_a(h(x)) for all native x,a. The code alone with next action suffices; no hidden native x, saved word, or external time. Future accuracy follows by induction. We later distinguish a more general history-dependent finite state machine without canonical h update and prove the cyclic lower bound separately.

A code count N means number of distinct available codewords actually needed under the declared contract; fixed binary width b=ceil(log₂N). N=1 permits zero information bits mathematically; storage/header costs, runtime and variable length separately specified. Do not compare a static query receipt with a dynamic Seed as if their obligations were the same.

Standard comparison: Brown University automata theory notes, https://cs.brown.edu/courses/csci1810/fall-2023/resources/ch2_readings/automata_theory_and_formal_languages.pdf (minimization, quotient automata and synchronized state comparison); Columbia CS Theory DFA minimization https://www.cs.columbia.edu/~toni/Courses/CSTheory2023/Handouts/minimization.pdf (transition-compatible collapsing); Daniel Spielman, Spectral and Algebraic Graph Theory, https://cs-www.cs.yale.edu/homes/spielman/sagt/sagt.pdf (Ch. 19, independent sets and coloring, 3-colorability complexity). These are standard primary educational/book sources, not claims BM supersedes their algorithms. Approximate admissible partitions differ from standard exact language-equivalence quotient.

## 2. Current and future scalar conflict graphs
Any class C⊆X can share a current estimate for target j iff intervals [t_j(x)−ε_j,t_j(x)+ε_j] have a common point. On the line, this occurs iff max_C t_j−min_C t_j≤2ε_j, equivalently all pairs differ by ≤2ε_j. Midrange (max+min)/2 gives the smallest worst absolute error on the class. Integrate no probability and do not assume the midpoint corresponds to a native world. For multiple independently requested scalar quantities, each can choose its midpoint separately. If output needs a coupled vector metric or admissibility, Run 531 gives different gates; pairwise condition is not universal.

Define simple graph G0=(X,E0) with an edge x≠y iff some j has |t_j(x)−t_j(y)|>2ε_j. Class sharing valid iff independent. Thus N_now=χ(G0), not necessarily the number of distinct target values; upper bound n, b_now=ceil log₂χ.

Future graph G∞ edges (x,y) iff some finite common word w and target j gives |t_j(f_w x)−t_j(f_w y)|>2ε_j. The same word applied to both worlds is essential. This graph is the least fixed point of E↦E0∪{(x,y):∃a,(f_a x,f_a y)∈E}. Proof: every finite witness enters by induction on word length (backwards propagation); conversely every propagated edge prepends an action to a genuine witness. Equivalently use reachability in directed unordered distinct-pair graph with pair transition {x,y}→{f_a x,f_a y}; if equal images, pair can never re-separate under total deterministic common actions and is discarded. Shortest path from a conflicting pair to E0 does not repeat a distinct-pair node (remove loop), so witness length ≤binom(n,2)−1 when n≥2 and there is a conflict, including length zero. Iteration by increasing depth can retain letter witnessing first edge; a reverse BFS computes distances in O(|A|n²) time after immediate conflict graph construction O(Jn²) for J targets, ignoring arithmetic sizes. This is standard finite product-graph reachability, no unsupported universal runtime gain.

The static future-query contract has exact minimum N_stat=χ(G∞). Necessity: if two states share h and are adjacent, at the witnessing word and target no scalar decoder can be within ε of both. Sufficiency: color G∞ properly; each color class is independent, so for every w,j range of t_j(f_w(C))≤2ε_j; word-specific midpoint works. The number of words can be infinite, but finite set images or explicit f_w computation realizes each requested decoder with access to the fixed model and word. This theorem reduces required state distinctions, not cost of compiling or evaluating each word. N_now≤N_stat because empty word included.

## 3. Dynamic Seed exactly requires a lawful congruence partition
Let P be partition of X into code fibres h^-1(c). If h(f_a x)=F_a(h(x)), then x,y in same block ⇒ f_a x,f_a y in same block for every a. Conversely if that closure holds, define F_a(c) as code of f_a(x) for any representative x∈c; independent of representative. Thus deterministic quotient execution iff P is a right congruence for all action maps on native states (equivalence plus preserved by each f_a). Current decoder feasible iff every block has t_j range ≤2ε_j, or equivalently no E0 edge inside. By induction over words, a congruence with no E0 edge also contains no E∞ edge. Therefore
N_dyn=min{|P| : P right congruence and all blocks E0-independent}
=min{|P| : P right congruence and all blocks E∞-independent}.
Hence N_now≤N_stat≤N_dyn≤n, each b=ceil log₂ its own count. All singletons always feasible. An arbitrary optimal graph coloring is not necessarily a lawful dynamic partition. For exact ε_j=0 all j, future compatibility is equality of all continuation outputs, an equivalence relation preserved by actions (prepend a). Its classes are coarsest lawful exact partition, and static and dynamic minima coincide. At positive tolerance, compatibility need not be transitive (0,1,2 with tolerance1/2); there may be incomparable optimal partitions, e.g. identity action with those outputs has {0,1}|{2} and {0}|{1,2}, both minimal but no single coarsest lawful merge. This is why one cannot silently use ordinary exact minimization for approximate states.

## 4. Exact generated-congruence gate and certified search
Given existing right congruence P, to merge two blocks (or two states), take least equivalence relation containing their union and P and closed under all action maps. Construct with union-find: first join old block pairs and selected merge; repeatedly join f_a(x),f_a(y) whenever x,y already joined; iterate until no change. Each successful join reduces number of equivalence classes; at most n−1 nontrivial joins from singleton start, including existing joins. Each step required in any lawful coarsening, so final closed relation is least. If a block contains immediate E0 conflict, no lawful coarsening can repair it by further merging; reject. If none, quotient exact update and midpoint decoder prove merge is admitted. A pair's future compatibility by itself is insufficient, due to transitive closure of different merged image pairs.

Exact search: start singleton partition, try all pairs of distinct blocks, close required merge, retain only lawful partitions and avoid duplicates. Can first prune any pair in E∞ (cannot be in a lawful block). Explore until no admissible merge remains. Soundness from gate. Completeness: for any target lawful partition P*, if current partition refines it and is strict, choose distinct blocks within a P* block, close merge. Every forced pair remains in P* by congruence, so trial remains legal, strictly coarser and still refines P*. Iterate to P*. Thus all lawful partitions reachable by this search, and minimum number of blocks gives exact count. Worst case exponential (Bell numbers); no blanket optimization claim. Independently enumerate all restricted-growth partitions for small n to verify minima AND equality of the entire set of lawful partitions.

Example 4-cycle with f:x↦x+1 on Z/4, t=(0,1,2,1), ε=.5. Current graph one conflict 0↔2; N_now=2. Future conflict edges exactly opposite vertices (0,2),(1,3), N_stat=2. A neighboring pair is future-compatible under every shift, but merging it forces all neighboring pairs around the cycle, making all four equivalent, which includes forbidden opposite pair. Merging opposite pair fails immediately in future. Therefore no nontrivial dynamic merge; N_dyn=4 (2 bits vs static1). Actual replay checks all four failed compatible pair merges. This is a concrete counterexample to treating pair-safe continuity as sufficient for deterministic approximate compression.

## 5. Exact cyclic family: unrestricted width gap from native equations
Let n≥2, 1≤q<n, X=Z/n, one action f(x)=x+1, t(0)=+1,t(q)=−1, all others0, ε=.5. Two extreme states conflict now; zeros compatible with either; N_now=2. A common word of shifts can map pair to the two extremes iff their ordered difference is ±q mod n, so G∞ is undirected graph whose edges link x,x+q. Components are g=gcd(n,q) disjoint cycles of length ℓ=n/g (when ℓ=2 each is just a single edge). They are 2-colorable for even ℓ by alternating, and odd ℓ requires3 because alternation fails around odd loop and three suffice. Thus N_stat=2 if ℓ even and3 if ℓ odd. All words supplied externally; does not promise code update.

Canonical dynamic congruence for the cyclic shift is translation invariant, since f^(n−1) is inverse. Class H of 0 is subgroup: 0∈H; if a,b∈H, translation gives a−b~0 (translate a~b by −b), so closed under differences. Classes are cosets x+H. Every subgroup of Z/n is multiples of d for d|n (choose smallest positive representative d if nontrivial, division remainder proves and closure implies d|n; trivial subgroup corresponds d=n). Quotient has d residues; d=1 collapses extremes; for d>1 extremes 0 and q share code iff d|q. If distinct, each residue's target range≤1 because zeros may join either extreme but not both. Therefore
N_dyn=min {d positive : d|n and d∤q}.
Equivalently N_dyn=min_{p prime | n, v_p(q)<v_p(n)} p^(v_p(q)+1).
Indeed d∤q iff some prime exponent exceeds q; replacing d by that minimal offending prime power gives a divisor of n no larger than d. Existence since q<n. Update is residue+1 modulo d, decoder midpoint of native target range in each residue. This is a closed-form exact forced count derived from native action and tolerance, not observed pattern.

Examples:
- n=12,q=6: ℓ=2, N_stat=2, d_min=4, static1 bit vs dynamic2.
- n=5,7,11,13,17 prime with q=1: staticχ=3 (2 bits); dynamic n states, 3,3,4,4,5 bits respectively.
- n=2^r, q=n/2: ℓ=2, staticχ=2 (1 bit), every proper divisor divides q, dynamic n=2^r codes (r bits). Gap r−1 unbounded. n=16,q=8 makes static 1-bit versus dynamic 4-bit. n=256,q=128 makes 1-bit versus 8-bit.
- Even n,q=1, smallest divisor excluding q is2, so no gap; merely adding dimensions/native states does not force extra bits without the obligation.

## 6. Stronger lower bound for noncanonical history-dependent code on this cycle
One must not assume every finite deterministic implementation equals a fixed native quotient. More general code machine starts h(x) but after action has state s_t=F^t(h(x)), not required equal h(f^t x); code decoder g(s_t) must approximate t(f^t x) for every x and t≥0. It still cannot receive external word/time/native memory. We do NOT claim general quotient optimality for such machines.

For this cyclic family alone, any deterministic machine with N code states, under the sole repeated action F, eventually enters a cycle of length L≤N from each initial state (finite functional graph). Fix even just one initial world x. For any given phase after the transient, states at times t,t+L,t+2L,… have the same code and decoder. The native indices visit exactly a coset of subgroup generated by L modulo n, i.e. residue class modulo g'=gcd(n,L). During a full L-cycle of phases, all g' residue classes occur since g' divides L and successive native indices advance by one. If g'|q, the phase whose class contains native0 also contains native q, producing both +1 and −1 from the same code at arbitrarily late times, impossible ε=.5. Thus g'∤q. It follows g' is a divisor of n not dividing q, so N≥L≥g'≥d_min. Canonical construction with d_min states attains the bound, proving exact minimum even allowing history-dependent code state for this example. This argument is independent of the quotient proof and rules out a hidden relaxation loophole, not a general theorem for arbitrary nondeterministic, multiple-action or externally informed controllers. Static query can still use one bit for power-of-two example because external word supplied; it has different access.

## 7. Complexity comparator: graph coloring is contained in the contract
For any finite simple graph G, represent each vertex as a native state and each edge e=(u,v) as a named scalar target t_e, values0 at u,2 at v,1 at all others. ε_e=.5. At that target only the edge endpoints differ by more than1; hence E0=G. If no edges choose a constant target. Set sole action identity, so E∞=E0 and every partition right congruence. All three minima equal χ(G). Thus determining whether ≤k codes suffice includes standard graph coloring (3-colorability NP-complete, per standard source cited), even without dynamic action difficulty. The code decision problems under these finite rational explicit contracts are in NP: a partition certificate, direct graph reachability/target range and/or invariant tests polynomial. For questions with fixed **bits** rather than arbitrary code count, 3-colorability does not literally equal 2-bit feasibility (2 bits allow4); general hardness still follows for 2-bit decision by adjoining one universally adjacent vertex to an instance of 3-coloring, producing χ(G)+1. No speed advantage, no P versus NP result. The graph embedding uses multiple named scalars; not arbitrary one-dimensional or Euclidean vector-ball conflict geometry.

## 8. Independent implementation and results
Dependency-free Node program, fixed integer targets and doubled tolerances D=2ε, integer comparison. For arbitrary finite actions, compare backward pair conflict propagation with independent forward BFS on every distinct pair and literal shortest-word replay; compare graph χ via independent-set bitmask DP with full restricted-growth partition enumeration; dynamic merge saturation union-find search compared against every admissible congruence and optimum. All static decoder class images under common words explored to closure and literal midpoint inequality 2|t−midpoint|≤D; dynamic update tested by representative and current code. For arbitrary graphs exhaustively encode all simple graphs on n=2..5 (1,098). Small single-action n3 exhaustive ternary outputs and all 27 maps (729 contracts), 540 seeded arbitrary fixtures, 21 small cycle cases, 2 explicit examples. Cyclic n,q across 2..44 plus larger selected moduli through256: compare theoretical divisor formula with direct native residue partition checks, compare full future graph for n≤20, check coloring all edges and relaxed periodic orbit visits for every candidate L≤d_min. All exact integer/count decisions, no elapsed-time claims.

{"run":533,"cases":2390,"graphCases":1098,"edgePass":10650,"pairChecks":18308,"pairVisits":25320,"wordChecks":10380,"witnessSteps":1909,"maxWitness":7,"partitionChecks":176171,"closureVisits":15645,"closureMerges":151438,"closureSteps":314900,"compatiblePairTests":7928,"closureFalse":282,"decoderChecks":118141,"updateChecks":12616,"graphDP":245351,"staticPenalty":376,"dynamicPenalty":33,"dynamicBitPenalty":28,"currentBitPenalty":320,"zeroTolerance":55,"nonunique":846,"cycles":976,"cyclePairs":19285,"cycleDivisors":4352,"cycleFormula":976,"cycleSmall":21,"cycleMaxGap":7,"fullStateCycleCases":299,"powerCases":8,"cycleColorChecks":31425,"relaxedPeriodTests":13319,"relaxedPhaseVisits":18272282,"examples":{"tri":{"now":2,"stat":2,"dyn":4,"optimal":1,"failed":4},"ambiguity":{"now":2,"stat":2,"dyn":2,"optimal":2,"failed":0}}}

2,390 small contracts, 18,308 pair distances against 25,320 forward visits,10,380 witness checks at length≤7 observed (general proof bound distinct pairs−1),1,909 witness steps;176,171 complete partition checks,15,645 lawful closure partitions visited,151,438 union operations,314,900 forced-image visits,7,928 compatible pair closure tests (282 false merges),118,141 midpoint checks and12,616 update checks. 376 static penalties,33 dynamic count penalties,28 dynamic bit penalties in this designed batch,846 nonunique optima,55 all-zero tolerance cases coincide. 976 cyclic contracts,19,285 actual future edges/nonedge checks,4,352 divisor tests,31,425 cycle coloring tests,299 full-state dynamic cases (not all prime),8 power-of-two opposite-spike cases, maximum7-bit gap. 13,319 relaxed-period tests over18,272,282 orbit visits. Full ledger 3366 records, 1715206 bytes newline-terminated ASCII, two fresh full executions byte-identical with compact agreement. These are deterministic synthetic tests, not failure rates or benchmarks. Proof establishes arbitrary n or finite model scope, not induction from numerical runs.

## 9. Handbook and framework separation
- BM-REF-143 Scalar tolerance conflict for native worlds: x∼ad y for one target iff |t(x)−t(y)|≤2ε. unrestricted real scalar estimate, deterministic finite native set; same code requires common estimate. interval overlap criterion; class admissible iff max t−min t≤2ε, midpoint attains minimax. Example: targets 0,1,2, ε=1/2: 0 with1 and1 with2, but 0 not with2. Boundary: not an equivalence relation; joint vector Euclidean/admitted targets require stronger checks. BM receiver tolerance, classical interval intersection; Run 533.
- BM-REF-144 Future conflict closure: E∞=least E⊇E0 with (f_a x,f_a y)∈E ⇒ (x,y)∈E. finite total deterministic actions; E0 immediate scalar/named target conflicts. synchronized pair graph reveals any future violation; shortest conflict word length ≤binom(n,2)−1. Example: f cycle, outputs 1,−1,0,…: immediate single edge becomes cyclic adjacent edges. Boundary: words same for both worlds; missing/conditional actions, stochastic outcomes need separate contract. BM continuation receiver synthesis, pair reachability; Run 533.
- BM-REF-145 Static minimum future-query code count: N_stat=χ(X,E∞); b_stat=ceil(log₂ N_stat). finite scalar/named scalar tolerances; initial receipt fixed, word-specific decoder allowed. proper coloring gives independent classes whose per-word output ranges admit a midpoint. Example: odd cycle conflict graphχ=3 requires2 fixed bits independent of cycle length. Boundary: does not ensure exact deterministic code update, native estimate or speed advantage. BM structural width; standard graph coloring; Run 533.
- BM-REF-146 Exact-update approximate dynamic Seed: N_dyn=min_{P right congruence, block ranges≤2ε_j}|P|; N_now≤N_stat≤N_dyn. finite native X; canonical h(f_a x)=F_a(h(x)); no auxiliary state. require both receiver tolerance and transition homogeneity; deterministic update descends. Example: 4-cycle t=0,1,2,1, ε=.5: N_now=2,N_stat=2,N_dyn=4. Boundary: not arbitrary history-dependent state or lossy update; code width and runtime distinct. BM Seed/Root structural synthesis, V1 §§2–6,22; Run 533.
- BM-REF-147 Generated congruence admission gate: merge x,y allowed iff least action-invariant equivalence containing x~y has no E0 edge within blocks. finite total deterministic actions; scalar/named tolerances; canonical updates. merge forces forward images and transitive closure; pair future compatibility alone not enough. Example: 4-cycle adjacent pair generates all states, containing incompatible extremes. Boundary: valid merge may depend on all previous merges; no unique coarsest approximate quotient. BM exact merge closure and admission; Run 533.
- BM-REF-148 Cyclic receiver width separation: N_now=2; N_stat=2 if n/gcd(n,q) even else3; N_dyn=min{d|n:d∤q}. cyclic shift x↦x+1 mod n; t(0)=1,t(q)=−1, others0, 1≤q<n, ε=1/2. static graph cycles contrast with native congruence quotient; forced bits depend on future contract. Example: n=16,q=8: static1 bit, dynamic4; n=17,q=1: static2,dynamic5. Boundary: not a universal bit rule; modifies if tolerance, action law or target changes. BM structural forced-width example, cyclic group math; Run 533.
- BM-REF-149 History-dependent cyclic lower bound: L eventual code period ⇒ gcd(n,L)∤q ⇒ N≥L≥min{d|n:d∤q}. same cyclic spike family; arbitrary finite deterministic code transition, decoder from code only, all time steps. even allowing history-dependent noncanonical states, a repeated code phase cannot contain both extreme outputs. Example: n=2^r,q=n/2 requires2^r states and r bits while static1 bit. Boundary: does not generalize quotient optimality to arbitrary actions or external clock/history memory. BM execution lower bound via finite periodicity; Run 533.
- FIN-REF-004 Canonical finite quotient: x≡y ⇒ f_a x≡f_a y for every a; F_a([x])=[f_a x]. equivalence relation on finite deterministic native states with total actions. class map independent of representative; exact descent of transitions. Example: cyclic residues mod d descend iff d divides n. Boundary: a tolerance compatibility relation need not be transitive or invariant as a partition. Standard automata quotient congruence; Run 533.
- FIN-REF-005 Chromatic number and edge realization: χ(G)=min number independent color classes; t_e(u)=0,t_e(v)=2, others1, ε_e=1/2. finite simple graph, one named scalar target per edge; identity action. each edge creates exactly its conflict, all nonedges compatible; minimum code includes standard coloring problem. Example: triangle requires3 codes, even cycle2. Boundary: not a single scalar graph realization; no P versus NP resolution or generic efficiency claim. Standard graph coloring and reduction, Yale Spielman Ch19; Run 533.
- FIN-REF-006 Cyclic coset and prime-power criterion: d_min=min_{p|n, v_p(q)<v_p(n)} p^(v_p(q)+1). positive integers n≥2,1≤q<n; nontrivial cyclic quotient keeping 0 and q distinct. d divides n and d∤q iff at least one prime exponent exceeds q; smallest such divisor is a prime power. Example: n=12,q=6: d_min=4; n=15,q=1: d_min=3. Boundary: depends on q and modulus; not always the smallest prime factor or number of target values. Standard cyclic subgroups/divisibility; Run 533.
Edition 2.6 adds 7 structural and 3 classical references (266 total). BM Seed widths must follow actual receiver, future law, allowed auxiliary memory, and required update. Passport records tolerance and admission independently. GURF may represent response distinctions but is not needed for these purely deterministic finite theorems; SHGD supplies no law here. Fixed-width count is not a universal measure of all implementations.

## Appendix A — executable replay
Run node replay.js or node replay.js --full.
```js
// Run 533: approximate finite Seed width with static future query and exact update obligations.
const full=process.argv.includes("--full"),rows=[];
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),range=n=>A(n,i=>i),key=p=>p.join(","),bits=m=>Math.ceil(Math.log2(m)),gcd=(a,b)=>{while(b){let r=a%b;a=b;b=r}return a};
function must(v,msg){if(!v)throw Error(msg)}
const partitions=n=>{let ans=[],p=[0];function go(m){if(p.length===n){ans.push([...p]);return}for(let i=0;i<=m+1;i++){p.push(i);go(Math.max(m,i));p.pop()}}go(0);return ans};
const P=range(8).map(n=>n?partitions(n):[]);
let pairChecks=0,pairVisits=0,wordChecks=0,witnessSteps=0,edgePass=0,partitionChecks=0,closureVisits=0,closureMerges=0,closureSteps=0,closureFalse=0,compatiblePairTests=0,decoderChecks=0,updateChecks=0,graphDP=0,maxWitness=0;
function conflict(t,D){
 const n=t.length;return A(n,i=>A(n,j=>t[i].some((v,k)=>Math.abs(v-t[j][k])>D[k])));
}
function future(C,f,verify=true){
 const n=C.length,dist=A(n,i=>A(n,j=>C[i][j]?0:-1)),next=A(n,()=>A(n,()=>-1));
 let changed=true,depth=0;
 while(changed){
  changed=false;depth++;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(dist[i][j]<0){
   for(let a=0;a<f.length;a++){
    let l=dist[f[a][i]][f[a][j]];if(l>=0&&l<depth){dist[i][j]=dist[j][i]=l+1;next[i][j]=next[j][i]=a;changed=true;break;}
   }
  }
 }
 const G=dist.map(r=>r.map(v=>v>=0));
 if(verify)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  // Independent forward BFS in unordered pair graph; repeated equal states cannot split.
  let q=[[i,j,0]],seen=new Set([i*n+j]),d=-1;
  for(let ix=0;ix<q.length;ix++){
   let [u,v,l]=q[ix];pairVisits++;if(C[u][v]){d=l;break;}
   for(const a of f){let p=Math.min(a[u],a[v]),r=Math.max(a[u],a[v]);if(p===r||seen.has(p*n+r))continue;seen.add(p*n+r);q.push([p,r,l+1]);}
  }
  must(d===dist[i][j],"pair distance");pairChecks++;
  if(d>=0){
   maxWitness=Math.max(maxWitness,d);must(d<=n*(n-1)/2-1,"length bound");
   let u=i,v=j;for(let l=d;l>0;l--){let a=next[u][v];must(a>=0,"missing predecessor");u=f[a][u];v=f[a][v];must(dist[u][v]===l-1,"bad witness");witnessSteps++;}
   must(C[u][v],"not conflict");wordChecks++;
  }
 }
 return {G,dist,next};
}
const valid=(p,G)=>{for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)if(p[i]===p[j]&&G[i][j])return false;return true};
const invariant=(p,f)=>{for(const a of f)for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)if(p[i]===p[j]&&p[a[i]]!==p[a[j]])return false;return true};
const count=p=>Math.max(...p)+1;
function canon(p){let m=new Map();return p.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)})}
function brute(n,C,G,f){
 let now=n,stat=n,dyn=n,np=0,sp=0,dp=0,bestN=null,bestS=null,bestD=null,validDyn=new Set();
 for(const p of P[n]){
  const c=count(p),a=valid(p,C),b=valid(p,G),d=a&&invariant(p,f);
  if(d)must(b,"dynamic conflict");
  if(a){np++;if(c<=now){now=c;bestN=p}}
  if(b){sp++;if(c<=stat){stat=c;bestS=p}}
  if(d){dp++;validDyn.add(key(p));if(c<=dyn){dyn=c;bestD=p}}
  partitionChecks++;
 }
 return {now,stat,dyn,np,sp,dp,bestN,bestS,bestD,validDyn};
}
// Independent exact coloring by independent-set partition, bitmask DP.
function chrom(G){
 const n=G.length,lim=1<<n,ok=A(lim,()=>true),neighbors=A(n,i=>range(n).reduce((m,j)=>m|(G[i][j]?1<<j:0),0)),dp=A(lim,()=>n+1);dp[0]=0;
 for(let b=1;b<lim;b++){
  const e=b&-b,i=31-Math.clz32(e);ok[b]=ok[b^e]&&!(neighbors[i]&(b^e));
  for(let s=b;s;s=(s-1)&b)if((s&e)&&ok[s]){dp[b]=Math.min(dp[b],1+dp[b^s]);graphDP++}
 }
 return dp[lim-1];
}
// Least equivalence closed under all transitions containing existing partition and one merge.
// Deliberately separate union-find image saturation from restricted growth partition enumeration.
function close(p,f,i,j){
 const n=p.length,parent=range(n);
 const find=x=>{while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x]}return x};
 const join=(u,v)=>{u=find(u);v=find(v);if(u===v)return false;parent[Math.max(u,v)]=Math.min(u,v);closureMerges++;return true};
 for(let u=0;u<n;u++)for(let v=0;v<u;v++)if(p[u]===p[v])join(u,v);
 join(i,j);let changed=true;
 while(changed){changed=false;for(const a of f)for(let u=0;u<n;u++)for(let v=0;v<u;v++)if(find(u)===find(v)){closureSteps++;if(join(a[u],a[v]))changed=true}}
 return canon(range(n).map(find));
}
function dynSearch(n,C,G,f){
 const init=range(n),seen=new Set([key(init)]),queue=[init];let min=n,best=init;
 for(let k=0;k<queue.length;k++){
  let p=queue[k];closureVisits++;
  if(count(p)<min){min=count(p);best=p}
  for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(p[i]!==p[j]){
   if(G[i][j])continue; // safe pruning before merge closure
   const q=close(p,f,i,j),s=key(q);
   if(!valid(q,C))continue;
   must(invariant(q,f)&&valid(q,G),"closure invalid");
   if(!seen.has(s)){seen.add(s);queue.push(q);}
  }
 }
 return {min,best,seen};
}
// Check midpoint receiver for every reachable common action map (not arbitrary differing word).
// Use pair range witnesses per target and reachable code subset images; all images finite.
function decode(p,t,D,f,staticMode){
 const n=t.length,blocks=A(count(p),c=>range(n).filter(i=>p[i]===c));
 for(let c=0;c<blocks.length;c++){
  const queue=[blocks[c]],seen=new Set([key(blocks[c])]);
  for(let k=0;k<queue.length;k++){
   const s=queue[k];
   for(let j=0;j<D.length;j++){
    const v=s.map(i=>t[i][j]),l=Math.min(...v),h=Math.max(...v);
    for(const x of v){must(Math.abs(2*x-l-h)<=D[j],"midpoint tolerance");decoderChecks++}
   }
   if(!staticMode)continue;
   for(const a of f){let z=[...new Set(s.map(i=>a[i]))].sort((a,b)=>a-b),q=key(z);if(!seen.has(q)){seen.add(q);queue.push(z)}}
  }
 }
 if(!staticMode)for(const a of f)for(let i=0;i<n;i++){
  const representative=blocks[p[i]][0];must(p[a[i]]===p[a[representative]],"update mismatch");updateChecks++;
 }
}
let cases=0,staticPenalty=0,dynamicPenalty=0,dynamicBitPenalty=0,currentBitPenalty=0,zeroTolerance=0,nonunique=0;
function solve(t,D,f,label){
 const n=t.length,C=conflict(t,D),U=future(C,f),G=U.G,B=brute(n,C,G,f),S=dynSearch(n,C,G,f);
 must(chrom(C)===B.now&&chrom(G)===B.stat,"graph color");must(S.min===B.dyn,"dynamic min");
 must(B.validDyn.size===S.seen.size&&[...S.seen].every(x=>B.validDyn.has(x)),"all congruences");
 must(B.now<=B.stat&&B.stat<=B.dyn,"order");
 if(B.stat>B.now)staticPenalty++;if(B.dyn>B.stat)dynamicPenalty++;if(bits(B.dyn)>bits(B.stat))dynamicBitPenalty++;if(bits(B.stat)>bits(B.now))currentBitPenalty++;
 if(D.every(x=>x===0)){must(B.stat===B.dyn,"exact coincidence");zeroTolerance++}
 let optimal=0;for(const q of B.validDyn)if(count(q.split(",").map(Number))===B.dyn)optimal++;if(optimal>1)nonunique++;
 // Test every compatible pair: direct merge closure iff it occurs inside some valid congruence.
 let failed=0;
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(!G[i][j]){
  const q=close(range(n),f,i,j),allowed=valid(q,C),literal=[...B.validDyn].some(s=>{let b=s.split(",");return b[i]===b[j]});
  must(allowed===literal,"pair closure iff");compatiblePairTests++;if(!allowed){closureFalse++;failed++}
 }
 decode(B.bestN,t,D,[],false);decode(B.bestS,t,D,f,true);decode(B.bestD,t,D,f,false);
 cases++;
 const {validDyn,...small}=B;
 if(full)rows.push({kind:"finite",label,t,D,f,C,G,dist:U.dist,next:U.next,...small,optimal,failed});
 return {now:B.now,stat:B.stat,dyn:B.dyn,optimal,failed};
}
const tri=solve([[0],[1],[2],[1]],[1],[[1,2,3,0]],"4-cycle triangular targets");
must(tri.now===2&&tri.stat===2&&tri.dyn===4&&tri.failed===4,"triangle example");
const ambiguity=solve([[0],[1],[2]],[1],[[0,1,2]],"incomparable optimal partitions");must(ambiguity.dyn===2&&ambiguity.optimal===2,"nonunique example");
let seed=5332026;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8},ri=n=>rand()%n;
for(let z=0;z<540;z++){
 let n=2+ri(6),m=1+ri(3),d=1+ri(3),t=A(n,()=>A(d,()=>ri(5)-2)),D=A(d,()=>ri(4)),f=A(m,()=>A(n,()=>ri(n)));
 solve(t,D,f,"seeded "+z);
}
// Exhaustive small single-action and ternary scalar output contracts.
for(let z=0;z<27;z++)for(let w=0;w<27;w++){
 const digits=x=>A(3,i=>Math.floor(x/3**i)%3);
 solve(digits(z).map(x=>[x]),[1],[digits(w)],"3-state exhaustive "+z+"/"+w);
}
let graphCases=0;
for(let n=2;n<=5;n++){
 const edges=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)edges.push([i,j]);
 for(let mask=0;mask<(1<<edges.length);mask++){
  const E=edges.filter((_,i)=>mask>>i&1),t=A(n,i=>E.length?E.map(([a,b])=>i===a?0:i===b?2:1):[1]),D=A(t[0].length,()=>1);
  const C=conflict(t,D);for(let i=0;i<n;i++)for(let j=0;j<i;j++){must(C[i][j]===!!E.find(([a,b])=>a===i&&b===j),"encoded graph");edgePass++}
  const r=solve(t,D,[range(n)],"graph "+n+"/"+mask);must(r.now===r.stat&&r.stat===r.dyn,"identity graph");graphCases++;
 }
}
// Cyclic spike family: t(0)=1,t(q)=-1, remaining 0, tolerance 1/2.
// General n,q: conflict graph disjoint cycles; dynamic coset quotients.
let cycles=0,cyclePairs=0,cycleDivisors=0,cycleFormula=0,cycleSmall=0,cycleMaxGap=0,primeCases=0,powerCases=0,cycleColorChecks=0,relaxedPeriodTests=0,relaxedPhaseVisits=0;
function dynamicFormula(n,q){
 let x=n,min=n;
 for(let p=2;p<=x;p++)if(x%p===0){
  let power=1;while(x%p===0){x/=p;power*=p}
  let d=p;while(q%d===0&&d<=power)d*=p;
  if(d<=power)min=Math.min(min,d);
 }
 return min;
}
function constraintsCycle(n,q,exhaustive){
 const t=A(n,i=>[i===0?1:i===q?-1:0]),D=[1],f=[A(n,i=>(i+1)%n)],C=conflict(t,D);
 const g=gcd(n,q),order=n/g,st=order%2?3:2,dynamic=dynamicFormula(n,q);
 let col=A(n,()=>-1);
 for(let i=0;i<g;i++)for(let k=0;k<order;k++)col[(i+k*q)%n]=order%2&&k===order-1?2:k%2;
 must(count(col)===st,"cycle assigned colors");
 // Exact orbit reachability by modular difference, compare actual future pair graph.
 if(exhaustive){
  const {G}=future(C,f,false);
  for(let i=0;i<n;i++)for(let j=0;j<i;j++){
   let expected=(i-j===q||i-j===n-q);must(G[i][j]===expected,"cyclic edge");
   if(expected)must(col[i]!==col[j],"cyclic color");cyclePairs++;
  }
  if(n<=7){const r=solve(t,D,f,"small cycle "+n+"/"+q);must(r.now===2&&r.stat===st&&r.dyn===dynamic,"cycle brute");cycleSmall++}
 }
 let dmin=n;
 for(let d=1;d<=n;d++)if(n%d===0){
  const p=A(n,i=>i%d),ad=valid(p,C);must(invariant(p,f),"coset congruence");
  must(ad===(q%d!==0),"coset range");if(ad)dmin=Math.min(dmin,d);cycleDivisors++;
 }
 must(dmin===dynamic,"prime power formula");cycleFormula++;
 // A finite history-dependent code with deterministic update need not be a canonical quotient.
 // Its eventual cycle length L still must forbid both extreme values in a single phase.
 // Enumerate actual native orbit values along each possible period up through claimed minimum.
 let periodMin=n;
 for(let L=1;L<=dynamic;L++){
  let accepted=true;
  for(let phase=0;phase<L;phase++){
   let start=phase%n,x=start,lo=Infinity,hi=-Infinity;
   do{lo=Math.min(lo,t[x][0]);hi=Math.max(hi,t[x][0]);x=(x+L)%n;relaxedPhaseVisits++}while(x!==start);
   if(hi-lo>1)accepted=false;
  }
  must(accepted===(q%gcd(n,L)!==0),"relaxed cycle orbit");
  if(accepted)periodMin=Math.min(periodMin,L);relaxedPeriodTests++;
 }
 must(periodMin===dynamic,"relaxed dynamic lower bound");
 // independent proper color checks at cycle edges, and odd cycle parity obstruction (odd length).
 for(let i=0;i<n;i++){must(col[i]!==col[(i+q)%n],"edge");cycleColorChecks++}
 if(dynamic===n&&n>2)primeCases++; // full-state cases, not necessarily prime
 if((n&(n-1))===0&&q===n/2)powerCases++;
 cycleMaxGap=Math.max(cycleMaxGap,bits(dynamic)-bits(st));cycles++;
 if(full)rows.push({kind:"cycle",n,q,g,order,now:2,stat:st,dyn:dynamic,staticBits:bits(st),dynamicBits:bits(dynamic),color:col,cosetDivisors:range(n).map(i=>i+1).filter(d=>n%d===0&&q%d!==0)});
}
for(let n=2;n<=44;n++)for(let q=1;q<n;q++)constraintsCycle(n,q,n<=20);
for(const n of [47,53,61,64,81,97,101,127,128,256])for(const q of [...new Set([1,Math.floor(n/2),n-1])])constraintsCycle(n,q,false);
const result={run:533,cases,graphCases,edgePass,pairChecks,pairVisits,wordChecks,witnessSteps,maxWitness,partitionChecks,closureVisits,closureMerges,closureSteps,compatiblePairTests,closureFalse,decoderChecks,updateChecks,graphDP,staticPenalty,dynamicPenalty,dynamicBitPenalty,currentBitPenalty,zeroTolerance,nonunique,cycles,cyclePairs,cycleDivisors,cycleFormula,cycleSmall,cycleMaxGap,fullStateCycleCases:primeCases,powerCases,cycleColorChecks,relaxedPeriodTests,relaxedPhaseVisits,examples:{tri,ambiguity}};
console.log(JSON.stringify(full?{result,rows}:result));
```

## Appendix B — original compact output
```json
{"run":533,"cases":2390,"graphCases":1098,"edgePass":10650,"pairChecks":18308,"pairVisits":25320,"wordChecks":10380,"witnessSteps":1909,"maxWitness":7,"partitionChecks":176171,"closureVisits":15645,"closureMerges":151438,"closureSteps":314900,"compatiblePairTests":7928,"closureFalse":282,"decoderChecks":118141,"updateChecks":12616,"graphDP":245351,"staticPenalty":376,"dynamicPenalty":33,"dynamicBitPenalty":28,"currentBitPenalty":320,"zeroTolerance":55,"nonunique":846,"cycles":976,"cyclePairs":19285,"cycleDivisors":4352,"cycleFormula":976,"cycleSmall":21,"cycleMaxGap":7,"fullStateCycleCases":299,"powerCases":8,"cycleColorChecks":31425,"relaxedPeriodTests":13319,"relaxedPhaseVisits":18272282,"examples":{"tri":{"now":2,"stat":2,"dyn":4,"optimal":1,"failed":4},"ambiguity":{"now":2,"stat":2,"dyn":2,"optimal":2,"failed":0}}}
```
