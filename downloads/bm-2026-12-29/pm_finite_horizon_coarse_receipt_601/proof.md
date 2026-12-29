# Run 601 — Finite-horizon coarse Passport receipt: exact command-budget signatures and width

Date 2026-12-29 UTC. Exact finite-machine theorem, replayed; staged, unpublished. No authorization or security claim.

## Why
Run 598 proved exact all-future receipt for capped counts exposed through arbitrary finite query labels. A system may need only a declared number of future commands. Derive the minimum remaining-budget receipt and the conditions under which it must shrink or be refreshed. This is ordinary finite-horizon deterministic distinguishability, specialized to the replacement contract so no arbitrary width is imposed. Frozen BM V1 §§2–6,9 and Runs 589,592,595,598 give the interface. Comparator ordinary Moore/Hopcroft automaton minimization, prior pinned Hopcroft 1971 https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf . No novelty claim.

## 1. Contract
Fixed directed graph G=(V,E), current revision r, hold bit o∈{0,1}, capped opening counts h_v∈{0,...,M_v}, M_v≥1. Valid physical held state requires h_r≥1. Open from ready increments h_r until M_r then enters held; while held idempotent. Close succeeds and goes ready. Replace(s) succeeds iff ready and (r,s)∈E; otherwise denied, state unchanged. Each command status observed. Typed current Q is HOLD when held else label r; history J=q_r(h_r), with fixed arbitrary finite labels q_v (a common observation alphabet). Query observations are free, at every prefix; T counts actual future commands, T≥0. Encoders/decoders know G,M,q,T. For all-valid every valid physical state may be initial. For fixed known initial (r₀,o₀,h⁰) both parties know it, and candidate states are those reachable from it after an arbitrary finite past; no finite past constraint. No count decrement, reset, changing graph/query, exact count reconstruction, secure authorization, or new unknown budget.

## 2. Exact finite suffix signature
Let d(r,v) be directed shortest path length, infinity if unreachable. For v=r, always observable without command; the most increments attainable at r within T is
K_r(T,o)=floor((T+1−o)/2).
For v≠r, reaching it without changing its count costs a_v=d(r,v)+o (the initial Close if held). If a_v>T it is invisible; otherwise
K_v(T,o,r)=floor((T−a_v+1)/2).
Reason: once ready, k>0 new increments need k Opens and k−1 Closes; if initially held at current target, an extra Close. Increments here mean attempted ready Opens, including saturated attempts, so every sequence through k is attainable even at cap. A route with unnecessary detours cannot achieve more: at least d successful directed replacements before first target visit, an initial Close if started held before any replacement, and each target increment needs a separate ready Open with intervening Close. For current target, no replacements can avoid the initial Close or intervening Closes. For remote target, initial Close is separate from the intervening Closes after target Opens. The attained reachable-query count bound holds at every prefix whose current label is v, including after revisits.

Define
σ_{v,k}(h)=(q_v(min(M_v,h+j)))_{j=0,...,k}.
For same r,o, two physical states give identical command statuses and observable outputs at every continuation of length≤T iff their σ_{v,K_v} agree for every visible v (including current r). Necessity: choose shortest ready route to v, then k ready Opens separated by Close, for any index k≤K_v, and query immediately; other count coordinates don't affect feasibility or status. Sufficiency: for every command word, revision/phase and statuses depend only on initial r,o and commands, not counts. At every prefix, current visible v has received j ready Opens with j≤K_v, hence J agrees by signature. Q also agrees. Adaptive selection cannot separate worlds with identical outputs for all fixed words, because the same past observations induce the same choices. This is exact finite-horizon equivalence, not inference from current label alone.

For unequal phases, typed Q distinguishes immediately. Distinct ready revisions distinguish immediately; distinct held revisions distinguish by Close (one command). Thus for T≥1 no cross-(r,o) merging. For T=0 only the observation pair (Q,J) matters; in particular held states at different revisions can merge if J is equal.

An equivalent exact shortest-witness formula: for same r,o let k_v be the first differing index of the complete v suffix, or infinity if none. Target r cost 0 if k_r=0, otherwise 2k_r−1+o for finite k_r; remote v cost d(r,v)+o+[0 if k_v=0 else 2k_v−1]. Ignore unreachable or infinite terms. Minimum across targets is the shortest distinguishing command length, by the above lower and upper construction. For unequal r,o the earlier distinction applies, noting J may already separate two held revisions at T=0. Run 598 gives k_v≤c_v−1−min(a,b) for different projected counts a,b, where c_v is last change index.

## 3. Exact all-valid finite width
Define A_v(k;l,u)=|{σ_{v,k}(h):l≤h≤u}| (integer interval inclusive). For T≥1 and each r,o, count ranges independently over all visible targets; at current r range [o,M_r], at other target v range [0,M_v]. Thus
N_all(T)=Σ_{r,o} A_r(K_r;o,M_r) Π_{v≠r, d(r,v)+o≤T} A_v(K_v;0,M_v).
For T=0, ready labels are distinct and held labels share HOLD:
N_all(0)=Σ_r |q_r([0,M_r])|+|∪_r q_r([1,M_r])|.
No multiplication across hidden labels at zero horizon. Minimum fixed binary width b(T)=ceil(log₂ N(T)), since every pair of distinct classes has a witness and any indexing of classes attains. This is a cardinality theorem, not a performance benchmark.

## 4. Exact fixed-known-start finite width
Use raw counts (not effective caps) first. The reachable SCC reasoning of Run 595 applies: for current reachable r in SCC C, counters on C can independently range [h⁰_v,M_v] in ready states; counters visible at downstream vertices outside C are pinned to h⁰_v, since a modified visible vertex must precede and follow r in graph reachability, hence belong to C. Every ready vector on C attainable by cycles of Open/Close at its labels and ready replacement along paths. To enter regular held at r by a final ready Open, change its lower bound to min(M_r,h⁰_r+1), other intervals unchanged. There is precisely one possible additional physical held class in current r=r₀ if o₀=1 and h⁰_r₀<M_r₀: the persistent initial hold before any Close. Its still-visible counts equal h⁰. At raw cap it is regular.

For T≥1, sum the products of A_v for each reachable r,o over the visible targets and these ranges, with a singleton signature factor for pinned downstream. Add 1 for the initial persistent held class iff it exists and
σ_{r₀,K_r}(h⁰_r₀)∉{σ_{r₀,K_r}(h):min(M_r₀,h⁰_r₀+1)≤h≤M_r₀}.
Proof: all other digits of the exceptional class are the initial digits, attainable among regular tuples. Thus a match at local r₀ is necessary and sufficient for its merge, regardless of how many other digits remain visible. Raw persistent hold and finite-horizon receipt exception are distinct concepts.

For T=0, use the same local ready/regular-held intervals at each reachable revision, but sum ready image cardinalities and count the *union* of held images across revisions. Include q_{r₀}(h⁰_r₀) in the union if persistent initial hold exists. It may already be in the same or a different revision's held image. Other coordinates cannot affect current output. No raw count restoration is promised.

## 5. Constructing and using the receipt
For T≥1 enumerate current r and o blocks, and for each visible v list the distinct suffix strings in its admitted count interval, ordered lexicographically under an agreed ordering of the finite query alphabet. Encode digit indices by ordinary mixed radix; blocks offsets are the above products. For fixed start, reserve exception code iff it is not represented. For T=0 enumerate typed observed pairs directly. Non-existing indices rejected. One may decode to a canonical physical representative (there is one by construction), apply command, and compute the next class at T−1. The representative need not be real physical history. This is well-defined: equality through T implies the same status for any first command and equality of successor observations through T−1, by prefix concatenation. This is a time-dependent family of right-congruences, not necessarily a single stationary automaton quotient.

Do not discard information based on a finite horizon and then renew it arbitrarily. Threshold q(h)=1{h≥3}, cap15, same ready counts 0 and 1, original T=2. Both produce identical outputs within two commands: at most one increment. After Open they are held at 1 and 2, equivalent for remaining T=1. If the receiver instead refreshes T to2 without original state, Close then Open distinguishes outputs (2 vs3). A valid shrinking-horizon receipt is insufficient for this fresh-budget contract. The fixed all-future projected count from Run 598 is safe for arbitrary renewals under fixed rules.

## 6. Saturation and examples
Effective cap c_v=last index where q_v changes (0 if never). For any two distinct projected counts the suffix witness needs at most max(0,c_v−1) increments by Run 598. Let d_max be largest finite shortest-path distance, c_max=max_v c_v. A conservative stabilization budget T_max=d_max+1+2c_max covers all such witnesses including distinct held revisions; current and inaccessible counts treated as before. For T≥T_max, finite quotient equals all-future quotient (Run 598), also on any restricted domain. N(T) is nondecreasing as horizon lengthens; finite partition equal to its next refinement is stable for this deterministic fixed machine, but a smaller fresh horizon is still a different contract.
* Single revision cap15 threshold3: all-valid N_T=4,5,6,7 for T=0,1,2,3, then 7. Widths 2,3,3,3 bits. Same current binary label does not mean one-bit state, nor does the existence of eventual seven classes imply all seven needed under zero budget. At T=0 Q also separates hold from ready.
* Same threshold, known initial held count1: N_T=4,5,6 for T=0,1,2, then6. Initial held persistent state merges at T=0,1, becomes a separate class at T=2.
* Two revisions with constant identical history label: at T=0 two ready revision observations plus one shared held observation, 3 classes/2 bits; at T=1 four valid phase/revision observations, because Close reveals which revision was held. The union in the zero-budget formula is necessary.
* Any fixed-start exception or target exclusion is contract-specific. If query alphabet, graph, permission rules or horizon changes, this receipt may need additional information. No claim of real access control or hardware implementation.

## 7. Exact replay
Standalone deterministic Node.js. Enumerate raw valid states and independent transition table with command statuses. Construct independent finite Moore refinements from zero-horizon observations, never using signatures or counts. Compare bidirectional exact equivalence for every state and horizon, count formulas, direct successor-class well-definedness, known-start BFS candidate sets and corresponding widths, stabilization with Run 598 cap formula. Exhaust binary query patterns cap1–5 singletons, all loopless directed two-label graphs and binary cap1–2, 64 seeded three-label ternary cases and cap15 thresholds. For larger systems select fixed starts deterministically, not all. Test fresh-horizon counterexample explicitly. Raw output includes every fixture's states, graph, query tables, independent IDs, signatures, transition table, counts, fixed starts and BFS sets. Assertions count finite arithmetic/logic checks, not independent studies.

## Original runnable program (Node.js)
```js
"use strict";let assertions=0,groups=[],stateVisits=0,fixedStarts=0,quotientStages=0,finiteSavings=0,initialMerges=0,crossHeldMerges=0,transitions=0,firstStable=0;
function ck(x,m){assertions++;if(!x)throw Error(m);}
function bits(n){let b=0;while(2**b<n)b++;return b;}
const uniq=a=>new Set(a).size;
function encode(v){return JSON.stringify(v);}
function fixtures(cap,Q,G,tag){let n=cap.length;let dist=G.map((r,i)=>r.map((v,j)=>i===j?0:v?1:Infinity));for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j]);
let cs=Q.map(q=>q.reduce((c,v,i)=>i>0&&v!==q[i-1]?i:c,0));let Tmax=1+2*Math.max(...cs)+Math.max(0,...dist.flat().filter(Number.isFinite));let states=[],index=new Map();
let vectors=[[]];for(let M of cap)vectors=vectors.flatMap(v=>Array.from({length:M+1},(_,h)=>[...v,h]));
for(let r=0;r<n;r++)for(let o=0;o<2;o++)for(let h of vectors)if(h[r]>=o){let s=[r,o,h];index.set(encode(s),states.length);states.push(s);}
let obs=states.map(([r,o,h])=>encode([o?"H":"R"+r,Q[r][h[r]]]));
// Independent raw machine: transitions from definitions, not quotient.
let step=states.map(([r,o,h])=>Array.from({length:n+2},(_,a)=>{let rr=r,oo=o,hh=h.slice(),status=true;if(a===0){if(!o)hh[r]=Math.min(cap[r],h[r]+1);oo=1;}else if(a===1)oo=0;else if(!o&&G[r][a-2])rr=a-2;else status=false;let dest=index.get(encode([rr,oo,hh]));ck(dest!==undefined,"raw transition valid");return [status?1:0,dest];}));
let classify=keys=>{let m=new Map();return keys.map(k=>{if(!m.has(k))m.set(k,m.size);return m.get(k);});};
let ids=classify(obs),ref=[ids];for(let T=1;T<=Tmax;T++){ids=classify(states.map((_,i)=>encode([obs[i],...step[i].map(([status,j])=>[status,ids[j]])])));ref.push(ids);}
let sig=(v,K,h)=>encode(Array.from({length:K+1},(_,j)=>Q[v][Math.min(cap[v],h+j)]));
function targets(r,o,T){let list=[];for(let v=0;v<n;v++){if(v===r){list.push([v,Math.floor((T+1-o)/2)]);}else{let route=dist[r][v]+o;if(route<=T)list.push([v,Math.floor((T-route+1)/2)]);}}return list;}
function key(s,T){let [r,o,h]=s;if(T===0)return encode([o?"H":"R"+r,Q[r][h[r]]]);return encode([r,o,...targets(r,o,T).map(([v,k])=>[v,sig(v,k,h[v])])]);}
function nSig(v,k,l,u){return uniq(Array.from({length:u-l+1},(_,i)=>sig(v,k,i+l)));}
function formula(T,start){let reachable=start?Array.from({length:n},(_,i)=>i).filter(i=>Number.isFinite(dist[start[0]][i])):Array.from({length:n},(_,i)=>i),total=0,heldLabels=new Set(),heldLocal=0,merged=false,added=false;
for(let r of reachable){let c=reachable.filter(v=>Number.isFinite(dist[r][v])&&Number.isFinite(dist[v][r]));for(let o=0;o<2;o++){let range=v=>{if(!start)return [v===r?o:0,cap[v]];if(!c.includes(v))return [start[2][v],start[2][v]];let l=start[2][v];if(v===r&&o)l=Math.min(cap[v],l+1);return [l,cap[v]];};
if(T===0){let [l,u]=range(r);let a=Array.from({length:u-l+1},(_,i)=>Q[r][i+l]);if(o){let local=new Set(a);if(start&&r===start[0]&&start[1]&&start[2][r]<cap[r]){let old=local.size;local.add(Q[r][start[2][r]]);if(local.size===old)merged=true;else added=true;}heldLocal+=local.size;for(let v of local)heldLabels.add(v);}else total+=uniq(a);continue;}
let prod=1;for(let [v,k] of targets(r,o,T)){let [l,u]=range(v);prod*=nSig(v,k,l,u);}if(start&&r===start[0]&&o&&start[1]&&start[2][r]<cap[r]){let k=targets(r,o,T).find(([v])=>v===r)[1],old=sig(r,k,start[2][r]),[l,u]=range(r);let match=Array.from({length:u-l+1},(_,i)=>sig(r,k,l+i)).includes(old);if(!match){prod++;added=true;}else merged=true;}total+=prod;
}}
if(T===0){total+=heldLabels.size;if(heldLocal>heldLabels.size)crossHeldMerges++;}return {total,merged,added,heldLocal,heldUnion:heldLabels.size};}
let stage=[],lastKeys=null;for(let T=0;T<=Tmax;T++){let keys=states.map(s=>key(s,T)),a=new Map(),b=new Map();for(let i=0;i<states.length;i++){let k=keys[i],id=ref[T][i];ck(!a.has(k)||a.get(k)===id,"signature sufficiency");ck(!b.has(id)||b.get(id)===k,"signature necessity");a.set(k,id);b.set(id,k);}let f=formula(T,null);ck(a.size===f.total,"all-valid count");ck(a.size===uniq(ref[T]),"independent count");if(T>0){let out=new Map();for(let i=0;i<states.length;i++)for(let j=0;j<n+2;j++){let [status,next]=step[i][j],k=encode([keys[i],j]),v=encode([status,lastKeys[next]]);ck(!out.has(k)||out.get(k)===v,"decremented horizon update");out.set(k,v);transitions++;}}stage.push({T,N:a.size,bits:bits(a.size),form:f,ref:ref[T],keys});quotientStages++;lastKeys=keys;}
let inf=0;for(let r=0;r<n;r++){let P=1;for(let v=0;v<n;v++)if(v!==r&&Number.isFinite(dist[r][v]))P*=cs[v]+1;inf+=(cs[r]+1+Math.max(1,cs[r]))*P;}ck(stage.at(-1).N===inf,"598 limit");let stable=stage.find(g=>g.N===inf).T;firstStable+=stable;finiteSavings+=stage.filter(x=>x.N<inf).length;
let starts=(n===1||states.length<=24)?states.map((_,i)=>i):[...new Set([0,states.length-1,...Array.from({length:Math.min(12,states.length)},(_,i)=>Math.floor(i*(states.length-1)/11))])],fixed=[];
for(let startIndex of starts){let start=states[startIndex],seen=new Set([startIndex]),queue=[startIndex];for(let i=0;i<queue.length;i++)for(let [_,j] of step[queue[i]])if(!seen.has(j)){seen.add(j);queue.push(j);}stateVisits+=seen.size;fixedStarts++;let results=[];for(let T=0;T<=Tmax;T++){let f=formula(T,start),N=uniq(queue.map(i=>ref[T][i]));ck(f.total===N,"fixed width");ck(N===uniq(queue.map(i=>stage[T].keys[i])),"fixed signature");if(f.merged)initialMerges++;results.push({T,N,bits:bits(N),formula:f});}fixed.push({startIndex,reachable:queue,results});}
groups.push({tag,cap,Q,G,dist:dist.map(r=>r.map(x=>Number.isFinite(x)?x:null)),cs,Tmax,states,obs,step,stage,fixed,inf,stable});}
function bq(m,k){return Array.from({length:m+1},(_,i)=>(k>>i)&1);}
for(let m=1;m<=5;m++)for(let k=0;k<2**(m+1);k++)fixtures([m],[bq(m,k)],[[0]],"all-binary-singleton");
for(let a=1;a<=2;a++)for(let b=1;b<=2;b++)for(let g=0;g<4;g++)for(let i=0;i<2**(a+1);i++)for(let j=0;j<2**(b+1);j++)fixtures([a,b],[bq(a,i),bq(b,j)],[[0,g&1],[(g>>1)&1,0]],"all-binary-two");
let rng=601;function rand(m){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>8)%m;}
for(let t=0;t<64;t++){let n=3,cap=Array.from({length:n},()=>1+rand(3)),Q=cap.map(m=>Array.from({length:m+1},()=>rand(3))),G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:rand(2)));fixtures(cap,Q,G,"ternary-three");}
for(let c of [1,3,8,15])fixtures([15],[Array.from({length:16},(_,h)=>+(h>=c))],[[0]],"threshold15");
let ex=groups.find(g=>g.tag==="threshold15"&&g.Q[0][3]===1&&g.Q[0][2]===0);let i=ex.states.findIndex(s=>s[1]===0&&s[2][0]===0),j=ex.states.findIndex(s=>s[1]===0&&s[2][0]===1);ck(ex.stage[1].ref[i]===ex.stage[1].ref[j],"same T1");let a=ex.step[i][0][1],b=ex.step[j][0][1];ck(ex.stage[0].ref[a]===ex.stage[0].ref[b],"valid remaining T0"); // Fresh T2 after one open, original T2 cannot see second increment from ready.
ck(ex.stage[2].ref[i]===ex.stage[2].ref[j]&&ex.stage[2].ref[a]!==ex.stage[2].ref[b],"fresh horizon failure");
const compact={run:601,assertions,groups:groups.length,stateVisits,fixedStarts,quotientStages,finiteSavings,initialMerges,crossHeldMerges,transitions,firstStableSum:firstStable,freshHorizonWitness:{counts:[0,1],threshold:3,originalBudget:2,firstCommand:"Open",newBudget:2},scope:"fixed finite graph/caps/query contract, shrinking command budget, exact finite receipt width; no authorization claim"};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,raw:groups}:compact));
```

## Original compact result
```json
{"run":601,"assertions":1170262,"groups":768,"stateVisits":79095,"fixedStarts":10752,"quotientStages":4905,"finiteSavings":1647,"initialMerges":4498,"crossHeldMerges":3620,"transitions":604862,"firstStableSum":1647,"freshHorizonWitness":{"counts":[0,1],"threshold":3,"originalBudget":2,"firstCommand":"Open","newBudget":2},"scope":"fixed finite graph/caps/query contract, shrinking command budget, exact finite receipt width; no authorization claim"}
```
Full mode emits 768 groups and 15299661 ASCII bytes including final newline.
