// Run 468: joint qubit receiver calibration graph, exact rational-grid tests.
"use strict";
let seed=46820261227>>>0;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),sq=a=>dot(a,a);
const plus=(a,b,s=1)=>a.map((x,i)=>x+s*b[i]),scale=(a,p)=>a.map(x=>p*x);
const D=8,S=32,INF=1e9;
const assert=(x,m)=>{if(!x)throw Error(m)};
const rootLe=(P,Q,r)=>{if(r<0)return false;const z=r*r-P-Q;return z>=0&&z*z>=4*P*Q};
const ceilRoot=P=>{let k=0;while(k*k<P)k++;return k};
const vecs=[];for(let a=-D;a<=D;a++)for(let b=-D;b<=D;b++)for(let c=-D;c<=D;c++)if(a*a+b*b+c*c<=D*D)vecs.push([a,b,c]);
function randomVec(){return vecs[rand(vecs.length)]}
function dist(n,e){let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:INF));
for(const [i,j,w] of e)d[i][j]=d[j][i]=Math.min(d[i][j],w);
for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);return d}
function pathDistances(n,e,i){let best=Array(n).fill(INF);function dfs(j,w,mask){best[j]=Math.min(best[j],w);for(const [u,v,t] of e){const k=u===j?v:v===j?u:-1;if(k>=0&&!(mask&(1<<k)))dfs(k,w+t,mask|(1<<k))}}dfs(i,0,1<<i);return best}
function psd(a,b,c,h){for(const s of [-1,1])for(const t of [-1,1]){const r=S+s*t*c,v=a.map((x,i)=>s*x+t*b[i]+s*t*h[i]);if(r<0||sq(v)>r*r)return false}return true}
function gridDomains(rows,e){let domains=rows.map(([a,b])=>Array.from({length:2*S+1},(_,i)=>i-S).filter(c=>psd(a,b,c,[0,0,0])));let changed=true,steps=0;
while(changed){changed=false;for(const [i,j,w] of e){for(const [u,v] of [[i,j],[j,i]]){const nd=domains[u].filter(x=>domains[v].some(y=>Math.abs(x-y)<=w));steps+=domains[u].length;if(nd.length!==domains[u].length){domains[u]=nd;changed=true}}}if(domains.some(x=>!x.length))return {ok:false,steps,domains};}
return {ok:domains.every(x=>x.length),steps,domains}}
let systems=[];systems.push({rows:[[[8,0,0],[8,0,0]],[[0,0,0],[0,0,0]],[[8,0,0],[-8,0,0]]],e:[[0,1,16],[1,2,16]]});
systems.push({rows:[[[8,0,0],[8,0,0]],[[8,0,0],[-8,0,0]]],e:[[0,1,0]]});
systems.push({rows:[[[8,0,0],[0,8,0]]],e:[]});
for(let k=0;k<420;k++){const n=2+rand(6),rows=Array.from({length:n},()=>[randomVec(),randomVec()]),e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rand(5)<2)e.push([i,j,rand(33)]);systems.push({rows,e})}
let counts={systems:systems.length,contracts:0,rows:0,pathChecks:0,continuousPairChecks:0,gridPsdChecks:0,gridArcChecks:0,operatorPerturbations:0,realAccepted:0,gridAccepted:0,gridGap:0,individualOnlyFalse:0,edgeOnlyFalse:0,realWitnesses:0,gridWitnesses:0,sourceComparisons:0,thresholdChecks:0},examples={},ledger=[];
for(let k=0;k<systems.length;k++){
const {rows:base,e}=systems[k],n=base.length,d=dist(n,e);
for(let i=0;i<n;i++){const alt=pathDistances(n,e,i);for(let j=0;j<n;j++){assert(alt[j]===d[i][j],"path");counts.pathChecks++}}
const PP=base.map(([a,b])=>sq(plus(a,b))),QQ=base.map(([a,b])=>sq(plus(a,b,-1)));
let threshold=1,lim=null;
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(d[i][j]<INF){const den=Math.sqrt(PP[i])+Math.sqrt(QQ[j]);if(den){const f=(2*S+d[i][j])/(4*den);if(f<threshold){threshold=f;lim=[i,j]}}}
let tests=[];
for(let p=0;p<=8;p++){
counts.contracts++;counts.rows+=n;
const scales=Array.from({length:n},()=>p<=4?p:rand(5));
const rows=base.map(([a,b],i)=>[scale(a,scales[i]),scale(b,scales[i])]),P=PP.map((q,i)=>q*scales[i]**2),Q=QQ.map((q,i)=>q*scales[i]**2);
const LO=P.map(q=>Math.sqrt(q)-S),HI=Q.map(q=>S-Math.sqrt(q));
const L=P.map(q=>ceilRoot(q)-S),U=Q.map(q=>S-ceilRoot(q));
let ok=true,grid=true,cert=null,ind=true,edge=true;
for(let i=0;i<n;i++){const [a,b]=rows[i];const source=(sq(a)+sq(b))*S*S<=S**4+dot(a,b)**2;
assert(source===rootLe(P[i],Q[i],2*S),"source unbiased criterion");counts.sourceComparisons++;
if(!source)ind=false;
for(let j=0;j<n;j++)if(d[i][j]<INF){counts.continuousPairChecks++;if(!rootLe(P[i],Q[j],2*S+d[i][j])){ok=false;cert??=[i,j,P[i],Q[j],2*S+d[i][j]]}if(L[i]>U[j]+d[i][j])grid=false;}
for(let c=-S;c<=S;c++){assert(psd(a,b,c,[0,0,0])===(c>=L[i]&&c<=U[i]),"grid PSD");counts.gridPsdChecks++}
for(let trial=0;trial<12;trial++){const c=rand(2*S+1)-S,h=[rand(17)-8,rand(17)-8,rand(17)-8];if(psd(a,b,c,h))assert(c>=L[i]&&c<=U[i],"nonzero vector rescue");counts.operatorPerturbations++}
}
for(const [i,j,w] of e)if(!rootLe(P[i],Q[j],2*S+w)||!rootLe(P[j],Q[i],2*S+w))edge=false;
if(p<=4){assert(ok===(p/4<=threshold+1e-12),"sharp scale");counts.thresholdChecks++;}
const brute=gridDomains(rows,e);counts.gridArcChecks+=brute.steps;assert(grid===brute.ok,"grid graph");
let cReal=null,cGrid=null;
if(ok){counts.realAccepted++;cReal=LO.map((_,i)=>Math.max(...LO.map((x,j)=>x-d[i][j])));
for(let i=0;i<n;i++)assert(cReal[i]>=LO[i]-1e-9&&cReal[i]<=HI[i]+1e-9,"real interval");
for(const [i,j,w] of e)assert(Math.abs(cReal[i]-cReal[j])<=w+1e-9,"real graph");counts.realWitnesses++}
if(grid){counts.gridAccepted++;cGrid=brute.domains.map(x=>x[0]);for(let i=0;i<n;i++)assert(psd(...rows[i],cGrid[i],[0,0,0]),"grid witness");for(const [i,j,w] of e)assert(Math.abs(cGrid[i]-cGrid[j])<=w,"grid edge witness");counts.gridWitnesses++}
if(ok&&!grid){counts.gridGap++;examples.gridGap??={k,p,scales,base,e,P,Q,cReal}}
if(ind&&!ok){counts.individualOnlyFalse++;examples.individualOnly??={k,p,scales,base,e,cert}}
if(ind&&edge&&!ok){counts.edgeOnlyFalse++;examples.edgeOnly??={k,p,scales,base,e,cert}}
tests.push({p,scales,ok,grid,ind,edge,cert,cReal,cGrid});
}
ledger.push({k,base,e,d:d.map(r=>r.map(x=>x===INF?null:x)),threshold,lim,tests})
}
assert(examples.edgeOnly.k===0,"chain fixture");assert(ledger[1].threshold===.5,"sharp common sign fixture");
console.log(JSON.stringify({run:468,units:{vector:D,correlation:S,scale:"p/4"},counts,examples,sharpFixtures:ledger.slice(0,3),...(process.argv.includes("--full")?{ledger}:{} )}));
