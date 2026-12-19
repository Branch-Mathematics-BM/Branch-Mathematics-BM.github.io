"use strict";
function triples(x,y,e){
 let f=[0,1],w=null;
 for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++)for(let k=j+1;k<x.length;k++){
  const a=x[k]-x[j],b=x[k]-x[i],c=x[j]-x[i];
  const d=Math.abs(a*y[i]-b*y[j]+c*y[k]),v=a*e[i]+b*e[j]+c*e[k];
  if(!v){if(d)return {f:null,w:[i,j,k]};continue;}
  if(d*f[1]>f[0]*v){f=[d,v];w=[i,j,k];}
 }
 return {f,w};
}
function slopeOpt(x,y,e){
 const rows=[];
 for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++)rows.push([y[j]-y[i],e[i]+e[j],x[j]-x[i]]);
 let F=[0,1];
 for(const [a,b,c] of rows)for(const [p,q,r] of rows){
  const u=a*r-p*c,v=b*r+q*c;
  if(!v&&u>0)return null;
  if(v&&u*F[1]>F[0]*v)F=[u,v];
 }
 return F;
}
function calibration(x,y,e,F){
 const [n,d]=F;
 let a=null;
 for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++){
  const m=(y[j]-y[i])*d-n*(e[i]+e[j]),s=(x[j]-x[i])*d;
  if(!a||m*a[1]>a[0]*s)a=[m,s];
 }
 const [p,q]=a??[0,1];
 const B=Math.max(...x.map((v,i)=>(y[i]*d-e[i]*n)*q-p*v*d));
 if(x.some((v,i)=>Math.abs(B+p*v*d-y[i]*d*q)>e[i]*n*q))throw Error("calibration");
 return {offset:[B,d*q],slope:[p,q]};
}
let trials=0,impossible=0,nominalFails=0,positive=0,zero=0;
function verify(x,y,e){
 const a=triples(x,y,e),b=slopeOpt(x,y,e);
 if(!a.f||!b){
  if(a.f||b)throw Error("infeasibility disagreement");
  const ix=a.w;
  if(slopeOpt(ix.map(i=>x[i]),ix.map(i=>y[i]),ix.map(i=>e[i])))throw Error("invalid impossibility triple");
  impossible++;
 }else{
  if(a.f[0]*b[1]!==b[0]*a.f[1])throw Error("different scaling");
  if(a.f[0]>0){positive++;if(!a.w)throw Error("no witness");}
  else zero++;
  if(a.f[0]>a.f[1])nominalFails++;
  calibration(x,y,e,a.f);
 }
 trials++;
}
for(let z=0;z<15**4;z++){
 let q=z;const a=Array.from({length:4},()=>{const k=q%15;q=Math.floor(q/15);return k;});
 verify([-2,0,1,4],a.map(x=>x%5-2),a.map(x=>Math.floor(x/5)));
}
let seed=983;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
for(let j=0;j<4500;j++){
 const n=2+take(8);let k=-10;const x=Array.from({length:n},()=>k+=1+take(4));
 verify(x,x.map(v=>j%2?v+take(15)-7:take(39)-19),x.map(()=>take(6)));
}
const x=[0,1,3],y=[0,4,0],e=[1,1,1],v=triples(x,y,e);
console.log(JSON.stringify({trials,impossible,nominalFails,positive,zero,example:{x,y,e,...v,attaining:calibration(x,y,e,v.f)}}));
