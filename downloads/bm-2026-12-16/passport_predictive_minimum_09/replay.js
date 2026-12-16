"use strict";
const vec=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function refs(K,g){
 const n=K.length,classes=v=>{const m=new Map();return v.map(s=>{if(!m.has(s))m.set(s,m.size);return m.get(s);});};
 let x=g.slice(),records=g.map(()=>[]);
 for(let k=0;k<n;k++){x.forEach((t,i)=>records[i].push(t));x=K.map(row=>row.reduce((s,p,j)=>s+p*x[j],0));}
 const pred=classes(records.map(r=>r.join(",")));
 let p=classes(g),iterations=0;
 for(;;){
  const q=classes(K.map((r,i)=>[p[i],...vec(n,b=>r.reduce((s,w,j)=>s+(p[j]===b?w:0),0))].join(",")));
  if(q.every((v,i)=>v===p[i]))return {pred,stable:q,width:[new Set(pred).size,new Set(q).size],iterations};
  p=q;iterations++;
 }
}
const rows=vec(4,a=>vec(4,b=>a<=b?vec(4,i=>+(i===a)+ +(i===b)):null)).flat().filter(Boolean);
let comparisons=0;
for(const a of rows)for(const b of rows)for(const c of rows)for(const d of rows)for(let m=1;m<15;m++){
 const {width}=refs([a,b,c,d],vec(4,i=>m>>i&1));if(width[0]!==width[1])throw Error("unexpected separation");comparisons++;
}
const K=[[2,0,0,0,2],[0,0,1,1,2],[4,0,0,0,0],[0,0,0,0,4],[0,0,0,0,4]],g=[0,0,0,0,1];
const witness=refs(K,g),p=K.map(r=>r[4]);
if(K.some((row,i)=>row.reduce((s,v,j)=>s+v*p[j],0)!==8+2*p[i]))throw Error("affine closure");
if(witness.width.join(",")!=="4,5")throw Error("witness");
console.log(JSON.stringify({fourStateDenominatorTwoComparisons:comparisons,denominator:4,K,g,pNumerators:p,witness},null,2));
