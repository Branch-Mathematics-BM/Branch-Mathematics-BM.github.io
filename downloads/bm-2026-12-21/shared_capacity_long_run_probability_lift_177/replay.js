"use strict";
function ranges(p,M,D,k,shared){
 const start=[D-p,p,...Array(k-2).fill(0)];let C=new Map([[start.join(","),start]]);
 for(const m of M){
   const N=new Map(),cap=[m[0]+m[2],m[1]+m[3]];
   for(const c of C.values()){
     const a=Array(k).fill(0),t=c.reduce((s,v)=>s+v,0);
     function step(j,u){
       if(j===k){
         const v=u-a[0],positive=t-c[0];
         if(shared&&(v>m[3]||positive-v>m[2]))return;
         const q=[t-u,...a.slice(0,-1)];
         if(q[0]>cap[0]||q.slice(1).reduce((s,x)=>s+x,0)>cap[1])return;
         N.set(q.join(","),q);return;
       }
       const lo=Math.max(0,c[j]-m[j===0?0:2]),hi=Math.min(c[j],m[j===0?1:3]);
       for(let x=lo;x<=hi;x++){a[j]=x;step(j+1,u+x);}
     }
     step(0,0);
   }
   C=N;
 }
 const levels=[...C.values()].map(c=>D-c.reduce((s,x)=>s+x,0));
 return [Math.min(...levels),Math.max(...levels)];
}
const bit=(w,i)=>(w>>>i)&1;
let contracts=0,couplings=0,liftMismatches=0,witness;
for(let n=3;n<=6;n++)for(const D of [2,3]){
 const G=new Map(),W=Array.from({length:1<<n},(_,w)=>{
   const a=Array.from({length:n},(_,j)=>bit(w,j));let l=0,r=0;
   for(const b of a){r=b?r+1:0;l=Math.max(r,l);}
   return [a[0],a.slice(0,-1).map((b,j)=>2*b+a[j+1]),l];
 });
 function choose(v,k,p,M,L,ws){
   if(k===0){
     const key=[p,...M.flat()].join(","),o=G.get(key)??{p,M,lo:[Infinity,Infinity],hi:[-Infinity,-Infinity],ws};
     for(let j=0;j<2;j++){o.lo[j]=Math.min(o.lo[j],L[j]);o.hi[j]=Math.max(o.hi[j],L[j]);}
     G.set(key,o);couplings++;return;
   }
   for(let a=v;a<W.length;a++){
     const [b,Q,x]=W[a];choose(a,k-1,p+b,M.map((row,i)=>row.map((s,j)=>s+(j===Q[i]))),L.map((v,i)=>v+(x>=i+3)),ws.concat(a));
   }
 }
 choose(0,D,0,Array.from({length:n-1},()=>[0,0,0,0]),[0,0],[]);
 for(const {p,M,lo,hi,ws} of G.values())for(const k of [3,4]){
   const B=ranges(p,M,D,k,true),bad=ranges(p,M,D,k,false);
   if(B[0]!==lo[k-3]||B[1]!==hi[k-3])throw Error("exact DP");
   if(bad[0]>B[0]||bad[1]<B[1])throw Error("relaxation");
   if(String(B)!==String(bad)){liftMismatches++;witness??={n,D,k,p,M,sharpUnits:B,duplicatedCapacityUnits:bad,oneLegalCoupling:ws};}
   contracts++;
 }
}
if(!witness)throw Error("missing capacity counterexample");
console.log(JSON.stringify({contracts,couplings,liftMismatches,witness},null,2));
