"use strict";
function summary(ds,r){
 const q=ds.filter(x=>x===0).length,p=[];let z=0;
 for(const d of ds.filter(Boolean).sort((a,b)=>a-b)){z+=d;if(z>r)break;p.push(d);}
 return {live:ds.length>0,q,p,c:q?null:Math.min(r,ds.reduce((s,d)=>s+d-1,0))};
}
function reconstruct(V,E,r){
 const difference=f=>V.reduce((s,x)=>s+f(x),0)-E.reduce((s,x)=>s+f(x),0);
 const q=difference(x=>x.q),c=q?null:V.some(x=>x.c===r)?r:Math.min(r,difference(x=>x.c));
 const p=[];let m=r;
 const hist=x=>{const h=Array(r+1).fill(0);for(const d of x.p)h[d]++;return h;};
 const a=V.map(hist),b=E.map(hist);
 for(let d=1;d<=m;d++){
  const lim=Math.floor(m/d);
  const z=a.some(x=>x[d]>=lim)?lim:Math.min(lim,a.reduce((t,h)=>t+h[d],0)-b.reduce((t,h)=>t+h[d],0));
  for(let j=0;j<z;j++)p.push(d);
  m-=z*d;
 }
 return {live:V.some(x=>x.live),q,p,c};
}
function reports(n,edges,people,r){
 const pick=m=>summary(people.filter(([x])=>(x&m)===m).map(([,y])=>y),r);
 return [Array.from({length:n},(_,i)=>pick(1<<i)),edges.map(([i,j])=>pick((1<<i)|(1<<j)))];
}
let models=0,checks=0,state=137;
function next(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state>>>16;}
const trees=[[3,[[0,1],[1,2]]],[4,[[0,1],[1,2],[2,3]]],[4,[[0,1],[0,2],[0,3]]],[5,[[0,1],[0,2],[2,3],[2,4]]]];
for(const [n,edges] of trees){
 const bits=i=>1<<i;
 const masks=Array.from({length:(1<<n)-1},(_,i)=>i+1).filter(x=>{
  const vertices=Array.from({length:n},(_,i)=>i).filter(i=>x&bits(i)).length;
  return edges.filter(([i,j])=>(x&bits(i))&&(x&bits(j))).length===vertices-1;
 });
 for(let model=0;model<3500;model++){
  const people=Array.from({length:next()%19},()=>[masks[next()%masks.length],next()%8]);
  for(let r=0;r<=9;r++){
   const [V,E]=reports(n,edges,people,r),direct=summary(people.map(([,d])=>d),r);
   if(JSON.stringify(reconstruct(V,E,r))!==JSON.stringify(direct))throw Error("union");
   checks++;
  }
  models++;
 }
}
const [n,e]=trees[0],bad=[[5,1]],good=[[1,1],[4,1]],r=2;
const a=reports(n,e,bad,r),b=reports(n,e,good,r);
if(JSON.stringify(a)!==JSON.stringify(b))throw Error("witness");
console.log(JSON.stringify({models,checks,witness:{reports:a,disconnectedActual:summary([1],r),connectedActual:summary([1,1],r)}},null,2));
