"use strict";
let seed=997;
function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%m;}
function options(x,k,t){
 const a=new Set();
 for(let v=0;v<2**x.filter(z=>z<0).length;v++){
  let j=0,l=0,c=0;
  for(const z of x){l=(z<0?((v>>j++)&1):Number(z<=t))?l+1:0;c+=Number(l===k);}
  a.add(c);
 }
 return [...a].sort((u,v)=>u-v);
}
function dp(tables,bands,d,Q){
 let p=Array(Q).fill(null);
 for(let i=0;i<tables.length;i++){
  const [a,b]=bands[i],out=Array(Q).fill(null);
  for(let t=a;t<=b;t++){
   const x=tables[i][t], l=x[0],h=x.at(-1);
   if(!i){out[t]=[l,h];continue;}
   const v=p.slice(Math.max(0,t-d[i-1]),t+1).filter(Boolean);
   if(v.length)out[t]=[l+Math.min(...v.map(y=>y[0])),h+Math.max(...v.map(y=>y[1]))];
  }
  p=out;
 }
 const v=p.filter(Boolean);return v.length?[Math.min(...v.map(y=>y[0])),Math.max(...v.map(y=>y[1]))]:null;
}
let experiments=0,schedules=0,connected=0,unavailable=0,checkedTotalValues=0;
for(let z=0;z<5500;z++){
 const Q=4,n=2+rand(4),k=1+rand(3),d=Array.from({length:n-1},()=>1+rand(3));
 const bands=Array.from({length:n},()=>{const a=rand(Q),b=rand(Q);return [Math.min(a,b),Math.max(a,b)];});
 const x=Array.from({length:n},()=>Array.from({length:1+rand(5)},()=>rand(Q+1)-1).filter((v,i,a)=>v<0||a.indexOf(v)===i));
 const T=x.map(w=>Array.from({length:Q},(_,t)=>options(w,k,t)));
 const graph=new Set(),all=new Set();
 function oracle(p,totals){
  if(p.length===n){graph.add(p.join(","));for(const v of totals)all.add(v);schedules++;return;}
  const i=p.length,[l,h]=bands[i];
  for(let t=l;t<=h;t++)if(i===0||(t>=p.at(-1)&&t<=p.at(-1)+d[i-1]))
   oracle([...p,t],new Set([...totals].flatMap(v=>T[i][t].map(w=>v+w))));
 }
 oracle([],new Set([0]));
 const range=dp(T,bands,d,Q);experiments++;
 if(!graph.size){if(range!==null)throw Error("infeasible");unavailable++;continue;}
 const queue=[[...graph][0]], seen=new Set(queue);
 for(let j=0;j<queue.length;j++){
  const p=queue[j].split(",").map(Number);
  for(let i=0;i<n;i++)for(const v of [-1,1]){
   const q=[...p];q[i]+=v;const key=q.join(",");
   if(graph.has(key)&&!seen.has(key)){seen.add(key);queue.push(key);}
  }
 }
 if(seen.size!==graph.size)throw Error("disconnected");
 if(!range||range[1]-range[0]+1!==all.size)throw Error("hole");
 for(let v=range[0];v<=range[1];v++)if(!all.has(v))throw Error("range");
 checkedTotalValues+=all.size;connected++;
}
const witness={twoSingleReadingWindows:[[1],[1]],grid:[0,1],k:1,locked:[0,2],positiveJump:[0,1,2]};
console.log(JSON.stringify({experiments,schedules,connected,unavailable,checkedTotalValues,witness},null,2));
