"use strict";
let seed=3592026;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
function ok(x){if(!x)throw Error("check")}
const eps=2e-7;
function make(C,H,E,L,sign){let c=C.map(x=>x/20),h=H/20,raw=[C[2]**2-C[1]**2,C[0]**2-C[2]**2,C[1]**2-C[0]**2],scale=Math.max(...raw.map(Math.abs)),a=raw.map(x=>x/scale*sign);
 ok(raw.reduce((s,x)=>s+x,0)===0);ok(raw.reduce((s,x,i)=>s+x*C[i]**2,0)===0);
 ok(c.every((x,i)=>x-h>1&&x+h<3&&(i===0||x-c[i-1]>2*h)));
 function at(r,e){
  let D=2*E-r*r-L*L/(r*r),P=-2*r+2*L*L/r**3,Q=-2-6*L*L/r**4;
  let w=D**(-.5),wp=-.5*D**(-1.5)*P,wpp=.75*D**(-2.5)*P*P-.5*D**(-1.5)*Q;
  for(let i=0;i<3;i++){let t=(r-c[i])/h;if(Math.abs(t)>=1)continue;let B=(1-t*t)**3,Bp=-6*t*(1-t*t)**2/h,Bpp=(-6+36*t*t-30*t**4)/(h*h);
   w+=e*a[i]*r*r*B;wp+=e*a[i]*(2*r*B+r*r*Bp);wpp+=e*a[i]*(2*B+4*r*Bp+r*r*Bpp);}
  let Phi=E-L*L/(2*r*r)-.5/(w*w),Phir=L*L/r**3+wp/w**3,lap=-3*L*L/r**4+wpp/w**3-3*wp*wp/w**4+2*Phir/r;
  return {w,Phi,M:r*r*Phir,lap};
 }
 return {c,h,a,at,L}
}
function simpson(f,a,b,n=120){let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+(b-a)*i/n);return s*(b-a)/(3*n)}
let stats={contracts:0,exactMomentIdentities:0,boundaryChecks:0,profileChecks:0,quadratures:0,maxTimeDifference:0,maxSweepDifference:0,minSampleLaplacian:Infinity,maxSampleLaplacian:-Infinity,largestInteriorMassChange:0,smallestMaxMassChange:Infinity,analyticLaplacianDeviationBound:eps*(216*2882+12096*366+104976*9)};
function test(C,H,E,L,sgn){
 let {c,h,a,at}=make(C,H,E,L,sgn),cuts=[1,...c.flatMap(x=>[x-h,x+h]),3];stats.contracts++;stats.exactMomentIdentities+=2;
 let max=0;
 for(let r of [1,3,...c.flatMap(x=>[x-h,x+h])]){let p=at(r,0),q=at(r,eps);ok(Math.abs(p.Phi-q.Phi)<1e-12&&Math.abs(p.M-q.M)<1e-11&&Math.abs(p.lap-q.lap)<1e-10);stats.boundaryChecks++}
 for(let i=0;i<=400;i++){let r=1+2*i/400,p=at(r,0),q=at(r,eps);ok(q.w>0&&q.lap>=3-stats.analyticLaplacianDeviationBound-1e-10&&q.lap<=3+stats.analyticLaplacianDeviationBound+1e-10);
  stats.minSampleLaplacian=Math.min(stats.minSampleLaplacian,q.lap);stats.maxSampleLaplacian=Math.max(stats.maxSampleLaplacian,q.lap);max=Math.max(max,Math.abs(p.M-q.M));stats.profileChecks++;}
 ok(max>1e-8);stats.smallestMaxMassChange=Math.min(stats.smallestMaxMassChange,max);stats.largestInteriorMassChange=Math.max(stats.largestInteriorMassChange,max);
 function integral(e,p){let s=0;for(let i=1;i<cuts.length;i++)s+=simpson(r=>at(r,e).w*(p?L/r**2:1),cuts[i-1],cuts[i]);return s}
 let t0=integral(0,0),t1=integral(eps,0),s0=integral(0,1),s1=integral(eps,1);stats.quadratures+=4;
 ok(Math.abs(t0-t1)<1e-12&&Math.abs(s0-s1)<1e-12);stats.maxTimeDifference=Math.max(stats.maxTimeDifference,Math.abs(t0-t1));stats.maxSweepDifference=Math.max(stats.maxSweepDifference,Math.abs(s0-s1));
 return {C,H,E,L,coefficients:a,epsilon:eps,time:[t0,t1],sweep:[s0,s1],maxInteriorMassChange:max,centerSample:at(c[1],eps),baseCenterSample:at(c[1],0)}
}
for(let t=0;t<500;t++)test([25+rnd(3),39+rnd(3),53+rnd(3)],3+rnd(2),8+rnd(5),(.25+.25*rnd(4)),rnd(2)?1:-1);
let example=test([25,40,55],3,10,1,1);
console.log(JSON.stringify({stats,example},null,2));
