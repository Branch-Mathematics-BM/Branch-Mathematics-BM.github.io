"use strict";
// GM=L=1. v^2=2R; derivatives D=d/d log r.
const pi=Math.PI,round=x=>+x.toPrecision(11);
function coefficients(r,step){
 const b=Math.exp(-pi*r),C=2*Math.max(2,8/Math.E,8*(16/Math.E**2+2/Math.E)),N=Math.ceil(Math.log(1e-14*(1-b)/C)/Math.log(b));
 let a=[],n=Math.ceil(34/step/2)*2,dx=34/n;
 for(let k=1;k<=N;k++){
  let j=[0,0,0],q=(pi*k*r)**2;
  for(let i=0;i<=n;i++){let u=Math.exp(-28+i*dx),t=q/u,f=Math.exp(Math.log(u)-u-t)*(i===0||i===n?1:i%2?4:2);
   j[0]+=f;j[1]+=-2*t*f;j[2]+=4*(t*t-t)*f;}
  a.push(j.map(x=>x*dx/3));
 }return a;
}
function fourier(a,z){let p=[1,0,0];for(let j=0;j<a.length;j++){let c=2*Math.cos(2*pi*(j+1)*z);for(let k=0;k<3;k++)p[k]+=c*a[j][k];}return p;}
function image(r,z,N=16384){
 let R=0,D=0,E=0,Z=0,K=0;
 for(let n=-N;n<=N;n++){let d=n+z,y=r*r+d*d,a=r*r/y,w=r*r/(2*y**1.5),q=2-3*a;
  R+=w;D+=w*q;E+=w*(q*q-6*a*(1-a));Z+=w*(3*a-2);K+=w*(4-3*a);}
 let tail=r*r/(2*(N-.5)**2);
 return {R,D,E,Z,K,tail};
}
function line(r,A,lambda){let h=Math.hypot(r,A),v2=2*lambda*A/h,m=(r/h)**2;return {v2,m,k:2-m,n:m,dm:2*m*(1-m)};}
function check(b,s){if(!b)throw Error(s);}
const radii=[.025,.04,.06,.08,.1,.15,.2,.3,.4,.5,.6,.75,1,1.25,1.5,2,2.5,3,4,5];
let rows=[],total={coefficients:0,phaseDerivatives:0,laplaceIdentities:0,radialPositive:0,planeStability:0,lineMatches:0,sphericalMatches:0,lineCurvatureDisagreements:0,finiteLineQuadrature:0},maxQuad=0,maxImageGap=0,maxLaplace=0,maxLine=0,maxLineQuad=0;
for(let r of radii){
 let a=coefficients(r,.002),b=coefficients(r,.001);
 for(let j=0;j<b.length;j++)for(let k=0;k<3;k++){maxQuad=Math.max(maxQuad,Math.abs(a[j][k]-b[j][k]));total.coefficients++;}
 for(let h=0;h<=16;h++){
  let z=h/32,p=fourier(b,z),v=image(r,z),errs=[Math.abs(v.R-p[0]),Math.abs(v.D-p[1]),Math.abs(v.E-p[2])],bs=[1,2,5.5];
  for(let k=0;k<3;k++){maxImageGap=Math.max(maxImageGap,errs[k]-bs[k]*v.tail);check(errs[k]<=bs[k]*v.tail+4e-11,"image bound");total.phaseDerivatives++;}
  let err=Math.abs(v.K+v.Z-2*v.R);maxLaplace=Math.max(maxLaplace,err);check(err<1e-9,"Laplace");total.laplaceIdentities++;
  check(v.K>v.R,"radial positive");total.radialPositive++;
 }
 let [R,D,E]=fourier(b,0),[O,OD]=fourier(b,.5),m=-D/R,dm=-E/R+(D/R)**2,nOpp=-OD/O;
 check(m>0&&m<1&&nOpp<0,"plane signs");total.planeStability+=2;
 let A=r*Math.sqrt((1-m)/m),lambda=R/Math.sqrt(1-m),l=line(r,A,lambda);
 let err=Math.max(Math.abs(l.v2/(2*R)-1),Math.abs(l.m-m),Math.abs(l.k-(2-m)),Math.abs(l.n-m));maxLine=Math.max(maxLine,err);check(err<1e-12,"local fit");total.lineMatches++;
 // Spherical mass profile m_enc=r*v², density=(v²/r²)*(1-m)/(4*pi).
 let omega2=2*R/(r*r),rho=omega2*(1-m)/(4*pi);check(rho>0&&Math.abs((2-m)+1-2-4*pi*rho/omega2)<1e-12,"spherical");total.sphericalMatches++;
 // Independent integration of line force/Hessian after substitution z=r*tan(theta).
 let th=Math.atan(A/r),sum=[0,0,0],N=2048;
 for(let i=0;i<=N;i++){let t=th*i/N,c=Math.cos(t),w=(i===0||i===N?1:i%2?4:2)*c;sum[0]+=w;sum[1]+=w*(4-3*c*c);sum[2]+=w*(3*c*c-2);}
 let q=sum.map(x=>2*lambda*x*th/(3*N));
 let er=Math.max(Math.abs(q[0]/(2*R)-1),Math.abs(q[1]/q[0]-(2-m)),Math.abs(q[2]/q[0]-m));maxLineQuad=Math.max(maxLineQuad,er);check(er<1e-11,"line integral");total.finiteLineQuadrature+=3;
 if(dm<0&&l.dm>0)total.lineCurvatureDisagreements++;
 rows.push({r,R:round(R),sourceNuSquaredOverOmegaSquared:round(m),sourceKappaSquaredOverOmegaSquared:round(2-m),oppositeNuSquaredOverOmegaSquared:round(nOpp),logSlopeDerivative:round(dm),matchingLineHalfLength:round(A),matchingLineDensity:round(lambda),lineLogSlopeDerivative:round(l.dm),sphericalNuSquaredOverOmegaSquared:1});
}
check(maxQuad<1e-11,"quadrature convergence");
console.log(JSON.stringify({scope:"specified Newtonian periodic toy, comparison to finite Euclidean uniform line and spherical density; no observed topology",total,maxQuadratureChange:maxQuad,maxImageIntervalExcess:Math.max(0,maxImageGap),maxLaplaceResidual:maxLaplace,maxLineMatchError:maxLine,maxLineQuadratureError:maxLineQuad,rows}));
