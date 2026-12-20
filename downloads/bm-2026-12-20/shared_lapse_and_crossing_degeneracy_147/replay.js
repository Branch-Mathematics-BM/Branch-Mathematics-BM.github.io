"use strict";
const s=0.2;
function measure(p,n,rk){
  let L=0,T=0;
  const h=1/n,[a,b,c]=p;
  function rates(x,l){
    const y=x*x,C=s*y*(1+(1-y)*(a+b*y+c*y*y));
    return [x===0?0:C/(2*x*(1-C)),Math.exp(l)/Math.sqrt(1-C)];
  }
  for(let j=n;j>0;j--){
    const x=j*h,P=rates(x,L),Q=rates(x-h/2,L+h*P[0]/2);
    if(!rk){L+=h*Q[0];T+=h*Q[1];continue;}
    const R=rates(x-h/2,L+h*Q[0]/2),U=rates(x-h,L+h*R[0]);
    L+=h*(P[0]+2*Q[0]+2*R[0]+U[0])/6;
    T+=h*(P[1]+2*Q[1]+2*R[1]+U[1])/6;
  }
  return [L,T];
}
const zero=[0,0,0], N=4096, base=measure(zero,N,true), round=(x,n=9)=>Number(x.toFixed(n));
const delta=(p,n,rk)=>measure(p,n,rk).map((v,i)=>v-measure(zero,n,rk)[i]);
const examples=[];
for(const c of [-0.02,0.02]){
  let a=0,b=0;
  for(let k=0;k<8;k++){
    const [l,t]=measure([a,b,c],N,true),d=1e-5;
    const [la,ta]=measure([a+d,b,c],N,true),[lb,tb]=measure([a,b+d,c],N,true);
    const A=(la-l)/d,B=(lb-l)/d,C=(ta-t)/d,D=(tb-t)/d,f=base[0]-l,g=base[1]-t;
    a+=(D*f-B*g)/(A*D-B*C); b+=(A*g-C*f)/(A*D-B*C);
  }
  const p=[a,b,c], rk=delta(p,8192,true), mid=delta(p,32768,false);
  if(Math.max(...rk.map(Math.abs),...mid.map(Math.abs))>2e-9)throw Error("replay tolerance");
  const f=[1+a,b-a,c-b,-c];
  const densityLower=f[0]-f.slice(1).reduce((z,v,i)=>z+Math.abs(v)*(1+2*(i+1)/3),0);
  const compactnessUpper=s*f.reduce((z,v)=>z+Math.abs(v),0);
  if(densityLower<=0 || compactnessUpper>=2/3)throw Error("inequality envelope");
  examples.push({parameters:p.map(x=>round(x)),centralDensityRatio:round(1+a),densityLower:round(densityLower),compactnessUpper:round(compactnessUpper),midpointDifference:mid.map(x=>round(x,10)),refinedRK4Difference:rk.map(x=>round(x,10))});
}
console.log(JSON.stringify({surfaceCompactness:s,lapseIntegral:round(base[0]),halfCrossingInRoverC:round(base[1]/Math.sqrt(1-s)),weakFieldJacobianDeterminant:"1/630",examples},null,2));
