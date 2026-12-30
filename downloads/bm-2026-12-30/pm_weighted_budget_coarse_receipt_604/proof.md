# Run 604 — Weighted-command-budget coarse Passport receipt

Date 2026-12-29 UTC. Exact finite contract; verified replay, staged and unpublished.

## Why
A command-count deadline treats a cheap refresh and an expensive replacement alike. Run 601 gave the exact minimum receiver storage for a shared known number of remaining commands. This run derives the corresponding result when commands consume unequal positive resources. In particular a positive budget does not necessarily reveal a hidden current revision, a route with fewer hops need not be the cheapest, and a temporary equality of quotient sizes need not signal stabilization. This is a deterministic finite receiver specialization of ordinary shortest paths and finite-machine distinguishability (prior comparator Hopcroft 1971, https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf), not a claim to have invented either. Frozen BM V1 §§2–6,9, PM replacement contracts Runs 589,592,595,598,601 provide the typed interface.

## 1. Contract
Fixed finite directed graph G=(V,E). State (r,o,h) where r is current revision, o=0 ready or 1 held, h_v∈{0,...,M_v}, M_v≥1. Held implies h_r≥1. Open from ready increments current count capped at M_r, then holds; Open while held is idempotent. Close always succeeds and readies. Replace(v) succeeds iff ready and (r,v)∈E, otherwise denied unchanged. Status is observable. Free observations at every prefix: Q=HOLD if held else typed label r; J=q_r(h_r) with arbitrary fixed finite label tables q_v on a shared alphabet. The symbol q below denotes a cost, not the query table q_v.

Costs: p>0 for any Open, q>0 for any Close, c_v>0 for command Replace(v), independent of state and outcome (including denied commands). Both parties know the same remaining budget B≥0, graph, caps, tables and costs. A command is affordable iff its fixed cost≤remaining budget. Executing it consumes that cost; no renewal. Querying costs zero; observations do not modify state. All costs may be positive real numbers for the theorem; worked replay uses exact small integers. The states may have arbitrary valid past, or a specified known start with an unrestricted finite past; past commands do not consume the future budget. No wall-clock, actual authentication, arbitrary permission change, counter reset, hidden costs, or security claim.

## 2. Weighted paths and target increments
Give edge (u,v) cost c_v and let d(r,v) be shortest directed path cost, infinity if unreachable, d(r,r)=0. Since every edge has positive cost, nonempty cycles cannot reduce the cost. Opening or closing a ready state cannot aid ready replacement; a held state must Close before any successful replacement. Thus a remote target v≠r can first be observed iff a_v=d(r,v)+o q≤B, after a cheapest ready path. Current revision is observable for any B, regardless of phase.

For current r, k≥1 attempted ready Opens require k p+(k−1+o)q. Each successful ready Open changes phase to held even at cap; a subsequent ready Open requires a Close. If started held, that first Close is compulsory. The bound is achieved by cycling Open/Close locally. Consequently
K_r(B,o)=⌊(B+(1−o)q)/(p+q)⌋.
For remote visible v, k≥1 attempted ready Opens need at least a_v+k p+(k−1)q. The first arrival lower bound includes the initial Close, and all intervening Closes after local Opens are additional. A shortest ready path followed by local cycles attains this. Replacements after arrival cannot remove the need for Close since replacement while held is denied. Thus
K_v(B,r,o)=⌊(B−a_v+q)/(p+q)⌋, v≠r with a_v≤B.
The k=0 cost is zero at r, a_v remotely. Every integer j from 0 through K is attainable at a prefix ending at v (including if increments saturate). These formulas bound the number of ready Opens at target v at every affordable observation prefix, not just at a first visit. The number of future attempts, rather than changes of count, is what matters for saturation. For p=q=c_v=1 these reduce exactly to Run 601.

## 3. Exact distinguishing receipt and minimum cost witness
Define σ_{v,k}(h)=(q_v(min(M_v,h+j)))_{j=0,...,k}. For fixed initial (r,o) two states agree on every affordable command/observation continuation iff these signatures agree for all visible targets (including r), with k=K_v. Necessity: take the cheapest path and execute a chosen feasible number of ready Opens; query J immediately. Sufficiency: status, phase and revision under any fixed word depend only on initial phase/revision, not counters. Costs and affordability are identical across states. At each prefix, current target's J is the signature entry for the number of its attempted ready Opens, which is at most K_v. Q agrees as well. Adaptive command choices do not separate states sharing all fixed-word outputs: after identical observations they have the same affordable choices and same observation distribution for any shared random control. This establishes the worst-case exact deterministic receipt equivalence; not just compression of today's displayed label.

Unequal ready labels and unequal phases differ immediately in typed Q. Distinct held revisions with unequal J also differ immediately. If both held and J equal, they can be distinguished via Close followed by Q at cost q, but not for B<q: all affordable commands while held are idempotent Open or denied Replace, so do not reveal r or change any state/label, and remaining affordability is common. Therefore for B<q held revisions pool by J only, whereas ready labels may still require longer signatures even when B<q. For B≥q all r,o blocks are separate.

Let k_v be the first differing index of the complete capped query suffix for counts h_v and h'_v (infinity if never). For equal r,o, the shortest distinguishing budget is the minimum over reachable v of:
* current v=r, k_v=0: 0; finite k_v>0: k_v p+(k_v−1+o)q;
* remote v: d(r,v)+o q if k_v=0; add k_v p+(k_v−1)q if k_v>0.
Omit unreachable targets and infinite indices. Lower bound follows because first unequal observation must be at some target, with ≥k_v ready Opens there; the costs increase strictly for positive p,q. The paths and cycles attain each finite candidate. If no candidate, states are all-future equivalent. For unequal r,o use immediate observation or cost q as above. In the special case where B<q and both held at same revision, K_r=0 and no other target is visible, agreeing with the pooled rule.

## 4. Class count and exact forced binary width
Let A_v(k;l,u)=|{σ_{v,k}(h):h integer, l≤h≤u}|. Write T(r,o;B) for the visible targets. In all-valid states, count factor at current r uses [o,M_r]; remote v uses [0,M_v]. Define the block count
F_{r,o}(B)=∏_{v∈T(r,o;B)} A_v(K_v;l_v,u_v).
For B≥q, N(B)=Σ_{r,o}F_{r,o}(B). For 0≤B<q,
N(B)=Σ_r F_{r,0}(B)+|∪_r q_r([1,M_r])|.
The first sum is not merely current ready label counts if cheap Opens or replacements remain affordable. The union does not identify ready states with held states; the typed Q tags differ. Proof is independence of admitted count coordinates, signature equivalence, and disjoint phase/revision blocks except the pooled held case. Exact minimum fixed binary width b(B)=ceil(log₂ N(B)), via pigeonhole lower bound and assigning an index to each class. Budget is shared metadata, not counted in b; no claim about self-describing storage, encryption, CPU or memory benefit.

## 5. Known start after arbitrary past
If a fixed initial state (r₀,o₀,h⁰) is known to encoder and receiver, only revisions reachable from r₀ occur. For a current reachable r, let C be its SCC. All visible targets outside C are downstream, and cannot have been modified on a past path ending at r (otherwise they are mutually reachable). Their counts remain h⁰. Every tuple of counts [h⁰_v,M_v] independently on C is attainable ready: follow a path to C, travel within it to each desired revision, perform required increment cycles, then return to r. For regular held states at r, final Open requires local lower bound min(M_r,h⁰_r+1), with other SCC coordinates independent. Initial held state may persist before ever closing, if r=r₀, o₀=1, h⁰_r<M_r. This is the only possible extra physical held case among visible counts, as every other hold is entered by an Open. At cap it already fits the regular range.

Use the same products with these intervals (pinned downstream signatures contribute 1). For B≥q add one exceptional class iff its local signature σ_{r₀,K_r}(h⁰_r₀) is absent from the regular held local signature set. Other coordinates agree with an attainable regular tuple, so that local match is necessary and sufficient. For B<q use ready products and the union across reachable held revisions of current label images from regular held intervals, including the persistent initial J if applicable. It might already occur in the same or another revision's label set. Counts from unreachable/outside future-visible targets do not change query answers. This formula is for unrestricted past and known start, not a resource constraint on the past itself.

## 6. Construction, budget update, termination
Enumerate block offsets and sorted distinct signature digits in each admitted interval. Mixed-radix encode within blocks. For B<q index pooled held J labels directly. Reserve extra code for the fixed-start persistent hold only when separate. To execute an affordable command, decode to any admitted representative, apply raw rule, compute next receipt with B'=B−cost(a); output status. Equivalence is preserved by this update: any continuation affordable from B' is affordable after first command from B, so both representative and true state have identical status and successor observations on all such continuations. If using known-start domain the reachable set is closed under commands; representative exists by construction. The receipt is an exact budget-dependent right congruence. For rational costs and budgets one can use a common integer scaling; direct floating rounding near endpoints is not justified.

Let c_v^* be last change index of q_v (zero if constant) and D=max finite d(r,v), C=max c_v^*. By Run 598 complete suffixes distinguish different projected counts; certainly any finite first-differing index is at most c_v^*. Hence B_max=q+D+(p+q)C suffices to expose every distinction of the all-future quotient, including distinct held labels. N(B) is nondecreasing and bounded, eventually exactly the all-future quotient, on every fixed-start domain too. Unlike unit-cost Run 601, equality at adjacent integer budgets is not sufficient to stop: the next distinguishing cost can be more than one unit away. More generally the finite raw machine has finitely many pairwise minimum-witness costs; these are the only possible breakpoints. For integer costs, independent backward computation by B=0,1,... is well-founded: positive action costs imply strictly lower budget. For finite real positive costs, minimum cost>0 and an affordable command word has finite length bounded by floor(B/min cost); there are finitely many candidate words for finite B. No infinite zero-cost sequences handled.

## 7. Examples and failure gates
* Single revision cap 15, q_v(h)=1 iff h≥3, p=2, q=5. All-valid class counts at B=0,1,2,3,4,5,6,7,8,9 are 4,4,5,5,5,5,5,6,6,7; stable at 7 thereafter. The minimum widths are 2 bits at B=0,1, then 3 bits. Adjacent B=0 and 1 agree but not stable. Two ready counts 0 and 1 are indistinguishable with B=7 (one ready Open affordable), after Open held 1 and 2 with B'=5 still indistinguishable. Renewing to B=7 instead allows Close then Open, exposing 2 versus 3. Safe renewal must retain all-future class or other evidence.
* Weighted route: revisions A,B,C,D,E; edges A→B→E and A→C→D→E. Replace(B) costs 9, Replace(C),Replace(D),Replace(E) cost 1 each. A shortest-hop route costs 10, but minimum resource route costs 3 through C,D. With ready A and B=3, E is visible, although an algorithm following the fewest hops would reject it. Open costs 2, Close 4. The independent finite machine and weighted formula agree.
* For two held revisions with identical J and q=5, budget 4 can be positive yet leave current revision fundamentally hidden. At B=5 Close exposes it. Ready revisions remain distinguishable at B=0. Shared held union is essential.
* If costs depend on hidden state, even command affordability may reveal it, and the proof that all same-phase continuations are equally affordable fails. If denied actions are free or otherwise cost differently, a new contract is required. If costs are made state-dependent in a way observed before command, observations must include that state dependence. This run does not handle partially observable costs; nor can a shrinking receipt be renewed silently.

## 8. Independent replay
Standalone Node.js deterministic program. Enumerates valid raw counts and direct transition/status arrays prior to computing any receipt. For each integer budget constructs a fresh observable-class refinement from raw observation and the independent successor classes at budget B−cost, with unaffordable commands absent. Compares both directions of class equivalence, direct all-valid and fixed-start SCC count formulas, decreasing-budget update consistency, all-future limit, exact minimum distinguishing cost (all pairs in machines of size≤40; deterministic sample in larger), and unit-cost reduction. Enumerates all binary singleton query tables caps 1–4 with four cost pairs; all binary cap-1 two-revision query/loopless graph combinations with three cost choices; 48 seeded three-revision ternary labels; explicit five-revision weighted detour and cap-15 renewal examples. Full output includes input arrays, raw states/transitions, independent IDs, analytic keys, formulas, pair costs and BFS fixed-start sets. Counts are finite logical/arithmetic assertions, not independent scientific experiments. No experimental or performance inference.

## Original runnable program (Node.js)
```js
"use strict";
let checks=0,groups=[],stages=0,transitions=0,starts=0,visits=0,pairs=0,finiteSavings=0,crossHeldMerges=0,exceptionMerges=0,earlyPlateaus=0,unitChecks=0;
function ck(x,m){checks++;if(!x)throw Error(m);}
const E=JSON.stringify,uniq=a=>new Set(a).size;
function bits(n){let b=0;while(2**b<n)b++;return b;}
function classify(keys){let m=new Map();return keys.map(k=>{if(!m.has(k))m.set(k,m.size);return m.get(k);});}
function fixture(cap,Q,G,cost,tag){
let n=cap.length,[p,q,...c]=cost;
let d=G.map((r,i)=>r.map((e,j)=>i===j?0:e?c[j]:Infinity));
let hops=G.map((r,i)=>r.map((e,j)=>i===j?0:e?1:Infinity));
for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);hops[i][j]=Math.min(hops[i][j],hops[i][k]+hops[k][j]);}
let cs=Q.map(t=>t.reduce((k,v,j)=>j>0&&v!==t[j-1]?j:k,0));
let Bmax=q+Math.max(...d.flat().filter(Number.isFinite))+(p+q)*Math.max(...cs);
let vs=[[]];for(let M of cap)vs=vs.flatMap(h=>Array.from({length:M+1},(_,i)=>[...h,i]));
let states=[],idx=new Map();for(let r=0;r<n;r++)for(let o=0;o<2;o++)for(let h of vs)if(h[r]>=o){idx.set(E([r,o,h]),states.length);states.push([r,o,h]);}
let obs=states.map(([r,o,h])=>E([o?"H":"R"+r,Q[r][h[r]]]));
// Independent raw transition machine; statuses and costs observable by contract.
let step=states.map(([r,o,h])=>cost.map((_,a)=>{let v=r,b=o,t=h.slice(),ok=1;if(a===0){if(!o)t[r]=Math.min(cap[r],h[r]+1);b=1;}else if(a===1)b=0;else if(!o&&G[r][a-2])v=a-2;else ok=0;let j=idx.get(E([v,b,t]));ck(j!==undefined,"raw transition");return [ok,j];}));
// Budget dynamic refinement does not use paths, suffix signatures, or SCC structure.
let ref=[];for(let B=0;B<=Bmax;B++)ref.push(classify(states.map((_,i)=>E([obs[i],...step[i].map(([ok,j],a)=>cost[a]<=B?[ok,ref[B-cost[a]][j]]:null)]))));
function targets(r,o,B){let a=[];for(let v=0;v<n;v++){if(v===r)a.push([v,Math.floor((B+(1-o)*q)/(p+q))]);else{let route=d[r][v]+o*q;if(route<=B)a.push([v,Math.floor((B-route+q)/(p+q))]);}}return a;}
function sig(v,k,h){return E(Array.from({length:k+1},(_,j)=>Q[v][Math.min(cap[v],h+j)]));}
function key([r,o,h],B){if(o&&B<q)return E(["H",Q[r][h[r]]]);return E([r,o,...targets(r,o,B).map(([v,k])=>[v,sig(v,k,h[v])])]);}
function first(v,h,k){for(let j=0;j<=cap[v];j++)if(Q[v][Math.min(cap[v],h+j)]!==Q[v][Math.min(cap[v],k+j)])return j;return Infinity;}
function witness(i,j){if(obs[i]!==obs[j])return 0;let [r,o,h]=states[i],[s,z,k]=states[j];if(r!==s)return q;ck(o===z,"typed observation phase");let best=Infinity;for(let v=0;v<n;v++){let a=first(v,h[v],k[v]);if(!Number.isFinite(a))continue;let costv=(v===r?0:d[r][v]+o*q)+(a===0?0:a*p+(a-1)*q+(v===r?o*q:0));best=Math.min(best,costv);}return best;}
function formula(B,start){
let reachable=Array.from({length:n},(_,i)=>i).filter(i=>!start||Number.isFinite(d[start[0]][i])),total=0,held=new Set(),heldLocal=0,merged=false;
for(let r of reachable){let C=reachable.filter(v=>Number.isFinite(d[r][v])&&Number.isFinite(d[v][r]));
for(let o=0;o<2;o++){
let range=v=>{if(!start)return [v===r?o:0,cap[v]];if(!C.includes(v))return [start[2][v],start[2][v]];return [v===r&&o?Math.min(cap[v],start[2][v]+1):start[2][v],cap[v]];};
let extra=!!(start&&start[0]===r&&o&&start[1]&&start[2][r]<cap[r]);
if(o&&B<q){let [l,u]=range(r),loc=new Set(Q[r].slice(l,u+1));if(extra){let v=Q[r][start[2][r]];if(loc.has(v))merged=true;loc.add(v);}heldLocal+=loc.size;for(let v of loc)held.add(v);continue;}
let prod=1;for(let [v,k] of targets(r,o,B)){let [l,u]=range(v);prod*=uniq(Array.from({length:u-l+1},(_,i)=>sig(v,k,i+l)));}
if(extra){let k=targets(r,o,B).find(([v])=>v===r)[1],[l,u]=range(r);if(Array.from({length:u-l+1},(_,i)=>sig(r,k,i+l)).includes(sig(r,k,start[2][r])))merged=true;else prod++;}
total+=prod;
}}
total+=held.size;return {total,heldLocal,heldUnion:held.size,merged};}
let infinite=0;for(let r=0;r<n;r++){let P=1;for(let v=0;v<n;v++)if(v!==r&&Number.isFinite(d[r][v]))P*=cs[v]+1;infinite+=(cs[r]+1+Math.max(1,cs[r]))*P;}
let stage=[];for(let B=0;B<=Bmax;B++){
let keys=states.map(s=>key(s,B)),a=new Map(),b=new Map();
for(let i=0;i<states.length;i++){let k=keys[i],id=ref[B][i];ck(!a.has(k)||a.get(k)===id,"sufficiency");ck(!b.has(id)||b.get(id)===k,"necessity");a.set(k,id);b.set(id,k);}
let f=formula(B,null);ck(f.total===a.size&&a.size===uniq(ref[B]),"all-valid formula");if(f.heldLocal>f.heldUnion)crossHeldMerges++;
let out=new Map();for(let i=0;i<states.length;i++)for(let j=0;j<cost.length;j++)if(cost[j]<=B){let [ok,dest]=step[i][j],k=E([keys[i],j]),v=E([ok,stage[B-cost[j]].keys[dest]]);ck(!out.has(k)||out.get(k)===v,"budget decrement");out.set(k,v);transitions++;}
if(cost.every(a=>a===1)){for(let s=0;s<states.length;s++){let [r,o]=states[s];let expected=[];for(let v=0;v<n;v++)if(v===r)expected.push([v,Math.floor((B+1-o)/2)]);else if(hops[r][v]+o<=B)expected.push([v,Math.floor((B-hops[r][v]-o+1)/2)]);ck(E(expected)===E(targets(r,o,B)),"601 unit reduction");unitChecks++;}}
if(a.size<infinite)finiteSavings++;if(B>0&&a.size===stage[B-1].N&&a.size<infinite)earlyPlateaus++;
stage.push({B,N:a.size,bits:bits(a.size),formula:f,ref:ref[B],keys});stages++;
}
ck(stage.at(-1).N===infinite,"598 stabilization");
let pairList=[];for(let i=0;i<states.length;i++)for(let j=i+1;j<states.length;j++)if(states.length<=40||((i*131+j*17)%23===0)){
let w=witness(i,j),B=ref.findIndex(a=>a[i]!==a[j]);ck((B<0&&!Number.isFinite(w))||w===B,"minimum witness cost");pairs++;pairList.push([i,j,Number.isFinite(w)?w:null,B]);}
let fixed=[];let startIds=states.length<=20?states.map((_,i)=>i):[...new Set(Array.from({length:10},(_,i)=>Math.floor(i*(states.length-1)/9)))];
for(let i of startIds){let seen=new Set([i]),queue=[i];for(let k=0;k<queue.length;k++)for(let [_,j] of step[queue[k]])if(!seen.has(j)){seen.add(j);queue.push(j);}
starts++;visits+=seen.size;let results=[];for(let B=0;B<=Bmax;B++){let f=formula(B,states[i]),N=uniq(queue.map(j=>ref[B][j]));ck(f.total===N,"fixed-known-start count");ck(N===uniq(queue.map(j=>stage[B].keys[j])),"fixed signature");if(f.merged)exceptionMerges++;results.push({B,N,bits:bits(N),formula:f});}fixed.push({start:i,reachable:queue,results});}
groups.push({tag,cap,Q,G,cost,d:d.map(a=>a.map(x=>Number.isFinite(x)?x:null)),hops:hops.map(a=>a.map(x=>Number.isFinite(x)?x:null)),Bmax,cs,states,obs,step,stage,pairList,fixed,infinite});
}
function bq(m,k){return Array.from({length:m+1},(_,i)=>(k>>i)&1);}
for(let m=1;m<=4;m++)for(let k=0;k<2**(m+1);k++)for(let [p,q] of [[1,1],[1,3],[3,1],[2,4]])fixture([m],[bq(m,k)],[[0]],[p,q,1],"binary-single");
for(let g=0;g<4;g++)for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let cost of [[1,1,1,1],[1,3,2,1],[2,4,1,3]])fixture([1,1],[bq(1,a),bq(1,b)],[[0,g&1],[(g>>1)&1,0]],cost,"binary-two");
let rng=604;function rand(m){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>8)%m;}
for(let t=0;t<48;t++){let n=3,cap=Array.from({length:n},()=>1+rand(3)),Q=cap.map(m=>Array.from({length:m+1},()=>rand(3))),G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:rand(2))),cost=Array.from({length:n+2},()=>1+rand(5));fixture(cap,Q,G,cost,"ternary-three");}
fixture([1,1,1,1,1],[[0,0],[0,0],[0,0],[0,0],[0,1]],[[0,1,1,0,0],[0,0,0,0,1],[0,0,0,1,0],[0,0,0,0,1],[0,0,0,0,0]],[2,4,1,9,1,1,1],"weighted-detour");
fixture([15],[Array.from({length:16},(_,i)=>+(i>=3))],[[0]],[2,5,1],"threshold15");
let g=groups.at(-1),i=g.states.findIndex(s=>s[1]===0&&s[2][0]===0),j=g.states.findIndex(s=>s[1]===0&&s[2][0]===1);
let a=g.step[i][0][1],b=g.step[j][0][1],B=7;
ck(g.stage[B].ref[i]===g.stage[B].ref[j]&&g.stage[B-2].ref[a]===g.stage[B-2].ref[b]&&g.stage[B].ref[a]!==g.stage[B].ref[b],"fresh budget failure");
let det=groups.at(-2);ck(det.d[0][4]===3&&det.hops[0][4]===2,"cost-vs-hop");
let summary={run:604,checks,groups:groups.length,stages,transitions,starts,visits,pairs,finiteSavings,crossHeldMerges,exceptionMerges,earlyPlateaus,unitChecks,weightedDetour:{minCost:3,minHops:2},renewal:{p:2,q:5,B:7,counts:[0,1],afterOpenRemaining:5},scope:"fixed positive command costs, shared known shrinking budget, exact coarse receipt; no security claim"};
console.log(E(process.argv.includes("--full")?{...summary,raw:groups}:summary));
```

## Original compact result
```json
{"run":604,"checks":1590258,"groups":482,"stages":5848,"transitions":920112,"starts":4612,"visits":30474,"pairs":46600,"finiteSavings":1984,"crossHeldMerges":405,"exceptionMerges":3125,"earlyPlateaus":878,"unitChecks":6520,"weightedDetour":{"minCost":3,"minHops":2},"renewal":{"p":2,"q":5,"B":7,"counts":[0,1],"afterOpenRemaining":5},"scope":"fixed positive command costs, shared known shrinking budget, exact coarse receipt; no security claim"}
```
Full mode emits 482 groups and 15949202 ASCII bytes including final newline.
