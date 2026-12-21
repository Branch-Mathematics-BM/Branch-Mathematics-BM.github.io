"use strict";
const assert=x=>{if(!x)throw Error("Mismatch");};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function distance(P,A,B){
 let best=null;
 function probe(t,d){
  const z=[A.reduce((s,x,i)=>s+Math.abs((x-P[i])*d+(B[i]-x)*t),0),d];
  if(!best||cmp(z,best)<0)best=z;
 }
 probe(0,1);probe(1,1);
 for(let i=0;i<P.length;i++){
  const f=B[i]-A[i];if(f===0)continue;
  const t=(P[i]-A[i])*Math.sign(f),d=Math.abs(f);
  if(t>0&&t<d)probe(t,d);
 }
 return best;
}
function laws(D,n){
 const out=[];
 function visit(left,row){
  if(row.length===n-1){out.push(row.concat(left));return;}
  for(let v=0;v<=left;v++)visit(left-v,row.concat(v));
 }
 visit(D,[]);return out;
}
const rows=[];
for(let K=2;K<=4;K++)for(let D=2;D<=8;D++)for(let alpha=1;alpha<=D;alpha++){
 const S=laws(D,K+1),P=Array.from({length:K},(_,i)=>Array.from({length:K+1},(_,j)=>j===0?D-alpha:j===i+1?alpha:0));
 const g=Math.ceil(K/2),low=[2*alpha*(g-1),g];
 let segments=0,attainers=0,ratioChecks=0;
 for(let a=0;a<S.length;a++)for(let b=a;b<S.length;b++){
  let worst=[0,1];
  for(const p of P){const z=distance(p,S[a],S[b]);if(cmp(z,worst)>0)worst=z;}
  assert(cmp(worst,low)>=0);attainers+=Number(cmp(worst,low)===0);segments++;
 }
 for(const q of S)for(let i=0;i<K;i++){
  const loss2=P[i].reduce((s,v,j)=>s+Math.abs(v-q[j]),0),t=D-q[0];
  if(loss2<2*alpha){
   assert(t>0&&2*alpha*q[i+1]>=t*(2*alpha-loss2));ratioChecks++;
  }
 }
 rows.push({K,D,alpha,segments,attainers,ratioChecks,optimalTV:[alpha*(g-1),D*g]});
}
let groupChecks=0;
for(let K=1;K<=20;K++)for(let L=1;L<=K;L++)for(let D=1;D<=9;D++)for(let a=0;a<=D;a++){
 const sizes=Array.from({length:L},(_,j)=>Math.floor((j+1)*K/L)-Math.floor(j*K/L));
 for(const s of sizes){assert(s>0&&a*(s-1)*Math.ceil(K/L)<=a*(Math.ceil(K/L)-1)*s);groupChecks++;}
}
const totals=Object.fromEntries(["segments","ratioChecks","attainers"].map(k=>[k,rows.reduce((s,r)=>s+r[k],0)]));
console.log(JSON.stringify({cases:rows.length,totals,groupChecks,examples:[{K:256,L:64,alpha:[1,100],optimalTV:[3,400]},{K:256,L:255,alpha:[1,100],optimalTV:[1,200]}]},null,2));
