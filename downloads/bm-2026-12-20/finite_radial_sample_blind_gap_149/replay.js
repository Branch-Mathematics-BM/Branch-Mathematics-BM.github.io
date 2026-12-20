"use strict";
const s=.2, bounds=[[.27,.38],[.44,.55],[.61,.72]], B=x=>1/(Math.pow(1-s,1.5)*Math.sqrt(1-s*x*x));
function bump(x,j,d=false){
  const [l,r]=bounds[j],t=(x-l)/(r-l);
  if(t<=0||t>=1)return 0;
  return d?192*t*t*(1-t)*(1-t)*(1-2*t)/(r-l):64*(t*(1-t))**3;
}
function quad(f,a,b,n=512){
  if(b<=a)return 0;
  const h=(b-a)/n;let z=f(a)+f(b);
  for(let j=1;j<n;j++)z+=(j%2?4:2)*f(a+j*h);
  return z*h/3;
}
const integrate=(fn,x=1,n=512)=>bounds.reduce((z,[l,r],j)=>z+quad(t=>fn(t,j),l,Math.min(r,x),n),0);
const W=bounds.map(([l,r],j)=>quad(x=>bump(x,j)/(x*x),l,r));
const h=(p,x,d=false)=>p.reduce((z,v,j)=>z+v*bump(x,j,d),0);
const travel=(p,x=1,n=512)=>integrate(t=>h(p,t)/(Math.sqrt(B(t)+h(p,t))+Math.sqrt(B(t))),x,n);
const pOf=(a,d)=>[a,-(W[0]*a+W[2]*d)/W[1],d];
const a=.0001;let lo=-.002,hi=.002,sign=Math.sign(travel(pOf(lo,a)));
if(sign*Math.sign(travel(pOf(hi,a)))!==-1)throw Error("no bracket");
for(let j=0;j<48;j++){const mid=(lo+hi)/2;if(Math.sign(travel(pOf(mid,a)))===sign)lo=mid;else hi=mid;}
const p=pOf((lo+hi)/2,a);
function compact(x){
 const H=h(p,x),K=B(x)+H,C0=s*x*x;
 return (B(x)*C0+H+x*integrate(t=>h(p,t)/(t*t),x,512))/K;
}
let peak=0, densityMin=Infinity,Cmax=0;
for(let j=1;j<=800;j++){
 const x=j/800,C=compact(x),K=B(x)+h(p,x),D=B(x)*s*x/(1-s*x*x)+h(p,x,true);
 const density=(2*C+x*(1-C)*D/K)/(3*s*x*x);
 peak=Math.max(peak,Math.abs(C-s*x*x)); densityMin=Math.min(densityMin,density); Cmax=Math.max(Cmax,C);
}
const weighted=integrate(t=>h(p,t)/(t*t),1,2048), crossing=travel(p,1,2048);
const external=[.2,.75,.8,.9,1].map(x=>({x,time:travel(p,x,2048),compactness:compact(x)-s*x*x}));
if(Math.abs(weighted)>1e-12||Math.abs(crossing)>1e-12||peak<1e-5||densityMin<.9||Cmax>=2/3)throw Error("verification");
const rnd=(x,k=10)=>Number(x.toFixed(k));
console.log(JSON.stringify({parameters:p.map(x=>rnd(x)),weightedChange:rnd(weighted,12),timeChange:rnd(crossing,12),interiorTimeChangeAtPoint4:rnd(travel(p,.4,2048)),peakSampledCompactnessDifference:rnd(peak),minimumSampledDensityRatio:rnd(densityMin),outsideGap:external.map(z=>[z.x,rnd(z.time,12),rnd(z.compactness,12)])},null,2));
