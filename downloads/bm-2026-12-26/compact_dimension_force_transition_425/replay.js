"use strict";
// GM=L=1. Radial/vertical magnitudes use positive radial and signed z gradient.
const pi=Math.PI,sq=Math.sqrt;
function f(r,x){return r/(r*r+x*x)**1.5;}
function h(r,x){return x/(r*r+x*x)**1.5;}
function ft(r,x){const d=Math.hypot(r,x);return r/(d*(d+x));}
function ht(r,x){return 1/Math.hypot(r,x);}
function image(r,z,N=2048){
 let a=f(r,z),b=h(r,z);
 for(let n=1;n<=N;n++){a+=f(r,n+z)+f(r,n-z);b+=h(r,n+z)-h(r,n-z);}
 // Integral test, each positive tail decreases. Normalize by 2/r.
 let al=a+ft(r,N+1+z)+ft(r,N+1-z),au=a+ft(r,N+z)+ft(r,N-z);
 let bl=b+ht(r,N+1+z)-ht(r,N-z),bu=b+ht(r,N+z)-ht(r,N+1-z);
 return {R:[r*al/2,r*au/2],Z:[r*bl/2,r*bu/2],finite:r*a/2};
}
function H(q,step){
 let n=Math.ceil(29/step/2)*2,dx=29/n,s=0;
 for(let i=0;i<=n;i++){let t=-24+i*dx,u=Math.exp(t);s+=(i===0||i===n?1:i%2?4:2)*Math.exp(t-u-q*q/(4*u));}
 return s*dx/3;
}
function coeff(r,step,eps=1e-13){
 let v=[],b=Math.exp(-Math.SQRT2*pi*r),n=0;
 while(4*b**(n+1)/(1-b)>eps){n++;v.push(H(2*pi*n*r,step));}
 return {v,tail:4*b**(n+1)/(1-b)};
}
function series(c,z){let s=1;for(let i=0;i<c.v.length;i++)s+=2*c.v[i]*Math.cos(2*pi*(i+1)*z);return s;}
function finite(r,N){let v=f(r,0);for(let n=1;n<=N;n++)v+=2*f(r,n);return r*v/2;}
const round=x=>+x.toPrecision(12);
let zsum=0;for(let i=1;i<=10000;i++)zsum+=1/i**3;
const zeta3lo=zsum+1/(2*10001**2),zeta3hi=zsum+1/(2*10000**2);
const radii=[.025,.04,.06,.08,.1,.15,.2,.3,.4,.5,.6,.75,1,1.25,1.5,2,3,4,5];
let total={imageFourier:0,nearBounds:0,radialTrapBounds:0,verticalTrapBounds:0,expBounds:0,fluxAverages:0,planeSigns:0,monotone:0,circleCoefficientChecks:0,finiteTailChecks:0,farFiniteChecks:0,massScalingChecks:0},maxQuad=0,maxGap=0,maxFlux=0,maxWidth=0,details=[];
let prev=Infinity;
for(let r of radii){
 let c=coeff(r,.002),d=coeff(r,.001);
 for(let i=0;i<c.v.length;i++){maxQuad=Math.max(maxQuad,Math.abs(c.v[i]-d.v[i]));total.circleCoefficientChecks++;if(c.v[i]<0||c.v[i]<c.v[i+1])throw Error("coefficient order");}
 let row={r,plane:round(series(d,0)),opposite:round(series(d,.5)),quarter:round(series(d,.25)),expBound:round(4/Math.expm1(Math.SQRT2*pi*r)),modes:c.v.length};
 if(r<=2){if(!(row.plane>1&&row.opposite<1))throw Error("plane signs");total.planeSigns+=2;}
 if(r<=3){if(!(row.plane<prev))throw Error("declining squared speed");prev=row.plane;total.monotone++;}
 let near=image(r,0),lo=2*zeta3lo*r**3/(1+r*r)**1.5,hi=2*zeta3hi*r**3;
 if(near.R[1]*2*r-1<lo-1e-12||near.R[0]*2*r-1>hi+1e-12)throw Error("near");
 total.nearBounds++;
 for(let j=0;j<=32;j++){
  const z=j/64,a=image(r,z),v=series(d,z),bound=4/Math.expm1(Math.SQRT2*pi*r);
  let gap=Math.max(0,a.R[0]-v,v-a.R[1]);maxGap=Math.max(maxGap,gap);maxWidth=Math.max(maxWidth,a.R[1]-a.R[0]);total.imageFourier++;
  if(gap>2e-8)throw Error("image-Fourier "+[r,z,gap]);
  const rb=12/(25*sq(5))/(r*r),zb=(2+8/(2.5**2.5))/16/(r*r);
  if(a.R[0]>1+rb+1e-12||a.R[1]<1-rb-1e-12)throw Error("radial trap");
  if(a.Z[0]>zb+1e-12||a.Z[1]<-zb-1e-12)throw Error("vertical trap");
  if(Math.abs(v-1)>bound+2e-8)throw Error("exponential");
  total.radialTrapBounds++;total.verticalTrapBounds++;total.expBounds++;
 }
 let flux=0;const n=256;
 for(let j=0;j<n;j++){let a=image(r,(j+.5)/n-.5,1024);flux+=(a.R[0]+a.R[1])/2/n;}
 maxFlux=Math.max(maxFlux,Math.abs(flux-1));if(Math.abs(flux-1)>1e-8)throw Error("mean flux");
 total.fluxAverages++;details.push(row);
}
for(let r of [.5,1,2,5,10,20,50,100]){
 let infinite=image(r,0,4096);
 for(let N of [0,1,3,10,30,100,300,1000]){
  let v=finite(r,N),lo=1-(N+1)/Math.hypot(N+1,r),hi=1-N/Math.hypot(N,r);
  if(infinite.R[1]-v<lo-1e-12||infinite.R[0]-v>hi+1e-12)throw Error("finite tail");
  total.finiteTailChecks++;
  const iMin=(2*N+1)/(2*r)/(1+(N/r)**2)**1.5,iMax=(2*N+1)/(2*r);
  if(v<iMin-1e-11||v>iMax+1e-11)throw Error("finite far");
  total.farFiniteChecks++;
 }
}
let tolerance=[];
for(let r of [5,10,100])for(let eps of [.1,.05,.01,.001]){
 let k=r*(1-eps)/sq(eps*(2-eps)),N=Math.ceil(k);
 if(1-N/Math.hypot(N,r)>eps+1e-12||1-(N-1)/Math.hypot(N-1,r)<eps-1e-12)throw Error("tail budget");
 tolerance.push({r,eps,necessaryN:Math.max(0,Math.ceil(k-1)),sufficientN:N,images:2*N+1});
}
const G=4.30091e-3, mass=4e6,speed=220,L=2*G*mass/speed**2;
for(let M of [1,10,1e3,1e6])for(let q of [.1,1,10,100]){
 let r=q*L,v2=2*G*M/L;
 if(Math.abs(v2*(q*L)/(2*G*M)-q)>1e-10)throw Error("scale");
 total.massScalingChecks++;
}
console.log(JSON.stringify({scope:"classical Newtonian R^2 x S^1 toy topology; no physical compact dimension or halo mechanism inferred",total,zeta3Bracket:[round(zeta3lo),round(zeta3hi)],quadratureAgreement:maxQuad,maxImageIntervalGap:maxGap,maxImageIntervalWidth:maxWidth,maxNumericalFluxDeparture:maxFlux,rows:details,tolerance,example:{illustrativeMassSolar:mass,illustrativeSpeedKmS:speed,circumferencePc:round(L),halfCircumferencePc:round(L/2)},... (typeof process!=="undefined"&&process.argv.includes("--full")?{coefficients:radii.map(r=>({r,...coeff(r,.001)}))}:{})}));
