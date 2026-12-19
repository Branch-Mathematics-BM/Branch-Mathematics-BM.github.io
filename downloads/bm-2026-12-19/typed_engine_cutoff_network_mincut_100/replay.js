"use strict";
function opt(F,E,sign){
 const n=F.length,idx=F.map(()=>[null]);let N=2;
 for(let i=0;i<n;i++)for(let j=1;j<F[i].length;j++)idx[i][j]=N++;
 const d=[];
 for(let i=0;i<n;i++)for(let j=1;j<F[i].length;j++)d.push([i,j,sign*(F[i][j]-F[i][j-1])]);
 const M=1+d.reduce((s,v)=>s+Math.abs(v[2]),0);
 const H=Array.from({length:N},()=>Array(N).fill(0));
 const add=(i,j,c)=>{if(i!==j)H[i][j]+=c;};
 function imply(node,i,t){
  if(t<=0)return;
  add(node,t>=F[i].length?1:idx[i][t],M);
 }
 let base=F.reduce((a,x)=>a+sign*x[0],0),pos=0;
 for(const [i,j,v] of d){
  const x=idx[i][j];
  imply(x,i,j-1);
  if(v>0){add(0,x,v);pos+=v;}else if(v<0)add(x,1,-v);
 }
 for(const [u,v,c] of E)for(let t=0;t<F[v].length;t++)imply(t?idx[v][t]:0,u,t-c);
 let flow=0,seen;
 for(;;){
  const par=Array(N).fill(-1),Q=[0];par[0]=0;
  for(let i=0;i<Q.length&&par[1]<0;i++)for(let j=0;j<N;j++)if(par[j]<0&&H[Q[i]][j]>0){
   par[j]=Q[i];Q.push(j);
  }
  if(par[1]<0){seen=par.map(x=>x>=0);break;}
  let k=Infinity;
  for(let i=1;i!==0;i=par[i])k=Math.min(k,H[par[i]][i]);
  for(let i=1;i!==0;i=par[i]){H[par[i]][i]-=k;H[i][par[i]]+=k;}
  flow+=k;if(flow>=M)return null;
 }
 const values=idx.map(a=>a.slice(1).filter(x=>seen[x]).length);
 const score=values.reduce((a,x,i)=>a+F[i][x],0);
 if(score!==sign*(base+pos-flow)||E.some(([u,v,c])=>values[v]>values[u]+c))throw Error("invalid witness");
 return {score,values};
}
let seed=440;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
let fixtures=0,feasible=0,assignments=0,legal=0,holes=0;
for(let w=0;w<7200;w++){
 const n=1+take(5),F=Array.from({length:n},()=>Array.from({length:1+take(4)},()=>take(13)-6));
 const E=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&take(3)===0)E.push([i,j,take(7)-3]);
 const scores=new Set();
 function run(x){
  if(x.length===n){
   assignments++;
   if(E.every(([u,v,c])=>x[v]<=x[u]+c)){scores.add(x.reduce((a,v,i)=>a+F[i][v],0));legal++;}
   return;
  }
  for(let t=0;t<F[x.length].length;t++)run([...x,t]);
 }
 run([]);fixtures++;
 const lo=opt(F,E,-1),hi=opt(F,E,1);
 if(!scores.size){if(lo||hi)throw Error("false feasibility");continue;}
 feasible++;
 if(!lo||!hi||lo.score!==Math.min(...scores)||hi.score!==Math.max(...scores))throw Error("extrema");
 holes+=Number(scores.size<hi.score-lo.score+1);
}
const F=[[0,1],[0,1]],E=[[0,1,0],[1,0,0]];
console.log(JSON.stringify({fixtures,feasible,assignments,legal,holes,witness:{F,E,min:opt(F,E,-1),max:opt(F,E,1),actual:[0,2]}},null,2));
