# Run 610 — Zero-resource Passport commands: exact coarse receipts and Pareto distinction fronts

Date 2026-12-30 UTC. Exact finite mathematical contract, staged and unpublished.

## Why
Run 607 derived the exact multi-resource receipt when every command spent at least one resource. Run 608 showed free affine commands can force additional receiver coordinates without consuming budget. A finite Passport machine may likewise have free Open, free Close, or free revisions, including zero-cost cycles. Derive its exact information requirements and independent finite refinement without silently assuming positive resource consumption or a finite command horizon. The standard finite-state equivalence baseline is Hopcroft 1971 https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf, with elementary Pareto path dominance. Applies the typed BM V1 §§2–6,9 interface and prior independent Passport models 589,592,595,598,601,604,607. Not a new general graph theory claim or practical authorization evidence.

## 1. Contract
Directed finite graph G on revisions r. State (r,o,h) has hold bit o∈{0,1}, counters h_v∈{0,…,M_v}, M_v≥1; a held state must satisfy h_r≥1. Native operations are unchanged from 607:
- Open from ready attempts one increment of h_r capped at M_r, enters hold; idempotent in hold.
- Close always readies.
- Replace(v) succeeds iff ready and edge (r,v) exists, otherwise denied unchanged.
- Status always observed; observations Q=typed r when ready or HOLD when held; J=q_r(h_r) on common fixed finite label alphabet, arbitrary fixed tables q_v.
Every operation has cost independent of outcome, even denial. Let p,q,c_v∈N₀ᵐ be fixed cost vectors for Open, Close, Replace(v); zero vector is allowed. Shared known B∈N₀ᵐ, command affordable iff cost≤B componentwise, deduct it. Free Q,J observations do not consume resources. All finite affordable histories are admitted, and observation must agree at every prefix; no time limit, hidden guards, cost change, replenishment, revocation semantics or actual access control. For known-start count, initial state fixed and arbitrary finite past unconstrained by the future resource allocation.

## 2. Route resource fronts still exact
For v reachable from r by ready replacements, D(r,v) is the nondominated (componentwise) vector path costs, including zero at r=v; unreachable gives ∅. Allow all finite paths. Any repeated-vertex closed subwalk has nonnegative cost. Deleting it weakly reduces cost componentwise and may leave it equal (a free cycle). Repeat until a simple path. If original cost nondominated, the simple-path cost must be the same; otherwise original was dominated. Therefore
D(r,v)=ND{costs of simple directed paths r→v}.
All sets finite and every point has a real path witness, despite infinitely many free-cycle histories. In particular zero componentwise minimum may be realized by a free path even from a different revision; a componentwise minimum from separate paths still need not be realizable. No shortest-sum substitution.

Remote v≠r can be visited iff ∃d∈D(r,v):d+o q≤B. The first visit requires an initial Close if held and a ready successful-replacement path; any detours, idempotent or denied commands cannot reduce cost. Conversely take the admitted path, first closing if required. Current target visible immediately at cost zero. This proof requires only nonnegativity, not strictly positive costs.

## 3. Count increments and exact signature including unbounded free cycles
Write w=p+q. For local target r, k≥1 attempted ready Opens require at least k p+(k−1+o)q; each requires prior readiness, including an initial Close if held, and between attempts a Close. Taking local Open/Close cycles attains that cost. For a remote target, any first arrival has cost dominating some d+o q. Additional k attempts there consume at least kp+(k−1)q, with no double count of initial Close: the initial Close precedes arrival, later Closes separate target Opens. Leaving and returning cannot reduce required attempts or costs. For k=0, only arrival (remote) or zero (current) is needed.

If w≠0, exact maximum number of attempted Opens:
K_r(B,o)=min_{j:w_j>0} floor((B_j+(1−o)q_j)/w_j),
K_v(B,r,o)=max_{d∈D(r,v):d+o q≤B} min_{j:w_j>0} floor((B_j−d_j−o q_j+q_j)/w_j) for visible remote v.
Coordinates w_j=0 imply p_j=q_j=0; arrival alone constrains them. Every integer attempt count from 0 through K is attainable by the corresponding local word, possibly after a nondominated path. If p=0 and q≠0, a ready initial Open may already be affordable even at B=0; if q=0 and p≠0 every Close is free.

If w=0 then p=q=0, and each visible revision permits an arbitrarily large finite number of attempts at no further cost. Write K_v=∞ at every visible v, including r. No claim of an infinite history ending or output at a limit. Capped counters satisfy h'_v=min(M_v,h_v+k) after k ready attempts, so it suffices to record
κ_v=min(K_v,M_v), σ_{v,κ_v}(h)=(q_v(min(M_v,h+j)))_{j=0,…,κ_v}.
Once attempts reach M_v all possible initial counts have reached cap, and additional labels are constant. This cap is also valid when finite K exceeds M_v. It is a bound on necessary counter labels, not on total allowed history length.

## 4. Exact future equivalence and minimal cost witness
For equal r,o, two raw states are equivalent under B iff their truncated signatures at every visible revision agree. Necessity: if one entry differs, go by its affordable route and make that many attempts. Sufficiency: starting r,o and command history uniquely determine phase, revision, status and resource consumption independently of counters. At any prefix with revision v, its attempted count j satisfies j≤K_v; if j>κ_v then both counters have already saturated and last labels agree. Hence every Q,J,status agrees. This also covers adaptive finite continuations: equal previous observations and shared remaining budget yield the same choices.

Unequal ready revisions or unequal phases immediately differ by Q. Distinct held revisions with different J immediately differ. With equal J, they differ after Close at cost q if affordable; otherwise q≰B, so no later Close can ever become affordable since costs are nonnegative and budgets only decrease. Other held actions cannot change revision or counter, so these states pool by J, even if some held actions are free. For q=0, Close is always affordable, and distinct held revisions never pool. Same-phase same-revision held states with q≰B only need their existing J.

For equal r,o let k_v be the first differing index of complete capped label sequences, ∞ if identical. Candidates for minimal distinguishing resources:
- current r, k_r=0: 0; finite k_r≥1: k_r p+(k_r−1+o)q;
- remote v, for every d∈D(r,v), k_v=0: d+o q; finite k_v≥1: d+o q+k_v p+(k_v−1)q.
Omit unreachable and infinite indices. Take nondominated distinct W of all candidates. For different r,o use 0 for differing initial observation, or q for same J held revisions. Every candidate is an attained distinguishing resource vector, and conversely a first differing observation at a target requires at least its first-difference attempted increments and a route cost, hence spends a vector dominating a candidate. Therefore exact distinguishing budget region is upward closure of W, incl 0 when free command words reveal differences. W empty iff all finite futures equivalent. A zero-cost witness is not necessarily an immediate observation: it may need multiple free commands. No minimization of word length claimed.

## 5. Exact quotient width
Let A_v(κ;l,u) count distinct signatures σ_{v,κ}(h) for l≤h≤u. For all valid raw states, current h_r has range [o,M_r], others [0,M_v]. For each typed phase/revision define F_{r,o}(B)=∏_{visible v} A_v(κ_v;l_v,u_v). Counts factor because admitted counter ranges independent and each signature exactly the information needed. If q≤B then
N_all(B)=Σ_{r,o}F_{r,o}(B).
If q≰B then
N_all(B)=Σ_rF_{r,0}(B)+|∪_r q_r([1,M_r])|.
Free Open and replacement can still expose distinctions among ready states even when Close unaffordable. The pooled held part is only its label union. For any admitted finite domain the smallest fixed-length deterministic binary receiver is ceil(log₂N) bits (pigeonhole and class indices), assuming shared B not stored in receipt. This width is forced by future distinctions, not by an arbitrary Branch bit choice. It is not minimum physical memory with timing, guards, or other state.

Known start (r₀,o₀,h⁰), arbitrary finite past: same as Run607. Restrict current revisions to those graph-reachable from r₀. For current r, a downstream target outside r's strongly connected component (SCC) cannot have been visited before current r, or it would mutually reach r, hence its count remains h⁰_v. In SCC, any counter tuple in [h⁰_v,M_v] is attainable ready by moving along graph paths and increment cycles, then returning ready to r. Regular held state at r has count lower bound min(M_r,h⁰_r+1), by the last ready Open. The one extra possibility is persistent original hold at r=r₀,o₀=1,h⁰_r<M_r (no intervening Close, counters unchanged). Include one extra typed class iff its local signature absent from regular held range; the other digits of its counter tuple can match regular tuples, and initial-hold downstream counts remain fixed. If q≰B include original J in held union instead. Saturated original hold is already regular. These attainability arguments use finite unrestricted past, not a claim that past can be reconstructed or fits current B.

## 6. Update, stabilization and exact independent refinement
Use typed mixed-radix signature digit indices, plus pooled held alphabet if needed; one representative raw state per class. For any affordable action, step representative and recompute class at B−cost. If two representatives initially equivalent, appending any legal finite suffix after the same command is an affordable word at original stage; equal observations imply status equality and equivalent successors. This proves right congruence even when cost=0 (same-stage update). If resources are renewed, the equivalence can refine, and a prior receipt cannot be assumed sufficient. No time or liveness guarantee: all-zero commands may repeat indefinitely.

Let c_v^* be last index with q_v(j)≠q_v(j−1), zero for constant table; C=max_v c_v^*, and d_max componentwise max over all finite Pareto route points (including zero). For any h<h', complete label suffixes coincide iff h,h'≥c_v^*: if h<c, at j=c−1−h the lower count is c−1 and higher count≥c, and their labels differ. Therefore every finite first difference ≤C. Every pair witness is dominated by
B_stab=d_max+q+Cw.
This remains valid even at w=0, and if all costs zero then B_stab=0, no budget expansion required. It is a safe upper resource vector, not a shortest witness or unique minimal stabilization. All-future all-valid count follows: for revision r, ready local c_r+1 classes; held local max(1,c_r), product over reachable remote v≠r of c_v+1. This all-future count uses distinct typed held revisions because Close eventually affordable at B_stab (or free).

Independently compute raw budget-indexed partitions. Sort grid B≤B_stab by |B|₁. Positive-cost affordable actions lead to already evaluated smaller resource stages. Initialize P_B⁰ by Q,J, all affordable statuses, and paid successor class IDs (unaffordable is a budget-visible constant). For each zero-cost action, augment the signature with current P_B^j successor class; reclassify using the same base observations and paid obligations. Every iteration refines the preceding partition: base is preserved, and by induction the more refined successor labels imply earlier successor labels. Equivalently P_B^j compares every zero prefix of length≤j and a paid first action plus all its legal continuations at each possible endpoint. For free status at the endpoint, compare base even before taking that command. At the first stationary partition, classes preserve paid and free transitions and immediate observations, hence preserve arbitrary finite affordable words by induction on word length. Conversely distinct initial/iteration signatures distinguish some finite word (paid suffix from induction on resource sum, or free prefix before that), so no finer-than-necessary merge prohibition. With finite N raw states, number of strict increases in class count ≤N−|P_B⁰|; a single plateau establishes within-stage stability, not global stabilization as B increases. This handles zero loops independently of analytic signatures, unlike the prior single-pass positive-cost recursion.

## 7. Worked boundaries
- One revision cap3, table (0,0,0,1), p=q=0 and all other costs zero. Budget B=0 already forces all future classes, 4 ready plus 3 held classes =7, 3 bits. Ready h0 and h1 both initially label0, but a sequence of free attempts (with free Close between) separates them. Raw refinement class counts 4→5→6→7. The formerly zero-resource receipt cannot be merely the current observation.
- Two mutually reachable revisions caps2, tables (0,0,1) each. Open free, Close costs (0,1), replacements free. At B=(0,0), ready h0/h1 differ by the free Open; held states across revisions with equal J still pool because Close cannot execute. At B=(0,1) those held revisions differ after Close. Free routes do not override hold.
- Free Close and free replacements, paid Open: remote counters distinguish ready states even at zero budget via replacement. Opposite held revisions reveal revision after free Close, despite elapsed paid cost zero.
- A free terminal replacement after alternatives costing (2,0) and (0,3) preserves two incomparable Pareto arrivals, neither dominated by the other. A free route is not a license to ignore resource constraints on earlier edges.
- Positive-only case reduces to 607 exactly. Zero loops require within-stage fixed-point refinement; no liveness/termination oracle. Changing costs or graph, finite past, non-observed status, timed command horizon or renewed resources require new contracts. No cryptographic, operating system or physical efficiency claim.

## 8. Independent replay
Standalone Node.js with exact integral arithmetic. Exhaustive binary tables for single-revision caps1–3 under multiple zero-cost allocations, exhaustive binary two-revision graphs/tables under all-free operations, deterministic random mixed ternary three-revision fixtures, positive-only and scalar all-free controls, explicit route/threshold/held/replacement fixtures. Enumerate all valid states and native transitions. Independently build raw finite resource partitions with within-stage fixed point; compare both directions with analytic truncated signature keys. Verify count formula, fixed-start BFS count, zero and paid transition congruence, Pareto fronts by directly finding minimal distinguishing budgets, all-future stabilization, positive-scalar reduction, and explicit boundaries. Raw output includes cost grids, graph, tables, states, transitions, analytic keys, partition IDs and refinement ranks, sampled pair witness fronts and fixed-start BFS cases. Pair counts/zero-budget hidden pair counts refer to sampled pairs where state space is large, not all pairs for all fixtures. No numerical tolerance; no runtime comparison claimed. Code and finite replay supplement rather than replace the proof.

## Program

```js
"use strict";
let checks=0,groups=[],stages=0,transitions=0,starts=0,visits=0,pairs=0,frontPoints=0,multiFrontPairs=0,mergedHeldStages=0,finiteSavings=0,scalarChecks=0,zeroStages=0,zeroRefinementRounds=0,zeroSplits=0,zeroBudgetHiddenPairs=0,allFreeFixtures=0,zeroCycleFixtures=0;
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
let rawRounds=new Map(),free=cost.map((v,i)=>sum(v)===0?i:-1).filter(i=>i>=0);if(free.length===cost.length)allFreeFixtures++;if(sum(cycle)===0)zeroCycleFixtures++;
for(let B of budgets){let k=E(B);
 const base=states.map((_,i)=>[obs[i],...step[i].map(([ok,j],a)=>!le(cost[a],B)?null:sum(cost[a])===0?[ok]:[ok,ref.get(E(sub(B,cost[a])))[j]])]);
 let ids=classify(base.map(E)),trace=[uniq(ids)];while(free.length){let next=classify(base.map((v,i)=>E([v,...free.map(a=>ids[step[i][a][1]])])));zeroRefinementRounds++;ck(uniq(next)>=uniq(ids),"free refinement monotone");
 if(same(next,ids))break;ck(uniq(next)>uniq(ids),"strict split");zeroSplits+=uniq(next)-uniq(ids);ids=next;trace.push(uniq(ids));}
 ck(trace.length-1<=states.length-trace[0],"finite strict rounds");if(free.length)zeroStages++;ref.set(k,ids);rawRounds.set(k,trace);
}
function Kcap(B){return Math.min(...cycle.map((v,i)=>v>0?Math.floor(B[i]/v):Infinity));}
function targets(r,o,B){let ts=[];for(let v=0;v<n;v++){if(v===r){ts.push([v,Kcap(add(B,mul(q,1-o)))]);continue;}let routes=D[r][v].map(d=>add(d,mul(q,o))).filter(a=>le(a,B));if(routes.length)ts.push([v,Math.max(...routes.map(a=>Kcap(add(sub(B,a),q))))]);}return ts;}
function sig(v,k,h){return E(Array.from({length:Math.min(k,cap[v])+1},(_,j)=>Q[v][Math.min(cap[v],h+j)]));}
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
let out=new Map();for(let i=0;i<states.length;i++)for(let j=0;j<cost.length;j++)if(le(cost[j],B)){let [ok,t]=step[i][j],k=E([keys[i],j]),v=E([ok,(sum(cost[j])===0?keys:stageMap.get(E(sub(B,cost[j]))).keys)[t]]);ck(!out.has(k)||out.get(k)===v,"resource decrement");out.set(k,v);transitions++;}
if(m===1&&sum(cycle)>0){for(let [r,o] of states){let expected=[];for(let v=0;v<n;v++){if(v===r)expected.push([v,Math.floor((B[0]+(1-o)*q[0])/(p[0]+q[0]))]);else if(D[r][v].length&&D[r][v][0][0]+o*q[0]<=B[0])expected.push([v,Math.floor((B[0]-D[r][v][0][0]-o*q[0]+q[0])/(p[0]+q[0]))]);}ck(same(expected,targets(r,o,B)),"scalar reduction");scalarChecks++;}}
let row={B,N:a.size,bits:bits(a.size),formula:f,ids,keys,refinementRanks:rawRounds.get(bk)};stage.push(row);stageMap.set(bk,row);stages++;
}
ck(stageMap.get(E(Bmax)).N===inf,"all-future bound");
let pairList=[];for(let i=0;i<states.length;i++)for(let j=i+1;j<states.length;j++)if(states.length<=24||((i*131+j*17)%29===0)){
let W=witness(i,j),raw=[];for(let B of budgets){let a=ref.get(E(B));if(a[i]===a[j])continue;let minimal=true;for(let t=0;t<m;t++)if(B[t]>0){let b=B.slice();b[t]--;let r=ref.get(E(b));if(r[i]!==r[j]){minimal=false;break;}}if(minimal)raw.push(B);}
raw=pareto(raw);ck(same(W,raw),"exact Pareto witness front");pairs++;if(W.some(v=>sum(v)===0)&&obs[i]===obs[j])zeroBudgetHiddenPairs++;frontPoints+=W.length;if(W.length>1)multiFrontPairs++;pairList.push({i,j,W,raw});}
let fixed=[];let startIds=states.length<=12?states.map((_,i)=>i):[...new Set(Array.from({length:6},(_,i)=>Math.floor(i*(states.length-1)/5)))];
for(let i of startIds){let seen=new Set([i]),Q0=[i];for(let k=0;k<Q0.length;k++)for(let [_,j] of step[Q0[k]])if(!seen.has(j)){seen.add(j);Q0.push(j);}starts++;visits+=seen.size;let results=[];for(let B of budgets){let row=stageMap.get(E(B)),f=formula(B,states[i]),N=uniq(Q0.map(j=>row.ids[j]));ck(f.total===N&&N===uniq(Q0.map(j=>row.keys[j])),"fixed start formula");results.push({B,N,bits:bits(N),formula:f});}fixed.push({i,reachable:Q0,results});}
groups.push({tag,cap,Q,G,cost,D,Bmax,cs,states,obs,step,stage,pairList,fixed,inf});
}
function bq(m,k){return Array.from({length:m+1},(_,i)=>(k>>i)&1);}
for(let m=1;m<=3;m++)for(let k=0;k<2**(m+1);k++)for(let costs of [[[0,0],[0,0],[0,0]],[[0,0],[0,1],[0,0]],[[1,0],[0,0],[0,0]],[[0],[1],[0]]])fixture([m],[bq(m,k)],[[0]],costs,"binary-single");
for(let g=0;g<4;g++)for(let i=0;i<4;i++)for(let j=0;j<4;j++)fixture([1,1],[bq(1,i),bq(1,j)],[[0,g&1],[(g>>1)&1,0]],[[0,0],[0,0],[0,0],[0,0]],"binary-two-all-free");
let seed=610;function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%m;}
function vec(m){return Array.from({length:m},()=>rand(3));}
for(let t=0;t<44;t++){let n=3,cap=Array.from({length:n},()=>1+rand(2)),Q=cap.map(m=>Array.from({length:m+1},()=>rand(3))),G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:rand(2))),cost=Array.from({length:n+2},()=>vec(2));cost[t%(n+2)]=[0,0];if(t%4===0)cost[0]=cost[1]=[0,0];fixture(cap,Q,G,cost,"mixed-three");}
for(let t=0;t<8;t++){let cap=[1,2],Q=cap.map(m=>Array.from({length:m+1},()=>rand(3))),G=[[0,1],[1,0]],cost=Array.from({length:4},()=>[1+rand(2),rand(2)]);fixture(cap,Q,G,cost,"positive-only-reduction");}
fixture([3],[[0,1,0,1]],[[0]],[[0],[0],[0]],"scalar-all-free");
fixture([1,1,1,1],[[0,0],[0,0],[0,0],[0,1]],[[0,1,1,0],[0,0,0,1],[0,0,0,1],[0,0,0,0]],[[0,0],[0,0],[0,0],[2,0],[0,3],[0,0]],"free-cycle-route-tradeoff");
fixture([3],[[0,0,0,1]],[[0]],[[0,0],[0,0],[0,0]],"all-free-threshold");
fixture([2,2],[[0,0,1],[0,0,1]],[[0,1],[1,0]],[[0,0],[0,1],[0,0],[0,0]],"free-open-paid-close");
fixture([1,1],[[0,0],[0,1]],[[0,1],[1,0]],[[1,0],[0,0],[0,0],[0,0]],"free-close-replacement");
let g=groups.at(-4);ck(same(g.D[0][3],[[0,3],[2,0]]),"incomparable routes");
let f=groups.at(-3),x=f.states.findIndex(s=>s[1]===0&&s[2][0]===0),y=f.states.findIndex(s=>s[1]===0&&s[2][0]===1),r0=f.stage[0];ck(f.obs[x]===f.obs[y]&&r0.ids[x]!==r0.ids[y]&&same(f.Bmax,[0,0]),"all-free hidden distinction");
let j=groups.at(-2),a=j.states.findIndex(s=>s[0]===0&&s[1]===0&&same(s[2],[0,0])),b=j.states.findIndex(s=>s[0]===0&&s[1]===0&&same(s[2],[1,0]));ck(j.obs[a]===j.obs[b]&&j.stage[0].ids[a]!==j.stage[0].ids[b],"free open differentiates ready");
let h1=j.states.findIndex(s=>s[0]===0&&s[1]===1&&same(s[2],[1,1])),h2=j.states.findIndex(s=>s[0]===1&&s[1]===1&&same(s[2],[1,1]));ck(j.stage[0].ids[h1]===j.stage[0].ids[h2]&&j.stage.find(r=>same(r.B,[0,1])).ids[h1]!==j.stage.find(r=>same(r.B,[0,1])).ids[h2],"paid close pools held");
let k=groups.at(-1),rr=k.stage[0],s1=k.states.findIndex(s=>s[0]===0&&s[1]===0&&same(s[2],[0,0])),s2=k.states.findIndex(s=>s[0]===0&&s[1]===0&&same(s[2],[0,1]));ck(k.obs[s1]===k.obs[s2]&&rr.ids[s1]!==rr.ids[s2],"free replacement remote distinction");
let summary={run:610,checks,groups:groups.length,stages,transitions,starts,visits,pairs,frontPoints,multiFrontPairs,mergedHeldStages,finiteSavings,scalarChecks,zeroStages,zeroRefinementRounds,zeroSplits,zeroBudgetHiddenPairs,allFreeFixtures,zeroCycleFixtures,examples:{routeTradeoff:g.D[0][3],allFree:{Bmax:f.Bmax,N:r0.N,bits:r0.bits,ranks:r0.refinementRanks},freeOpenPaidClose:{N:j.stage[0].N,ranks:j.stage[0].refinementRanks},freeCloseReplacement:{N:rr.N,ranks:rr.refinementRanks}},scope:"fixed nonnegative integer resource vector costs including zero; finite capped Passport receiver and Pareto witness; no liveness or authorization claim"};
console.log(E(process.argv.includes("--full")?{...summary,raw:groups}:summary));
```

## Original compact result

```json
{"run":610,"checks":663037,"groups":233,"stages":1800,"transitions":397176,"starts":1774,"visits":9813,"pairs":12942,"frontPoints":11920,"multiFrontPairs":5,"mergedHeldStages":319,"finiteSavings":925,"scalarChecks":622,"zeroStages":1512,"zeroRefinementRounds":2051,"zeroSplits":1547,"zeroBudgetHiddenPairs":570,"allFreeFixtures":94,"zeroCycleFixtures":108,"examples":{"routeTradeoff":[[0,3],[2,0]],"allFree":{"Bmax":[0,0],"N":7,"bits":3,"ranks":[4,5,6,7]},"freeOpenPaidClose":{"N":20,"ranks":[6,14,20]},"freeCloseReplacement":{"N":7,"ranks":[5,6,7]}},"scope":"fixed nonnegative integer resource vector costs including zero; finite capped Passport receiver and Pareto witness; no liveness or authorization claim"}
```

Full replay: 233 groups, 6049673 ASCII bytes including final newline. Invocation: node run610.js --full.
