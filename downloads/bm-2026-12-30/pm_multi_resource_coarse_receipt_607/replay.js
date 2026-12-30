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
