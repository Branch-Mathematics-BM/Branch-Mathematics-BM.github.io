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
const positions=Array.from({length:36},(_,i)=>(200+i*10)/100);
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
function run(nodes,simpson){
 const A=obs6.map(([x])=>kernel(x,nodes,simpson,current)), B=orth(A),p=residual(q,B),base=norm(p);
 if(B.length!==6)throw Error("numerical rank");
 let compare=0;
 const rows=[];
 for(const [type,mode] of [["current",current],["hypothetical_narrow",narrow]])for(const x of positions){
  const row=kernel(x,nodes,simpson,mode),r=residual(row,B),n=norm(r);
  const after=Math.sqrt(Math.max(0,base*base-(n>1e-10?(dot(p,r)/n)**2:0)));
  const check=norm(residual(q,orth([...A,row])));
  compare=Math.max(compare,Math.abs(after-check));
  rows.push({type,x,after,residualResponse:n,diameterForUnitCoefficientBall:2*after});
 }
 return {base,compare,rows};
}
const a=run(160,false),b=run(320,true);
const maxGridDiff=Math.max(...a.rows.map((x,j)=>Math.abs(x.after-b.rows[j].after)));
const best=["current","hypothetical_narrow"].map(type=>b.rows.filter(v=>v.type===type).sort((x,y)=>x.after-y.after)[0]);
if(a.compare>1e-9||b.compare>1e-9)throw Error("independent check");
const selectedComparison=best.map(v=>a.rows.find(x=>x.type===v.type&&x.x===v.x));
console.log(JSON.stringify({target,designs:{current,narrow},normBefore:b.base,maxGridDiff,maxProjectionCheck:Math.max(a.compare,b.compare),best,selectedComparison,
 columns:["design","arcsec","remaining_norm","new_row_orthogonal_norm"],rows:b.rows.map(v=>[v.type,v.x,v.after,v.residualResponse])}));
