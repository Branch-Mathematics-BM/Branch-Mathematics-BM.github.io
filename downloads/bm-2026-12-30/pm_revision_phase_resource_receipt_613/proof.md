# Run 613 — Revision-specific Passport resource costs and observed charge receipts

Date 2026-12-30 UTC. Exact finite contract, staged and unpublished.

## Why
Run 610 derived capped coarse Passport receipts with nonnegative fixed command vectors, including zero. A revision may instead set its own price for a ready Open, held Close, or denied Replace. In that case identical displayed labels need not imply identical future information. Derive the precise boundary before adding an equation to the handbook. The standard baseline is finite deterministic equivalence/refinement and Pareto path dominance; BM supplies the typed receiver/Seed interface (frozen V1 §§2–6,9), Passport supplies the specified admission and counter law (Runs 589,592,595,598,601,604,607,610). This is not a new general graph theory claim.

## 1. Declared observable contract
Finite directed graph G with n revisions. State (r,o,h), o=0 ready or 1 held, counters 0≤h_v≤M_v, M_v≥1, held h_r≥1. Ready Open increments h_r up to M_r and holds; held Open idempotent. Close readies (idempotent when ready). Replace(v) succeeds only in ready with edge r→v and changes revision; otherwise denied and unchanged. Immediate Q is typed ready r or common HOLD; J=L_r(h_r), fixed arbitrary label table L_r.
For each r,o and command a, a fixed vector c(r,o,a)∈N₀^m is assigned independent of counters. Public B∈N₀^m is remaining budget; before a command its affordability flag c≤B is observable, and on an affordable attempt the charged vector c and native status are observable, with new budget B−c. In particular denied and idempotent commands may cost resources and the vector is observed, not just success. Unaffordable commands do not execute. Free Q,J do not consume budget. All finite affordable histories are admissible, no replenishment, hidden clock, deadline, or change of cost/graph. The observation model matters: if costs and affordability are hidden, this theorem cannot be used unchanged.

Write p_r=c(r,0,Open), q_r=c(r,1,Close), w_r=p_r+q_r, edge c_{r,v}=c(r,0,Replace(v)) on G. All are nonnegative, including zero. Two raw states at the same B are equivalent iff all their common finite affordable continuations have identical observations, including affordability at every prefix (hence their legal languages agree). Public budget and contract need not be encoded in receipt.

## 2. Pareto paths
D(r,v)=ND{sum of c_{i,j} on simple directed paths r→v}, with D(r,r)={0} and ∅ when unreachable. ND removes vector-dominated points and duplicates. A closed subwalk has nonnegative cost; delete each repeated-vertex cycle until simple, never increasing any resource. Thus every path cost dominates a simple path cost, and every nondominated path point occurs among simple paths. This holds with directed, revision-specific, free and asymmetric edges. No extra idempotent or denied action lowers required cost. Every point in D is actually executable from ready; the cost of a prefix is componentwise bounded by total.

## 3. Same-type distinguishing costs and exact signature
For two states of the same r,o, the counters do not affect transitions of revision/phase, status, or command costs. Thus the two trajectories under a common command word have the same r,o at every step. Counter v after k ready Opens there is min(M_v,h_v+k). For any local counter pair h_v,h'_v define j_v=min{k≥0:L_v(min(M_v,h_v+k))≠L_v(min(M_v,h'_v+k))}, ∞ if no such k. The first distinction must be a label at some v, after at least j_v increments there. Conversely observing immediately after j_v increments distinguishes.

At current r, j≥1 increments cost at least j p_r+(j−1+o)q_r: every Open must start ready, and all but the last require Close; initial hold requires its own Close. This bound is attained by staying there. j=0 costs zero. For remote v≠r, the first arrival requires initial Close if o=1 and at least one ready path. The j≥1 increments at v cost at least j p_v+(j−1)q_v. These obligations are disjoint from the ready edge charges and from the initial Close at r. Interleaving other revisions, denied/idempotent commands or extra Opens cannot lower any component. A simple Pareto path followed by j increments attains each candidate vector d+o q_r+j p_v+(j−1)q_v. For remote j=0 the cost is d+o q_r. Taking ND over finite j_v and all route points gives the exact pair-distinguishing front. If there is a distinction at a shorter prefix, that only strengthens the existence of a distinguishing affordable word; the lower bound still applies to some j_v.

At fixed B the local r is always visible. Let
K_r= min_{i:w_{r,i}>0} floor((B_i+(1−o)q_{r,i})/w_{r,i}).
Empty minimum =∞. For remote v, retain d∈D(r,v) with a=d+o q_r≤B. If no d survives, v invisible. Otherwise
K_v=max_{d:a≤B} min_{i:w_{v,i}>0} floor((B_i−a_i+q_{v,i})/w_{v,i}).
The local formula follows from j w_r−(1−o)q_r≤B, remote from a+j w_v−q_v≤B, and zero increments are always allowed for visible v. With w=0 the relevant Open and Close are both free and every increment is affordable at visible v. Truncate κ_v=min(K_v,M_v), since further observations saturate. The exact same-type signature consists of the visible revision indices and label strings S_v(h)=(L_v(min(M_v,h+k)))_{k=0}^{κ_v}. Equality is sufficient by the preceding first-difference bound and necessary by each affordable witness. No minimum-time or shortest-path scalarization is implied.

## 4. Cross-held resource visibility (new boundary)
Ready states in different revisions or ready vs held are immediately distinguishable by Q. For different held revisions r,s, differing current J distinguishes at zero budget. Suppose J equal. If either q_r or q_s is affordable now, Close distinguishes: if only one is affordable their flags differ, if both are affordable their charge vectors differ or the following typed ready revision differs.

If neither Close is affordable, the state cannot change under any affordable command. Held Open is idempotent, Replace denied. For a≠Close define F_r(a;B)=c(r,1,a) if c(r,1,a)≤B, and ⊥ otherwise. Two held revisions then share a class iff J equal and the entire F vector equal. Necessity: an unequal entry either differs in affordability or in the observed charge of a command affordable on both sides. Sufficiency: any affordable non-Close command charges identical vector, produces identical native status and leaves both raw states unchanged. Shared B shrinks to B′≤B, so formerly unaffordable options remain unaffordable; previously equal affordable charges remain equal or both become unaffordable, and both Close remain unaffordable. Induction on finite word length proves equivalence. This includes free commands.

For equal-J different held revisions, the exact minimal vector front is
ND({q_r,q_s} ∪ ⋃_{a≠Close:c(r,1,a)≠c(s,1,a)} {c(r,1,a),c(s,1,a)}).
Every listed vector makes a distinguishing command affordable on one or both sides. A budget dominating none has neither affordable Close and equality of F, so no distinguishing word. If J differs, the front is {0}. Distinct revisions are not necessarily typed at small budgets; equality of current displayed labels alone is no longer enough. The 610 pooled label rule was correct for its uniform-cost assumption, not this extension.

## 5. Forced counts and fixed-start domain
For an admissible range [l_v,u_v], A_v(κ;l,u)=|{S_v(h):l≤h≤u}|. For ready r and Close-affordable held r, class count is product over visible v of A_v. This follows because the counter ranges are independent and each class signature equals its tuple. Ready range all admissible: local [0,M_r]; held local [1,M_r]; other v [0,M_v]. For Close-unaffordable held r the only digits are J and its fixed observed charge signature; pool across revisions by the union of pairs (J,F_r). Thus N_all=sum over all ready and Close-affordable held typed products + |union_{r:q_r≰B}{(L_r(h),F_r):1≤h≤M_r}|. The union removes exactly the overlap, not every same label. Forced fixed binary width b=ceil(log₂ N_all); index classes to attain it and pigeonhole for lower bound. It refers to the declared observation contract rather than physical hardware memory or security.

Known start (r₀,o₀,h⁰), arbitrary finite unrestricted past before current budget. Reachable r are those reachable in G from r₀. A downstream v reachable from r but outside SCC(r) could not have been visited before r, otherwise v→r and r→v imply same SCC. Its range singleton h⁰_v. Within SCC(r), any counter tuple in [h⁰_v,M_v] can be attained in ready at r by moving within SCC, incrementing and closing as needed, then returning. Visits on path from start to SCC need not increment; no past cost bound is assumed. Ordinary held local lower endpoint is min(M_r,h⁰_r+1) from final ready Open; one exception is original persistent held state at r=r₀ with o₀=1 and h⁰_r<M_r, reached without closing (denial/idempotence leaves it unchanged). Add its one class iff its local signature is missing from the regular range; all other digits already lie in their ranges. For pooled held, include that original J with F_r. The same product/held union formula over these admissible ranges is exact by attainability and the earlier equivalence proof. This is not reconstruction of past or a finite-past cost claim.

## 6. Execution and stabilization
For affordable action a, identical class entails identical availability, charge c, native status and next equivalence at B−c: any distinguishing suffix there would be a distinguishing continuation now. Thus the representative update R_{B−c}(f_a(s)) is well-defined on R_B(s). If c=0 it is a same-stage update. Renewal, state-dependent counter costs or invisible charges require separate derivations.

Let C=max_v last changed label index (0 if constant), d_max=componentwise maximum of all route front points, p/q/w as above and max_vec denote componentwise maxima. Every finite first difference ≤C: if h<h′ and h<C_v, at increment C_v−1−h the lower counter is C_v−1, the larger is at or beyond C_v, so labels differ; both beyond C_v have constant same label. Therefore a safe stabilization budget is
B_stab=max_vec(d_max+max_vec(q)+C max_vec(w), all c(r,o,a)).
Every same-type finite witness is bounded by the first vector and every cross-held finite witness by the second set. All held types are visible at this budget. All-future count reduces to Σ_r (C_r+1+max(1,C_r)) ∏_{v≠r reachable}(C_v+1) as in 610. This is a sufficient vector, not necessarily minimal. Finite witness bound does not imply all words fit budget or free loops terminate.

Independent exact baseline: enumerate native valid states. Process budgets in increasing sum. Base signature at B contains Q,J and, for every command, ⊥ if unaffordable or (status,c,paid successor partition) for c≠0, (status,c) for c=0. Positive cost goes to smaller sum. Repeatedly refine base signature with class of zero-cost successor per free command (none for other commands); cost may depend on raw revision/phase, but base already encodes which commands free. Refinement monotone by induction, at most N_raw−N_base strict increases, then first fixed point. At stationary partition, equal base and congruent free and paid successors preserve all finite words. Conversely every separating signature entry yields a finite distinguishing observation/word, inductively by budget sum and split depth. This independently identifies the exact coarsest classes, without assuming label-string formulas. Explicitly includes the charged vector on every affordable command.

## 7. Worked cost-only distinction
Two revisions, cap1 each, both constant label0; both held Close cost2 and held Open free. Hold r=0 is charged0 for denied Replace(0), hold r=1 is charged1 for that same denied command. B=0. Both HOLD/0; neither can Close. Still the former can attempt Replace(0) and observe denied at no cost; the latter observes unaffordable. Their witness front is {0}; the prior label-only pooling would lose one required distinction. In the test machine all ready replacement costs0, two ready typed classes plus two held classes =4 (2 bits). If both held costs became identical, pool at B=0 would have one class, total3 (still 2 bits; a class difference need not change bit width). At budgets where both costs are affordable but unequal, their charged vectors distinguish even when status the same. No claim about practical security or efficiency of such an implementation.

## 8. Independent replay
Exact integer code enumerates binary single-revision tables and binary two-revision graphs, deterministic mixed multi-resource fixtures, uniform-cost and explicit denied-cost controls. Compare analytic keys against independently refined raw partitions in both directions at every grid budget. Check all-valid widths, fixed-start BFS subset widths, every native operation's availability/charge/status and successor congruence, sampled pair Pareto fronts against direct minimal distinguishing budgets, and stabilization. Full raw records include graph, label tables, costs, states, steps, route fronts, budget partitions/keys and refinement counts, sampled pair fronts and fixed-start reachability. No floating tolerance or performance comparison. Test counts are assertions, not independent experiments or universal proof; the derivation above supplies the universal scoped result.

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

let differingCostPairs=0,pooledSameLabelDifferentCost=0;
function fixture(cap,Q,G,cost,tag){
let n=cap.length,m=cost[0][0][0].length,z=Array(m).fill(0),p=cost.map(a=>a[0][0]),q=cost.map(a=>a[1][1]),w=p.map((a,r)=>add(a,q[r]));
let paths=Array.from({length:n},()=>Array.from({length:n},()=>[]));
for(let r=0;r<n;r++){function walk(v,d,seen){paths[r][v].push(d);for(let t=0;t<n;t++)if(G[v][t]&&!seen.includes(t))walk(t,add(d,cost[v][0][t+2]),[...seen,t]);}walk(r,z,[r]);}
let D=paths.map(a=>a.map(pareto)),cs=Q.map(t=>t.reduce((a,v,j)=>j>0&&v!==t[j-1]?j:a,0)),C=Math.max(...cs);
let vmax=a=>z.map((_,j)=>Math.max(...a.map(v=>v[j]))),Bmax=vmax([add(add(vmax(D.flat(2)),vmax(q)),mul(vmax(w),C)),...cost.flat(2)]);
let vectors=[[]];for(let M of cap)vectors=vectors.flatMap(h=>Array.from({length:M+1},(_,i)=>[...h,i]));
let states=[],idx=new Map();for(let r=0;r<n;r++)for(let o=0;o<2;o++)for(let h of vectors)if(h[r]>=o){idx.set(E([r,o,h]),states.length);states.push([r,o,h]);}
let obs=states.map(([r,o,h])=>E([o?"H":"R"+r,Q[r][h[r]]]));
let step=states.map(([r,o,h])=>cost[r][o].map((c,a)=>{let t=r,b=o,k=h.slice(),ok=1;if(a===0){if(!o)k[r]=Math.min(cap[r],h[r]+1);b=1;}else if(a===1)b=0;else if(!o&&G[r][a-2])t=a-2;else ok=0;let j=idx.get(E([t,b,k]));ck(j!==undefined,"raw transition");return [ok,j,c];}));
let budgets=grid(Bmax),ref=new Map(),stageMap=new Map(),rawRounds=new Map();
for(let B of budgets){let k=E(B);
 const base=states.map((_,i)=>[obs[i],...step[i].map(([ok,j,c])=>!le(c,B)?null:sum(c)===0?[ok,c]:[ok,c,ref.get(E(sub(B,c)))[j]])]);
 let ids=classify(base.map(E)),trace=[uniq(ids)];while(step.some(a=>a.some(t=>sum(t[2])===0))){let next=classify(base.map((v,i)=>E([v,...step[i].map(([ok,j,c])=>sum(c)===0?ids[j]:null)])));zeroRefinementRounds++;ck(uniq(next)>=uniq(ids),"free refinement monotone");
 if(same(next,ids))break;ck(uniq(next)>uniq(ids),"strict split");zeroSplits+=uniq(next)-uniq(ids);ids=next;trace.push(uniq(ids));}
 ck(trace.length-1<=states.length-trace[0],"finite strict rounds");ref.set(k,ids);rawRounds.set(k,trace);
}
function Kcap(v,B){return Math.min(...w[v].map((x,i)=>x>0?Math.floor(B[i]/x):Infinity));}
function targets(r,o,B){let ts=[];for(let v=0;v<n;v++){if(v===r){ts.push([v,Kcap(v,add(B,mul(q[r],1-o)))]);continue;}let routes=D[r][v].map(d=>add(d,mul(q[r],o))).filter(a=>le(a,B));if(routes.length)ts.push([v,Math.max(...routes.map(a=>Kcap(v,add(sub(B,a),q[v]))))]);}return ts;}
function sig(v,k,h){return E(Array.from({length:Math.min(k,cap[v])+1},(_,j)=>Q[v][Math.min(cap[v],h+j)]));}
function heldCost(r,B){return cost[r][1].map((c,a)=>a===1?null:le(c,B)?c:null);}
function pool(r,J,B){return E(["H",J,heldCost(r,B)]);}
function key([r,o,h],B){if(o&&!le(q[r],B))return pool(r,Q[r][h[r]],B);return E([r,o,...targets(r,o,B).map(([v,k])=>[v,sig(v,k,h[v])])]);}
function first(v,h,k){for(let j=0;j<=cap[v];j++)if(Q[v][Math.min(cap[v],h+j)]!==Q[v][Math.min(cap[v],k+j)])return j;return Infinity;}
function witness(i,j){if(obs[i]!==obs[j])return [z];let [r,o,h]=states[i],[s,b,k]=states[j];if(r!==s){let W=[q[r],q[s]];for(let a=0;a<n+2;a++)if(a!==1&&!same(cost[r][1][a],cost[s][1][a]))W.push(cost[r][1][a],cost[s][1][a]);return pareto(W);}ck(o===b,"typed phase");let W=[];for(let v=0;v<n;v++){let a=first(v,h[v],k[v]);if(!Number.isFinite(a))continue;if(v===r)W.push(a===0?z:add(mul(p[r],a),mul(q[r],a-1+o)));else for(let d of D[r][v])W.push(add(add(d,mul(q[r],o)),a===0?z:add(mul(p[v],a),mul(q[v],a-1))));}return pareto(W);}
function formula(B,start){let reachable=Array.from({length:n},(_,i)=>i).filter(i=>!start||D[start[0]][i].length),total=0,held=new Set(),heldLocal=0,labelOnly=new Set(),exceptionMerged=false;
for(let r of reachable){let S=reachable.filter(v=>D[r][v].length&&D[v][r].length);for(let o=0;o<2;o++){
let range=v=>{if(!start)return [v===r?o:0,cap[v]];if(!S.includes(v))return [start[2][v],start[2][v]];return [v===r&&o?Math.min(cap[v],start[2][v]+1):start[2][v],cap[v]];};
let extra=!!(start&&start[0]===r&&o&&start[1]&&start[2][r]<cap[r]);
if(o&&!le(q[r],B)){let [l,u]=range(r),loc=new Set(Q[r].slice(l,u+1));if(extra){let v=Q[r][start[2][r]];exceptionMerged=loc.has(v);loc.add(v);}heldLocal+=loc.size;for(let v of loc){held.add(pool(r,v,B));labelOnly.add(v);}continue;}
let prod=1;for(let [v,k] of targets(r,o,B)){let [l,u]=range(v);prod*=uniq(Array.from({length:u-l+1},(_,i)=>sig(v,k,l+i)));}if(extra){let k=targets(r,o,B).find(t=>t[0]===r)[1],[l,u]=range(r);if(Array.from({length:u-l+1},(_,i)=>sig(r,k,l+i)).includes(sig(r,k,start[2][r])))exceptionMerged=true;else prod++;}total+=prod;
}}
return {total:total+held.size,heldLocal,heldUnion:held.size,labelOnly:labelOnly.size,exceptionMerged};}
let inf=0;for(let r=0;r<n;r++){let P=1;for(let v=0;v<n;v++)if(v!==r&&D[r][v].length)P*=cs[v]+1;inf+=(cs[r]+1+Math.max(1,cs[r]))*P;}
let stage=[];for(let B of budgets){let bk=E(B),ids=ref.get(bk),keys=states.map(s=>key(s,B)),a=new Map(),b=new Map();
for(let i=0;i<states.length;i++){let k=keys[i],id=ids[i];ck(!a.has(k)||a.get(k)===id,"sufficiency "+tag+" "+bk+" "+i);ck(!b.has(id)||b.get(id)===k,"necessity "+tag+" "+bk+" "+i);a.set(k,id);b.set(id,k);}
let f=formula(B,null);ck(f.total===a.size&&a.size===uniq(ids),"all-valid width");if(f.heldLocal>f.heldUnion)mergedHeldStages++;if(f.heldUnion>f.labelOnly)pooledSameLabelDifferentCost++;if(a.size<inf)finiteSavings++;
let out=new Map();for(let i=0;i<states.length;i++)for(let j=0;j<n+2;j++){let [ok,t,c]=step[i][j],k=E([keys[i],j]),v=!le(c,B)?null:E([ok,c,(sum(c)===0?keys:stageMap.get(E(sub(B,c))).keys)[t]]);ck(!out.has(k)||out.get(k)===v,"observed resource decrement");out.set(k,v);transitions++;}
let row={B,N:a.size,bits:bits(a.size),formula:f,ids,keys,refinementRanks:rawRounds.get(bk)};stage.push(row);stageMap.set(bk,row);stages++;
}
ck(stageMap.get(E(Bmax)).N===inf,"all-future bound");
let pairList=[];for(let i=0;i<states.length;i++)for(let j=i+1;j<states.length;j++)if(states.length<=24||((i*131+j*17)%29===0)){
let W=witness(i,j),raw=[];for(let B of budgets){let a=ref.get(E(B));if(a[i]===a[j])continue;let minimal=true;for(let t=0;t<m;t++)if(B[t]>0){let b=B.slice();b[t]--;let r=ref.get(E(b));if(r[i]!==r[j]){minimal=false;break;}}if(minimal)raw.push(B);}
raw=pareto(raw);ck(same(W,raw),"exact Pareto witness front "+tag);pairs++;if(W.some(v=>sum(v)===0)&&obs[i]===obs[j])zeroBudgetHiddenPairs++;frontPoints+=W.length;if(W.length>1)multiFrontPairs++;pairList.push({i,j,W,raw});}
let fixed=[];let startIds=states.length<=12?states.map((_,i)=>i):[...new Set(Array.from({length:6},(_,i)=>Math.floor(i*(states.length-1)/5)))];
for(let i of startIds){let seen=new Set([i]),Q0=[i];for(let k=0;k<Q0.length;k++)for(let [_,j] of step[Q0[k]])if(!seen.has(j)){seen.add(j);Q0.push(j);}starts++;visits+=seen.size;let results=[];for(let B of budgets){let row=stageMap.get(E(B)),f=formula(B,states[i]),N=uniq(Q0.map(j=>row.ids[j]));ck(f.total===N&&N===uniq(Q0.map(j=>row.keys[j])),"fixed start formula");results.push({B,N,bits:bits(N),formula:f});}fixed.push({i,reachable:Q0,results});}
groups.push({tag,cap,Q,G,cost,D,Bmax,cs,states,obs,step,stage,pairList,fixed,inf});
}
let seed=613;function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%m;}
function vec(m){return Array.from({length:m},()=>rand(3));}
function bq(m,k){return Array.from({length:m+1},(_,i)=>(k>>i)&1);}
function sameCost(n,c){return Array.from({length:n},()=>[c,c]);}
for(let m=1;m<=3;m++)for(let k=0;k<2**(m+1);k++)for(let cost of [[[[0,0],[1,0],[0,1]],[[1,0],[0,0],[1,1]]],[[[1,0],[0,1],[0,0]],[[0,0],[1,0],[0,1]]]])fixture([m],[bq(m,k)],[[0]],[cost],"binary-single");
for(let g=0;g<4;g++)for(let i=0;i<4;i++)for(let j=0;j<4;j++)fixture([1,1],[bq(1,i),bq(1,j)],[[0,g&1],[(g>>1)&1,0]],[[[[0],[0],[0],[1]],[[0],[2],[0],[1]]],[[[1],[0],[1],[0]],[[0],[1],[1],[0]]]],"binary-two");
for(let t=0;t<55;t++){let n=2+t%2,m=1+t%2,cap=Array.from({length:n},()=>1+rand(2)),Q=cap.map(M=>Array.from({length:M+1},()=>rand(3))),G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:rand(2))),cost=Array.from({length:n},()=>Array.from({length:2},()=>Array.from({length:n+2},()=>vec(m))));cost[t%n][t%2][t%(n+2)]=Array(m).fill(0);fixture(cap,Q,G,cost,"mixed");}
fixture([2,2],[[0,0,1],[0,0,1]],[[0,1],[1,0]],sameCost(2,[[0,0],[0,1],[0,0],[0,0]]),"uniform-reduction");
fixture([1,1],[[0,0],[0,0]],[[0,1],[1,0]],[[[[0],[0],[0],[0]],[[0],[2],[0],[0]]],[[[0],[0],[0],[0]],[[0],[2],[1],[0]]]],"denied-replace-observable");
let g=groups.at(-1),i=g.states.findIndex(s=>s[0]===0&&s[1]===1&&same(s[2],[1,1])),j=g.states.findIndex(s=>s[0]===1&&s[1]===1&&same(s[2],[1,1]));ck(g.obs[i]===g.obs[j]&&g.stage[0].ids[i]!==g.stage[0].ids[j]&&g.stage[0].formula.heldUnion===2&&g.stage[0].formula.labelOnly===1,"visible denied cost at zero");
let summary={run:613,checks,groups:groups.length,stages,transitions,starts,visits,pairs,frontPoints,multiFrontPairs,mergedHeldStages,finiteSavings,zeroRefinementRounds,zeroSplits,zeroBudgetHiddenPairs,pooledSameLabelDifferentCost,examples:{deniedReplace:{B:g.stage[0].B,N:g.stage[0].N,bits:g.stage[0].bits,held:g.stage[0].formula,states:[i,j],front:g.pairList.find(t=>t.i===i&&t.j===j).W}},scope:"fixed nonnegative revision/phase-dependent resource costs, observable availability and charged vectors; finite capped Passport receipt, no liveness or authorization claim"};
console.log(E(process.argv.includes("--full")?{...summary,raw:groups}:summary));
```

## Original compact result

```json
{"run":613,"checks":1506354,"groups":177,"stages":3407,"transitions":1027169,"starts":1492,"visits":7693,"pairs":11200,"frontPoints":10157,"multiFrontPairs":10,"mergedHeldStages":32,"finiteSavings":1518,"zeroRefinementRounds":3804,"zeroSplits":1513,"zeroBudgetHiddenPairs":358,"pooledSameLabelDifferentCost":444,"examples":{"deniedReplace":{"B":[0],"N":4,"bits":2,"held":{"total":4,"heldLocal":2,"heldUnion":2,"labelOnly":1,"exceptionMerged":false},"states":[5,11],"front":[[0]]}},"scope":"fixed nonnegative revision/phase-dependent resource costs, observable availability and charged vectors; finite capped Passport receipt, no liveness or authorization claim"}
```

Full replay: 177 groups, 12124863 ASCII bytes including final newline. Invocation: node run613.js --full.
