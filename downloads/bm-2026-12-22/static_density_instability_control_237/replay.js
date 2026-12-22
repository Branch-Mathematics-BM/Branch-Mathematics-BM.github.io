function build(s,a,m,N){
 const C=x=>s*x*x+(m?a/m*x*x*(1-x*x)*Math.sin(2*Math.PI*m*x*x):0);
 const density=x=>3*s+(m?a/m*(3-5*x*x)*Math.sin(2*Math.PI*m*x*x)+4*Math.PI*a*x*x*(1-x*x)*Math.cos(2*Math.PI*m*x*x):0);
 const f=x=>x?C(x)/(x*(1-C(x))):0;
 const logK=Array(N+1),h=1/N;
 let integral=0;logK[N]=-2*Math.log(1-s);
 for(let j=N;j>0;j--){
  integral+=h*(f(j*h)+4*f((j-.5)*h)+f((j-1)*h))/6;
  logK[j-1]=-Math.log(1-s)-Math.log(1-C((j-1)*h))+integral;
 }
 const t=[0];
 for(let j=1;j<=N;j++)t[j]=t[j-1]+h*(Math.exp(logK[j-1]/2)+Math.exp(logK[j]/2))/2;
 return {C,density,logK,t};
}
let checks=0,profiles=0,maxBoundFraction=0,minDensity=Infinity,table=[];
for(const s of [.12,.24,.36])for(const a of [.005,.01,.02]){
 const cmax=s+a,A=a*(1/(2*(1-cmax)**2)+1/(1-cmax));
 if(3*s<=a*(3+Math.PI)||cmax>=2/3)throw Error("analytic domain");
 for(const m of [1,2,4,8,16,32,64,128,256]){
  const N=Math.max(1024,128*m),x0=Math.SQRT1_2,b=build(s,a,0,N),v=build(s,a,m,N);
  let err=0,Terr=0,Cerr=0;
  for(let j=0;j<=N;j++){
   let x=j/N,d=v.density(x);
   minDensity=Math.min(minDensity,d);
   if(d<=0||v.C(x)<-1e-14||v.C(x)>=2/3)throw Error("sample domain");
   err=Math.max(err,Math.abs(b.logK[j]-v.logK[j]));Terr=Math.max(Terr,Math.abs(b.t[j]-v.t[j]));
   Cerr=Math.max(Cerr,Math.abs(b.C(x)-v.C(x)));
   checks++;
  }
  if(err>A/m+1e-10||Math.abs(Math.abs(v.density(x0)-3*s)-Math.PI*a)>1e-10||Math.abs(v.C(1)-s)>1e-12)throw Error("bound");
  maxBoundFraction=Math.max(maxBoundFraction,err*m/A);profiles++;
  if(s===.24&&a===.01)table.push({frequency:m,logOpticalError:err,cumulativeError:Terr,compactnessError:Cerr,densityAtFixedRadiusDifference:Math.abs(v.density(x0)-3*s)});
 }
}
console.log(JSON.stringify({profiles,checks,maxBoundFraction,minDensity,table},null,2));
