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
function projected(x0,n,simpson){
 const XX=axis(x0,.593,n,simpson),YY=axis(0,1,n,simpson);
 const den=Array(3).fill(0),num=scales.map(()=>Array(3).fill(0));
 for(const [x,wx] of XX)for(const [y,wy] of YY){
  const R=Math.hypot(x,y/cos), w=wx*wy, p=R?sin*x/R:0;
  const speed=turnovers.map(a=>280*(-Math.expm1(-R/a))*p);
  scales.forEach((scale,j)=>{
   const u=w*Math.exp(-R/scale);den[j]+=u;
   for(let k=0;k<3;k++)num[j][k]+=u*speed[k];
  });
 }
 return num.map((row,j)=>row.map(v=>v/den[j]));
}
const rnd=x=>Number(x.toFixed(8));
let gridMax=0,symMax=0,outer={maxKmS:-1},inner={maxKmS:-1},nominal={maxKmS:-1};
const rows=[];
for(const [x,sig] of obs){
 const a=projected(x,100,false),b=projected(x,200,true);
 const sample=turnovers.map(t=>280*(-Math.expm1(-x/t))*sin);
 if(x===0){symMax=Math.max(...b.flat().map(Math.abs));if(symMax>1e-10)throw Error("center symmetry");}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const change=b[i][j]-sample[j],g=Math.abs(a[i][j]-b[i][j]);
  gridMax=Math.max(gridMax,g);
  const rec={x,scale:scales[i],turnover:turnovers[j],maxKmS:rnd(Math.abs(change)),relativeToListedError:rnd(Math.abs(change)/sig)};
  if(x>=2&&Math.abs(change)>outer.maxKmS)outer=rec;
  if(x<2&&Math.abs(change)>inner.maxKmS)inner=rec;
  if(x>=2&&i===1&&Math.abs(change)>nominal.maxKmS)nominal=rec;
  rows.push([x,sig,scales[i],turnovers[j],rnd(sample[j]),rnd(b[i][j]),rnd(change),rnd(change/sig),rnd(g)]);
 }
}
if(gridMax>.05)throw Error("resolution and aperture comparator");
console.log(JSON.stringify({gridMax:rnd(gridMax),centerAbs:rnd(symMax),outer,inner,nominal,
 columns:["arcsec","listed_sigma_kms","emissivity_scale_arcsec","turnover_arcsec","point_kms","operator_kms","difference_kms","difference_in_reported_errors","grid_comparison_kms"],rows}));
