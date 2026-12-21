"use strict";
const assert=x=>{if(!x)throw Error("Mismatch");};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function dist(P,A,B){
 let best=null;
 function probe(t,d){
  const v=A.reduce((s,x,i)=>s+Math.abs((x-P[i])*d+(B[i]-x)*t),0),z=[v,d];
  if(!best||cmp(z,best)<0)best=z;
 }
 probe(0,1);probe(1,1);
 for(let i=0;i<4;i++){
  const d=B[i]-A[i];if(!d)continue;
  const t=(P[i]-A[i])*Math.sign(d),n=Math.abs(d);
  if(t>0&&t<n)probe(t,n);
 }
 return best;
}
function laws(D){const S=[];for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++)for(let c=0;c<=D-a-b;c++)S.push([a,b,c,D-a-b-c]);return S;}
const corners=(D,r)=>[[D-r,0,r,0],[0,D-r,r,0],[D-r,0,0,r],[0,D-r,0,r]];
function section(V,r){
 const off=V.map(x=>x[2]+x[3]-r);
 if(off.every(x=>x===0))return null;
 const out=[];
 function keep(n,d){if(!out.some(p=>p.n.every((x,i)=>x*d===n[i]*p.d)))out.push({n,d});}
 for(let i=0;i<3;i++)if(!off[i])keep(V[i],1);
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(off[i]*off[j]<0){
  const a=Math.abs(off[i]),b=Math.abs(off[j]);
  keep(V[i].map((x,k)=>b*x+a*V[j][k]),a+b);
 }
 assert(out.length<=2);return out;
}
const rows=[];
for(let D=2;D<=6;D++){
 const S=laws(D);
 for(let r=1;r<D;r++){
  const P=corners(D,r),lower=Math.min(D-r,r);
  let checked=0,inPlane=0,empty=0,point=0,segment=0,tight=0;
  for(let i=0;i<S.length;i++)for(let j=i;j<S.length;j++)for(let k=j;k<S.length;k++){
   const E=section([S[i],S[j],S[k]],r);checked++;
   if(E===null){inPlane++;continue;}
   if(!E.length){empty++;continue;}
   if(E.length===1)point++;else segment++;
   const A=E[0],B=E.at(-1),den=A.d*B.d, x=A.n.map(v=>v*B.d),y=B.n.map(v=>v*A.d);
   const worst=P.map(p=>dist(p.map(v=>v*den),x,y)).reduce((a,b)=>cmp(a,b)>=0?a:b);
   assert(cmp(worst,[lower*den,1])>=0);
   if(cmp(worst,[lower*den,1])===0)tight++;
  }
  assert(checked===inPlane+empty+point+segment);
  rows.push({D,r,checked,inPlane,empty,point,segment,tight,sharpTV:[lower,2*D]});
 }
}
const totals=Object.fromEntries(["checked","inPlane","empty","point","segment","tight"].map(k=>[k,rows.reduce((s,x)=>s+x[k],0)]));
console.log(JSON.stringify({rows,totals,balancedPrior:{unrestrictedExampleTV:[1,6],exactOutputTV:[1,4]}},null,2));
