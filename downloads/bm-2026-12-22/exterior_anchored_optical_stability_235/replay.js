function forward(s,a,b,n){
 const C=x=>s*x*x*(1+(1-x*x)*(a+b*x*x));
 const f=x=>x?C(x)/(2*x*(1-C(x))):0;
 const K=Array(n+1);let z=0,h=1/n,N1=Math.sqrt(1-s);
 K[n]=1/(1-s)**2;
 for(let j=n;j>0;j--){
  z+=h*(f(j*h)+4*f((j-.5)*h)+f((j-1)*h))/6;
  const x=(j-1)*h;K[j-1]=Math.exp(2*z)/(N1*N1*(1-C(x)));
 }
 return {C,K};
}
function inverse(s,K){
 let n=K.length-1,h=1/n,A=(1-s)*K[n],C=Array(n+1);C[0]=0;C[n]=s;
 for(let j=n-1;j>=1;j--){
  let x=j*h,y=(j+1)*h;
  const wr=(Math.log1p(h/x)-h/y)/h,wl=(1/x-1/y)-wr;
  if(wr<0||wl<0)throw Error("nonpositive quadrature");
  A+=wl*K[j]+wr*K[j+1];
  C[j]=1-x*A/K[j];
 }
 return C;
}
let profiles=0,checks=0,maxForwardError=0,maxBoundFraction=0,maxScalingError=0;
let seed=235;function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
for(const s of [.08,.16,.24,.32,.4])for(const a of [-.12,-.06,0,.06,.12])for(const b of [-.08,0,.08]){
 const n=2048,{C,K}=forward(s,a,b,n),v=inverse(s,K),scaled=inverse(s,K.map(x=>x*3.17));
 for(let j=1;j<=n;j++){
  maxForwardError=Math.max(maxForwardError,Math.abs(v[j]-C(j/n)));
  maxScalingError=Math.max(maxScalingError,Math.abs(v[j]-scaled[j]));
 }
 for(const eta of [.001,.02,.15]){
  const w=inverse(s,K.map(x=>x*(1-eta+2*eta*r())));
  for(let j=1;j<=n;j++){
   let ratio=(1-w[j])/(1-v[j]);
   if(ratio<(1-eta)/(1+eta)-1e-10||ratio>(1+eta)/(1-eta)+1e-10)throw Error("stability");
   maxBoundFraction=Math.max(maxBoundFraction,Math.abs(w[j]-v[j])/(2*eta/(1-eta)*(1-v[j])));checks++;
  }
 }
 profiles++;
}
const sharp=[];
for(const n of [32,128,512,2048,8192]){
 const s=.24,eta=.1,{K}=forward(s,0,0,n),i=n/2,v=inverse(s,K),w=inverse(s,K.map((x,j)=>x*(j===i?1-eta:1+eta)));
 sharp.push({n,fraction:Math.abs(w[i]-v[i])/(2*eta/(1-eta)*(1-v[i]))});
}
console.log(JSON.stringify({profiles,checks,maxForwardError,maxScalingError,maxBoundFraction,sharp},null,2));
