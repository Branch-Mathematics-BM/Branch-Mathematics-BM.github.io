"use strict";
function replay(s,a,b,n){
  const C=x=>s*x*x*(1+(1-x*x)*(a+b*x*x));
  const A=x=>x===0?0:C(x)/(2*x*(1-C(x)));
  const K=new Float64Array(n+1), h=1/n;
  K[n]=1/(1-s);
  let l=0;
  for(let j=n;j>0;j--){
    l+=h*(A(j*h)+4*A((j-.5)*h)+A((j-1)*h))/6;
    K[j-1]=Math.exp(2*l)/(1-C((j-1)*h));
  }
  function F(j){return j===0?K[0]*s*(1+a)/2:(K[j]-K[0])/(j*h)**2;}
  let integral=0,max=0,prev=F(0);
  for(let j=1;j<=n;j++){
    const f=F(j),x=j*h;
    integral+=h*(prev+f)/2;prev=f;
    const reconstructed=(K[j]-K[0]+x*integral)/K[j];
    max=Math.max(max,Math.abs(reconstructed-C(x)));
  }
  return max;
}
let cases=0,coarse=0,fine=0,minImprovement=Infinity,checks=0;
for(const s of [.08,.16,.24,.32,.4])
  for(const a of [-.12,-.06,0,.06,.12])
    for(const b of [-.08,-.04,0,.04,.08]){
      // f=[1+a,b-a,-b]; the absolute-sum envelopes hold on [0,1].
      if(1+a-7/3*Math.abs(b-a)-11/3*Math.abs(b)<=0 ||
         s*(1+a+Math.abs(b-a)+Math.abs(b))>=2/3)throw Error("domain");
      const e=replay(s,a,b,512), E=replay(s,a,b,2048);
      if(!(E<6e-8&&e/E>12)) throw Error("reconstruction");
      cases++;checks+=2560;coarse=Math.max(coarse,e);fine=Math.max(fine,E);
      minImprovement=Math.min(minImprovement,e/E);
    }
console.log(JSON.stringify({profiles:cases,sampledRadiusComparisons:checks,coarseErrorUpperBucket:Math.ceil(coarse*1e9)/1e9,fineErrorUpperBucket:Math.ceil(fine*1e9)/1e9,minimumImprovementBucket:Math.floor(minImprovement)},null,2));
