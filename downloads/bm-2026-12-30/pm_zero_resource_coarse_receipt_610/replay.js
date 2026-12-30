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
