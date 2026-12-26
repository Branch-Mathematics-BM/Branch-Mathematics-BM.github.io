"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full"),ledger=[];
const assert=(x,m)=>{if(!x)throw Error(m)},pi=Math.PI,l0=.05**2,l1=.1**2,h0=.8**2,h1=1,dl=l1-l0,dh=h1-h0,f=.0025;
const bound=3*pi/8*.05*Math.sqrt(dl*dh),wmax=4/(pi*Math.sqrt(dl*dh));
function Lpow(x,k){if(x<=l0)return 0;return ((x-l0)**k-Math.max(0,x-l1)**k)/(k*dl)}
function Hpow(x,k){if(x>=h1)return 0;return ((h1-x)**k-Math.max(0,h0-x)**k)/(k*dh)}
function w(x){return x<=l0||x>=h1?0:Lpow(x,.5)*Hpow(x,.5)/pi}
function base(x){return 1.5*Math.sqrt(x)}
function S(r,F=f){let x=r*r;return x<=l0||x>=h1?0:2*F/(pi*r)*Lpow(x,1.5)*Hpow(x,1.5)}
function Sp(r,F=f){let x=r*r;if(x<=l0||x>=h1)return 0;let L=Lpow(x,1.5),H=Hpow(x,1.5);return 2*F/pi*(-L*H/(r*r)+Lpow(x,.5)*H-L*Hpow(x,.5))}
let counts={densityChecks:0,pressureChecks:0,derivativeChecks:0,scaleContracts:0,scaleIdentities:0,jerkIdentities:0,blindProbeIdentities:0,normalizationChecks:0,synchronizedContracts:0};
let minLeft=Infinity,maxDerivativeError=0;
function gl(n){
 let out=[];for(let i=0;i<n/2;i++){let x=Math.cos(pi*(i+.75)/(n+.5)),der=0;
 for(let it=0;it<25;it++){let a=1,b=x;for(let k=2;k<=n;k++){let c=((2*k-1)*x*b-(k-1)*a)/k;a=b;b=c}der=n*(x*b-a)/(x*x-1);let y=x-b/der;if(Math.abs(y-x)<2e-16){x=y;break}x=y}
 let wt=1/((1-x*x)*der*der);out.push([(1-x)/2,wt],[(1+x)/2,wt]);
 }return out;
}
const nodes=gl(64),integ=(fn,a,b)=> (b-a)*nodes.reduce((s,[x,w])=>s+w*fn(a+(b-a)*x),0);
let norm=[];for(let n of [32,64,128,256]){
 let nd=gl(n), cuts=[l0,l1,h0,h1],total=0;
 for(let j=1;j<cuts.length;j++)total+=(cuts[j]-cuts[j-1])*nd.reduce((s,[x,v])=>s+v*w(cuts[j-1]+(cuts[j]-cuts[j-1])*Math.sin(pi*x/2)**2)*(pi/2)*Math.sin(pi*x),0);
 norm.push(total);counts.normalizationChecks++;
}
for(let i=0;i<=20000;i++){
 let x=i/20000,ww=w(x),left=base(x)-f*ww;
 assert(ww<=wmax+1e-12&&left>=-1e-12,"density positivity");
 if(x>l0&&x<h1)minLeft=Math.min(minLeft,left);
 counts.densityChecks++;
}
for(let i=1;i<1000;i++){
 let r=.05+.95*i/1000,x=r*r;
 // Direct quadrature of sqrt products over intersecting l,h intervals (remove edge square root).
 let L=integ(t=>2*t*Math.sqrt(x-Math.min(x,l1)+t*t),0,Math.sqrt(Math.min(x,l1)-l0)); // l substitution l=min(x,l1)-t^2
 let H=integ(t=>2*t*Math.sqrt(Math.max(0,h0-x)+t*t),0,Math.sqrt(h1-Math.max(h0,x)));
 let direct=2*f/(pi*r)*L/dl*H/dh;
 assert(Math.abs(direct-S(r))<1e-9,"pressure formula");counts.pressureChecks++;
 let step=1e-6,err=Math.abs((S(r+step)-S(r-step))/(2*step)-Sp(r));maxDerivativeError=Math.max(maxDerivativeError,err);
 assert(err<1e-6,"pressure derivative");counts.derivativeChecks++;
 if(full)ledger.push({kind:"pressure",r,analytic:S(r),quadrature:direct,derivative:Sp(r)});
}
let seed=409;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
const abs=x=>x<0n?-x:x,gcd2=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n};
class Q{constructor(n,d=1){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd2(n,d);this.n=n/g;this.d=d/g}add(v){v=q(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}neg(){return new Q(-this.n,this.d)}sub(v){return this.add(q(v).neg())}mul(v){v=q(v);return new Q(this.n*v.n,this.d*v.d)}div(v){v=q(v);return new Q(this.n*v.d,this.d*v.n)}eq(v){v=q(v);return this.n===v.n&&this.d===v.d}pow(k){let z=q(1);for(let i=0;i<k;i++)z=z.mul(this);return z}str(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x),R=()=>new Q(rnd(17)-8,1+rnd(8));
for(let i=0;i<2400;i++){
 let s=new Q(1+rnd(15),1+rnd(10)),sd=R(),td=q(1).div(s.pow(2)),tdd=sd.mul(-2).div(s.pow(3)),sdd=q(1).div(s.pow(3)).sub(q(1).div(s.pow(2)));
 // independent vector coefficients for x''=s''y+(2s' theta'+s theta'')y' + s theta'^2 y'' and y''=-y.
 for(let j=0;j<3;j++){let y=R(),yd=R(),acc=sdd.mul(y).add(sd.mul(2).mul(td).add(s.mul(tdd)).mul(yd)).sub(s.mul(td.pow(2)).mul(y));Aq(acc.eq(y.neg().div(s.pow(2))),"homothety");counts.scaleIdentities++}
 counts.scaleContracts++;
 let r=new Q(1+rnd(10),1+rnd(7)),k=R(),kp=R(),kpp=R(),S0=R(),S1=R(),S2=R();
 let fromJerk=k.mul(S1).mul(3).div(r).add(kp.mul(S1).add(k.mul(S2)).mul(3)).sub(kpp.mul(S0).add(kp.mul(S1).mul(2)).add(k.mul(S2)).mul(3));
 let reduced=k.div(r).sub(kp).mul(S1).sub(kpp.mul(S0)).mul(3);
 Aq(fromJerk.eq(reduced),"jerk identity");counts.jerkIdentities++;
 let fp=kp.div(r).sub(k.div(r.pow(2))),fpp=kpp.div(r).sub(kp.mul(2).div(r.pow(2))).add(k.mul(2).div(r.pow(3)));
 let flux=r.pow(2).mul(S0).mul(fpp).add(r.mul(2).mul(S0).add(r.pow(2).mul(S1)).mul(fp)).mul(-3).div(r);
 Aq(flux.eq(reduced),"blind-probe divergence");counts.blindProbeIdentities++;
 if(full)ledger.push({kind:"symbolic",r:r.str(),k:k.str(),kp:kp.str(),kpp:kpp.str(),S:S0.str(),Sp:S1.str(),Spp:S2.str(),third:reduced.str()});
}
function Aq(v,m){assert(v,m)}
let sync=[];
for(let m of [.01,.05,.1,.2,.5,.9,1]){
 let A0=(1+m)/2,e=(1-m)/(1+m),lambda2=2*m/(1+m),sdd=lambda2-1;
 let lo=0,hi=pi;
 for(let i=0;i<80;i++){let v=(lo+hi)/2,t=A0**1.5*(v+e*Math.sin(v));if(t<.1)lo=v;else hi=v}
 let th=(lo+hi)/2,s=A0*(1+e*Math.cos(th)),sd=-A0*e*Math.sin(th)/(A0**1.5*(1+e*Math.cos(th)));
 let E=sd*sd/2+lambda2/(2*s*s)-1/s;assert(Math.abs(E+1/(1+m))<1e-12,"scale energy");
 sync.push({m,gravityFractionAtPointInside:1/s**3-1,initialFractionalCurvature:-3*sdd});counts.synchronizedContracts++;
}
let coeff=4*.25*S(.5);
assert(Math.abs(coeff-.00118144)<1e-8&&f<bound&&Math.abs(norm.at(-1)-1)<1e-7,"parallel report reproduction");
const round=x=>typeof x==="number"?Number(x.toFixed(9)):Array.isArray(x)?x.map(round):x&&typeof x==="object"?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,round(v)])):x;
console.log(JSON.stringify(round({run:409,seed:409,counts,density:{l0,l1,h0,h1,f,sufficientMaxFraction:bound,wmax,minResidualOnSupport:minLeft,normalizationRefinements:norm},pressure:{S_at_half:S(.5),S_prime_at_half:Sp(.5),thirdOrderFractionalGravityCoefficient:coeff,maxDerivativeError},sync,scope:"Classical self-consistent spherical collisionless model pair; same density under uniform homothetic motion, local third-order response to smooth radial impulse; no black-hole or galaxy claim.",...(full?{ledger}:{})}),null,2));
