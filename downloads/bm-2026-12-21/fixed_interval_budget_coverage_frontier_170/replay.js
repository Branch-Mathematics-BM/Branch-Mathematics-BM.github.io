"use strict";
const H=[1,2,3,7,8,9], hidden=H.reduce((z,i)=>z|(1<<i),0);
const Q=H.flatMap((_,i)=>H.slice(i).map((_,j)=>H.slice(i,i+j+1)));
const bit=(w,i)=>(w>>>i)&1, sum=(w,L)=>L.reduce((a,i)=>a+bit(w,i),0);
const interval=q=>[q[0],q.at(-1)+1];
const groups=new Map(), max=[];
for(let w=0;w<4096;w++){
 let m=0,t=0;for(let j=0;j<12;j++){t=bit(w,j)?t+1:0;m=Math.max(t,m);}max.push(m);
 const key=[w&~hidden,sum(w,H.slice(0,3)),sum(w,H.slice(3))].join(",");
 if(!groups.has(key))groups.set(key,[]);groups.get(key).push(w);
}
const A=Array.from({length:4096},(_,w)=>Q.map(q=>sum(w,q)));
const crossing=Q.findIndex(q=>q.join(",")==="2,3,7,8");
const design=(m)=>Q.flatMap((q,j)=>m&(1<<j)?[interval(q)]:[]);
function solve(name,label){
 const C=Array.from({length:4096},()=>new Set());
 for(const W of groups.values())for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){
   const a=W[i],b=W[j];if(label(max[a])===label(max[b]))continue;
   let m=0;for(let q=0;q<Q.length;q++)if(A[a][q]!==A[b][q])m|=1<<q;
   C[a].add(m);C[b].add(m);
 }
 // Equal per-word separation requirements have identical ambiguity as functions of design.
 const F=new Map();
 for(const c of C)if(c.size){const a=[...c].sort((a,b)=>a-b),k=a.join(",");const x=F.get(k)??[a,0];x[1]++;F.set(k,x);}
 const patterns=[...F.values()];
 function score(m){let s=0;for(const [L,k] of patterns)if(L.some(v=>!(v&m)))s+=k;return s;}
 const table=[], winners=[];
 function bruteScore(m){
   let s=0;const take=Q.map((_,i)=>i).filter(i=>m&(1<<i));
   for(const W of groups.values()){
     const out=new Map();
     for(const w of W){
       const k=take.map(i=>A[w][i]).join(","),x=out.get(k)??[0,new Set()];
       x[0]++;x[1].add(label(max[w]));out.set(k,x);
     }
     for(const [n,L] of out.values())if(L.size>1)s+=n;
   }
   return s;
 }
 let g=0;
 for(let len=0;len<=4;len++){
   let best=Infinity,count=0,tested=0,M=[];
   function enumerate(j,b,k){
     if(k===0){const x=score(b);tested++;if(x<best){best=x;M=[b];}else if(x===best)M.push(b);return;}
     for(let i=j;i<=Q.length-k;i++)enumerate(i+1,b|(1<<i),k-1);
   }
   enumerate(0,0,len);count=M.length;winners.push(M);
   if(len){let gv=Infinity,choice=0;for(let j=0;j<Q.length;j++)if(!(g&(1<<j))){
     const m=g|(1<<j),v=score(m);if(v<gv){gv=v;choice=m;}
   }g=choice;}
   if(bruteScore(M[0])!==best||bruteScore(g)!==score(g))throw Error("fiber comparator");
   const nested=len===0?true:M.some(m=>winners[len-1].some(p=>(m&p)===p));
   table.push({len,best,count,tested,greedy:score(g),someAdjacentBudgetWinnersNest:nested,example:design(M[0])});
 }
 return {name,patterns:patterns.length,crossingAmbiguous:score(1<<crossing),crossingRank:1+Q.filter((_,j)=>score(1<<j)<score(1<<crossing)).length,table};
}
console.log(JSON.stringify([solve("run3",x=>+(x>=3)),solve("run4",x=>+(x>=4)),solve("joint",x=>Math.max(2,Math.min(4,x)))],null,2));
