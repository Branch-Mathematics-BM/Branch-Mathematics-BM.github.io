"use strict";
let seed=4242026;
function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
const INF=1e12;
function maskHas(m,i){return (m&(1<<i))!==0;}
function bitcount(m){let r=0;while(m){m&=m-1;r++;}return r;}
function dag(n,edges){
 let indeg=Array(n).fill(0),out=Array.from({length:n},()=>[]);
 for(let [a,b] of edges){indeg[b]++;out[a].push(b);}
 let Q=[];for(let i=0;i<n;i++)if(!indeg[i])Q.push(i);
 for(let k=0;k<Q.length;k++)for(let b of out[Q[k]])if(--indeg[b]===0)Q.push(b);
 return Q.length===n;
}
// Classical maximum weight closure / s-t mincut; edge [u,v] means u before v.
function minClosure(w,edges,forceIn=[],forceOut=[]){
 const n=w.length,s=n,t=n+1,G=Array.from({length:n+2},()=>[]);
 const W=w.reduce((a,b)=>a+Math.abs(b),0),L=W+1;
 const add=(a,b,c)=>{let i=G[a].length,j=G[b].length;G[a].push({v:b,c,rev:j});G[b].push({v:a,c:0,rev:i});};
 let base=0;
 for(let i=0;i<n;i++)if(w[i]<0){base+=w[i];add(s,i,-w[i]);}else if(w[i]>0)add(i,t,w[i]);
 for(let [u,v] of edges)add(v,u,L);
 for(let i of forceIn)add(s,i,L);
 for(let i of forceOut)add(i,t,L);
 let flow=0;
 for(;;){
  let d=Array(n+2).fill(-1),Q=[s];d[s]=0;
  for(let q=0;q<Q.length;q++)for(let e of G[Q[q]])if(e.c>0&&d[e.v]<0){d[e.v]=d[Q[q]]+1;Q.push(e.v);}
  if(d[t]<0){
   let val=base+flow,chosen=Q.filter(x=>x<n).sort((a,b)=>a-b);
   if(val>W||forceIn.some(i=>!chosen.includes(i))||forceOut.some(i=>chosen.includes(i))||edges.some(([u,v])=>chosen.includes(v)&&!chosen.includes(u)))return [INF,[]];
   if(chosen.reduce((a,i)=>a+w[i],0)!==val)throw Error("cut witness");
   return [val,chosen];
  }
  let it=Array(n+2).fill(0);
  function dfs(u,f){if(u===t)return f;for(;it[u]<G[u].length;it[u]++){let e=G[u][it[u]];if(e.c&&d[e.v]===d[u]+1){let h=dfs(e.v,Math.min(f,e.c));if(h){e.c-=h;G[e.v][e.rev].c+=h;return h;}}}return 0;}
  for(;;){let x=dfs(s,INF);if(!x)break;flow+=x;}
 }
}
function receipt(w,E,B){
 let F=[],witness=[];
 for(let m=0;m<1<<B.length;m++){
  const [v,I]=minClosure(w,E,B.filter((_,i)=>maskHas(m,i)),B.filter((_,i)=>!maskHas(m,i)));
  F.push(v);witness.push(I);
 }
 let P=[];
 for(let j=0;j<B.length;j++)for(let i=0;i<B.length;i++)if(i!==j&&F.every((v,m)=>v===INF||!maskHas(m,j)||maskHas(m,i)))P.push([i,j]);
 return {F,P,witness,delta:w.reduce((a,b)=>a+b,0),B};
}
function prefixOracle(w,E,B){
 // Independently enumerate reachable prefixes by appending every enabled event.
 let n=w.length,req=Array(n).fill(0);
 for(let [a,b] of E)req[b]|=1<<a;
 let seen=new Uint8Array(1<<n),F=Array(1<<B.length).fill(INF),sums=new Int32Array(1<<n);seen[0]=1;
 let states=0,steps=0;
 for(let m=0;m<1<<n;m++){
  if(m){let b=m&-m;sums[m]=sums[m^b]+w[31-Math.clz32(b)];}
  if(!seen[m])continue;states++;
  let bm=0;for(let i=0;i<B.length;i++)if(maskHas(m,B[i]))bm|=1<<i;
  F[bm]=Math.min(F[bm],sums[m]);
  for(let v=0;v<n;v++)if(!maskHas(m,v)&&(m&req[v])===req[v]){seen[m|(1<<v)]=1;steps++;}
 }
 return {F,states,steps,acyclic:!!seen[(1<<n)-1]};
}
function graft(R,S,cross){
 let b=R.B.length,c=S.B.length,PE=[...R.P,...S.P.map(([u,v])=>[u+b,v+b]),...cross];
 if(!dag(b+c,PE))return {valid:false};
 let best=INF,where=null,checks=0;
 for(let i=0;i<R.F.length;i++)if(R.F[i]!==INF)for(let j=0;j<S.F.length;j++)if(S.F[j]!==INF){
  checks++;let m=i|(j<<b);
  if(cross.some(([u,v])=>maskHas(m,v)&&!maskHas(m,u)))continue;
  let q=R.F[i]+S.F[j];if(q<best){best=q;where=[i,j];}
 }
 return {valid:true,best,where,checks,delta:R.delta+S.delta};
}
function fixture(n,b){
 let w=Array.from({length:n},()=>rnd(21)-10),E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(5)===0)E.push([i,j]);
 let B=Array.from({length:n},(_,i)=>i);
 for(let j=n-1;j>0;j--){let k=rnd(j+1);[B[j],B[k]]=[B[k],B[j]];}B=B.slice(0,b);
 return {w,E,B,R:receipt(w,E,B)};
}
function combine(A,B,cross){
 let n=A.w.length,b=A.B.length,ids=[...A.B,...B.B.map(i=>i+n)];
 return {w:[...A.w,...B.w],E:[...A.E,...B.E.map(([u,v])=>[u+n,v+n]),...cross.map(([u,v])=>[ids[u],ids[v]])]};
}
function randomCross(b,c,num){
 let E=[];
 for(let k=0;k<num;k++){let u=rnd(b),v=b+rnd(c);if(rnd(2))[u,v]=[v,u];if(!E.some(([a,b])=>a===u&&b===v))E.push([u,v]);}
 return E;
}
function probe(A,m){
 let n=A.w.length,M=2*A.w.reduce((a,b)=>a+Math.abs(b),0)+1,w=A.w.slice(),E=A.E.slice();
 let k=0;
 for(let j=0;j<A.B.length;j++){
  let b=A.B[j],i=w.length;
  if(maskHas(m,j)){w.push(-M);E.push([b,i]);k++;}
  else{w.push(M);E.push([i,b]);}
 }
 let [v]=minClosure(w,E);return {lifted:v+k*M,M};
}
let total={fixtures:0,boundaryCells:0,prefixStates:0,prefixSteps:0,submodularChecks:0,probeChecks:0,infeasibleProbes:0,grafts:0,cyclic:0,acyclic:0,combinationChecks:0,directCutComparisons:0,witnessChecks:0,scalarMisses:0,serialUnsafe:0,serialConservative:0,independentMisses:0},details=[];
function audit(A){
 const O=prefixOracle(A.w,A.E,A.B);if(!O.acyclic)throw Error("local cycle");
 total.fixtures++;total.prefixStates+=O.states;total.prefixSteps+=O.steps;
 let W=A.w.reduce((a,b)=>a+Math.abs(b),0);
 for(let m=0;m<A.R.F.length;m++){
  total.boundaryCells++;let v=A.R.F[m];if(v!==O.F[m])throw Error("boundary oracle");
  let P=probe(A,m);total.probeChecks++;
  if(v===INF){total.infeasibleProbes++;if(P.lifted<=W)throw Error("impossible probe");}
  else if(P.lifted!==v)throw Error("probe exact");
 }
 for(let i=0;i<A.R.F.length;i++)if(A.R.F[i]!==INF)for(let j=0;j<A.R.F.length;j++)if(A.R.F[j]!==INF){
  total.submodularChecks++;if(A.R.F[i&j]===INF||A.R.F[i|j]===INF||A.R.F[i]+A.R.F[j]<A.R.F[i&j]+A.R.F[i|j])throw Error("submodularity");
 }
}
for(let k=0;k<1200;k++){
 let n=3+rnd(4),m=3+rnd(4),b=1+rnd(Math.min(4,n)),c=1+rnd(Math.min(4,m));
 let A=fixture(n,b),B=fixture(m,c);audit(A);audit(B);
 let cross=randomCross(b,c,1+rnd(8)),C=combine(A,B,cross),G=graft(A.R,B.R,cross),O=prefixOracle(C.w,C.E,[]);
 total.grafts++;total.prefixStates+=O.states;total.prefixSteps+=O.steps;
 if(G.valid!==O.acyclic||G.valid!==dag(C.w.length,C.E))throw Error("cycle contract");
 if(!G.valid){total.cyclic++;continue;}total.acyclic++;
 total.combinationChecks+=G.checks;total.directCutComparisons++;
 let [v]=minClosure(C.w,C.E);
 if(v!==G.best||v!==O.F[0])throw Error("graft");
 let [i,j]=G.where,I=[...A.R.witness[i],...B.R.witness[j].map(x=>x+n)];
 if(I.reduce((a,i)=>a+C.w[i],0)!==v||C.E.some(([u,v])=>I.includes(v)&&!I.includes(u)))throw Error("graft witness");
 total.witnessChecks++;
 let independent=Math.min(...A.R.F)+Math.min(...B.R.F);
 if(independent!==v){total.independentMisses++;if(independent>v)throw Error("relaxation");}
 // Serial approximation (pretending A completes before B) also need not match graft.
 let serial=Math.min(Math.min(...A.R.F),A.R.delta+Math.min(...B.R.F));
 if(serial!==v){total.scalarMisses++;if(serial>v)total.serialUnsafe++;else total.serialConservative++;}
 if(k<20)details.push({A:{w:A.w,E:A.E,B:A.B,F:A.R.F.map(x=>x===INF?null:x)},B:{w:B.w,E:B.E,B:B.B,F:B.R.F.map(x=>x===INF?null:x)},cross,best:v,independent,serial});
}
const LA=fixture(64,8),LB=fixture(72,8);let large={grafts:0,valid:0,cyclic:0,pairChecks:0,fullCutChecks:0,localCells:LA.R.F.length+LB.R.F.length,finiteCells:[LA.R.F.filter(x=>x!==INF).length,LB.R.F.filter(x=>x!==INF).length]};
for(let k=0;k<400;k++){
 let cross=randomCross(8,8,1+rnd(12)),C=combine(LA,LB,cross),G=graft(LA.R,LB.R,cross);large.grafts++;
 if(G.valid!==dag(C.w.length,C.E))throw Error("large cycle");
 if(!G.valid){large.cyclic++;continue;}large.valid++;large.pairChecks+=G.checks;large.fullCutChecks++;
 if(G.best!==minClosure(C.w,C.E)[0])throw Error("large cut");
}
let A={w:[-3,3],E:[[0,1]],B:[1]},B={w:[-3,3],E:[[0,1]],B:[0]};
A.R=receipt(A.w,A.E,A.B);B.R=receipt(B.w,B.E,B.B);
let C={w:[-10],E:[],B:[0]};C.R=receipt(C.w,C.E,C.B);
let example={scalar:[0,-3],F1:A.R.F,F2:B.R.F,afterBoundary:[graft(A.R,C.R,[[0,1]]).best,graft(B.R,C.R,[[0,1]]).best]};
if(example.afterBoundary.join(",")!=="-10,-13")throw Error("scalar example");
console.log(JSON.stringify({scope:"synthetic exact integer precedence DAG, all possible schedules, not deployed payment security",total,large,example,...(typeof process!=="undefined"&&process.argv.includes("--full")?{details}:{})}));
