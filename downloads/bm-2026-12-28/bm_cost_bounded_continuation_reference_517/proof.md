# Run 517 — Exact cost-bounded finite continuation and composable receipts
UTC 2026-12-28 03:00. Priority 01A, equation handbook 1.0. Why: derive why a currently Boolean dashboard can force multiple bits when a receiver is entitled to future actions, and how available effort changes exactly what must be retained. This is a synthetic mathematical ticket model only, not a real audit, production, privacy, retention or release procedure. Native assumptions determine the conclusion; no new universal architecture or security claim. Source: frozen BM V1 SHA-1 595ef7739f513d3dc944f733aca4e80327222636, https://branch-mathematics-bm.github.io/branch-mathematics.html; BM-REF-001/006/015, Run 508 and Run 516. Established baselines: J. Hopcroft, finite automaton minimization (1971), https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf; R. Karp, Reducibility Among Combinatorial Problems (1972), https://doi.org/10.1007/978-3-540-68279-0_8, set covering; E. W. Dijkstra, shortest paths (1959), https://doi.org/10.1007/BF01386390. The following finite quotient, cost and closure are derivations using these ordinary tools, no priority or new complexity class claimed.

## 1 Native system and budget
Let F be the finite set of n names. A state S⊆F indicates unresolved names; declared output Y(S)=1{S≠∅}. Every permitted action mask M_j transforms f_j(S)=S\M_j and consumes fixed nonnegative additive integer cost c_j (possibly zero). All masks are always available; no reopening, adding items, hidden authority, or state-dependent cost. A word w of actions has cost C(w)=sum c_j and union U_w=union of M_j. Its final state is S\U_w; define survivor set V_w=F\U_w. Because closure removes names monotonically and idempotently, repeated masks or duplicate actions cannot improve cost when cost is nonnegative. Any word can be replaced by the corresponding subfamily with no higher cost, and every subfamily is executable in any order. For U⊆F define k(U)=min{sum of c_j over subfamilies with union exactly U}, infinity if none, k(empty)=0. For fixed budget b≥0, the family J_b={U:k(U)≤b}. Includes empty union and free actions, and is nondecreasing with b; it need not be union-closed at fixed budget. Unlimited-budget family is union-closed.

## 2 Coarsest exact receiver and sharp bits
The terminal output after w is 1{S∩V_w≠∅}. Define signature R_b(S)=(1{S\U≠∅}: U∈J_b), ordered by a fixed universe enumeration. A receiver preserving every affordable future terminal output must distinguish every pair of unequal signatures; equal signatures suffice by decoding the coordinate corresponding to the given word's union. Hence N_b=|{R_b(S):S⊆F}| and minimal unrestricted fixed-length binary width ceil(log2 N_b). For continuation, if R_b(S)=R_b(T), applying a common action M of cost c≤b gives R_(b−c)(S\M)=R_(b−c)(T\M): any affordable successor word becomes a legal prefixed word of total cost ≤b. Thus exact reduced update exists across the remaining-budget layers, not just a terminal query. Budget is known to the receiver or separately retained; this is not a minimum total width including unknown budget, history, original names or authority state. At b=0, zero-cost actions still count and can require >1 bit even though current output Boolean. N_b monotone because more signatures refine classes. Discontinuous increases only at finite k(U) values.

## 3 Exact minimum distinguishing cost
Define D(S,T)=min{C(w):Y(S\U_w)≠Y(T\U_w)}, infinity if no word. Then S,T are equivalent under b iff D(S,T)>b. Let K_i(T)=minimum cost of a subfamily of masks all avoiding i whose union contains T. If T empty cost zero; if impossible infinity. The exact formula is
D(S,T)=min( min_{i∈S\T} K_i(T), min_{i∈T\S} K_i(S) ).
Here min empty=∞. Proof: any distinguishing word makes one state empty, say T\U=∅, and leaves some i∈S\U. Necessarily i∉T, every used mask avoids i, and their union covers T. Thus its cost is at least candidate K_i(T). Conversely every cover achieving K_i(T) empties T while keeping i in S, yields different outputs. Symmetry handles the other orientation. This is weighted set cover on the names to be removed while protecting one witness. The ordinary minimum set cover problem is a special case: protect a new name i that appears in no mask, take S=T∪{i} for target universe T and masks from the given cover instance; then D(S,T) is exactly min cover cost. Thus general integer budget decision D≤b is NP-complete (unit-cost set cover reduction; certificate action subset), not a claimed polynomial algorithm. For n small exact dynamic program suffices: initialize d(empty)=0, others infinity, for permitted mask M take d_new(U)=min(d_old(U), min_{V:V∪M=U} d_old(V)+c(M)). K_i(T)=min_{U⊇T}d(U) after masking out actions containing i. Complexity O(n m 2^n + n 3^n) for all witness covers including explicit superset query, plus O(n 4^n) to materialize all pair costs; faster superset-min transform optional. Shortest paths in pair states also exact: any strict transition decreases total number of pending names; nonnegative self loops irrelevant. At Y unequal, distance 0; otherwise D(S,T)=min over strict actions of c+D(S\M,T\M). This DAG recurrence independently confirms the cover formula. Distances satisfy D(S,T)≥min(D(S,V),D(V,T)): if a word distinguishes S,T, one of its two comparisons with V must differ. This reverse triangle inequality including ∞ shows budget equivalence is transitive. It is not a conventional metric (larger means harder to distinguish, D(S,S)=∞).

## 4 When are all names forced?
All 2^n states are separated within b iff J_b includes F\{i} for every i. Sufficiency: corresponding survivor singleton reads membership of i. Necessity: full F vs F\{i} can only differ when survivor is exactly {i}, because any other remaining name keeps both nonempty. Thus full-separation budget b*=max_i k(F\{i})=max_i K_i(F\{i}). Infinity if one singleton unreachable. A lower class count can still require n bits: rounding depends on N_b, not on whether full state separation holds. For n=1 formula works with b*=0.

## 5 Composable canonical receipt
Define
cl_b(S)= intersection of U∈J_b such that S⊆U,
with intersection over empty family = F. Each such U contains S so cl_b extensive, and for any U∈J_b, S⊆U iff cl_b(S)⊆U. Consequently R_b(cl_b(S))=R_b(S). If R_b(S)=R_b(T), the same U contain S and T, so cl_b(S)=cl_b(T); conversely equal closures yield equal signatures. cl_b is idempotent and monotone, and is the unique maximal representative of its equivalence class (contains every T in class). This is an ordinary closure operator on a finite set. Because nonempty flag on a union is Boolean OR, R_b(S∪T)=R_b(S)∨R_b(T) componentwise. Hence at common budget and common native laws, cl_b(S∪T)=cl_b(cl_b(S)∪cl_b(T)), proving a lawful union merge of abstract receipts; neither disjoint storage nor independent actions assumed for this particular set-union task. Idempotent merge is not raw count addition and does not authorize real record deletion. Intersection generally not preserved: all-close-only, two distinct nonempty singleton states share one receipt, their intersection empty versus a singleton intersected with itself nonempty. Raw set difference likewise not allowed except declared masks with tracked budget.

## 6 Worked example: what actually forces 1, 3, 4 bits?
Let F={A,B,C,D}, available masks AB, AC, BD, CD cost one each (bits A=1,B=2,C=4,D=8). At budget zero exactly 2 classes/1 bit. Budget one tests all, plus survivor complements CD,BD,AC,AB; exact 10 classes/4 bits; singleton readout not yet possible. Budget two reaches all singleton survivors by pairs: to keep A use BD and CD; to keep B use AC and CD; to keep C use AB and BD; to keep D use AB and AC. Thus full 16 classes/4 bits. Full access is stronger but does not increase rounded width. Remove AB: unrestricted tests determined by a, a∨c, b, b∨d; each pair has 3 values, jointly nine. At budget one only 7 classes/3 bits, at budget two 9/4 bits, then saturation; full separation impossible. If cost of CD rises to four, budget 1 has 7/3 bits, 2 has 9/4, 4 has 12/4, and 5 has 16/4; full-separation budget rises from 2 to 5. All-close-only has two classes for every budget, not one bit per name. With three names, close A/B at zero cost, C at one, budget zero already has five classes/3 bits (if C pending, all tests red; if C absent, each A/B combination distinct); at one all 8 classes/3 bits. These counts are exact finite contracts, not expected real usage. A finite budget cannot be used as a proof of equivalence when actual future permits more.

## 7 Implementation and independent verification
Node standard JS, deterministic exhaustive 3-name assignments for all seven nonempty masks independently absent,0,2 and absent,1,3 (2187+2187), 256 assignments absent,0,1,2 on four named masks, 256 seeded six-mask families with costs 0..4, five explicit worked contracts. 4,891 fixtures; some examples intentionally overlap exhaustive families. Compare exact protected-cover subset DP, literal action-subfamily union enumeration, and independent pair-state shortest-path DAG. 412,096 pair cost comparisons (344,468 finite with reconstructed literal witness, 67,628 infinite); 175,085 subfamily unions, 138,024 cover minima, 1,623,232 budget-order signature/canonical representative tests, 1,012,394 legal prefix updates, 1,623,232 join checks, 165,784 closure checks, 15,189 singleton comparisons, 4,353,536 reverse-triangle comparisons. Each budget examined at all critical reachable costs plus 0 and sum of costs; all intermediate integers share preceding critical signature, and prefix check uses actual remaining b−c even when noncritical. Raw records contain exact union costs, protected-cover minima, pair distances, thresholds and budget partitions/closures, null means ∞. 4891 top-level records, 3,154,383 ASCII/UTF-8 bytes full output. This integrates independent monotone mask precheck into a stronger budgeted theorem. Standard finite automaton, closure, and set-cover comparison, no asymptotic empirical superiority claim.
Run node replay.js ; full node replay.js --full. 

```js
"use strict";
const full=process.argv.includes("--full"), rows=[], c={contracts:0,subfamilies:0,coverDP:0,pairs:0,finite:0,infinite:0,witnesses:0,budgetPairs:0,budgetClasses:0,transitionChecks:0,joinChecks:0,closureChecks:0,singletonChecks:0,fullFinite:0,zeroBudgetNontrivial:0,triangleChecks:0};
const INF=1e9, check=(x,m)=>{if(!x)throw Error(m)}, bits=x=>Math.ceil(Math.log2(x)), enc=x=>x===INF?null:x;
let hist={}, examples={};
function run(n,A,tag){
 const N=1<<n, F=N-1, L=A.length;let union=Array(N).fill(INF), choice=Array(N).fill(-1);
 // Independent loop over every action subfamily, no repeated actions.
 for(let w=0;w<2**L;w++){let u=0,k=0;for(let j=0;j<L;j++)if(w>>j&1){u|=A[j][0];k+=A[j][1]}if(k<union[u]){union[u]=k;choice[u]=w}c.subfamilies++}
 // Cost to cover each target while retaining named witness i, using 0/1 mask DP, then minimum among covering supersets.
 let covers=[];for(let i=0;i<n;i++){let d=Array(N).fill(INF);d[0]=0;for(const [m,k] of A)if(!(m>>i&1)){let q=d.slice();for(let u=0;u<N;u++)if(d[u]<INF)q[u|m]=Math.min(q[u|m],d[u]+k);d=q}let a=d.map((_,T)=>{let z=INF;for(let U=0;U<N;U++)if((U&T)===T)z=Math.min(z,d[U]);c.coverDP++;return z});covers.push(a)}
 // Pair-state shortest path oracle: strict progress down subset order, self edges never useful (costs >=0).
 let D=Array.from({length:N},()=>Array(N).fill(INF)), W=D.map(row=>row.map(()=>-1));
 for(let s=0;s<N;s++)for(let t=0;t<N;t++){if(!s!==!t){D[s][t]=0;continue}for(let j=0;j<L;j++){const [m,k]=A[j], u=s&~m,v=t&~m;if(u===s&&v===t)continue;let q=D[u][v];if(q<INF&&q+k<D[s][t]){D[s][t]=q+k;W[s][t]=j}}}
 let comp=[];
 for(let s=0;s<N;s++)for(let t=0;t<N;t++){let best=INF;for(let i=0;i<n;i++){if((s&~t)>>i&1)best=Math.min(best,covers[i][t]);if((t&~s)>>i&1)best=Math.min(best,covers[i][s])}
 let brute=INF,bu=-1;for(let u=0;u<N;u++)if((!(s&~u)!==!(t&~u))&&union[u]<brute){brute=union[u];bu=u}
 check(best===D[s][t]&&brute===best,"three cost solvers");c.pairs++;if(best<INF){c.finite++;let a=s,b=t,k=0,used=0;while(!a===!b){let j=W[a][b];check(j>=0,"witness exists");let [m,cost]=A[j];a&=~m;b&=~m;k+=cost;used++;check(used<=2*n,"strict path")}check(k===best&&choice[bu]>=0,"cost witness");c.witnesses++}else c.infinite++;
 comp.push(enc(best))}
 let bmax=A.reduce((s,x)=>s+x[1],0);let B=[...new Set([0,bmax,...union.filter(x=>x<INF)])].sort((a,b)=>a-b), bud=[];
 // Full separation threshold by singleton survivor costs and direct maximum pair cost.
 let threshold=Math.max(...Array.from({length:n},(_,i)=>union[F^(1<<i)]));
 let direct=0;for(let s=0;s<N;s++)for(let t=0;t<N;t++)if(s!==t)direct=Math.max(direct,D[s][t]);
 check(threshold===direct,"all-state threshold");if(threshold<INF)c.fullFinite++;
 // Prove only pair full vs missing one detects singleton, check literal.
 for(let i=0;i<n;i++){check(D[F][F^(1<<i)]===union[F^(1<<i)],"singleton");c.singletonChecks++}
 // Exhaustive strong reverse triangle: D(s,t)>=min(D(s,u),D(u,t)). Allows zero and infinity.
 for(let s=0;s<N;s++)for(let t=0;t<N;t++)for(let u=0;u<N;u++){check(D[s][t]>=Math.min(D[s][u],D[u][t]),"reverse triangle");c.triangleChecks++}
 const sig=(s,b)=>union.map((q,u)=>q<=b?+(!!(s&~u)):"-").join("");
 let prev=0;
 for(let b of B){let labels=Array.from({length:N},(_,s)=>sig(s,b)), classes=new Set(labels).size, maxRep=labels.map((v,s)=>{let closed=F;for(let u=0;u<N;u++)if(union[u]<=b&&!(s&~u))closed&=u;return closed}), ids=new Map();let numeric=labels.map(v=>{if(!ids.has(v))ids.set(v,ids.size);return ids.get(v)});
 check(classes>=prev&&(classes===N)===(b>=threshold),"refinement/saturation");prev=classes;c.budgetClasses++;if(b===0&&classes>2)c.zeroBudgetNontrivial++;
 for(let s=0;s<N;s++){check((s&maxRep[s])===s&&maxRep[maxRep[s]]===maxRep[s]&&labels[maxRep[s]]===labels[s],"closure");c.closureChecks++;
 for(let t=0;t<N;t++){let equal=labels[s]===labels[t];check(equal===(D[s][t]>b),"budget equivalence");check(equal===(maxRep[s]===maxRep[t]),"canonical root");c.budgetPairs++;
 let r=s|t;check(maxRep[r]===maxRep[maxRep[s]|maxRep[t]],"join");c.joinChecks++;
 if(equal){for(let [m,k] of A)if(k<=b){check(D[s&~m][t&~m]>b-k,"continuation");c.transitionChecks++}}
 }}
 bud.push([b,classes,bits(classes),numeric,maxRep])}
 c.contracts++;hist[tag]=(hist[tag]||0)+1;let record={tag,n,A,union:union.map(enc),cover: covers.map(a=>a.map(enc)),D:comp,threshold:enc(threshold),bud};if(full)rows.push(record);return record;
}
for(const [tag,choices] of [["allAbsent_0_2",[-1,0,2]],["allAbsent_1_3",[-1,1,3]]]){for(let base=0;base<3**7;base++){let w=base,A=[];for(let m=1;m<=7;m++){let cost=choices[w%3];w=Math.floor(w/3);if(cost>=0)A.push([m,cost])}run(3,A,tag)}}
for(let f=0;f<4**4;f++){let w=f,A=[];for(let m of [3,5,10,12]){let v=w%4;w=Math.floor(w/4);if(v)A.push([m,v-1])}run(4,A,"fourNamedMasks")}
let seed=170122;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let k=0;k<256;k++){let A=[],pool=Array.from({length:15},(_,i)=>i+1);for(let j=0;j<6;j++){let m=pool.splice(rand(pool.length),1)[0];A.push([m,rand(5)])}run(4,A,"seededSixMasks")}
examples.four=run(4,[[3,1],[5,1],[10,1],[12,1]],"example");
examples.three=run(4,[[5,1],[10,1],[12,1]],"example");
examples.allClose=run(4,[[15,1]],"example");
examples.zeroCost=run(3,[[1,0],[2,0],[4,1]],"example");
examples.expensive=run(4,[[3,1],[5,1],[10,1],[12,4]],"example");
console.log(JSON.stringify({run:517,counts:c,groups:hist,examples:Object.fromEntries(Object.entries(examples).map(([k,v])=>[k,{A:v.A,threshold:v.threshold,budgetWidths:v.bud.map(r=>r.slice(0,3))}])),...(full?{rows}:{})}));
```

```json
{
  "run": 517,
  "counts": {
    "contracts": 4891,
    "subfamilies": 175085,
    "coverDP": 138024,
    "pairs": 412096,
    "finite": 344468,
    "infinite": 67628,
    "witnesses": 344468,
    "budgetPairs": 1623232,
    "budgetClasses": 18403,
    "transitionChecks": 1012394,
    "joinChecks": 1623232,
    "closureChecks": 165784,
    "singletonChecks": 15189,
    "fullFinite": 2625,
    "zeroBudgetNontrivial": 2354,
    "triangleChecks": 4353536
  },
  "groups": {
    "allAbsent_0_2": 2187,
    "allAbsent_1_3": 2187,
    "fourNamedMasks": 256,
    "seededSixMasks": 256,
    "example": 5
  },
  "examples": {
    "four": {
      "A": [
        [
          3,
          1
        ],
        [
          5,
          1
        ],
        [
          10,
          1
        ],
        [
          12,
          1
        ]
      ],
      "threshold": 2,
      "budgetWidths": [
        [
          0,
          2,
          1
        ],
        [
          1,
          10,
          4
        ],
        [
          2,
          16,
          4
        ],
        [
          4,
          16,
          4
        ]
      ]
    },
    "three": {
      "A": [
        [
          5,
          1
        ],
        [
          10,
          1
        ],
        [
          12,
          1
        ]
      ],
      "threshold": null,
      "budgetWidths": [
        [
          0,
          2,
          1
        ],
        [
          1,
          7,
          3
        ],
        [
          2,
          9,
          4
        ],
        [
          3,
          9,
          4
        ]
      ]
    },
    "allClose": {
      "A": [
        [
          15,
          1
        ]
      ],
      "threshold": null,
      "budgetWidths": [
        [
          0,
          2,
          1
        ],
        [
          1,
          2,
          1
        ]
      ]
    },
    "zeroCost": {
      "A": [
        [
          1,
          0
        ],
        [
          2,
          0
        ],
        [
          4,
          1
        ]
      ],
      "threshold": 1,
      "budgetWidths": [
        [
          0,
          5,
          3
        ],
        [
          1,
          8,
          3
        ]
      ]
    },
    "expensive": {
      "A": [
        [
          3,
          1
        ],
        [
          5,
          1
        ],
        [
          10,
          1
        ],
        [
          12,
          4
        ]
      ],
      "threshold": 5,
      "budgetWidths": [
        [
          0,
          2,
          1
        ],
        [
          1,
          7,
          3
        ],
        [
          2,
          9,
          4
        ],
        [
          4,
          12,
          4
        ],
        [
          5,
          16,
          4
        ],
        [
          7,
          16,
          4
        ]
      ]
    }
  }
}
```
