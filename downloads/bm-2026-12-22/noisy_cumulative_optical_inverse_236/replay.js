function forward(s,a,b,n){
 const C=x=>s*x*x*(1+(1-x*x)*(a+b*x*x));
 const f=x=>x?C(x)/(2*x*(1-C(x))):0;
 const g=Array(n*2+1),h=1/(2*n);
 let z=0,N1=Math.sqrt(1-s);
 g[2*n]=1/(1-s);
 for(let j=2*n;j>0;j--){
  z+=h*(f(j*h)+4*f((j-.5)*h)+f((j-1)*h))/6;
  const x=(j-1)*h;g[j-1]=Math.exp(z)/(N1*Math.sqrt(1-C(x)));
 }
 const t=[0];for(let j=0;j<n;j++)t.push(t[j]+(g[2*j]+4*g[2*j+1]+g[2*j+2])/(6*n));
 const A=s*(1+a+Math.abs(b-a)+Math.abs(b)),M=Math.exp(A/(4*(1-A)))/Math.sqrt((1-s)*(1-A));
 const L=M*s*(1+a+3*Math.abs(b-a)+5*Math.abs(b))/(2*(1-A));
 return {C,g,t,L};
}
function inverse(s,K){
 const n=K.length-1,h=1/n,v=Array(n+1);
 let A=(1-s)*K[n];v[0]=0;v[n]=s;
 for(let j=n-1;j>=1;j--){
  const x=j*h,y=(j+1)*h,wr=(Math.log1p(h/x)-h/y)/h,wl=(1/x-1/y)-wr;
  A+=wl*K[j]+wr*K[j+1];v[j]=1-x*A/K[j];
 }
 return v;
}
let seed=236;function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
let cases=0,opticalChecks=0,inverseChecks=0,maxOpticalBoundFraction=0,maxInverseBoundFraction=0,meanFine=0,meanCoarse=0;
for(const s of [.08,.16,.24,.32,.4])for(const a of [-.12,0,.12])for(const b of [-.08,0,.08]){
 const n=512,{C,g,t,L}=forward(s,a,b,n);
 for(const eps of [1e-6,1e-5,1e-4]){
  const m=Math.max(1,Math.min(n/2,Math.ceil(2*Math.sqrt(eps/L)*n))),h=m/n;
  const E=L*h/2+2*eps/h,rho=E+L/n;
  if(rho>=1)throw Error("invalid optical bound");
  const y=t.map(x=>x+(2*r()-1)*eps);
  const est=y.map((_,j)=>j+m<=n?(y[j+m]-y[j])/h:(y[j]-y[j-m])/h);
  for(let j=0;j<=n;j++){
   const er=Math.abs(est[j]-g[2*j]);if(er>E+1e-9)throw Error("derivative bound");
   maxOpticalBoundFraction=Math.max(maxOpticalBoundFraction,er/E);opticalChecks++;
  }
  const v=inverse(s,est.map(x=>x*x)),bnd=4*rho/(1-rho)**2;
  for(let j=1;j<=n;j++){
   const er=Math.abs(v[j]-C(j/n));if(er>bnd*(1-C(j/n))+1e-8)throw Error("inverse bound");
   maxInverseBoundFraction=Math.max(maxInverseBoundFraction,er/(bnd*(1-C(j/n))));inverseChecks++;
  }
  const naive=y.slice(0,-1).reduce((p,x,j)=>p+Math.abs((y[j+1]-x)*n-g[j*2]),0)/n;
  meanFine+=naive;meanCoarse+=est.slice(0,-1).reduce((p,x,j)=>p+Math.abs(x-g[j*2]),0)/n;
  cases++;
 }
}
const lower=[1e-2,1e-3,1e-4,1e-5].map(eps=>{let L=1,h=Math.sqrt(eps/L),a=L*h;return {eps,supportHalfWidth:h,area:a*h,unavoidablePointError:a};});
console.log(JSON.stringify({cases,opticalChecks,inverseChecks,maxOpticalBoundFraction,maxInverseBoundFraction,meanOneCellError:meanFine/cases,meanSelectedSpanError:meanCoarse/cases,lower},null,2));
