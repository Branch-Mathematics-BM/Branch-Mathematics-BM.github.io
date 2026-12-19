"use strict";
const obs=[[0,5.3],[.593,5.8],[1.185,2.9],[1.778,2.6],[2.370,2.6],[2.963,2.3],[3.555,2.0],[4.148,7.5],[4.740,2.3],[5.333,3.5]];
const sin=1/1.021,cos=Math.sqrt(1-sin*sin), fwhm=.60,sigma=fwhm/(2*Math.sqrt(2*Math.log(2)));
const scales=[.75,1.51,3],turnovers=[.5,1,2];
function erf(x){
 const z=Math.abs(x), t=1/(1+.3275911*z);
 const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);
 return x<0?-y:y;
}
function weight(delta,width,simpson){
 const l=(-width/2-delta)/sigma,u=(width/2-delta)/sigma;
 if(!simpson)return .5*(erf(u/Math.SQRT2)-erf(l/Math.SQRT2));
 const n=32,h=(u-l)/n;
 let sum=0;
 for(let i=0;i<=n;i++)sum+=(i===0||i===n?1:i%2?4:2)*Math.exp(-((l+i*h)**2)/2);
 return sum*h/(3*Math.sqrt(2*Math.PI));
}
function axis(center,width,n,simpson){
 const half=width/2+8*sigma;
 return Array.from({length:n},(_,i)=>{
  const d=half*(2*(i+.5)/n-1);return [center+d,weight(d,width,simpson)];
 });
}
const centers=Array.from({length:12},(_,i)=>2.60+i*.23),w=.19, scale=1.51;
const tent=(r,c)=>Math.max(0,1-Math.abs(r-c)/w);
function kernel(x0,n,simpson){
 const xx=axis(x0,.593,n,simpson),yy=axis(0,1,n,simpson);
 const row=centers.map(()=>0);let z=0;
 for(const [x,wx] of xx)for(const [y,wy] of yy){
  const R=Math.hypot(x,y/cos),f=wx*wy*Math.exp(-R/scale);
  z+=f;
  if(R)for(let j=0;j<row.length;j++)row[j]+=f*sin*x/R*tent(R,centers[j]);
 }
 return row.map(a=>a/z);
}
function nulls(M){
 const A=M.map(x=>[...x]),P=[],n=A[0].length;let k=0;
 for(let j=0;j<n&&k<A.length;j++){
  let p=k;
  for(let i=k+1;i<A.length;i++)if(Math.abs(A[i][j])>Math.abs(A[p][j]))p=i;
  if(Math.abs(A[p][j])<1e-8)continue;
  [A[k],A[p]]=[A[p],A[k]];const v=A[k][j];
  A[k]=A[k].map(x=>x/v);
  for(let i=0;i<A.length;i++)if(i!==k){const u=A[i][j];A[i]=A[i].map((x,l)=>x-u*A[k][l]);}
  P.push(j);k++;
 }
 const N=[];
 for(let j=0;j<n;j++)if(!P.includes(j)){
  const v=Array(n).fill(0);v[j]=1;P.forEach((p,k)=>v[p]=-A[k][j]);N.push(v);
 }
 return {pivots:P,basis:N};
}
const knots=[...new Set(centers.flatMap(c=>[c-w,c,c+w]))].sort((a,b)=>a-b);
const baseline=r=>280*(-Math.expm1(-r/2));
const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0);
function scaleVector(v){
 let amp=Infinity;
 for(let j=1;j<knots.length;j++){
  const l=knots[j-1],u=knots[j], mid=(l+u)/2;
  const g=v.reduce((a,z,i)=>{
   const s=mid-centers[i];return a+(Math.abs(s)<w?(s<0?z:-z)/w:0);
  },0);
  if(Math.abs(g)>1e-14)amp=Math.min(amp,.88*140*Math.exp(-u/2)/Math.abs(g));
 }
 return v.map(x=>x*amp);
}
const xs=obs.filter(([x])=>x>=2),A=xs.map(([x])=>kernel(x,120,false)),B=xs.map(([x])=>kernel(x,240,true));
const {pivots,basis}=nulls(A);
let best=null;
for(const v of basis){
 const c=scaleVector(v);
 const points=knots.map(r=>{
  const diff=dot(c,centers.map(p=>tent(r,p)));
  return [r,baseline(r)-diff,baseline(r)+diff];
 });
 const sep=points.reduce((a,b)=>Math.abs(a[2]-a[1])>=Math.abs(b[2]-b[1])?a:b);
 const validation=xs.map(([x,e],j)=>[x,e,2*dot(A[j],c),2*dot(B[j],c)]);
 if(!best||Math.abs(sep[2]-sep[1])>best.separation)best={c,sep,separation:Math.abs(sep[2]-sep[1]),validation,points};
}
if(pivots.length!==6||best.validation.some((r)=>Math.abs(r[2])>1e-6||Math.abs(r[3])>.05))throw Error("null validation");
console.log(JSON.stringify({centers,w,pivots,numericalNullDimension:basis.length,gridNodes:[120,240],A,B,best}));
