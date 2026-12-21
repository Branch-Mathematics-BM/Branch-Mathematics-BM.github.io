"use strict";
const assert=x=>{if(!x)throw Error("Mismatch");};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const rectangle=(D)=>[[D/2,0,D/2,0],[0,D/2,D/2,0],[D/2,0,0,D/2],[0,D/2,0,D/2]];
function distance(P,A,B){
 let best=null;
 function probe(t,d){
  const v=A.reduce((s,x,i)=>s+Math.abs((x-P[i])*d+(B[i]-x)*t),0),z=[v,d,t];
  if(!best||cmp(z,best)<0)best=z;
 }
 probe(0,1);probe(1,1);
 for(let i=0;i<4;i++){
  const step=B[i]-A[i];if(!step)continue;
  const t=(P[i]-A[i])*Math.sign(step),d=Math.abs(step);
  if(0<t&&t<d)probe(t,d);
 }
 return best;
}
function laws(D){const S=[];for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++)for(let c=0;c<=D-a-b;c++)S.push([a,b,c,D-a-b-c]);return S;}
function test(D){
 const S=laws(D),P=rectangle(D),E=S.map((a,i)=>S.slice(i).map(b=>P.map(p=>distance(p,a,b))));
 let best=null,witness=null,lockedBest=null,triangles=0;
 for(let a=0;a<S.length;a++)for(let b=a;b<S.length;b++)for(let c=b;c<S.length;c++){
  triangles++;
  const e=[E[a][b-a],E[b][c-b],E[a][c-a]];
  const minima=P.map((_,j)=>[0,1,2].reduce((h,i)=>cmp(e[h][j],e[i][j])<=0?h:i));
  const costs=minima.map((i,j)=>e[i][j]),worst=costs.reduce((x,y)=>cmp(x,y)>=0?x:y);
  if(!best||cmp(worst,best)<0){best=worst;witness={symbols:[S[a],S[b],S[c]],minima,costs};}
  if([a,b,c].every(i=>S[i][2]+S[i][3]===D/2)&&(!lockedBest||cmp(worst,lockedBest)<0))lockedBest=worst;
 }
 assert(cmp(lockedBest,[D,2])===0||D%4!==0);
 return {D,triangles,minTV:[best[0],2*D*best[1]],lockedTV:[lockedBest[0],2*D*lockedBest[1]],witness};
}
const rows=[2,4,6,8,10].map(test);
console.log(JSON.stringify({rows,total:rows.reduce((s,v)=>s+v.triangles,0)},null,2));
