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
