"use strict";
const S={domains:0,mixtures:0,minWitnesses:0,farWitnesses:0,finiteCutoffMonotonic:0,rawChecks:0,strictUpperExclusions:0,fourApertureDomains:0,fourApertureWitnesses:0,fourApertureRawChecks:0,maxRelativeResidual:0,maxMinViolation:0,maxFiniteRatio:0,example:null,fourExample:null};
const need=(v,m)=>{if(!v)throw Error(m);};
const H=(j,x)=>j*(2-x)/(1+Math.sqrt(1-j*x*(2-x)));
const cap=(j,r)=>{let t=j/(r*r);return t/(1+Math.sqrt(1-t));};
const inv=(q,t)=>2*(t-q)/(t*t-q);
const mix=(f,l,r,m)=>l===r?f(l):((r-m)*f(l)+(m-l)*f(r))/(r-l);
function rootLeft(g,A,B,m,n){let l=m,r=B;for(let i=0;i<70;i++){let v=(l+r)/2;if(mix(g,A,v,m)<n)l=v;else r=v;}return (l+r)/2;}
function rootRight(g,A,B,m,n){let l=A,r=m;for(let i=0;i<70;i++){let u=(l+r)/2;if(mix(g,u,B,m)>n)l=u;else r=u;}return (l+r)/2;}
function measure(q,t,w,X){let xs=t.map(v=>inv(q,v));need(xs.every(x=>x>0),"positive support");return {radii:xs.map(x=>1/Math.sqrt(x*(2-x))),masses:xs.map((x,i)=>X*w[i]/x)};}
function checkRaw(qs,target,meas){
 for(let j=0;j<qs.length;j++){let v=meas.radii.reduce((s,r,i)=>s+meas.masses[i]*cap(qs[j],r),0),err=Math.abs(v-target[j])/Math.max(1,Math.abs(target[j]));S.maxRelativeResidual=Math.max(S.maxRelativeResidual,err);need(err<1e-8,"raw measure");S.rawChecks++;}
}
function pair(q,Hg,l,r,m,X){
 let w=(r-m)/(r-l);need(w>=0&&w<=1,"nonnegative");
 let M=measure(q,[l,r],[w,1-w],X);return {...M,total:M.masses.reduce((a,b)=>a+b,0),w};
}
let seed=333,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
function contract(q,p,b,m,n,X,example=false){
 let B=H(q,b),g=t=>H(p,inv(q,t));let target=[X,X*m,X*n];
 let u=rootRight(g,q,B,m,n),lower=pair(q,g,u,B,m,X);
 need(u>q&&u<m,"minimum support");checkRaw([1,q,p],target,lower);S.minWitnesses++;
 let A=q+(m-q)*.01;
 while(mix(g,A,B,m)<=n)A=q+(A-q)/10;
 let previous=lower.total,seq=[];
 for(let j=0;j<7;j++){
  let v=rootLeft(g,A,B,m,n),upper=pair(q,g,A,v,m,X);
  need(upper.total+1e-6>=previous,"monotonic support expansion");S.finiteCutoffMonotonic++;
  checkRaw([1,q,p],target,upper);S.farWitnesses++;previous=upper.total;
  seq.push({outerRadius:upper.radii[0],farMass:upper.masses[0],total:upper.total,farReweightedProbability:upper.w});
  A=q+(A-q)/10;
 }
 S.maxFiniteRatio=Math.max(S.maxFiniteRatio,previous/lower.total);
 if(example)S.example={apertures:[1,Math.sqrt(q),Math.sqrt(p)],innerRadius:1/Math.sqrt(b*(2-b)),X,Y:X*m,Z:X*n,minMass:lower,finiteSupportSequence:seq};
 return lower.total;
}
for(let j=0;j<120;j++){
 const q=(1.3+rand()*.8)**2,p=(Math.sqrt(q)+.25+rand()*.7)**2,rmin=Math.sqrt(p)+.3+rand(),b=cap(1,rmin),B=H(q,b),g=t=>H(p,inv(q,t));S.domains++;
 for(let i=0;i<40;i++){
  let ts=Array.from({length:4},()=>q+(B-q)*(.04+.92*rand())),weights=Array.from({length:4},()=>.1+rand()),W=weights.reduce((a,b)=>a+b,0);weights=weights.map(v=>v/W);
  let m=ts.reduce((s,t,k)=>s+weights[k]*t,0),n=ts.reduce((s,t,k)=>s+weights[k]*g(t),0),X=1+rand()*9,actual=measure(q,ts,weights,X),M=actual.masses.reduce((a,b)=>a+b,0);
  need(n>=g(m)-1e-12&&n<mix(g,q,B,m),"strict chord");S.strictUpperExclusions++;
  let u=rootRight(g,q,B,m,n),lo=pair(q,g,u,B,m,X);checkRaw([1,q,p],[X,X*m,X*n],lo);S.minWitnesses++;
  S.maxMinViolation=Math.max(S.maxMinViolation,(lo.total-M)/Math.max(1,M));need(lo.total<=M+1e-7*Math.max(1,M),"min bound");S.mixtures++;
 }
 for(let i=0;i<12;i++){let m=q+(B-q)*(.12+.76*rand()),n=g(m)+(.15+.7*rand())*(mix(g,q,B,m)-g(m));contract(q,p,b,m,n,1+rand()*9);}
}
{
 const q=4,p=9,b=cap(1,4),B=H(q,b),g=t=>H(p,inv(q,t)),m=(q+B)/2,n=(g(m)+mix(g,q,B,m))/2;
 contract(q,p,b,m,n,3,true);
}
// Four apertures: arbitrary interior ratios via a simplex of four finite shell vectors.
// Solve for barycentric adjustment from an additional far-away shell, with tiny fixed
// positive reweighted mass at that shell. This is a finite numerical construction.
function solve(A,b){
 A=A.map((r,i)=>[...r,b[i]]);let n=b.length;
 for(let j=0;j<n;j++){
  let p=j;for(let i=j+1;i<n;i++)if(Math.abs(A[i][j])>Math.abs(A[p][j]))p=i;
  [A[j],A[p]]=[A[p],A[j]];need(Math.abs(A[j][j])>1e-13,"singular simplex");
  let v=A[j][j];for(let k=j;k<=n;k++)A[j][k]/=v;
  for(let i=0;i<n;i++)if(i!==j){let f=A[i][j];for(let k=j;k<=n;k++)A[i][k]-=f*A[j][k];}
 }
 return A.map(r=>r[n]);
}
for(let j=0;j<50;j++){
 const qs=[1,4,9,16],b=cap(1,4.08+.3*rand()),xs=[.15,.4,.68,.95].map(t=>t*b),A=[xs.map(()=>1),...qs.slice(1).map(q=>xs.map(x=>H(q,x)))],target=A.map(row=>row.reduce((a,b)=>a+b,0)/4);
 const vec=x=>[1,...qs.slice(1).map(q=>H(q,x))],far=Array.from({length:8},(_,i)=>b*10**(-i-1));
 const beta=[0,...far].map(x=>solve(A,vec(x))),M=Math.max(...beta.flat().map(Math.abs)),eps=Math.min(.01,.08/M);
 const X=2,initialMass=X*xs.reduce((s,x)=>s+1/(4*x),0),seq=[];
 for(let i=0;i<far.length;i++){
  const x=far[i],weights=beta[i+1].map(v=>.25-eps*v);need(weights.every(w=>w>0),"negative retained weights");
  let xall=[...xs,x],wall=[...weights,eps],radii=xall.map(x=>1/Math.sqrt(x*(2-x))),masses=xall.map((x,j)=>X*wall[j]/x),m={radii,masses};
  checkRaw(qs,target.map(t=>X*t),m);S.fourApertureRawChecks+=4;S.fourApertureWitnesses++;
  need(Math.abs(wall.reduce((s,w)=>s+w,0)-1)<1e-9,"probability total");
  seq.push({farRadius:radii[4],mass:masses.reduce((s,z)=>s+z,0),farMass:masses[4]});
 }
 S.fourApertureDomains++;
 if(j===0)S.fourExample={apertures:[1,2,3,4],originalShellRadii:xs.map(x=>1/Math.sqrt(x*(2-x))),initialMass,projectedMasses:target.map(t=>X*t),fixedFarProbability:eps,sequence:seq};
}
console.log(JSON.stringify(S));
