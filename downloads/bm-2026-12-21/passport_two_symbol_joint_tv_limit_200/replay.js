"use strict";
const assert=x=>{if(!x)throw Error("Mismatch");};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function distance(P,A,B){
 let best=null;
 function probe(t,d){
  const v=A.reduce((s,x,i)=>s+Math.abs((x-P[i])*d+(B[i]-x)*t),0),z=[v,d];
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
const laws=D=>{const S=[];for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++)for(let c=0;c<=D-a-b;c++)S.push([a,b,c,D-a-b-c]);return S;};
const corners=(D,r)=>[[D-r,0,r,0],[0,D-r,r,0],[D-r,0,0,r],[0,D-r,0,r]];
function doubledDecoder(D,r){
 const h=D-r;
 return r<=h?[[2*h,0,r,r],[0,2*h,r,r]]:[[h,h,2*r,0],[h,h,0,2*r]];
}
const rows=[];
for(let D=2;D<=9;D++){
 const S=laws(D);
 for(let r=1;r<D;r++){
  const P=corners(D,r),m=Math.min(r,D-r);
  let n=0,attainers=0,best=null;
  for(let a=0;a<S.length;a++)for(let b=a;b<S.length;b++){
   const worst=P.map(p=>distance(p,S[a],S[b])).reduce((x,y)=>cmp(x,y)>=0?x:y);
   assert(cmp(worst,[m,1])>=0);
   if(cmp(worst,[m,1])===0)attainers++;
   if(!best||cmp(worst,best)<0)best=worst;n++;
  }
  const [A,B]=doubledDecoder(D,r);
  const real=P.map(p=>distance(p.map(x=>2*x),A,B)).reduce((x,y)=>cmp(x,y)>=0?x:y);
  assert(cmp(real,[2*m,1])===0);
  rows.push({D,r,n,attainers,bestL1NumeratorAndWeightDenominator:best,sharpTV:[m,2*D]});
 }
}
console.log(JSON.stringify({rows,cases:rows.length,totalSegments:rows.reduce((s,v)=>s+v.n,0),example:{r:"1/2",TV:"1/4",decoders:doubledDecoder(2,1),decoderDenominator:4}},null,2));
