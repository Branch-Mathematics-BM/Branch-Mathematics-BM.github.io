"use strict";
// SWELLS II arXiv v2 Table 4, exterior DEIMOS gas points only.
const observed=[[2.370,243.8],[2.963,259.8],[3.555,256.8],[4.148,254.9],[4.740,263.4],[5.333,265.9]];
// Columns radius, quoted scale, turnover, point prediction, aperture prediction at amplitude 280.
const designs=[[2.37,2.6,0.5,271.84444571,237.7499779],[2.37,2.6,1,248.60469798,220.62896969],[2.37,2.6,2,190.39282051,173.96015004],[2.963,2.3,0.5,273.50895356,247.36157555],[2.963,2.3,1,260.07264041,236.90562652],[2.963,2.3,2,211.90693772,196.87400236],[3.555,2,0.5,274.0169142,253.43294064],[3.555,2,1,266.40275712,247.26148616],[3.555,2,2,227.87769283,214.35688286],[4.148,7.5,0.5,274.17251361,257.59351573],[4.148,7.5,1,269.90903671,254.02609592],[4.148,7.5,2,239.77377759,227.72574317],[4.74,2.3,0.5,274.21999814,260.59445605],[4.74,2.3,1,271.84444571,258.55512356],[4.74,2.3,2,248.60469798,237.91472528],[5.333,3.5,0.5,274.23454368,262.85095208],[5.333,3.5,1,272.91647729,261.69515483],[5.333,3.5,2,255.18255713,245.71420379]];
const score=(pairs,a)=>pairs.reduce((s,[t,y,u])=>s+((a*t-y)/u)**2,0);
function optimum(pairs){
 const A=pairs.reduce((s,[t,y,u])=>s+t*t/u**2,0);
 const B=pairs.reduce((s,[t,y,u])=>s+t*y/u**2,0);
 return Math.max(0,B/A);
}
function convexSearch(pairs){
 let l=0,r=2*Math.max(...pairs.map(([x,y])=>y/x));
 for(let i=0;i<80;i++){
  const a=l+(r-l)/3,b=r-(r-l)/3;
  if(score(pairs,a)<=score(pairs,b))r=b;else l=a;
 }
 return (l+r)/2;
}
const rows=[],summary=[];let validation=0;
for(const turnover of [.5,1,2])for(const [name,col] of [["point",3],["aperture",4]]){
 const ds=designs.filter(x=>x[2]===turnover);
 const data=ds.map((x,j)=>{
  if(x[0]!==observed[j][0])throw Error("observation order");
  return [x[col]/280,observed[j][1],x[1]];
 });
 let ae=0,se=0,w=0;
 for(let j=0;j<data.length;j++){
  const rest=data.filter((_,i)=>i!==j),a=optimum(rest),b=convexSearch(rest),[t,y,u]=data[j],pred=t*a,error=pred-y;
  validation=Math.max(validation,Math.abs((a-b)*t));
  ae+=Math.abs(error);se+=error**2;w+=(error/u)**2;
  rows.push([turnover,name,ds[j][0],a,pred,error,u]);
 }
 summary.push({turnover,operator:name,mae:ae/6,rmse:Math.sqrt(se/6),quotedWeightedSquaredError:w});
}
if(validation>1e-4)throw Error("separate amplitude check");
console.log(JSON.stringify({summary,maxDifferenceInPredictedKmS:validation,
 columns:["turnover_arcsec","operator","held_out_arcsec","fitted_amplitude_kms","held_out_prediction_kms","prediction_minus_measured_kms","quoted_error_kms"],rows}));
