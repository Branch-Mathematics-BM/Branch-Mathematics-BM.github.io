"use strict";
const E=[[0,1],[1,2],[0,2],[2,3],[0,3]],W=[[-1,-1],[-1,0],[0,0],[0,1],[1,1]];
const patterns=[[1,0,0,0,1],[1,1,1,1,1],[1,-1,0,1,-1]];
const cmp=([a,b],[c,d])=>a*d-b*c;
function interval(rows){
 let l=[-1,1],u=[1,1];
 for(const [k,b] of rows){
  if(!k){if(b<0)return null;continue;}
  const q=k>0?[b,k]:[-b,-k];
  if(k>0&&cmp(q,u)<0)u=q;
  if(k<0&&cmp(q,l)>0)l=q;
 }return cmp(l,u)>0?null:[l,u];
}
function cycle(I,h,which=[0,1,2,3,4]){
 const arcs=Array.from({length:4},()=>[]);
 for(const k of which){const [i,j]=E[k],[l,u]=I[k];arcs[i].push([j,h[k],u]);arcs[j].push([i,-h[k],-l]);}
 const rows=[];
 function visit(start,x,seen,H,B){
  for(const [j,h,b] of arcs[x]){
   if(j===start)rows.push([H+h,B+b]);
   else if(j>start&&!(seen>>j&1))visit(start,j,seen|1<<j,H+h,B+b);
  }
 }
 for(let i=0;i<4;i++)visit(i,i,1<<i,0,0);
 return interval(rows);
}
function eliminate(I,h){
 let eq=E.flatMap(([i,j],k)=>{
  const a=[1,2,3].map(x=>+(x===j)- +(x===i)).concat(h[k]);
  return [[...a,I[k][1]],[...a.map(x=>-x),-I[k][0]]];
 });
 for(let k=0;k<3;k++){
  const pos=eq.filter(r=>r[0]>0),neg=eq.filter(r=>r[0]<0);
  eq=eq.filter(r=>!r[0]).map(r=>r.slice(1));
  for(const p of pos)for(const n of neg)eq.push(p.slice(1).map((x,i)=>x*(-n[0])+n[i+1]*p[0]));
  eq=[...new Map(eq.map(r=>[r.join(","),r])).values()];
 }
 return interval(eq);
}
const o={fixtures:0,infeasible:0,falseIndependentApproval:0,localCycleFalseApproval:0,witness:null};
for(const h of patterns)for(let ix=0;ix<W.length**5;ix++){
 const I=E.map((_,i)=>W[Math.floor(ix/W.length**i)%W.length]);
 const a=cycle(I,h),b=eliminate(I,h);
 if(!!a!==!!b||(a&&(cmp(a[0],b[0])||cmp(a[1],b[1]))))throw Error("oracle");
 o.fixtures++;
 if(!a){
  o.infeasible++;
  const expanded=I.map(([l,u],i)=>[l-Math.abs(h[i]),u+Math.abs(h[i])]);
  o.falseIndependentApproval+=+!!cycle(expanded,[0,0,0,0,0]);
  const L=cycle(I,h,[0,1,2]),R=cycle(I,h,[2,3,4]);
  if(L&&R){o.localCycleFalseApproval++;o.witness??={I,h,left:L,right:R};}
 }
}
console.log(JSON.stringify(o,null,2));
