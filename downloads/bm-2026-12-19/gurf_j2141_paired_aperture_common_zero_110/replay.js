"use strict";
const obs=[[0,5.3],[.593,5.8],[1.185,2.9],[1.778,2.6],[2.370,2.6],[2.963,2.3],[3.555,2.0],[4.148,7.5],[4.740,2.3],[5.333,3.5]];
const sin=1/1.021,cos=Math.sqrt(1-sin*sin);
let sigma;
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
function kernel(x0,n,simpson,mode){
 sigma=mode.seeing/(2*Math.sqrt(2*Math.log(2)));
 const xx=axis(x0,mode.bin,n,simpson),yy=axis(0,mode.slit,n,simpson);
 const row=centers.map(()=>0);let z=0;
 for(const [x,wx] of xx)for(const [y,wy] of yy){
  const R=Math.hypot(x,y/cos),f=wx*wy*Math.exp(-R/scale);
  z+=f;
  if(R)for(let j=0;j<row.length;j++)row[j]+=f*sin*x/R*tent(R,centers[j]);
 }
 return row.map(a=>a/z);
}
const current={seeing:.60,bin:.593,slit:1},narrow={seeing:.20,bin:.20,slit:.25};
const obs6=obs.filter(([x])=>x>=2),target=2.83,q=centers.map(c=>tent(target,c));
const positions=[2,2.3,2.5,2.6,2.7,2.8,2.9,3,3.2,3.5,4,4.5,5];
const dot=(a,b)=>a.reduce((z,x,j)=>z+x*b[j],0);
const norm=v=>Math.sqrt(dot(v,v));
function residual(v,B){
 const r=[...v];
 for(let pass=0;pass<2;pass++)for(const b of B){
  const d=dot(r,b);for(let i=0;i<r.length;i++)r[i]-=d*b[i];
 }
 return r;
}
function orth(M){
 const B=[];
 for(const a of M){const r=residual(a,B),s=norm(r);if(s>1e-10)B.push(r.map(x=>x/s));}
 return B;
}
const eps=[0,.005,.02,.05,.2];
function run(nodes,simpson){
 const M=obs6.map(([x])=>kernel(x,nodes,simpson,current)),B=orth(M),p=residual(q,B),base=norm(p);
 const rows=[];let witnessError=0;
 for(const [kind,mode] of [["current",current],["hypothetical_narrow",narrow]]){
  const A=positions.map(x=>kernel(x,nodes,simpson,mode));
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
   const r=residual(A[i].map((x,k)=>x-A[j][k]),B),n=norm(r);
   for(const e of eps){
    let v;
    if(n<1e-12)v=p.map(x=>x/base);
    else{
     const u=r.map(x=>x/n),d=dot(p,u),z=Math.min(Math.abs(d)/base,2*e/n);
     const p2=p.map((x,j)=>x-d*u[j]),b=norm(p2);
     v=u.map((x,j)=>Math.sign(d)*z*x+(b?Math.sqrt(Math.max(0,1-z*z))*p2[j]/b:0));
    }
    const da=dot(A[i],v),db=dot(A[j],v),mu=-(da+db)/2,real=dot(q,v);
    witnessError=Math.max(witnessError,Math.max(0,Math.abs(da+mu)-e,Math.abs(db+mu)-e,norm(v)-1),
      ...M.map(m=>Math.abs(dot(m,v))));
    rows.push([kind,positions[i],positions[j],e,real,n]);
   }
  }
 }
 return {base,rows,witnessError};
}
const a=run(120,false),b=run(240,true);
const round=x=>Number(x.toFixed(8));
const gap=Math.max(...b.rows.map((r,i)=>Math.abs(r[4]-a.rows[i][4])));
const best=[];
for(const kind of ["current","hypothetical_narrow"])for(const e of eps){
 const row=b.rows.filter(x=>x[0]===kind&&x[3]===e).sort((x,y)=>x[4]-y[4])[0];
 best.push([...row,round(row[4]/b.base)]);
}
if(Math.max(a.witnessError,b.witnessError)>1e-8||gap>.04)throw Error("certificate");
console.log(JSON.stringify({base:b.base,witnessError:Math.max(a.witnessError,b.witnessError),maxResolutionDelta:gap,
 oneUncalibratedResponseBound:b.base,best,columns:["design","first_arcsec","second_arcsec","error_each","remaining","contrast_norm"],
 rows:b.rows.map(row=>row.map(v=>typeof v==="number"?round(v):v))}));
