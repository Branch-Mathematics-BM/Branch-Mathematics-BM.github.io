# Run 595 — Capped Passport history: exact fixed-start receipt and initial-hold exception

Date: 2026-12-29 UTC. Status: exact finite reporting theorem, reproduced by exhaustive bounded machines. Staged, not yet published. No authorization or physical claim.

## Why test this
Run 592 retained whether a revision had ever been opened; an idempotent membership record meant the initial hold bit did not change reachable class cardinality. A counter of completed opening transitions is a different receiver. Does its width follow merely from caps or must the initial phase be counted? We derive from the contract, not from sampled patterns. Frozen BM V1 §§2–6,9 supply the typed execution interface; Runs 589/592 supply the directed replacement baseline. No claim that graph reachability or finite-state minimization is novel.

## Contract
Fixed finite directed graph G=(V,E), installed revision r, hold bit o, per-revision count h_v in {0,...,M_v}, integer M_v≥1. Valid: o=1 implies h_r≥1. Open succeeds; if ready, increases h_r to min(M_r,h_r+1) and sets hold, else unchanged. Close succeeds and clears hold. Replace(s) succeeds iff ready and (r,s)∈E; denied otherwise, unchanged. Queries Q=HOLD if o=1 else r, J=h_r. All command outcomes are observable. Counts are capped event counts, not time or unbounded history. No reset, deletion, changing graph, identity/authentication, or actual authorization. Encoder and decoder know graph and caps; fixed-start variant also knows the valid initial tuple (r₀,o₀,h⁰).

## All valid restored states
Write R(r) for reachable revisions including r. The exact future equivalence is equality of (r,o,h restricted to R(r)). Sufficiency: after a legal replacement R(s)⊆R(r), so retain only that set; Open updates h_r if ready; Close changes hold; status and readings determined by the retained tuple. Necessity: Q detects differing hold; Close then Q detects differing revision; at identical r,o move to any different retained count without Open (Close first if necessary), then J exposes it. Thus no further quotient exists, even with adaptive queries. Valid ready has M_r+1 choices of local count; held has M_r choices, other retained counters free. Hence
N_all=Σ_r (2M_r+1) Π_{s∈R(r)\{r}}(M_s+1).
A fixed width binary receipt needs and can attain b_all=ceil(log₂ N_all). This is counting distinguishability, not arbitrary assignment of bits.

## Fixed known initial tuple: reachability theorem
Let C be any SCC reachable from r₀, c=|C|, and r∈C. Since all increments are local and nondecreasing, any newly incremented label s visible from r must be on a past legal walk to r and reachable from r; s therefore lies in C. All visible labels outside C retain their initial counts; the upstream counts may differ but are unobservable. For ready states every tuple h_v∈[h⁰_v,M_v] on C is independently attainable. Construct: Close first if initially held, walk to C with no Open, visit each target in C in any order using directed paths inside C. Apply the desired number of Open/Close cycles there, never at intermediate labels unless desired, and finish at r ready. Saturation does not prevent reaching any integer in the interval.

A regular held state must have entered hold from ready at its current revision via Open. Thus h_r≥min(M_r,h⁰_r+1). Conversely any such tuple is attainable by first constructing a ready predecessor: for h_r<M_r take h_r−1; for h_r=M_r take max(h⁰_r,M_r−1). Both are in the ready interval and produce the desired count after final Open. Every other count is arbitrary within its ready interval. This includes initial capped count.

Exception: if initially held, the initial state can remain held under repeated Open, denied replacements and queries, none changing any count or r. If h⁰_r₀<M_r₀, it is not in the regular held family. No other state can arise without leaving initial hold because all such operations are idempotent or denied; any subsequent re-entry to hold must be regular, and cannot regenerate the exceptional local count. If h⁰_r₀=M_r₀ there is no extra state, as initial tuple is already regular. This proves precisely one extra quotient class iff E=1_{o₀=1 and h⁰_r₀<M_r₀}.

## Count and exact minimum width
Let L_v=M_v−h⁰_v+1, D_C=Π_{v∈C}L_v. At r there are D_C regular ready states, (D_C/L_r) max(1,L_r−1) regular held states. The exact count is
N_fixed=Σ_{C reachable} [cD_C+Σ_{r∈C}(D_C/L_r)max(1,L_r−1)] + E.
b_fixed=ceil(log₂ N_fixed). All classes counted are reachable by the constructions and distinguishable by the all-valid proof. All-fixed classes are a subset of all-valid classes. Saturated known start yields 2 per reachable revision; empty known ready gives D_C=Π(M_v+1) and local held factor M_r/(M_r+1). M=1 reduces to Run 592: if initially held then h_r=1 already capped, no exceptional class. A chain of m with uniform cap M and empty start has m(2M+1) fixed classes; restored states count Σ_{j=0}^{m−1}(2M+1)(M+1)^j. An isolated singleton with uncapped valid initial hold has 2L−1 regular plus one exceptional, total 2L (same width as 2L−1 for L≥2). Multiple components can change bit width.

## Direct mixed-radix receipt
Order reachable revisions and each component canonically. For each r reserve block D_C+H_r with H_r=(D_C/L_r)max(1,L_r−1); O_r is cumulative preceding block lengths. For ready use local lower bounds l_v=h⁰_v; for regular held l_r=min(M_r,h⁰_r+1), l_v=h⁰_v elsewhere. Radix a_v=M_v−l_v+1; digit d_v=h_v−l_v. Pack P=Σ_i d_{v_i}Π_{j<i}a_{v_j}. Code ready O_r+P; held O_r+D_C+P. Exceptional state gets code N_fixed−1. Locate block by offsets, phase by D_C, repeatedly take modulus and quotient by a_v, restore fixed downstream counts. Width is exact; unused codes ≥N_fixed invalid. Updates decode the retained tuple, execute command and project to R(s) after replacement, re-encode. A full concrete realization of discarded upstream history is not required; the decoder may fill those unused positions with h⁰ only as a representative, not as a claim about actual ledger. Graph/caps/start must match the codec contract.

## Worked boundary: one extra reachable class forces another bit
Graph A→B, caps M_A=M_B=2, known starting counts (1,0), installed A. Ready initial: at A, ready counts1,2 and held count2 (3 classes). At B, ready counts0,1,2 and held1,2 (5 classes). A count is discarded at B, B's retained count at A stays zero. Total8, exactly3 bits. Same initial counts but held at A: exceptional current count1, nine classes, 4 bits. The added class cannot share a code with regular held count2 because J distinguishes them immediately. It cannot share a code with ready count1 because Q distinguishes. If M_A=1,h⁰_A=1 then no exception; initial hold is already regular. The extra bit is forced by a receiver and reachable state space, not a bit-width preference. This example is minimal in revision count: for singleton uncapped valid initial hold, 2L−1→2L cannot cross binary ceiling because for L≥2 the odd 2L−1≥3 is not a power of two.

## External comparator and limits
This specializes ordinary deterministic finite-state equivalence and SCC reachability, with prior pinned Hopcroft 1971 comparator: https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf . The count avoids building all machines for this contract, but no timing benchmark or universal novelty claim. Unknown starting counts or caps require a combined domain; graph change may make discarded counters visible; uncapped counts can have unbounded distinct query values; timestamp/full log, reset, authorization, changing count law require different contracts. No authorization semantics, hardware tests, security proof, or physical interpretation. Mathematical theorem is derived above; finite replay is additional checking only.

## Exact replay
Standalone JS, default compact output; --full records each graph/cap combination, entire initial fixture list, concrete and exact receipt counts, blocks and sorted code-to-independent-machine-class correspondences. Generates full valid ledger, observable command status and transitions, independent Moore refinement on concrete state outputs and command transitions, compares both directions to projected quotient, then concrete BFS for each initial fixture. Validates mixed-radix rank/unrank and coverage, counts, width, exception and subset. Exhausts all loopless graphs with 1–3 revisions and all cap vectors in 1–3; every valid start for 1–2, selected empty/saturated/mixed/low valid starts for 3; 12 deterministic seeded fixtures each at 4 and 5 revisions. 14,766,341 exact assertions across 1,791 graph/cap groups and 33,845 starts; 895,959 concrete state visits, 773,154 reachable receipt instances, 4,930 exception starts, 312 width jumps relative to regular count. Full output 13,391,052 ASCII bytes including newline. The histograms are finite test coverage, not probabilities.

```js
"use strict";
const full=process.argv.includes("--full"),raw=[],hist={};
let checks=0,graphs=0,starts=0,concrete=0,receipts=0,allClasses=0,rounds=0,codecChecks=0,exceptionStarts=0,jumps=0,example=null;
function A(x,m){checks++;if(!x)throw Error(m);}
function prod(a){return a.reduce((x,y)=>x*y,1);}
function bits(n){return Math.ceil(Math.log2(n));}
function graph(n,b){let g=Array.from({length:n},()=>[]),k=0;for(let r=0;r<n;r++)for(let s=0;s<n;s++)if(r!==s){if(b&(1<<k))g[r].push(s);k++;}return g;}
function vectors(M){let a=[[]];for(const m of M)a=a.flatMap(h=>Array.from({length:m+1},(_,i)=>[...h,i]));return a;}
function run(g,M,label,allStarts){
 const n=M.length,vs=vectors(M),S=[],idx=new Map(),key=(r,o,h)=>[r,o,...h].join(",");
 for(const h of vs)for(let r=0;r<n;r++)for(let o=0;o<2;o++)if(!o||h[r]){idx.set(key(r,o,h),S.length);S.push({r,o,h});}
 let R=g.map((_,r)=>{let seen=new Set([r]),q=[r];for(const v of q)for(const w of g[v])if(!seen.has(w)){seen.add(w);q.push(w);}return [...seen].sort((a,b)=>a-b);});
 let C=R.map((a,r)=>a.filter(s=>R[s].includes(r))),T=[],O=[];
 for(const {r,o,h} of S){
   let k=h.slice();if(!o)k[r]=Math.min(M[r],k[r]+1);
   let t=[idx.get(key(r,1,k)),idx.get(key(r,0,h))],status=[1,1];
   for(let s=0;s<n;s++){let ok=!o&&g[r].includes(s);t.push(idx.get(key(ok?s:r,o,h)));status.push(+ok);}
   T.push(t);O.push([o?"H":r,h[r],...status].join(","));
 }
 let p=O.map((_,i)=>0),size=0;
 while(true){let d=new Map(),q=O.map((o,i)=>{let k=o+"|"+T[i].map(j=>p[j]).join(",");if(!d.has(k))d.set(k,d.size);return d.get(k);});rounds++;p=q;if(d.size===size)break;size=d.size;}
 let qi=S.map(({r,o,h})=>[r,o,...R[r].map(i=>h[i])].join(",")),a=new Map(),b=new Map();
 for(let i=0;i<S.length;i++){let x=qi[i],y=p[i];A(!a.has(x)||a.get(x)===y,"quotient -> machine");A(!b.has(y)||b.get(y)===x,"machine -> quotient");a.set(x,y);b.set(y,x);}
 let Nall=R.reduce((z,v,r)=>z+(2*M[r]+1)*prod(v.filter(s=>s!==r).map(s=>M[s]+1)),0);A(a.size===Nall&&size===Nall,"all count");allClasses+=Nall;
 let fixtures=new Set();
 if(allStarts)S.forEach((_,i)=>fixtures.add(i));
 else for(let r=0;r<n;r++)for(const h of [M.map(()=>0),M.slice(),M.map(m=>Math.min(1,m)),M.map((m,j)=>(r+j)%(m+1))])for(let o=0;o<2;o++)if(!o||h[r])fixtures.add(idx.get(key(r,o,h)));
 let group={label,g,M,Nall,states:S.length,fixtures:[]};
 for(let start of fixtures){
   starts++;let {r:r0,o:o0,h:h0}=S[start],L=M.map((m,i)=>m-h0[i]+1),blocks=[],N=0;
   for(let r of R[r0]){let c=C[r],D=prod(c.map(i=>L[i])),H=D/L[r]*Math.max(1,L[r]-1);blocks.push({r,c,D,H,off:N});N+=D+H;}
   let regular=N,exc=!!o0&&h0[r0]<M[r0];if(exc){N++;exceptionStarts++;}
   if(bits(N)>bits(regular)){jumps++;if(!example||n<example.M.length)example={g,M,r0,o0,h0,regular,N};}
   function encode({r,o,h}){
     const z=blocks.find(z=>z.r===r);A(!!z,"revision");let {c,D,off}=z;
     for(let s of R[r])if(!c.includes(s))A(h[s]===h0[s],"fixed downstream");
     if(o&&h[r]<Math.min(M[r],h0[r]+1)){A(exc&&r===r0&&R[r].every(s=>h[s]===h0[s]),"exception");return regular;}
     let j=0,k=1;for(let s of c){let lo=h0[s]+(o&&s===r&&L[s]>1?1:0),l=M[s]-lo+1;A(h[s]>=lo&&h[s]<=M[s],"range");j+=(h[s]-lo)*k;k*=l;}
     return off+(o?D:0)+j;
   }
   function decode(i){
     A(i>=0&&i<N,"code bound");
     if(exc&&i===regular)return {r:r0,o:o0,h:h0.slice()};
     let z=blocks.find(z=>i>=z.off&&i<z.off+z.D+z.H),{r,c,D,off}=z,j=i-off,o=+(j>=D),h=h0.slice();if(o)j-=D;
     for(let s of c){let lo=h0[s]+(o&&s===r&&L[s]>1?1:0),l=M[s]-lo+1;h[s]=lo+j%l;j=Math.floor(j/l);}A(j===0,"digits");return {r,o,h};
   }
   let seen=new Set([start]),queue=[start],classes=new Map(),codes=new Map();
   for(let i of queue){for(let j of T[i])if(!seen.has(j)){seen.add(j);queue.push(j);}let c=p[i],k=encode(S[i]);A(!classes.has(c)||classes.get(c)===k,"class code");A(!codes.has(k)||codes.get(k)===c,"code class");classes.set(c,k);codes.set(k,c);let d=decode(k);A([d.r,d.o,...R[d.r].map(s=>d.h[s])].join(",")===qi[i],"decode");codecChecks++;}
   A(classes.size===N&&codes.size===N,"fixed count");for(let k=0;k<N;k++){A(codes.has(k),"contiguous");let d=decode(k);A(encode(d)===k,"inverse");}
   A(N<=Nall,"subset");
   concrete+=seen.size;receipts+=N;let w=bits(N),w0=bits(Nall);hist[w+"/"+w0]=(hist[w+"/"+w0]||0)+1;
   group.fixtures.push({r0,o0,h0,N,regular,exc,concrete:seen.size,bits:w,blocks,codeClasses:[...codes].sort((a,b)=>a[0]-b[0])});
 }
 graphs++;if(full)raw.push(group);
}
for(let n=1;n<=3;n++)for(let g=0;g<2**(n*(n-1));g++)for(let v of vectors(Array(n).fill(2)))run(graph(n,g),v.map(x=>x+1),n+":"+g+":"+v.join(""),n<=2);
let seed=595;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let n of [4,5])for(let i=0;i<12;i++){let g=graph(n,rand()%(2**(n*(n-1)))),M=Array.from({length:n},()=>1+rand()%3);run(g,M,"seed:"+n+":"+i,false);}
A(!!example,"width jump");
const summary={run:595,checks,graphs,starts,concrete,receipts,allClasses,rounds,codecChecks,exceptionStarts,jumps,example,hist};
console.log(JSON.stringify(full?{summary,groups:raw}:summary));
```

## Compact exact replay output
```json
{"run":595,"checks":14766341,"graphs":1791,"starts":33845,"concrete":895959,"receipts":773154,"allClasses":173060,"rounds":8105,"codecChecks":895959,"exceptionStarts":4930,"jumps":312,"example":{"g":[[1],[]],"M":[2,2],"r0":0,"o0":1,"h0":[1,0],"regular":8,"N":9},"hist":{"2/2":1,"1/2":2,"3/3":8,"2/3":22,"1/3":32,"2/4":404,"3/4":277,"1/4":416,"4/5":526,"3/5":1856,"2/5":1659,"1/5":1208,"4/6":2473,"3/6":3311,"2/6":1979,"1/6":1314,"4/4":10,"5/5":106,"6/6":332,"5/6":855,"5/7":2970,"3/7":3341,"4/7":1776,"1/7":744,"2/7":1210,"4/8":282,"2/8":160,"5/8":550,"3/8":1491,"1/8":110,"6/7":594,"6/8":1251,"7/7":702,"8/8":549,"7/8":474,"9/9":59,"3/9":116,"8/9":108,"7/9":27,"5/9":37,"6/9":19,"10/10":17,"3/10":53,"8/10":33,"9/10":7,"6/10":46,"7/10":23,"11/11":19,"3/11":8,"9/11":13,"7/11":7,"6/11":3,"8/11":39,"4/11":30,"10/11":1,"5/10":30,"4/10":22,"1/10":2,"2/10":4,"3/13":4,"1/13":2,"11/13":4,"4/13":18,"9/13":13,"7/13":2,"6/13":1,"12/12":10,"4/12":20,"9/12":22,"10/12":4,"6/12":2,"8/12":4,"7/12":2,"13/13":5,"10/13":11,"8/13":3}}
```
