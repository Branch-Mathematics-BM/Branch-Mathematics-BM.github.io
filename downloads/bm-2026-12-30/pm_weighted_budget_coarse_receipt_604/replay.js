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
