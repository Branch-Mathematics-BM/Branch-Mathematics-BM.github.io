"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
function center(alpha,D,delta){
 const lo=Math.max(0,Math.max(...alpha)-delta),hi=Math.min(D,Math.min(...alpha)+delta);
 if(lo>hi)return null;
 const t=Math.max(lo,Math.min(hi,Math.max(Math.min(...alpha),delta)));
 const z=alpha.map(a=>Math.max(0,a-delta,t-delta)),total=z.reduce((x,y)=>x+y,0);
 if(total>t)return null;
 z[0]+=t-total;return [D-t,...z];
}
const tv=(p,q)=>p.reduce((s,x,j)=>s+Math.abs(x-q[j]),0)/2;
function all(D,k,ordered){
 const out=[];
 function fill(p,left,start){
  if(p.length===k){out.push(p);return;}
  for(let x=start;x<=left;x++)fill(p.concat(x),ordered?left:left-x,ordered?x:0);
 }fill([],D,0);return out;
}
const rows=[];
for(let K=2;K<=4;K++)for(let D=1;D<=(K===4?7:12);D++){
 const V=all(D,K,false),tests=all(D,K,true);
 let comparisons=0,witnessChecks=0;
 for(const a of tests){
  const laws=a.map((v,i)=>Array.from({length:K+1},(_,j)=>j===0?D-v:j===i+1?v:0));
  let best=Infinity;
  for(const q of V){
   const Q=[D-q.reduce((x,y)=>x+y,0),...q];
   let e=0;for(const p of laws)e=Math.max(e,tv(p,Q));
   best=Math.min(best,e);comparisons++;
  }
  for(let d=0;d<=D;d++){
   const q=center(a,D,d);
   assert(Boolean(q)===(d>=best));
   if(q){assert(laws.every(p=>tv(p,q)<=d));witnessChecks++;}
  }
 }
 rows.push({K,D,cases:tests.length,comparisons,witnessChecks});
}
const alpha=[4,12,18],D=20;
assert(center(alpha,D,9)===null);
const q=center(alpha,D,10);
assert(q.join()==="10,0,2,8");
const totals=Object.fromEntries(["cases","comparisons","witnessChecks"].map(k=>[k,rows.reduce((s,v)=>s+v[k],0)]));
console.log(JSON.stringify({totals,rows,example:{alpha,denominator:D,optimal:10,center:q,looseConditionAtTV9Over20:true}},null,2));
