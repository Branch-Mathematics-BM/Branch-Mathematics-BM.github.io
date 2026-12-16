"use strict";
const vec=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const cross=(K,g,H)=>{
 const n=K.length,agg=vec(n,()=>new Map()),products=new Map([["",vec(n,()=>1)]]);
 function go(i,x,w,m){
  agg[i].set(w,(agg[i].get(w)||0)+m);
  if(w.length===H)return;
  K[x].forEach((q,y)=>{if(q)go(i,y,w+g[y],m*q);});
 }
 for(let i=0;i<n;i++)go(i,i,"",1);
 let words=[""];
 for(let t=1;t<=H;t++){
  words=words.flatMap(w=>[0,1].map(b=>b+w));
  for(const w of words){
   const z=products.get(w.slice(1));
   products.set(w,K.map(r=>r.reduce((s,q,j)=>s+(g[j]===Number(w[0])?q*z[j]:0),0)));
  }
 }
 let exact=0;
 for(const [w,p] of products)for(let i=0;i<n;i++){
  if(p[i]!==(agg[i].get(w)||0))throw Error("path");
  exact++;
 }
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){
  const short=[...products].every(([w,p])=>w.length>=n||p[i]===p[j]);
  const long=[...products].every(([,p])=>p[i]===p[j]);
  if(short!==long)throw Error("length");
 }
 return {products,exact};
};
const K=[[1,0,0,0,1],[0,0,1,1,0],[0,0,2,0,0],[0,0,0,2,0],[1,0,0,0,1]],g=[0,0,0,1,1];
const w=cross(K,g,7),p=K.map(r=>r.reduce((s,q,j)=>s+q*g[j],0));
if(K.some(row=>row.reduce((s,q,j)=>s+q*p[j],0)!==2*p[K.indexOf(row)]))throw Error("horizon");
const out={witness:{K,g,p,one:w.products.get("1"),oneOne:w.products.get("11")},fixtures:1,pathChecks:w.exact};
let state=2081;
const next=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state>>>16;};
for(let i=0;i<128;i++){
 const Q=vec(4,()=>{const a=next()%4,b=next()%4;return vec(4,j=>+(j===a)+ +(j===b));});
 const q=cross(Q,vec(4,()=>next()&1),6);out.pathChecks+=q.exact;out.fixtures++;
}
console.log(JSON.stringify(out,null,2));
