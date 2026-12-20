"use strict";
const terms=[[6,231],[4,-315],[2,105],[0,-5]];
function falling(n,m){let q=1;for(let j=0;j<m;j++)q*=n-j;return q;}
function derivative(m,z){return terms.reduce((a,[e,c])=>e<m?a:a+c*falling(e,m)*z**(e-m),0)/16;}
const denominators=Array.from({length:7},(_,m)=>16*2**(6-m));
const numerators=Array.from({length:7},(_,m)=>terms.reduce((a,[e,c])=>e<m?a:a+c*falling(e,m)*2**(6-e),0));
if(numerators.some((n,m)=>!n||n/denominators[m]!==derivative(m,0.5)))throw Error("latitude rank");
const basis=(m,z)=>derivative(m,z)*(1-z*z)**(m/2);
const phi=Array.from({length:13},(_,j)=>2*Math.PI*j/13);
function transform(y){
 const a=[],b=[];
 for(let m=0;m<=6;m++){
   const scale=m?2/13:1/13;
   a[m]=scale*y.reduce((s,t,j)=>s+t*Math.cos(m*phi[j]),0)/basis(m,0.5);
   b[m]=m?scale*y.reduce((s,t,j)=>s+t*Math.sin(m*phi[j]),0)/basis(m,0.5):0;
 }
 return [a,b];
}
function evaluate([a,b],z,p){
 return a.reduce((s,v,m)=>s+basis(m,z)*(v*Math.cos(m*p)+b[m]*Math.sin(m*p)),0);
}
function rotated(v,a,b,c){
 const turn=(x,y,t)=>[x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t)];
 let [x,y,z]=v;[x,y]=turn(x,y,a);[y,z]=turn(y,z,b);[x,y]=turn(x,y,c);return [x,y,z];
}
const probes=[];
for(let i=0;i<3;i++)for(const s of [-1,1])probes.push({n:[0,1,2].map(j=>i===j?s:0),D:1,w:8});
for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])probes.push({n:[x,y,z],D:3,w:9});
function direct(z,P,a,b,c){
 const rho=Math.sqrt(1-z*z),p=rotated([rho*Math.cos(P),rho*Math.sin(P),z],a,b,c);
 return probes.reduce((s,q)=>s+q.w*q.n.reduce((d,x,i)=>d+x*p[i],0)**6/(120*q.D**3),0)-1/7;
}
let cases=0,holdout=0,err=0,dropChecks=0,dropErr=0;
for(let j=0;j<64;j++){
 const ang=[j*0.317,j*0.491,j*0.727];
 const R=transform(phi.map(p=>direct(0.5,p,...ang)));cases++;
 for(let i=0;i<33;i++){
   const z=-0.95+1.9*(i/32),p=i*0.731+0.13;
   err=Math.max(err,Math.abs(direct(z,p,...ang)-evaluate(R,z,p)));holdout++;
 }
}
for(let k=0;k<13;k++){
 const a=phi.map((_,j)=>Number(j===k));const R=transform(a);
 for(let j=0;j<13;j++){dropErr=Math.max(dropErr,Math.abs(evaluate(R,0.5,phi[j])-a[j]));dropChecks++;}
}
if(err>1e-12||dropErr>1e-12)throw Error("holdout");
console.log(JSON.stringify({degree:6,numProbes:13,latitudeCosine:0.5,derivativeNumerators:numerators,derivativeDenominators:denominators,cases,holdout,dropChecks,reconstructionTolerance:1e-12,holdoutErrorBelowTolerance:err<1e-12,dropErrorBelowTolerance:dropErr<1e-12}));
