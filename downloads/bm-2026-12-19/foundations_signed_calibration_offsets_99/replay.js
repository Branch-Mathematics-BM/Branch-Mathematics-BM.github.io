"use strict";
let seed=469;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
function feasiblePotential(N,E){
 const d=Array(N).fill(0);
 for(let i=0;i<N;i++){
  let changed=false;
  for(const [u,v,w] of E)if(d[v]>d[u]+w){d[v]=d[u]+w;changed=true;}
  if(!changed)return d.map(x=>x-d[N-1]);
 }
 return null;
}
function reduce(N,E,p){
 const R=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j));
 for(const [u,v,w] of E){
  const c=w+p[u]-p[v];
  if(c<0)throw Error("potential");
  if(c===0)R[u][v]=true;
 }
 for(let k=0;k<N;k++)for(let i=0;i<N;i++)for(let j=0;j<N;j++)R[i][j]||=R[i][k]&&R[k][j];
 const used=new Set(),G=[];
 for(let i=0;i<N;i++)if(!used.has(i)){
  const g=R[i].flatMap((v,j)=>v&&R[j][i]?[j]:[]);
  g.forEach(j=>used.add(j));G.push(g);
 }
 return G;
}
let trials=0,infeasible=0,legal=0,trees=0,moves=0,locked=0,offsetLocks=0;
for(let h=0;h<6500;h++){
 const n=2+take(4),P=Array.from({length:n},()=>take(4)-1);
 const B=P.map(x=>{const y=take(4)-1,z=take(4)-1;return h%2?[Math.min(y,z,x),Math.max(y,z,x)]:[Math.min(y,z),Math.max(y,z)];});
 const E=B.flatMap(([l,u],i)=>[[n,i,u],[i,n,-l]]);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&take(3)===0)
  E.push([i,j,h%2?P[j]-P[i]+take(3):take(7)-3]);
 const H=new Map();
 function enumerate(y){
  if(y.length===n){const x=[...y,0];if(E.every(([i,j,w])=>x[j]<=x[i]+w))H.set(y.join(","),x);return;}
  const [l,u]=B[y.length];for(let t=l;t<=u;t++)enumerate([...y,t]);
 }
 enumerate([]);
 trials++;legal+=H.size;
 const p=feasiblePotential(n+1,E);
 if(!H.size){if(p)throw Error("false feasibility");infeasible++;continue;}
 if(!p||!H.has(p.slice(0,n).join(",")))throw Error("missing potential");
 const G=reduce(n+1,E,p),sig=JSON.stringify(G);
 for(const x of H.values())if(JSON.stringify(reduce(n+1,E,x))!==sig)throw Error("potential invariance");
 locked+=Number(G.some(g=>g.length>1&&!g.includes(n)));
 offsetLocks+=Number(G.some(g=>!g.includes(n)&&new Set(g.map(i=>p[i])).size>1));
 const Q=[p.slice(0,n).join(",")],seen=new Set(Q);
 for(let i=0;i<Q.length;i++)for(const g of G)if(!g.includes(n))for(const v of [-1,1]){
  const y=H.get(Q[i]).slice(0,n);g.forEach(j=>y[j]+=v);
  const key=y.join(",");if(H.has(key)){moves++;if(!seen.has(key)){seen.add(key);Q.push(key);}}
 }
 if(seen.size!==H.size)throw Error("move graph");trees++;
}
const E=[[0,1,1],[1,0,-1],[2,0,2],[0,2,0],[2,1,3],[1,2,-1]];
const p=feasiblePotential(3,E);
console.log(JSON.stringify({trials,infeasible,legal,connected:trees,moves,locked,offsetLocks,
 example:{E,p,components:reduce(3,E,p),scheduleA:[0,1],scheduleB:[1,2]}},null,2));
