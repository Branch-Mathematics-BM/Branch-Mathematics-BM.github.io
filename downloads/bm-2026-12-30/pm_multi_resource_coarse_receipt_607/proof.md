# Run 607 — Multi-resource coarse Passport receipt and exact Pareto distinguishing costs

Date 2026-12-30 UTC. Exact finite contract; verified replay, staged and unpublished.

## Why
Run 604 proved exact receiver width with a scalar weighted command budget. Run 605 treated multiple resource constraints for affine execution. A coarse Passport machine may have several independently limited resources, so a least-total-cost route may be unaffordable while a higher-total route is affordable. Derive exact future distinctions, forced binary widths, safe shrinking-budget execution, and the minimal resource vectors that reveal differences. Standard multiobjective path dominance and finite-state equivalence are the baseline; prior finite-machine comparator Hopcroft 1971 https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf. This is a specialized derived contract from frozen BM V1 §§2–6,9 and the finite Passport models in Runs 589,592,595,598,601,604, not a claim of new graph theory or actual access control.

## 1. Contract
Fixed directed graph G=(V,E), current revision r, hold bit o∈{0,1}, counters h_v∈{0,...,M_v}, M_v≥1; physical held state requires h_r≥1. Open ready increments h_r capped at M_r and enters hold, Open held idempotent. Close always readies. Replace(v) succeeds iff ready and (r,v)∈E, otherwise denied unchanged. All statuses observed. Free observations Q=HOLD while held, typed r while ready; J=q_r(h_r) with fixed arbitrary finite label tables on a common alphabet. Here q below denotes a command cost vector, distinct from table q_v.

Let p,q,c_v be fixed nonnegative integer resource vectors of dimension m≥1, each nonzero, for Open, Close, Replace(v) respectively. Cost independent of hidden state and outcome, including denial. Both encoder and receiver know the same remaining budget B∈N₀^m. A command a of cost c_a can be executed iff c_a≤B componentwise and consumes that vector. Cost may have zero individual components; at least one component is positive. Free observations at every prefix do not change state. No hidden cost, replenishment, counter reset, policy change, guards beyond stated replacement rules or actual authorization. We count exact distinguishability in this contract, not cryptographic or physical implementation. Known-start variant assumes a fixed known initial state and an arbitrary finite past unconstrained by the future budget.

## 2. Exact route resource frontier
For ready replacements give directed edge (u,v) cost c_v. Let D(r,v) be the set of componentwise nondominated cost vectors of paths from r to v, including zero vector for r=v. Unreachable gives empty set. Each cycle adds a nonzero nonnegative vector since every action cost is nonzero nonnegative. Delete a repeated-vertex cycle: path still connects the same endpoints, cost weakly decreases componentwise and decreases at least one component. Thus a nondominated path cost can be attained by a simple path; enumerate all simple paths, remove duplicates, discard dominated costs. Finite, exact, though not claiming polynomial runtime. This definition differs from a single shortest path by sum, weighted scalarization, or fewest hops. A componentwise minimum computed independently across routes may not be a feasible route.

To observe a remote target v≠r, a held start must first Close; ready replacement path then has cost at least a vector in D(r,v). Observing v is feasible iff there exists d∈D(r,v) with a_v=d+o q≤B. A shortest-resource route followed by no count increments attains each such nondominated arrival. Current target r is observable immediately even held. Idempotent Open and denied replacements cannot improve arrival; nonchanging commands consume nonnegative resources and can be omitted in a minimal cost construction.

## 3. Affordable future increments
Let w=p+q, which has at least one positive component. At current r, k≥1 attempted ready Opens require at least k p+(k−1+o)q componentwise. Each attempted ready Open puts the state held (even if count saturated); before another there must be a Close. Initially held requires separate first Close. Local cycles attain this bound, other operations only add nonnegative costs. For k=0 observing r costs zero. Hence maximum attainable attempted Opens
K_r(B,o)=min_{j:w_j>0} floor((B_j+(1−o)q_j)/w_j).
Nonnegative B and p imply this is at least 0; if all positive-k attempts unaffordable it is exactly 0. Components w_j=0 have p_j=q_j=0 and add no restriction.

For remote v, for k≥1 at least a feasible route vector d+o q is spent before the first visit; k target ready Opens require k p+(k−1)q additional, regardless of detours. Initial Close is before any successful replacement; each intervening Close is after a target Open, so cannot be double counted. For k=0 arrival cost is d+o q. For all routes d with d+o q≤B, compute
K_v(B,r,o)=max_{d∈D(r,v):d+o q≤B} min_{j:w_j>0} floor((B_j−d_j−o q_j+q_j)/w_j).
If no affordable route the target is invisible. For j with w_j=0 arrival affordability alone suffices. Every j=0,...,K_v attainable by taking an affordable route that attains the maximum and the specified number of local attempts, since deleting later cycles never increases cost. This also proves an upper bound on attempted Opens at every affordable prefix ending at that target, regardless of revisits. Count after k attempts is min(M_v,h_v+k). Positive vector costs make every affordable word finite; budget sum strictly decreases with each command.

## 4. Exact equivalence and Pareto witness
Define truncated label signature σ_{v,k}(h)=(q_v(min(M_v,h+j)))_{j=0,...,k}. For two states with equal r,o, all affordable future observable words agree iff σ_{v,K_v} agrees for every visible target including current. Necessity: any unequal signature entry is visited by a feasible route/cycle word. Sufficiency: phase, revision, command status and resource consumption depend only on starting r,o and commands, not counters. Every prefix at v has j≤K_v target attempts and hence identical J; Q and all statuses agree. Adaptive choices do not improve distinguishability, because identical previous observations and shared costs permit identical choices.

Unequal ready labels and unequal phases differ immediately. Unequal held revisions with unequal J differ immediately; with equal J, Close then Q reveals revision exactly at resource cost q. If q is not componentwise affordable, no possible prefix can Close: every prior command consumes nonnegative resources, and all other allowed commands while held are idempotent or denied, so revision remains hidden. Then held states pool across revisions by current J only. In particular positive or even large total budget is not enough if a required resource component is missing.

Let k_v be first differing index of the two complete capped label suffixes at v, or infinity. For equal r,o construct candidate cost vectors:
* current target v=r, k_v=0: zero; finite k_v>0: k_v p+(k_v−1+o) q;
* remote target v for every d∈D(r,v), k_v=0: d+o q; finite k_v>0: d+o q+k_v p+(k_v−1)q.
Omit unreachable and infinite. Take componentwise nondominated vector subset W. Exact distinguishing budget region is upward closure
{B∈N₀^m : ∃w∈W, w≤B}.
Proof: each candidate is achieved by its route/cycle witness. Conversely first unequal output occurs at some target using at least k_v ready attempts there; its spent vector dominates corresponding route/cycle candidate. Equal-phase status cannot differ. Thus W is precisely the minimal distinguishing resource frontier. Each of its cost vectors can be attained by a distinguishing word, and no strictly componentwise-smaller budget separates those states. W empty iff all-future equivalent. For unequal r,o use zero vector if Q/J already differ, or singleton q if both held with equal J and distinct revision. With one resource this collapses to scalar shortest distinguishing cost in Run604. No scalar total of W is generally sufficient to characterize affordability.

## 5. Forced width, all-valid and known start
Let A_v(k;l,u)=cardinality of distinct σ_{v,k}(h) over integer l≤h≤u. Define F_{r,o}(B)=∏ over all visible targets A_v(K_v;l_v,u_v). For all valid states use [o,M_r] at current r, [0,M_v] elsewhere.
If q≤B, N_all(B)=Σ_{r,o}F_{r,o}(B).
If q≰B, N_all(B)=Σ_r F_{r,0}(B)+|∪_r q_r([1,M_r])|.
Proof: independent admitted coordinate ranges form exactly product signature digits; phase/revision blocks are disjoint except held pooling when Close unaffordable. Ready states can still execute affordable commands even when q≰B, so their product is not merely current labels. Held states pool by J only in that case. Minimum fixed binary width is b(B)=ceil(log₂ N(B)), by pigeonhole lower bound and assigning distinct fixed-length class indices. Shared remaining budget is metadata not counted. This is exact worst-case deterministic storage over admitted state classes, not compression of arbitrary historical records or hardware cost.

Known fixed initial (r₀,o₀,h⁰) after arbitrary past: only revisions reachable from r₀ occur. For current reachable r, every visible downstream target outside its SCC C remains h⁰_v, because any previously modified such target would have been visited before r, and mutual reachability would put it in C. Within C ready counters independently range [h⁰_v,M_v]; any tuple is attainable by travel within C and local increment cycles; the past was unrestricted. Regular held at r has local lower bound min(M_r,h⁰_r+1) and other intervals unchanged. Persistent original hold before ever closing is the only extra visible possibility if r=r₀,o₀=1,h⁰_r<M_r; at cap already included. For q≤B, add one exceptional class iff its local σ_{r₀,K_r}(h⁰_r₀) absent from regular held range. Other digits can match regular tuples by construction. For q≰B include its J in the held union across reachable revisions, whether already represented there or not. Use pinned singleton signature ranges for visible downstream, and omit unreachable targets. Formula exact because SCC reachability refers to unconstrained past, not affordability of future. A finite budget for past path would require a different reachable-set calculation.

## 6. Construction, update and stabilization
Choose a deterministic order of typed blocks and their distinct signature digits, use mixed-radix indices; when Close unaffordable, enumerate the pooled held alphabet separately. For known-start reserve exception code only when not represented by regular classes. The construction gives a representative admitted physical state for each code. For any affordable action a, apply raw command to a representative and recompute next class at B−c_a. This is well-defined because any continuation affordable after that action is affordable as part of original prefix; identical original future outputs force same status and successor future equivalence. Known-start reachable domain closed under all legal commands. Thus the state family is an exact budget-dependent right congruence with shrinking resource vector; not a stationary quotient for arbitrary renewed resource allocations.

Let c_v^* be last change index in q_v, zero if constant; C=max_v c_v^*. Run598 gives all-future projected counter min(h_v,c_v^*). Let d_max be the componentwise maximum over all finite nondominated path cost vectors (zero included). Then
B_stab=d_max+q+C(p+q)
componentwise dominates every finite candidate witness above, since any finite difference occurs by k≤C. It suffices for all-future partition in this fixed model, even restricted known-start domain. This is safe not necessarily minimal; d_max need not be a realizable route because used only to bound vectors, not assert a path. Equivalence refines monotonically under componentwise increasing B; there may be multiple incomparable budgets or plateaus with different later distinctions. For integer cost vector grids, raw refinement in increasing budget sum, using lower resource vector successors, yields exact independent classes. Along one chain a plateau does not establish global stabilization. For rational costs and budgets, per-component common integer scaling works; hidden, state-dependent, zero-vector costs or continuous variable costs require another contract.

## 7. Worked examples and failure gates
* Four revisions A,B,C,D, allowed paths A→B→D and A→C→D. Replace B costs (4,1), C (1,5), D (1,1). Pareto arrival frontier {(5,2),(2,6)}; neither dominates. Under budget (2,6), only the second is affordable even though its sum is 8 versus 7. Componentwise minima (2,2) are not achievable by either. Ready A states differing only in D's existing q_D label are distinguished at (2,6) and (5,2), but not at (2,2). This is why one-dimensional shortest-sum route selection fails. If start held add q, and number of affordable subsequent Opens depends on remaining vector. No need to assume independent accessibility of two routes simultaneously; the receiver must answer any feasible future word, not all at once.
* Single revision cap3, threshold q_v(h)=1 iff h≥3; Open cost p=(2,0), Close q=(0,5). Ready counts 0 and 1 share receipt at B=(2,5), because two target Opens require (4,5), not affordable. After Open they are held at 1 and 2, remaining B′=(0,5) allows Close but no subsequent Open; still indistinguishable. Renewing B=(2,5) now makes Close/Open affordable and gives counts 2 vs3. Information deliberately discarded for old budget cannot be reconstructed on renewal; all-future projected count or additional evidence needed.
* Two held revisions with identical J, Close cost (0,5), B=(100,4) cannot reveal revision even with large first resource. Ready revisions remain typed.
* If costs depend on hidden state or success status, affordability itself may distinguish states. If denial costs are different, verify contract and recalculate route/transition model. Zero vector actions allow within-level cycles, invalidating acyclic budget-grid replay. Changing graph/query/history invalidates signature sufficiency unless covered by a new proof. No authorization, security, actual physical system implementation, or performance inference.

## 8. Independent exact replay
Standalone deterministic Node.js. Enumerate valid raw states, observation pairs and direct raw transition/status arrays independently. For each resource vector in grid through B_stab, increasing sum, derive raw observation-class IDs by recursive refinement at B−c_a, omitting unaffordable commands. Compare both directions of analytic equivalence, direct all-valid/fixed-start count formula against raw BFS domain, decrement update consistency and all-future stabilization. Derive independently each sampled pair's minimal separating resource vectors by finding raw divergent class budgets whose immediate coordinate predecessors are not divergent. Since the separation region upward closed, immediate predecessor test suffices: if any strictly smaller budget separates, some immediate predecessor does. Compare with candidate Pareto frontier. All pairs for up to 24 states, deterministic sample for larger systems. Check scalar reduction explicitly. Exhaust binary singleton tables cap1–3 with several cost choices including scalar, all binary cap1 two-revision loopless graphs and query tables for one two-resource choice, 24 seeded 3-revision systems with ternary labels, explicit tradeoff and renewal. Full raw output includes every input graph/cost/query table, route frontier, physical states/steps, stage keys and independent IDs, sampled pair fronts, and reachable known-start sets. Finite check counts are mathematical tests, not independent empirical experiments.

## Original runnable program (Node.js)
```js
"use strict";
let checks=0,groups=[],stages=0,transitions=0,starts=0,visits=0,pairs=0,frontPoints=0,multiFrontPairs=0,mergedHeldStages=0,finiteSavings=0,scalarChecks=0;
function ck(x,m){checks++;if(!x)throw Error(m);}
const E=JSON.stringify,uniq=a=>new Set(a).size,add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),le=(a,b)=>a.every((x,i)=>x<=b[i]),sum=a=>a.reduce((x,y)=>x+y,0),same=(a,b)=>E(a)===E(b);
function bits(n){let b=0;while(2**b<n)b++;return b;}
function pareto(A){let a=[...new Map(A.map(v=>[E(v),v])).values()];return a.filter((v,i)=>!a.some((w,j)=>j!==i&&le(w,v))).sort((a,b)=>E(a).localeCompare(E(b)));}
function classify(A){let m=new Map();return A.map(k=>{if(!m.has(k))m.set(k,m.size);return m.get(k);});}
function grid(B){let a=[[]];for(let b of B)a=a.flatMap(v=>Array.from({length:b+1},(_,i)=>[...v,i]));return a.sort((a,b)=>sum(a)-sum(b)||E(a).localeCompare(E(b)));}
function fixture(cap,Q,G,cost,tag){let n=cap.length,m=cost[0].length,[p,q,...c]=cost,z=Array(m).fill(0),cycle=add(p,q);
let paths=Array.from({length:n},()=>Array.from({length:n},()=>[]));
for(let r=0;r<n;r++){function walk(v,d,seen){paths[r][v].push(d);for(let t=0;t<n;t++)if(G[v][t]&&!seen.includes(t))walk(t,add(d,c[t]),[...seen,t]);}walk(r,z,[r]);}
let D=paths.map(a=>a.map(pareto)),dmax=z.map((_,j)=>Math.max(...D.flat(2).map(v=>v[j]))),cs=Q.map(t=>t.reduce((a,v,j)=>j>0&&v!==t[j-1]?j:a,0)),C=Math.max(...cs),Bmax=add(add(dmax,q),mul(cycle,C));
let vectors=[[]];for(let M of cap)vectors=vectors.flatMap(h=>Array.from({length:M+1},(_,i)=>[...h,i]));
let states=[],idx=new Map();for(let r=0;r<n;r++)for(let o=0;o<2;o++)for(let h of vectors)if(h[r]>=o){idx.set(E([r,o,h]),states.length);states.push([r,o,h]);}
let obs=states.map(([r,o,h])=>E([o?"H":"R"+r,Q[r][h[r]]]));
let step=states.map(([r,o,h])=>cost.map((_,a)=>{let t=r,b=o,k=h.slice(),ok=1;if(a===0){if(!o)k[r]=Math.min(cap[r],h[r]+1);b=1;}else if(a===1)b=0;else if(!o&&G[r][a-2])t=a-2;else ok=0;let j=idx.get(E([t,b,k]));ck(j!==undefined,"raw transition");return [ok,j];}));
let budgets=grid(Bmax),ref=new Map(),stageMap=new Map();
for(let B of budgets){let k=E(B);ref.set(k,classify(states.map((_,i)=>E([obs[i],...step[i].map(([ok,j],a)=>le(cost[a],B)?[ok,ref.get(E(sub(B,cost[a])))[j]]:null)]))));}
function Kcap(B){return Math.min(...cycle.map((v,i)=>v>0?Math.floor(B[i]/v):Infinity));}
function targets(r,o,B){let ts=[];for(let v=0;v<n;v++){if(v===r){ts.push([v,Kcap(add(B,mul(q,1-o)))]);continue;}let routes=D[r][v].map(d=>add(d,mul(q,o))).filter(a=>le(a,B));if(routes.length)ts.push([v,Math.max(...routes.map(a=>Kcap(add(sub(B,a),q))))]);}return ts;}
function sig(v,k,h){return E(Array.from({length:k+1},(_,j)=>Q[v][Math.min(cap[v],h+j)]));}
function key([r,o,h],B){if(o&&!le(q,B))return E(["H",Q[r][h[r]]]);return E([r,o,...targets(r,o,B).map(([v,k])=>[v,sig(v,k,h[v])])]);}
function first(v,h,k){for(let j=0;j<=cap[v];j++)if(Q[v][Math.min(cap[v],h+j)]!==Q[v][Math.min(cap[v],k+j)])return j;return Infinity;}
function witness(i,j){if(obs[i]!==obs[j])return [z];let [r,o,h]=states[i],[s,b,k]=states[j];if(r!==s)return [q];ck(o===b,"typed phase");let W=[];for(let v=0;v<n;v++){let a=first(v,h[v],k[v]);if(!Number.isFinite(a))continue;if(v===r)W.push(a===0?z:add(mul(p,a),mul(q,a-1+o)));else for(let d of D[r][v])W.push(add(add(d,mul(q,o)),a===0?z:add(mul(p,a),mul(q,a-1))));}return pareto(W);}
function formula(B,start){let reachable=Array.from({length:n},(_,i)=>i).filter(i=>!start||D[start[0]][i].length),total=0,held=new Set(),heldLocal=0,exceptionMerged=false;
for(let r of reachable){let S=reachable.filter(v=>D[r][v].length&&D[v][r].length);for(let o=0;o<2;o++){
let range=v=>{if(!start)return [v===r?o:0,cap[v]];if(!S.includes(v))return [start[2][v],start[2][v]];return [v===r&&o?Math.min(cap[v],start[2][v]+1):start[2][v],cap[v]];};
let extra=!!(start&&start[0]===r&&o&&start[1]&&start[2][r]<cap[r]);
if(o&&!le(q,B)){let [l,u]=range(r),loc=new Set(Q[r].slice(l,u+1));if(extra){let v=Q[r][start[2][r]];exceptionMerged=loc.has(v);loc.add(v);}heldLocal+=loc.size;for(let v of loc)held.add(v);continue;}
let prod=1;for(let [v,k] of targets(r,o,B)){let [l,u]=range(v);prod*=uniq(Array.from({length:u-l+1},(_,i)=>sig(v,k,l+i)));}if(extra){let k=targets(r,o,B).find(t=>t[0]===r)[1],[l,u]=range(r);if(Array.from({length:u-l+1},(_,i)=>sig(r,k,l+i)).includes(sig(r,k,start[2][r])))exceptionMerged=true;else prod++;}total+=prod;
}}
return {total:total+held.size,heldLocal,heldUnion:held.size,exceptionMerged};}
let inf=0;for(let r=0;r<n;r++){let P=1;for(let v=0;v<n;v++)if(v!==r&&D[r][v].length)P*=cs[v]+1;inf+=(cs[r]+1+Math.max(1,cs[r]))*P;}
let stage=[];for(let B of budgets){let bk=E(B),ids=ref.get(bk),keys=states.map(s=>key(s,B)),a=new Map(),b=new Map();
for(let i=0;i<states.length;i++){let k=keys[i],id=ids[i];ck(!a.has(k)||a.get(k)===id,"sufficiency");ck(!b.has(id)||b.get(id)===k,"necessity");a.set(k,id);b.set(id,k);}
let f=formula(B,null);ck(f.total===a.size&&a.size===uniq(ids),"all-valid width");if(f.heldLocal>f.heldUnion)mergedHeldStages++;if(a.size<inf)finiteSavings++;
let out=new Map();for(let i=0;i<states.length;i++)for(let j=0;j<cost.length;j++)if(le(cost[j],B)){let [ok,t]=step[i][j],k=E([keys[i],j]),v=E([ok,stageMap.get(E(sub(B,cost[j]))).keys[t]]);ck(!out.has(k)||out.get(k)===v,"resource decrement");out.set(k,v);transitions++;}
if(m===1){for(let [r,o] of states){let expected=[];for(let v=0;v<n;v++){if(v===r)expected.push([v,Math.floor((B[0]+(1-o)*q[0])/(p[0]+q[0]))]);else if(D[r][v].length&&D[r][v][0][0]+o*q[0]<=B[0])expected.push([v,Math.floor((B[0]-D[r][v][0][0]-o*q[0]+q[0])/(p[0]+q[0]))]);}ck(same(expected,targets(r,o,B)),"scalar reduction");scalarChecks++;}}
let row={B,N:a.size,bits:bits(a.size),formula:f,ids,keys};stage.push(row);stageMap.set(bk,row);stages++;
}
ck(stageMap.get(E(Bmax)).N===inf,"all-future bound");
let pairList=[];for(let i=0;i<states.length;i++)for(let j=i+1;j<states.length;j++)if(states.length<=24||((i*131+j*17)%29===0)){
let W=witness(i,j),raw=[];for(let B of budgets){let a=ref.get(E(B));if(a[i]===a[j])continue;let minimal=true;for(let t=0;t<m;t++)if(B[t]>0){let b=B.slice();b[t]--;let r=ref.get(E(b));if(r[i]!==r[j]){minimal=false;break;}}if(minimal)raw.push(B);}
raw=pareto(raw);ck(same(W,raw),"exact Pareto witness front");pairs++;frontPoints+=W.length;if(W.length>1)multiFrontPairs++;pairList.push({i,j,W,raw});}
let fixed=[];let startIds=states.length<=12?states.map((_,i)=>i):[...new Set(Array.from({length:6},(_,i)=>Math.floor(i*(states.length-1)/5)))];
for(let i of startIds){let seen=new Set([i]),Q0=[i];for(let k=0;k<Q0.length;k++)for(let [_,j] of step[Q0[k]])if(!seen.has(j)){seen.add(j);Q0.push(j);}starts++;visits+=seen.size;let results=[];for(let B of budgets){let row=stageMap.get(E(B)),f=formula(B,states[i]),N=uniq(Q0.map(j=>row.ids[j]));ck(f.total===N&&N===uniq(Q0.map(j=>row.keys[j])),"fixed start formula");results.push({B,N,bits:bits(N),formula:f});}fixed.push({i,reachable:Q0,results});}
groups.push({tag,cap,Q,G,cost,D,Bmax,cs,states,obs,step,stage,pairList,fixed,inf});
}
function bq(m,k){return Array.from({length:m+1},(_,i)=>(k>>i)&1);}
for(let m=1;m<=3;m++)for(let k=0;k<2**(m+1);k++)for(let costs of [[[1,0],[0,1],[1,1]],[[1,2],[2,0],[0,1]],[[2],[3],[1]]])fixture([m],[bq(m,k)],[[0]],costs,"binary-single");
for(let g=0;g<4;g++)for(let i=0;i<4;i++)for(let j=0;j<4;j++)fixture([1,1],[bq(1,i),bq(1,j)],[[0,g&1],[(g>>1)&1,0]],[[1,0],[0,1],[2,0],[0,2]],"binary-two");
let seed=607;function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%m;}
function vec(m){let a;do{a=Array.from({length:m},()=>rand(3));}while(sum(a)===0);return a;}
for(let t=0;t<24;t++){let n=3,cap=Array.from({length:n},()=>1+rand(2)),Q=cap.map(m=>Array.from({length:m+1},()=>rand(3))),G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:rand(2)));fixture(cap,Q,G,Array.from({length:n+2},()=>vec(2)),"ternary-three");}
fixture([1,1,1,1],[[0,0],[0,0],[0,0],[0,1]],[[0,1,1,0],[0,0,0,1],[0,0,0,1],[0,0,0,0]],[[1,0],[0,1],[1,1],[4,1],[1,5],[1,1]],"route-tradeoff");
fixture([3],[Array.from({length:4},(_,i)=>+(i>=3))],[[0]],[[2,0],[0,5],[1,1]],"renewal");
let g=groups.at(-2);ck(same(g.D[0][3],[[2,6],[5,2]]),"incomparable routes");let B=[2,6],row=g.stage.find(r=>same(r.B,B));let i=g.states.findIndex(s=>s[0]===0&&s[1]===0&&s[2].every(v=>v===0)),j=g.states.findIndex(s=>s[0]===0&&s[1]===0&&s[2][3]===1&&s[2].slice(0,3).every(v=>v===0));ck(row.ids[i]!==row.ids[j],"longer sum route distinguishes");
let both=g.stage.find(r=>same(r.B,[5,2])),falseMin=g.stage.find(r=>same(r.B,[2,2]));ck(both.ids[i]!==both.ids[j]&&falseMin.ids[i]===falseMin.ids[j],"second route and false coordinatewise minimum");
let f=groups.at(-1),x=f.states.findIndex(s=>s[1]===0&&s[2][0]===0),y=f.states.findIndex(s=>s[1]===0&&s[2][0]===1),a=f.step[x][0][1],b=f.step[y][0][1],B0=[2,5],Br=[0,5],r0=f.stage.find(q=>same(q.B,B0)),rr=f.stage.find(q=>same(q.B,Br));ck(r0.ids[x]===r0.ids[y]&&rr.ids[a]===rr.ids[b]&&r0.ids[a]!==r0.ids[b],"renewal failure");
let summary={run:607,checks,groups:groups.length,stages,transitions,starts,visits,pairs,frontPoints,multiFrontPairs,mergedHeldStages,finiteSavings,scalarChecks,routeTradeoff:{front:g.D[0][3],budget:B},renewal:{budget:B0,afterOpen:Br},scope:"fixed nonzero nonnegative integer resource vector costs; exact coarse Passport receiver and Pareto witness; no authorization claim"};
console.log(E(process.argv.includes("--full")?{...summary,raw:groups}:summary));
```

## Original compact result
```json
{"run":607,"checks":955955,"groups":174,"stages":4307,"transitions":575473,"starts":1417,"visits":7259,"pairs":8326,"frontPoints":7592,"multiFrontPairs":18,"mergedHeldStages":482,"finiteSavings":2342,"scalarChecks":2126,"routeTradeoff":{"front":[[2,6],[5,2]],"budget":[2,6]},"renewal":{"budget":[2,5],"afterOpen":[0,5]},"scope":"fixed nonzero nonnegative integer resource vector costs; exact coarse Passport receiver and Pareto witness; no authorization claim"}
```
Full mode emits 174 groups and 9759362 ASCII bytes including final newline.
