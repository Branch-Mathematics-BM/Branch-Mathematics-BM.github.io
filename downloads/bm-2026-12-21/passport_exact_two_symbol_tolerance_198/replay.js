"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
function hit(a,b,p,R){
 let loN=0,loD=1,hiN=1,hiD=1;
 for(let j=0;j<2;j++){
  const S=2*a[j],d=2*(b[j]-a[j]),L=2*p[j]-R-S,H=2*p[j]+R-S;
  if(!d){if(L>0||H<0)return false;continue;}
  const den=Math.abs(d),l=d>0?L:-H,h=d>0?H:-L;
  if(l*loD>loN*den){loN=l;loD=den;}
  if(h*hiD<hiN*den){hiN=h;hiD=den;}
  if(loN*hiD>hiN*loD)return false;
 }
 return true;
}
const rows=[];
for(let D=3;D<=15;D++){
 const Q=Array.from({length:(D+1)**2},(_,i)=>[i%(D+1),Math.floor(i/(D+1))]);
 for(let m=1;2*m<D;m++){
  const P=[[0,m],[m,0],[D,D-m],[D-m,D]],limits=[m-1,m],fits=[0,0];
  let segments=0,normals=0;
  for(let a=0;a<Q.length;a++)for(let b=a;b<Q.length;b++){
   segments++;
   for(let j=0;j<limits.length;j++)if(P.every(p=>hit(Q[a],Q[b],p,limits[j])))fits[j]++;
  }
  for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++){
   if(a===0&&b===0)continue;
   const support=Math.max(...P.map(([x,y])=>Math.abs(a*(2*x-D)+b*(2*y-D))));
   const formula=(D-m)*Math.abs(a+b)+m*Math.abs(a-b);
   assert(support===formula&&formula>=m*(Math.abs(a)+Math.abs(b)));normals++;
  }
  assert(fits[0]===0&&fits[1]>0&&P.every(p=>hit([0,0],[D,D],p,m)));
  rows.push({D,m,segments,normals,fits});
 }
}
const totals=Object.fromEntries(["segments","normals"].map(k=>[k,rows.reduce((s,r)=>s+r[k],0)]));
console.log(JSON.stringify({cases:rows.length,totals,rows},null,2));
