"use strict";
let seed=3612026;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(x){if(!x)throw Error("check")}
function reconstruct(len,w){let p=len/w,a=2*p/(Math.sqrt(len*len+4*p)+len);return [a,a+len]}
function simpson(f,a,b,n=480){let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+(b-a)*i/n);return s*(b-a)/(3*n)}
let stats={sphericalFamilies:0,levelChecks:0,emptyLevels:0,clippedLevels:0,maxEndpointError:0,mirrorFamilies:0,densityChecks:0,maxTimeDifference:0,minPositiveAngleGap:Infinity,energyChecks:0,boundaryChecks:0,levelSpectrumChecks:0};
function checkLevel(a,b){if(!(b>a)){stats.emptyLevels++;return}let len=b-a,w=1/a-1/b,[c,d]=reconstruct(len,w),err=Math.max(Math.abs(a-c),Math.abs(b-d));ok(err<1e-8);stats.maxEndpointError=Math.max(stats.maxEndpointError,err);stats.levelChecks++}
for(let t=0;t<1200;t++){
 let a=.5+rnd(20)/10,b=a+.5+rnd(30)/10,L=.1+rnd(200)/10;
 let U=r=>.5*(r*r+L*L/(r*r)),min=Math.max(a,Math.min(b,Math.sqrt(L))),low=U(min),high=Math.max(U(a),U(b)),levels=[low-.1,high+.1];
 for(let j=1;j<=30;j++)levels.push(low+(high-low)*j/30);
 for(let u of levels){if(u<L){stats.emptyLevels++;continue}let z=Math.sqrt(Math.max(0,u*u-L*L)),l=Math.sqrt(L*L/(u+z)),r=Math.sqrt(u+z),x=Math.max(a,l),y=Math.min(b,r);if(x===a||y===b)stats.clippedLevels++;checkLevel(x,y);}
 stats.sphericalFamilies++;
}
const L=Math.sqrt(12);
function mirror(h,delta,sign){
 function f(r){let x=r-2.5,t=x/h,B=0,Bp=0,Bpp=0;if(Math.abs(t)<1){B=(1-t*t)**3;Bp=-6*t*(1-t*t)**2/h;Bpp=(-6+36*t*t-30*t**4)/(h*h)}
 let U=x*x+sign*delta*x*B,Up=2*x+sign*delta*(B+x*Bp),Upp=2+sign*delta*(2*Bp+x*Bpp),Phi=U-6/(r*r),M=r*r*Up+12/r,Mp=2*r*Up+r*r*Upp-12/(r*r);return {U,Up,Upp,Phi,M,Mp,lap:Mp/(r*r)}
 }return f;
}
function sublevel(f,y){let lo=2,hi=3;for(let j=0;j<65;j++){let m=(lo+hi)/2;if(f(m).Up<0)lo=m;else hi=m}let c=(lo+hi)/2;if(y<=f(c).U)return null;
 function root(l,r,left){for(let j=0;j<65;j++){let m=(l+r)/2;if((f(m).U>y)===left)l=m;else r=m}return (l+r)/2}
 return [y>=f(2).U?2:root(2,c,true),y>=f(3).U?3:root(c,3,false)]
}
function pair(h,d){
 let p=mirror(h,d,1),q=mirror(h,d,-1);stats.mirrorFamilies++;
 for(let r of [2,3,2.5-h,2.5+h]){let a=p(r),b=q(r);ok(Math.abs(a.Phi-b.Phi)<1e-12&&Math.abs(a.M-b.M)<1e-12);stats.boundaryChecks++}
 for(let i=0;i<=400;i++){let r=2+i/400,a=p(r),b=q(r);ok(Math.abs(a.U-q(5-r).U)<1e-12);for(let v of [a,b]){ok(v.M>0&&v.Mp>0&&v.lap>0&&v.lap<6&&v.Upp>0);stats.densityChecks++}}
 let example=[];
 for(let j=1;j<=24;j++){let E=.251+j*.027,ip=simpson(r=>1/Math.sqrt(2*(E-p(r).U)),2,3),iq=simpson(r=>1/Math.sqrt(2*(E-q(r).U)),2,3),ap=simpson(r=>L/(r*r*Math.sqrt(2*(E-p(r).U))),2,3),aq=simpson(r=>L/(r*r*Math.sqrt(2*(E-q(r).U))),2,3);
  ok(Math.abs(ip-iq)<1e-12&&aq>ap);stats.maxTimeDifference=Math.max(stats.maxTimeDifference,Math.abs(ip-iq));stats.minPositiveAngleGap=Math.min(stats.minPositiveAngleGap,aq-ap);stats.energyChecks++;
  if(j===1||j===24)example.push({E,time:[ip,iq],sweep:[ap,aq]});
 }
 for(let j=1;j<=30;j++){let y=.25*j/30,ab=sublevel(p,y),cd=sublevel(q,y);ok(!!ab===!!cd);if(ab){checkLevel(...ab);checkLevel(...cd);ok(Math.abs((ab[1]-ab[0])-(cd[1]-cd[0]))<1e-12);stats.levelSpectrumChecks++;}}
 return example;
}
for(let t=0;t<200;t++)pair(.25+rnd(21)/100,.0001+rnd(10)/10000);
let example=pair(.25,.001);
console.log(JSON.stringify({stats,example},null,2));
