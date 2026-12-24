"use strict";
const F=(j,x)=>{let v=j*x*(2-x);return v/(1+Math.sqrt(1-v));};
const D=(j,x)=>j*(1-x)/Math.sqrt(1-j*x*(2-x));
const cap=(r)=>F(1,1-Math.sqrt(1-1/(r*r)));
function domain(q,p,a,b){
 const H=x=>F(q,x)/x, G=x=>F(p,x)/x, K=x=>1/x;
 const inv=t=>2*(t-q)/(t*t-q);
 const A=H(a),B=H(b),g=t=>G(inv(t)),k=t=>K(inv(t));
 const gp=t=>{let x=inv(t);return (D(p,x)-G(x))/(D(q,x)-H(x));};
 const kp=t=>{let x=inv(t);return -1/(x*(D(q,x)-H(x)));};
 return {A,B,H,G,K,inv,g,k,gp,kp};
}
const mix=(f,l,r,m)=>l===r?f(l):((r-m)*f(l)+(m-l)*f(r))/(r-l);
function principal(d,m,n){
 const {A,B,g}=d;
 if(m<=A+1e-13||m>=B-1e-13||n<=g(m)+1e-13)return [[m,m],[m,m]];
 if(n>=mix(g,A,B,m)-1e-13)return [[A,B],[A,B]];
 let l=m,r=B;
 for(let i=0;i<64;i++){let t=(l+r)/2;if(mix(g,A,t,m)<n)l=t;else r=t;}
 const t=(l+r)/2;
 l=A;r=m;
 for(let i=0;i<64;i++){let u=(l+r)/2;if(mix(g,u,B,m)>n)l=u;else r=u;}
 return [[A,t],[(l+r)/2,B]];
}
function cert(d,e,t){
 const {g,k,gp,kp}=d;
 const C=(k(e)-k(t)-kp(t)*(e-t))/(g(e)-g(t)-gp(t)*(e-t));
 const B=kp(t)-C*gp(t), A=k(t)-B*t-C*g(t);
 return z=>k(z)-A-B*z-C*g(z);
}
let seed=326,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const S={domains:0,mixtures:0,ratioChecks:0,massChecks:0,witnesses:0,certificateChecks:0,gridCases:0,gridFeasibleTriples:0,boundary:0,strictMassTightening:0,maxRatioViolation:0,maxMassViolation:0,maxWitnessResidual:0,maxCertificateViolation:0,maxGridViolation:0};
function check(d,m,n,mass,actual=true){
 const {A,B,g,k}=d;
 S.maxRatioViolation=Math.max(S.maxRatioViolation,g(m)-n,n-mix(g,A,B,m));S.ratioChecks++;
 const [left,right]=principal(d,m,n),lo=mix(k,...right,m),hi=mix(k,...left,m);
 const two=[k(m),mix(k,A,B,m)];
 S.maxMassViolation=Math.max(S.maxMassViolation,lo-mass,mass-hi,lo-hi,two[0]-lo,hi-two[1]);S.massChecks++;
 if(actual&&hi-lo<two[1]-two[0]-1e-8)S.strictMassTightening++;
 for(const w of [left,right]){
  let v=w[0]===w[1]?1:(w[1]-m)/(w[1]-w[0]),ts=w,xx=ts.map(d.inv),ww=[v/xx[0],(1-v)/xx[1]];
  const X=ww[0]*xx[0]+ww[1]*xx[1],Y=ww[0]*xx[0]*d.H(xx[0])+ww[1]*xx[1]*d.H(xx[1]),Z=ww[0]*xx[0]*d.G(xx[0])+ww[1]*xx[1]*d.G(xx[1]);
  S.maxWitnessResidual=Math.max(S.maxWitnessResidual,Math.abs(X-1),Math.abs(Y-m),Math.abs(Z-n),Math.abs(ww[0]+ww[1]-mix(k,...w,m)));S.witnesses++;
 }
 if(left[0]===A&&right[1]===B&&left[1]<B-1e-10&&right[0]>A+1e-10&&left[1]-A>1e-4&&B-right[0]>1e-4){
  const upper=cert(d,A,left[1]),lower=cert(d,B,right[0]);
  for(let i=0;i<=32;i++){const t=A+(B-A)*i/32;S.maxCertificateViolation=Math.max(S.maxCertificateViolation,upper(t),-lower(t));S.certificateChecks+=2;}
 }
 return {left,right,lo,hi,two};
}
for(let z=0;z<100;z++){
 const R2=1.3+rand()*.8,R3=R2+.3+rand()*.7,rmin=R3+.35+rand(),rmax=rmin+2+rand()*5;
 const d=domain(R2*R2,R3*R3,cap(rmax),cap(rmin)),{A,B,g,k}=d;S.domains++;
 for(let j=0;j<80;j++){
  let weights=[],ts=[],s=0;for(let i=0;i<5;i++){let w=.1+rand();weights.push(w);s+=w;ts.push(A+(B-A)*rand());}
  let m=0,n=0,mass=0;for(let i=0;i<5;i++){let w=weights[i]/s;m+=w*ts[i];n+=w*g(ts[i]);mass+=w*k(ts[i]);}
  check(d,m,n,mass);S.mixtures++;
 }
 for(const m of [A,(A+B)/2,B]){
  check(d,m,g(m),k(m),false);S.boundary++;
  check(d,m,mix(g,A,B,m),mix(k,A,B,m),false);S.boundary++;
 }
 const ts=Array.from({length:13},(_,i)=>A+(B-A)*i/12),gs=ts.map(g),ks=ts.map(k);
 for(let j=0;j<24;j++){
  const ids=Array.from({length:3},()=>Math.floor(rand()*13)),m=(ts[ids[0]]+2*ts[ids[1]]+3*ts[ids[2]])/6,n=(gs[ids[0]]+2*gs[ids[1]]+3*gs[ids[2]])/6;
  let min=Infinity,max=-Infinity;
  for(let i=0;i<11;i++)for(let v=i+1;v<12;v++)for(let w=v+1;w<13;w++){
   const L=ts[v]-ts[i],R=ts[w]-ts[i],C=gs[v]-gs[i],E=gs[w]-gs[i],det=L*E-R*C;
   const beta=((m-ts[i])*E-R*(n-gs[i]))/det,gamma=(L*(n-gs[i])-C*(m-ts[i]))/det,alpha=1-beta-gamma;
   if(Math.min(alpha,beta,gamma)>=-1e-10){const val=alpha*ks[i]+beta*ks[v]+gamma*ks[w];min=Math.min(min,val);max=Math.max(max,val);S.gridFeasibleTriples++;}
  }
  if(!Number.isFinite(min))throw Error("grid empty");
  let [left,right]=principal(d,m,n);
  S.maxGridViolation=Math.max(S.maxGridViolation,mix(k,...right,m)-min,max-mix(k,...left,m));S.gridCases++;
 }
}
{
 const d=domain(4,9,cap(10),cap(4)),{A,B,g,k}=d,m=(A+B)/2,n=(g(m)+mix(g,A,B,m))/2;
 let [left,right]=principal(d,m,n),X=3;
 let describe=w=>{let v=(w[1]-m)/(w[1]-w[0]),xs=w.map(d.inv);return {radii:xs.map(x=>1/Math.sqrt(x*(2-x))),shellMasses:[X*v/xs[0],X*(1-v)/xs[1]],total:X*mix(k,...w,m)};};
 S.example={apertures:[1,2,3],support:[4,10],X,Y:X*m,Z:X*n,thirdAllowed:[X*g(m),X*mix(g,A,B,m)],twoApertureMass:[X*k(m),X*mix(k,A,B,m)],threeApertureMass:[X*mix(k,...right,m),X*mix(k,...left,m)],minMassWitness:describe(right),maxMassWitness:describe(left)};
}
if(Math.max(S.maxRatioViolation,S.maxMassViolation,S.maxWitnessResidual,S.maxCertificateViolation,S.maxGridViolation)>1e-7)throw Error(JSON.stringify(S));
console.log(JSON.stringify(S));
