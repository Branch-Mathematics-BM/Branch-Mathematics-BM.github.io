"use strict";
function edgeList(n){return Array.from({length:n},(_,i)=>i).flatMap(i=>Array.from({length:n-i-1},(_,j)=>[i,i+1+j]));}
function select(n,edges,ids){
 const p=Array.from({length:n},(_,i)=>i);
 function root(i){while(p[i]!==i)i=p[i];return i;}
 const kept=[];
 for(const j of ids){const [u,v]=edges[j],a=root(u),b=root(v);if(a!==b){p[a]=b;kept.push(j);}}
 return kept;
}
function audit(n,members){
 const edges=edgeList(n),w=edges.map(([u,v])=>members.reduce((s,[bits,z])=>s+(((bits>>u)&1)&&((bits>>v)&1)?z:0),0));
 const groups=Array.from({length:n},(_,i)=>members.reduce((s,[bits,z])=>s+(((bits>>i)&1)?z:0),0));
 const total=members.reduce((s,[,z])=>s+z,0);
 const ids=w.map((_,i)=>i).sort((a,b)=>w[b]-w[a]||a-b);
 const tree=select(n,edges,ids);
 return {edges,w,groups,total,tree,gap:groups.reduce((s,x)=>s+x,0)-total-tree.reduce((s,j)=>s+w[j],0)};
}
function components(n,edges,tree,bits){
 const seen=new Set();let c=0;
 for(let i=0;i<n;i++)if((bits>>i)&1&&!seen.has(i)){
  c++;const q=[i];seen.add(i);
  while(q.length){
   const x=q.pop();
   for(const j of tree){
    const [u,v]=edges[j], y=u===x?v:v===x?u:-1;
    if(y>=0&&((bits>>y)&1)&&!seen.has(y)){seen.add(y);q.push(y);}
   }
  }
 }
 return c;
}
let state=421,fixtures=0,treesChecked=0,zero=0;
function next(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state>>>16;}
for(let n=2;n<=5;n++){
 const edges=edgeList(n),trees=[];
 for(let z=0;z<2**edges.length;z++){
  const ids=edges.map((_,i)=>i).filter(i=>(z>>i)&1);
  if(ids.length===n-1&&select(n,edges,ids).length===n-1)trees.push(ids);
 }
 for(let i=0;i<1400;i++){
  const people=Array.from({length:next()%12},()=>[1+next()%(2**n-1),1+next()%5]);
  const a=audit(n,people);
  let best=Infinity;
  for(const t of trees){best=Math.min(best,people.reduce((s,[b,z])=>s+z*(components(n,edges,t,b)-1),0));treesChecked++;}
  const actual=people.reduce((s,[b,z])=>s+z*(components(n,edges,a.tree,b)-1),0);
  if(actual!==a.gap||best!==a.gap)throw Error("certificate");
  fixtures++;zero+=Number(a.gap===0);
 }
}
const pairOnly=audit(3,[[3,1],[5,1],[6,1]]), allAndPrivate=audit(3,[[7,1],[1,1],[2,1],[4,1]]);
if(JSON.stringify(pairOnly.w)!==JSON.stringify(allAndPrivate.w)||JSON.stringify(pairOnly.groups)!==JSON.stringify(allAndPrivate.groups)||pairOnly.gap!==1||allAndPrivate.gap!==0)throw Error("witness");
console.log(JSON.stringify({fixtures,treesChecked,zero,example:{pairOnly,allAndPrivate}},null,2));
