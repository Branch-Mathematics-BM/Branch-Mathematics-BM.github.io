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
