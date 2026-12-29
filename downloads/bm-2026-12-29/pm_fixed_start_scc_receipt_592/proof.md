# Run 592 — Fixed-start Passport receipt cardinality on directed replacement graphs

Date: 2026-12-29 UTC. Status: exact finite reporting theorem, independently replayed. Staged for the next public research release. No physical or authorization claim.

## Why this boundary matters
Run 589 counted the minimal future-behavior receipt over all logically valid restored history states. But a system initialized once from known history cannot reach all those states. Its true receiver needs a different cardinality. We derive that cardinality from the directed graph and initial condition, rather than choosing two, three or four bits by analogy. This is a specialization of finite-state reachability and minimization, not an assertion that BM invented graph theory. Frozen BM V1 §§2–6 and 9 provide the structural interface; the precise typed Passport contract is Run 589.

## Contract and inherited quotient
A fixed directed graph G=(V,E), m≥1, has installed revision r, hold bit o∈{0,1}, and ever-opened set H⊆V. Valid means o=1 implies r∈H. Open always succeeds and sets o=1, H←H∪{r}; Close always succeeds and sets o=0. Replace(s) succeeds iff o=0 and (r,s)∈E; otherwise denied with unchanged state. Queries Q=HOLD if o=1 else r, and J=1 if r∈H else 0. Command status observable. The fixed initial tuple (r₀,o₀,H₀) is valid and known to encoder and decoder; H₀ is not passed as an unknown input. No record deletion, changing graph, timestamps, full-history audit, authentication, or actual hardware release.

Let R(r) be the set of vertices reachable from r, including r. Run 589 established that the future quotient is (r,o,K), K=H∩R(r). For clarity, proof: legal replacement has R(s)⊆R(r), so its next K is K∩R(s), Open adds r and Close changes o. Commands and readings are determined by this tuple. Distinct holds distinguished by Q, distinct revisions by Q after Close if necessary; distinct K at the same r,o distinguished by moving without opening to any differing reachable label and reading J. This is both sufficiency and necessity, including adaptive requests. Restricting to reachable concrete states from a fixed initial condition does not change these distinctions; every continuation remains inside that reachable domain.

## Exact reachable quotient (new derived specialization)
Let C be a strongly connected component (SCC), equivalence under mutual directed reachability. For any r∈C, R(r)=R(C). Let C be reachable from r₀, meaning any vertex of C can be reached from r₀ (hence every vertex of C can). Define F=K∖H₀. Then the exact set of reachable quotient states with current r∈C is

  K=(H₀∩R(C))∪F,  F⊆C∖H₀,
  o∈{0,1},  o=1 ⇒ r∈K.

Necessity: H contains H₀ and labels opened since initialization. A new label s that remains in K must have been visited earlier on a legal walk to r, so s→r. K membership also says r→s, hence s∈C. No downstream vertex outside C can have been newly opened and still be reachable from current r; any earlier upstream record is irrelevant to the specified future query. This leaves exactly the initial fixed downstream records and the freely chosen new records within C.

Sufficiency: Close first if initially held; reach some vertex of C without Open. Inside C a directed walk can visit every vertex of F since every pair is mutually reachable. At each requested new label Open and Close; visiting other labels alone does not add a record. End at any chosen r∈C, ready, possibly using additional replacements inside C. The resulting K is precisely the displayed formula. If a held state is desired and r∈K, Open at r leaves membership unchanged. The initial o₀ therefore does not affect the reachable quotient set for a fixed valid r₀,H₀. This argument also works for an isolated vertex and an empty F.

## Count, width, and construction
For each reachable component let c=|C|, k=|C∩H₀|, z=c−k. At an already recorded r∈H₀ there are 2^z choices of F, each with two hold states. At a new r∉H₀ there are 2^z ready choices and 2^(z−1) held choices (r required in F). Summing over r in C gives

  N_C = k·2^(z+1) + 3z·2^(z−1),

where the second term is defined to be zero at z=0. In particular N_C=2c if H₀ includes C. The exact total N_fixed=Σ_{C reachable} N_C. A fixed-length binary Seed/receipt needs b_fixed=ceil(log₂ N_fixed) bits: fewer cannot separate N_fixed pairwise distinguishable classes, while contiguous indexing attains the bound. This is an exact coding theorem about the promised outputs, not an arbitrary encoding choice or universal security certificate.

Direct reversible rank code. Put reachable SCCs in a canonical order, revisions in each SCC in canonical order, and free labels U=C∖H₀ also in canonical order. For each r reserve L_r=2^z + 2^(z−1_{r∈U}) codes, and let O_r be the cumulative sum of earlier block lengths. Define pack(F,U) as the integer whose ordered binary digits report each label's membership; a packed subset of U has 2^|U| possible values. A ready state has code O_r+pack(F,U). A held state has code O_r+2^z+pack(F,U∖{r}). If r∈U, add it back on held decode; if r∈H₀ it is already known. Inverse: locate r by offsets, distinguish ready/held by the 2^z threshold, invert packed bits, reconstruct K=(H₀∩R(r))∪F. Codes ≥N_fixed are invalid. This is executable indexing, not a hash. After a command decode, use the exact Run 589 update, then re-encode under the same initial condition. No whole concrete ledger is needed for reporting, but separate audit storage can retain it.

## Known-empty initialization and comparison
For H₀=∅ (therefore ready), k=0,z=c, so N_fixed=Σ_{reachable C}3c·2^(c−1). In an acyclic graph all SCCs are singletons, N_fixed=3|R(r₀)| regardless of the number of distinct paths. All-valid Run 589 count is N_all=Σ_{r∈V}3·2^(|R(r)|−1), a different domain. Since fixed reachable quotient states form a subset, N_fixed≤N_all and b_fixed≤b_all. This does not say a system initialized with unknown history has the same small receipt: distinct possible initial histories must be combined and distinguished.

Worked chain A→B→C, known ready at A, H₀=∅: each component has 3 states (ready-unopened, ready-opened, held-opened), so 9 classes, 4 bits, not 21 classes/5 bits for all restored states. Concrete records reached earlier may still differ, but cannot be requested by this graph. At A in an edgeless graph the fixed count is 3 (2 bits) even with many disconnected labels; all-valid m=3 gives 9 (4 bits). In a strongly connected 3-label graph, known empty gives 36 classes/6 bits, equal to all-valid. For an m-label directed chain from its first vertex, N_fixed=3m while N_all=3(2^m−1). Thus logarithmic fixed width vs linear all-valid width, with no timing claim. A chain of four has 12 classes/4 bits versus 45/6 bits restored; a chain of two has 6/3 bits whereas isolated fixed vertex requires 2 bits. Strong connectivity alone does not force full prior-history cost if some initial labels are already known opened: with three strongly connected labels and H₀=V, N_fixed=6/3 bits.

## External comparison and boundaries
Ordinary strongly connected components and condensation DAGs provide the graph fact; conventional deterministic machine minimization is independent baseline, as in J. Hopcroft, 1971, An n log n algorithm for minimizing states in a finite automaton (https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf), previously pinned in Run 589. The closed form replaces exponential ledger enumeration by SCC reachability and arithmetic; SCC discovery and reachable-component selection are linear in graph size with ordinary adjacency lists, while computing all R(r) for the actual decoder can use graph traversals or condensation reachability. Integer lengths may grow exponentially in cardinality but their binary representation has O(m+log m) bits. No benchmark or superiority over optimized minimization implementation; this is an exact specialization for a particular contract.

Graph changes can make discarded history relevant; hidden starting H₀, graph mutation, removal of records, count/time queries, audit, or different authorization rules invalidate the stated count. A typed report cannot authorize work, replace a ledger, or establish physical compatibility. Do not claim that arbitrary data compress to this width. The positive result is precise initial-state-dependent memory, and the negative result is lack of a universal width. Proof is general, replay finite.

## Reproducible exact checks
Execute the standalone JavaScript with Node: default outputs compact summary, --full outputs every graph group's explicit graph, reachability masks, independently determined SCCs, all-valid class count, initial fixtures, concrete and behavioral counts, width, and canonical projected code table. The code generates the full logically valid concrete ledger and observable transition table; determines transitive reach via DFS and SCC via separate Kosaraju traversal; independently partitions concrete states by repeated observable output and command-status refinement, verifies bijection to the Run 589 quotient, then concrete BFS from each tested initial tuple. Compare actual reachable classes against the formula, direct rank indexing, all reachable quotient states, and every transition closure. All checks exact finite integer/bitmask assertions; program deliberately bounds graphs to ≤6 vertices; mathematical theorem does not depend on JS bitwise width. Exhaust all loopless graphs m≤3 and all valid initial states; all loopless graphs m=4 and empty ready starts; 20 reproducibly seeded graphs each m=4,5,6 with selected valid initial states. Reflexive self-loop edges do not add new reachable states, but are not tested. 9,914,714 assertions, 4225 graph groups, 21139 initial fixtures, 943656 reachable receipt instances; full output 5350555 ASCII bytes including final newline. The histogram compares fixed vs all-valid width on tested fixtures (not a population estimate).

```js
"use strict";
const full=process.argv.includes("--full"), raw=[], hist={}, samples={};
let checks=0, graphs=0, starts=0, reachedStates=0, receiptStates=0, refinementRounds=0, codecChecks=0;
function assert(x,msg){checks++;if(!x)throw Error(msg);}
function pop(x){let k=0;for(;x;x&=x-1)k++;return k;}
function graph(n,bits){let G=Array.from({length:n},()=>[]),i=0;for(let r=0;r<n;r++)for(let s=0;s<n;s++)if(r!==s){if(bits&(1<<i))G[r].push(s);i++;}return G;}
function run(G,label,mode){
 const n=G.length, M=1<<n, all=M-1, stepN=n+2;graphs++;
 // Full valid physical ledger, independent explicit transition table.
 const states=[], ix=new Map(), key=(r,o,h)=>((r*2+o)*M+h);
 for(let r=0;r<n;r++)for(let o=0;o<2;o++)for(let h=0;h<M;h++)if(!o||(h&(1<<r))){ix.set(key(r,o,h),states.length);states.push([r,o,h]);}
 const T=states.map(([r,o,h])=>Array.from({length:stepN},(_,a)=>{
  let nr=r,no=o,nh=h,ok=1;
  if(a===0){no=1;nh|=1<<r;}
  else if(a===1){no=0;}
  else if(o||!G[r].includes(a-2))ok=0;else nr=a-2;
  return [ix.get(key(nr,no,nh)),ok];
 }));
 // Reachable masks from graph closure; independent SCC via Kosaraju DFS.
 const R=G.map((_,r)=>{let mask=1<<r,todo=[r];while(todo.length){let v=todo.pop();for(const s of G[v])if(!(mask&(1<<s))){mask|=1<<s;todo.push(s);}}return mask;});
 const rev=G.map(()=>[]);G.forEach((a,r)=>a.forEach(s=>rev[s].push(r)));
 let seen=0, order=[];function dfs(r){if(seen&(1<<r))return;seen|=1<<r;for(const s of G[r])dfs(s);order.push(r);}
 G.forEach((_,r)=>dfs(r));seen=0;let C=[],comp=Array(n);
 function back(r,arr){if(seen&(1<<r))return;seen|=1<<r;arr.push(r);for(const s of rev[r])back(s,arr);}
 for(const r of order.reverse())if(!(seen&(1<<r))){let arr=[];back(r,arr);arr.sort((a,b)=>a-b);C.push(arr);}
 C.sort((a,b)=>a[0]-b[0]);C.forEach((arr,i)=>arr.forEach(r=>comp[r]=i));
 for(let r=0;r<n;r++)for(let s=0;s<n;s++)assert((comp[r]===comp[s])===!!((R[r]&(1<<s))&&(R[s]&(1<<r))),"SCC");
 // Independent deterministic Moore refinement: observable status, revision,
 // current history bit and command success indications.
 let cls=states.map(([r,o,h])=>(o?n:r)*2+Number(!!(h&(1<<r))));
 for(;;){const dict=new Map();let nxt=states.map((_,i)=>{const sig=JSON.stringify([cls[i],...T[i].map(([j,ok])=>[ok,cls[j]])]);if(!dict.has(sig))dict.set(sig,dict.size);return dict.get(sig);});refinementRounds++;if(new Set(cls).size===dict.size){cls=nxt;break;}cls=nxt;}
 const Q=states.map(([r,o,h])=>key(r,o,h&R[r]));
 const q2c=new Map(),c2q=new Map();
 for(let i=0;i<states.length;i++){let q=Q[i],c=cls[i];if(!q2c.has(q))q2c.set(q,c);if(!c2q.has(c))c2q.set(c,q);assert(q2c.get(q)===c&&c2q.get(c)===q,"future quotient");}
 const allValid=R.reduce((sum,mask)=>sum+3*2**(pop(mask)-1),0);assert(q2c.size===allValid,"all-valid count");
 let fixtures=[];
 for(let i=0;i<states.length;i++){
  const [r0,o0,h0]=states[i];if(mode==="empty"&&(h0||o0))continue;
  if(mode==="selected" && ((h0*31+r0*7+o0*13)%11!==0 && h0!==0 && h0!==all))continue;
  // Independent concrete reachability; never prune actual H.
  const visited=new Set([i]),todo=[i];for(let j=0;j<todo.length;j++)for(const [next] of T[todo[j]])if(!visited.has(next)){visited.add(next);todo.push(next);}
  const actual=new Set(todo.map(j=>Q[j])), behavioral=new Set(todo.map(j=>cls[j]));
  // Canonical enumeration: SCC, revision, then ready before held,
  // then ascending extra-mask integer. This is a rank codec, not a probabilistic hash.
  let predicted=[],formula=0;
  for(const arr of C){if(!(R[r0]&(1<<arr[0])))continue;
    const cm=arr.reduce((v,r)=>v|(1<<r),0), free=cm&~h0, z=pop(free),k=arr.length-z;
    formula+=k*2**(z+1)+(z?3*z*2**(z-1):0);
    function pack(mask,selection){let v=0,j=0;for(let s=0;s<n;s++)if(selection&(1<<s)){if(mask&(1<<s))v|=1<<j;j++;}return v;}
    for(const r of arr){
      const base=predicted.length;
      for(let o=0;o<2;o++)for(let f=0;f<M;f++)if((f&free)===f){
        const K=(h0&R[r])|f;if(o&&!(K&(1<<r)))continue;
        const selection=o?free&~(1<<r):free;
        const rank=base+(o?2**z:0)+pack(f,selection);
        assert(rank===predicted.length,"direct offset rank");
        predicted.push(key(r,o,K));
      }
    }
  }
  assert(formula===predicted.length,"formula count");assert(actual.size===formula&&behavioral.size===formula,"fixed count");
  assert(new Set(predicted).size===formula,"codec injective");
  const enc=new Map(predicted.map((x,j)=>[x,j])), w=Math.ceil(Math.log2(formula));
  for(let j=0;j<predicted.length;j++){assert(actual.has(predicted[j]),"reachable quotient");assert(enc.get(predicted[j])===j&&j<2**w,"roundtrip");codecChecks++;}
  for(const j of todo)for(const [next] of T[j]){assert(enc.has(Q[next]),"closed transitions");}
  starts++;reachedStates+=todo.length;receiptStates+=formula;
  const delta=Math.ceil(Math.log2(allValid))-w;hist[delta]=(hist[delta]||0)+1;
  fixtures.push({start:[r0,o0,h0],concreteCount:todo.length,behaviorCount:behavioral.size,formula,width:w,codes:predicted});
  if(n===3&&mode==="all"&&h0===0&&o0===0&&r0===0){if(G[0].join()==="1"&&G[1].join()==="2"&&!G[2].length)samples.chain={formula,width:w,allValid,G};if(G.every(a=>a.length===2))samples.complete={formula,width:w,allValid,G};if(G.every(a=>!a.length))samples.edgeless={formula,width:w,allValid,G};}
 }
 raw.push({label,G,R,C,allValid,fixtures});
}
for(let n=1;n<=4;n++)for(let b=0;b<2**(n*(n-1));b++)run(graph(n,b),"exhaustive-"+n+"-"+b,n<=3?"all":"empty");
let seed=592;function rng(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed;}
for(let n=4;n<=6;n++)for(let t=0;t<20;t++){let G=Array.from({length:n},()=>[]);for(let r=0;r<n;r++)for(let s=0;s<n;s++)if(r!==s&&(rng()>>>28)<(t%8+2))G[r].push(s);run(G,"seeded-"+n+"-"+t,"selected");}
const summary={run:592,checks,graphs,starts,reachedStates,receiptStates,refinementRounds,codecChecks,bitSavingsHistogram:hist,samples,fullGroups:raw.length};
console.log(JSON.stringify(full?{summary,groups:raw}:summary));
```

## Original compact output
```json
{"run":592,"checks":9914714,"graphs":4225,"starts":21139,"reachedStates":1058448,"receiptStates":943656,"refinementRounds":17784,"codecChecks":943656,"bitSavingsHistogram":{"0":8820,"1":3671,"2":3653,"3":2082,"4":1888,"5":771,"6":165,"7":68,"8":21},"samples":{"edgeless":{"formula":3,"width":2,"allValid":9,"G":[[],[],[]]},"chain":{"formula":9,"width":4,"allValid":21,"G":[[1],[2],[]]},"complete":{"formula":36,"width":6,"allValid":36,"G":[[1,2],[0,2],[0,1]]}},"fullGroups":4225}
```
