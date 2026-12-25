"use strict";
let seed=37420261225>>>0;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>=0)%n}
function assert(x,m){if(!x)throw Error(m)}
function space(p,d){const n=p**d,add=Array.from({length:n},()=>Array(n));for(let a=0;a<n;a++)for(let b=0;b<n;b++){let x=a,y=b,v=0,k=1;for(let i=0;i<d;i++){v+=((x%p+y%p)%p)*k;x=Math.floor(x/p);y=Math.floor(y/p);k*=p}add[a][b]=v;}
const scale=Array.from({length:n},(_,v)=>{let a=[0];for(let j=1;j<p;j++)a.push(add[a[j-1]][v]);return a});
const expand=(mask,v)=>{let t=0;for(let i=0;i<n;i++)if(mask>>i&1)for(const a of scale[v])t|=1<<add[i][a];return t>>>0};
let masks=[1],known=new Map([[1,0]]);for(let i=0;i<masks.length;i++)for(let v=0;v<n;v++){const t=expand(masks[i],v);if(!known.has(t)){known.set(t,masks.length);masks.push(t);}}
function sum(a,b){let t=0;for(let i=0;i<n;i++)if(a>>i&1)for(let j=0;j<n;j++)if(b>>j&1)t|=1<<add[i][j];return t>>>0}
const join=masks.map(a=>masks.map(b=>known.get(sum(a,b))));return {p,d,n,masks,known,join,expand,row:v=>known.get(expand(1,v))};
}
const spaces=new Map();function contract(d){if(spaces.has(d))return spaces.get(d);const A=space(2,d),B=space(3,d),n=A.masks.length*B.masks.length,sz=B.masks.length,unpack=s=>[Math.floor(s/sz),s%sz],pack=(a,b)=>a*sz+b;
const pair=Array.from({length:n},(_,i)=>unpack(i)),sup=pair.map(([a,b])=>pair.map(([u,v],s)=>((A.masks[u]&A.masks[a])===A.masks[a]&&(B.masks[v]&B.masks[b])===B.masks[b])?s:-1).filter(s=>s>=0));
const join=pair.map(([a,b])=>pair.map(([u,v])=>pack(A.join[a][u],B.join[b][v])));
let out={A,B,n,pack,unpack,sup,join};spaces.set(d,out);return out}
function rowState(C,r){return C.pack(C.A.row(r.a),C.B.row(r.b))}
function makeRow(d,id){let a=0,b=0,x=[];for(let j=0;j<d;j++){let z=rnd(6);x.push(z);a+=(z%2)*2**j;b+=(z%3)*3**j;}return {id,a,b,x,w:1+rnd(15)}}
const stats={systems:0,subsets:0,queryChecks:0,canonicalChecks:0,frontierUpdates:0,mergeChecks:0,mergePairs:0,greedyLocalLosses:0,independentPrimeLosses:0,rawRows:0,finalStates:0,peakStates:0,originalSubsetStates:0,singleStateContextFailures:0,dominancePrunes:0,witnessChecks:0};
function put(M,s,cost,ids){const v=M.get(s);if(!v||cost<v.cost||(cost===v.cost&&ids<v.ids))M.set(s,{cost,ids});}
function prune(C,M){const N=new Map();for(const [s,w] of M){let dominated=false;for(const t of C.sup[s])if(t!==s&&M.has(t)&&M.get(t).cost<=w.cost){dominated=true;break}if(!dominated)N.set(s,w);else stats.dominancePrunes++;}return N;}
function compile(C,rows){let M=new Map([[0,{cost:0,ids:0}]]);for(const r of rows){const s=rowState(C,r),N=new Map(M);for(const [t,w] of M){stats.frontierUpdates++;put(N,C.join[t][s],w.cost+r.w,w.ids|(1<<r.id));}M=prune(C,N);stats.peakStates=Math.max(stats.peakStates,M.size);}return M;}
function merge(C,M,N){let P=new Map();for(const [a,u] of M)for(const [b,v] of N){stats.mergePairs++;assert(!(u.ids&v.ids),"non-disjoint witness");put(P,C.join[a][b],u.cost+v.cost,u.ids|v.ids);}return prune(C,P);}
function brute(C,rows){let M=new Map();for(let z=0;z<1<<rows.length;z++){let a=1,b=1,w=0,ids=0;for(let j=0;j<rows.length;j++)if(z>>j&1){let r=rows[j];a=C.A.expand(a,r.a);b=C.B.expand(b,r.b);w+=r.w;ids|=1<<r.id;}put(M,C.pack(C.A.known.get(a),C.B.known.get(b)),w,ids);stats.subsets++;}return M;}
function envelopes(C,M){return C.sup.map(ts=>ts.reduce((v,s)=>M.has(s)?Math.min(v,M.get(s).cost):v,Infinity))}
function eqFront(M,N){assert(M.size===N.size,"frontier size");for(const [s,w] of M){stats.canonicalChecks++;assert(N.get(s)?.cost===w.cost,"frontier cost");}}
function check(C,M,expected,rows){let got=envelopes(C,M);for(let s=0;s<C.n;s++){stats.queryChecks++;assert(got[s]===expected[s],"query");}
for(const [s,w] of M){let a=1,b=1,c=0;for(const r of rows)if(w.ids>>r.id&1){a=C.A.expand(a,r.a);b=C.B.expand(b,r.b);c+=r.w;}assert(c===w.cost&&s===C.pack(C.A.known.get(a),C.B.known.get(b)),"original-ID witness");stats.witnessChecks++;}}
function allState(C,rows){return rows.reduce((s,r)=>C.join[s][rowState(C,r)],0)}
function minCompletion(C,M,target){let best=null;for(const s of C.sup[target])if(M.has(s)){let r=M.get(s);if(!best||r.cost<best.cost)best=r;}return best;}
function greedyPrime(C,rows,which){let V=which===0?C.A:C.B,span=0,out=0;for(const r of rows.slice().sort((a,b)=>a.w-b.w||a.id-b.id)){const s=V.join[span][V.row(which===0?r.a:r.b)];if(s!==span){span=s;out|=1<<r.id;}}return out;}
let ledger=[];
for(let j=0;j<360;j++){const d=1+rnd(3),n=5+rnd(7),C=contract(d),rows=Array.from({length:n},(_,i)=>makeRow(d,i)),P=brute(C,rows),base=prune(C,P),M=compile(C,rows),env=envelopes(C,P),target=allState(C,rows);
eqFront(base,M);check(C,M,env,rows);
for(const [s,w] of M){let reduced=new Map(M);reduced.delete(s);let q=envelopes(C,reduced)[s];assert(q>w.cost,"non-dominated state necessary");stats.singleStateContextFailures++;}
const independent=greedyPrime(C,rows,0)|greedyPrime(C,rows,1),price=rows.reduce((v,r)=>v+((independent>>r.id&1)?r.w:0),0),opt=env[target];assert(price>=opt,"independent prime lower");if(price>opt)stats.independentPrimeLosses++;
let shardLoss=0,splits=[];
for(let k=0;k<3;k++){const A=[],B=[];for(const r of rows)(rnd(2)?A:B).push(r);let ma=compile(C,A),mb=compile(C,B),merged=merge(C,ma,mb);eqFront(M,merged);check(C,merged,env,rows);stats.mergeChecks++;
let localA=minCompletion(C,ma,allState(C,A)),localB=minCompletion(C,mb,allState(C,B));let subset=rows.filter(r=>(localA.ids|localB.ids)>>r.id&1),localOnly=envelopes(C,compile(C,subset))[target],loss=localOnly>opt;shardLoss+=Number(loss);stats.greedyLocalLosses+=Number(loss);splits.push({A:A.map(r=>r.id),B:B.map(r=>r.id),frontierA:ma.size,frontierB:mb.size,merged:merged.size,localA,localB,localOnlyMergedCost:localOnly,globalOpt:opt});}
stats.systems++;stats.rawRows+=n;stats.finalStates+=M.size;stats.originalSubsetStates+=P.size;
ledger.push({d,rows,target,opt,price,rawStates:P.size,frontier:[...M].map(([s,w])=>({s,...w})),shardLoss,splits});}
const C=contract(1),A={id:0,a:1,b:1,x:[1],w:3},B={id:1,a:1,b:0,x:[3],w:1},D={id:2,a:0,b:2,x:[2],w:1};
const local=compile(C,[A,B]),localOpt=minCompletion(C,local,allState(C,[A,B])),combined=merge(C,local,compile(C,[D])),t=allState(C,[A,B,D]),globalOpt=envelopes(C,combined)[t],bad=envelopes(C,compile(C,[A,D]))[t];assert(localOpt.cost===3&&globalOpt===2&&bad===3,"context counterexample");
const ip=[{...A,w:3},{...B,w:2},{...D,w:2}],ipM=compile(C,ip),ipOpt=envelopes(C,ipM)[t],ipMask=greedyPrime(C,ip,0)|greedyPrime(C,ip,1),ipCost=ip.reduce((s,r)=>s+((ipMask>>r.id&1)?r.w:0),0);assert(ipOpt===3&&ipCost===4,"independent-prime example");
let out={independentPrimeExample:{rows:ip,bestJoint:ipOpt,separateBasisUnionCost:ipCost},seed:37420261225,...stats,subspaces:[1,2,3].map(d=>{const C=contract(d);return [d,C.A.masks.length,C.B.masks.length,C.n]}),counterexample:{localRows:[A,B],localOptimal:localOpt,newRow:D,mergedOptimal:globalOpt,localOptOnlyMerged:bad},sample:ledger[0]};
if(typeof process!=="undefined"&&process.argv.includes("--full"))out.ledger=ledger;console.log(JSON.stringify(out));
