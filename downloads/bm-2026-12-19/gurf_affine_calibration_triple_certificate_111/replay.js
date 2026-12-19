"use strict";
function triple(x,y,e){
 for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++)for(let k=j+1;k<x.length;k++){
  const a=x[k]-x[j],b=x[k]-x[i],c=x[j]-x[i];
  if(Math.abs(a*y[i]-b*y[j]+c*y[k])>a*e[i]+b*e[j]+c*e[k])return [i,j,k];
 }
 return null;
}
function slope(x,y,e){
 let lo=null,hi=null;
 for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++){
  const den=x[j]-x[i],l=y[j]-y[i]-e[i]-e[j],h=y[j]-y[i]+e[i]+e[j];
  if(!lo||l*lo[1]>lo[0]*den)lo=[l,den];
  if(!hi||h*hi[1]<hi[0]*den)hi=[h,den];
 }
 if(lo&&lo[0]*hi[1]>hi[0]*lo[1])return null;
 const [p,d]=lo??[0,1],b=Math.max(...x.map((v,i)=>(y[i]-e[i])*d-p*v));
 if(x.some((v,i)=>Math.abs(b+p*v-d*y[i])>d*e[i]))throw Error("invalid baseline witness");
 return {slope:[p,d],offset:[b,d]};
}
let exhaustive=0,generated=0,infeasible=0;
function test(x,y,e){
 const a=triple(x,y,e),b=slope(x,y,e);
 if(Boolean(a)===Boolean(b))throw Error("feasibility");
 if(a){infeasible++;if(slope(a.map(i=>x[i]),a.map(i=>y[i]),a.map(i=>e[i])))throw Error("false core");}
}
for(let z=0;z<15**4;z++){
 let q=z;const v=Array.from({length:4},()=>{const a=q%15;q=Math.floor(q/15);return [a%5-2,Math.floor(a/5)];});
 test([-2,0,1,4],v.map(a=>a[0]),v.map(a=>a[1]));exhaustive++;
}
let seed=711;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
for(let j=0;j<6500;j++){
 const n=2+take(7);let t=-6;
 const x=Array.from({length:n},()=>t+=1+take(4));
 const y=x.map(v=>j%2?-3+2*v+take(7)-3:take(27)-13);
 const e=x.map(()=>take(7));test(x,y,e);generated++;
}
const x=[0,1,3],y=[0,1,0],e=[0,0,0],witness={x,y,e,conflict:triple(x,y,e),pairs:[[0,1],[0,2],[1,2]].map(a=>slope(a.map(i=>x[i]),a.map(i=>y[i]),[0,0]))};
console.log(JSON.stringify({exhaustive,generated,infeasible,witness},null,2));
