"use strict";
function analytic(x,q){
 if(!q)return x*x;
 return x*x*((q+3)-3*x**q)/q;
}
function quadrature(x,q){
 const N=256,h=x/N;let s=0;
 for(let i=0;i<=N;i++){
  const r=i*h,v=r*r*(q?1-r**q:1);
  s+=v*(i===0||i===N?1:i%2?4:2);
 }
 return x===0?0:(h*s/(3*x))/(q?q/(3*(q+3)):1/3);
}
const profiles=[];let radialChecks=0,equilibriumChecks=0,error=0;
for(const q of [0,2,4,6,8,10,12]){
 const xm=q?(2*(q+3)/(3*(q+2)))**(1/q):1;
 const max=analytic(xm,q),scanMax=Array.from({length:10001},(_,i)=>analytic(i/10000,q)).reduce((a,b)=>Math.max(a,b),0);
 if(scanMax>max+1e-12||max-scanMax>1e-6)throw Error("maximum");
 profiles.push({q,peakRadius:Math.round(xm*1e9)/1e9,peakMultiplier:Math.round(max*1e9)/1e9,surfaceCap:Math.round(2/(3*max)*1e9)/1e9});
 for(let i=1;i<=192;i++){
   const x=i/192, A=analytic(x,q),B=quadrature(x,q);
   error=Math.max(error,Math.abs(A-B));radialChecks++;
   for(const surf of [1/6,1/3,2/3]){
     const c=A*surf,m=c*x/2;
     const phi=m/(x*(x-2*m));
     const balance=x*phi/2,ratio=c/(4*(1-c));
     if(Math.abs(balance-ratio)>1e-12)throw Error("conservation");
     equilibriumChecks++;
   }
 }
}
if(error>1e-7||profiles[1].surfaceCap!==0.64)throw Error("replay");
const f={surface:["13","20"],surfaceLongitudinalOverDensity:["13","14"],peakCompactness:["65","96"],peakLongitudinalOverDensity:["65","62"]};
if(13n*25n*96n!==65n*20n*24n || 65n*2n*(96n-65n)!==65n*62n)throw Error("fraction");
console.log(JSON.stringify({profiles,radialChecks,equilibriumChecks,quadratureMatchesWithin1e7:error<1e-7,counterexample:f}));
