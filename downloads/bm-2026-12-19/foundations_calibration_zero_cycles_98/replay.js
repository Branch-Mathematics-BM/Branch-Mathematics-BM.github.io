"use strict";
let seed=843;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
function clusters(n,E){
 const R=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j));
 for(const [i,j,w] of E)if(w===0)R[i][j]=true;
 for(let p=0;p<n;p++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)R[i][j]||=R[i][p]&&R[p][j];
 const seen=new Set(),C=[];
 for(let i=0;i<n;i++)if(!seen.has(i)){
  const group=R[i].flatMap((v,j)=>v&&R[j][i]?[j]:[]);
  group.forEach(j=>seen.add(j));C.push(group);
 }
 return C;
}
function scan(x,k,t){
 let run=0,z=0;
 for(const v of x){run=v<=t?run+1:0;z+=Number(run===k);}
 return z;
}
let trials=0,legal=0,unavailable=0,locked=0,holes=0,moves=0;
for(let z=0;z<6250;z++){
 const n=2+take(4),Q=4,k=1+take(3), E=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&take(3)===0)E.push([i,j,take(3)]);
 const C=clusters(n,E);locked+=Number(C.length<n);
 const b=Array.from({length:n},()=>{const a=take(Q),b=take(Q);return [Math.min(a,b),Math.max(a,b)];});
 const T=Array.from({length:n},()=>{const x=Array.from({length:1+take(6)},()=>take(Q));return Array.from({length:Q},(_,t)=>scan(x,k,t));});
 let step=0;
 for(const g of C)for(let t=1;t<Q;t++)step=Math.max(step,g.reduce((a,i)=>a+Math.abs(T[i][t]-T[i][t-1]),0));
 const V=new Map(), A=new Set();
 function enumerate(x){
  if(x.length===n){
   if(E.some(([u,v,c])=>x[v]>x[u]+c))return;
   const hits=x.reduce((a,t,i)=>a+T[i][t],0);
   V.set(x.join(","),{x,hits});A.add(hits);legal++;return;
  }
  const [l,h]=b[x.length];for(let t=l;t<=h;t++)enumerate([...x,t]);
 }
 enumerate([]);trials++;
 if(!V.size){unavailable++;continue;}
 const queue=[[...V.keys()][0]],S=new Set(queue);
 for(let j=0;j<queue.length;j++){
  const {x,hits}=V.get(queue[j]);
  for(const group of C)for(const d of [-1,1]){
   const y=[...x];for(const i of group)y[i]+=d;
   const key=y.join(",");if(!V.has(key))continue;
   moves++;
   if(Math.abs(V.get(key).hits-hits)>step)throw Error("local bound");
   if(!S.has(key)){S.add(key);queue.push(key);}
  }
 }
 if(S.size!==V.size)throw Error("component graph disconnected");
 const v=[...A].sort((a,b)=>a-b);
 for(let j=1;j<v.length;j++){const gap=v[j]-v[j-1]-1;if(gap>Math.max(0,step-1))throw Error("hole");holes+=Number(gap>0);}
}
const witness={zeroCycle:[[0,1,0],[1,2,0],[2,0,0]],clusters:clusters(3,[[0,1,0],[1,2,0],[2,0,0]]),singleReadingEach:[1,1,1],atGrid:[0,1],answer:[0,3]};
console.log(JSON.stringify({trials,legal,unavailable,locked,holes,moves,witness},null,2));
