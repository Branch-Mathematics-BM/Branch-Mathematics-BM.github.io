"use strict";
const pi=Math.PI,a=0.00001,box=[2.2,1.4,1.2],corner=Math.hypot(...box),c=25,ceiling=3.7;
const qNFW=r=>4*pi*.00854*r*19.6/(1+r/19.6)**2, qPower=r=>4*pi*.0101*r*r*(r/8.2)**(-1.30);
const assert=(x,m)=>{if(!x)throw Error(m)};
const sum=a=>a.reduce((x,y)=>x+y,0);
function gl(n){
 let arr=[];for(let i=0;i<Math.ceil(n/2);i++){
  let x=Math.cos(pi*(i+.75)/(n+.5)),p=0,der=0;
  for(let j=0;j<30;j++){let p0=1,p1=x;for(let k=2;k<=n;k++){let t=((2*k-1)*x*p1-(k-1)*p0)/k;p0=p1;p1=t}p=p1;der=n*(x*p1-p0)/(x*x-1);let nx=x-p/der;if(Math.abs(nx-x)<2e-16){x=nx;break}x=nx}
  let w=2/((1-x*x)*der*der);arr.push([(1-x)/2,w/2]);if(n%2===0||i!==Math.floor(n/2))arr.push([(1+x)/2,w/2]);
 }return arr.sort((a,b)=>a[0]-b[0]);
}
const integral=(g,l,h,nodes)=>h<=l?0:(h-l)*sum(nodes.map(([x,w])=>w*g(l+(h-l)*x)));
function H(r,nodes){
 if(r<=box[2])return 1;if(r>=corner)return 0;
 let hi=Math.min(1,box[2]/r),cuts=[0,hi];
 for(let d of [box[0],box[1],Math.hypot(box[0],box[1])])if(r>d){let x=Math.sqrt(1-(d/r)**2);if(x>0&&x<hi)cuts.push(x)}
 cuts.sort((x,y)=>x-y);
 let f=u=>{let s=r*Math.sqrt(Math.max(0,1-u*u));if(s===0)return 1;
 return Math.max(0,Math.asin(Math.min(1,box[1]/s))-Math.acos(Math.min(1,box[0]/s)))*2/pi};
 let v=0;for(let j=1;j<cuts.length;j++)v+=integral(f,cuts[j-1],cuts[j],nodes);return v;
}
function make(n){
 let nodes=gl(n),cuts=[a,...box,...[Math.hypot(box[0],box[1]),Math.hypot(box[0],box[2]),Math.hypot(box[1],box[2])],corner].sort((x,y)=>x-y),inner=[];
 // smooth t=left+(right-left)x^2 first segment to suppress sqrt(t) at t=0
 for(let j=1;j<cuts.length;j++)for(let [x,w] of nodes){let l=cuts[j-1],h=cuts[j],t=j===1?l+(h-l)*x*x:l+(h-l)*x,wt=w*(h-l)*(j===1?2*x:1);inner.push([t,wt*H(t,nodes)])}
 function kernel(b,z){return sum(inner.map(([t,w])=>{let D=b/t-1;return w*Math.sqrt(D)/(pi*(D+z))}))}
 const x=(b,r)=>Math.sqrt(Math.max(0,1-b/r));
 function band(b,l,h,q){return integral(v=>2*kernel(b,v*v)*q(b/(1-v*v)),x(b,l),x(b,h),nodes)}
 const bands=[band(3,3,4.5,qNFW),band(3,4.5,8,qNFW),band(3,8,25,qNFW)],total=sum(bands);
 const direct=sum(inner.map(([t,w])=>w*qNFW(t))); // excluded sphere radius a contributes < 1e-9 in mass units
 const b5=band(5,5,25,qNFW),power=band(3,3,25,qPower);
 // Independent analytic NFW shell mass, billion solar masses.
 const M=r=>4*pi*.00854*19.6**3*(Math.log1p(r/19.6)-(r/19.6)/(1+r/19.6));
 let L=0,R=x(3,25);
 for(let j=0;j<45;j++){let m=(L+R)/2,rest=integral(v=>2*kernel(3,v*v)*qNFW(3/(1-v*v)),m,x(3,25),nodes);if(rest>ceiling)L=m;else R=m}
 let cutoff=3/(1-((L+R)/2)**2), outerMass=M(25)-M(3), maxMass=M(25)-M(cutoff);
 // Orbit witness: normalized radial density via sin^2 substitution.
 let cols=[];
 for(const A of [4.5,8,25]){
  let p=.000005,r=t=>p+(A-p)*Math.sin(t)**2,theta=v=>Math.asin(Math.sqrt(Math.max(0,Math.min(1,(v-p)/(A-p))))),dens=t=>4*r(t)/(pi*(A+p));
  // Box fraction by independent radial quadrature over geometric breaks, including below a.
  let ts=[0,...cuts.slice(1).filter(v=>v<A).map(theta),theta(Math.min(A,corner))].sort((x,y)=>x-y),bulge=0;
  for(let j=1;j<ts.length;j++)bulge+=integral(t=>dens(t)*H(r(t),nodes),ts[j-1],ts[j],nodes);
  let col=[];
  for(let [l,h] of [[3,4.5],[4.5,8],[8,25]]){
   let lo=theta(l),hi=theta(Math.min(A,h));
   if(A<=l){col.push(0);continue}
   let J=integral(v=>{let t=l===3?lo+(hi-lo)*v*v:lo+(hi-lo)*v,Jac=(hi-lo)*(l===3?2*v:1),rr=r(t),z=1-3/rr;return Jac*dens(t)*3/(rr*rr)*kernel(3,z)/Math.sqrt(z)},0,1,nodes);
   col.push(J/bulge);
  }cols.push(col);
 }
 const weights=[[0,1.05,2.55],[1.05,0,2.55],[1.05,2.25,0],[.5,1.05,2.55]],thresholds=[2.25,.91,.73,3.7];
 let cases=weights.map((w,i)=>{let v=[0,1,2].map(j=>sum(w.map((x,k)=>x*cols[k][j]))).concat(sum(w));
 let fits=v.map((x,j)=>j===3?x<=thresholds[j]:x>=thresholds[j]);assert(fits.every((x,j)=>x===(j!==i)),"omission witness");return {omitted:i+1,weights:w,readings:v}});
 return {n,bands,total,direct,scaled94:.94*total,b5,power,uniformFraction:ceiling/total,cutoff,outerMass,relaxedMaxReturningMass:maxMass,relaxedFraction:maxMass/outerMass,cols,cases};
}
// Test the kernel identity and orbital inequality across 540 synthetic orbits for three potentials.
// p,A fix L by equal turning energies; set U(A)=E. For stability remove outer square root with r=b/(1-Z sin² θ).
let checks=0,maxIdentity=0,minRatio=Infinity,minMargin=Infinity;
const nodes=gl(128);
for(let type=0;type<3;type++)for(let p of [.000005,.00001,.1,.5,.9])for(let A of [3.01,4.5,8,25,40,80])for(let f of [.04,.2,.4,.6,.8,.95]){
 let t=p+(3-p)*f,b=3,d=Math.min(A,25),z=r=>1-b/r,Z=z(d),D=b/t-1;
 let phi=r=>type===0?-1/r:type===1?r*r/2:Math.log(r),L2=2*(phi(A)-phi(p))/(1/(p*p)-1/(A*A)),U=r=>phi(r)+L2/(2*r*r),E=U(A);
 let q=r=>1/Math.sqrt(Math.max(1e-300,E-U(r)));
 let identity=integral(th=>2*Math.sqrt(D)/(pi*(D+Z*Math.sin(th)**2)),0,pi/2,nodes),expected=1/Math.sqrt(Z+D);
 maxIdentity=Math.max(maxIdentity,Math.abs(identity-expected));
 let rhs=integral(th=>{let y=Z*Math.sin(th)**2,rr=b/(1-y);return 2*Math.sqrt(D)*Math.sqrt(Z)*Math.cos(th)/(pi*(D+y))*q(rr)},0,pi/2,nodes);
 let ratio=q(t)/rhs;assert(ratio>=1-2e-8,"orbital bound");minRatio=Math.min(minRatio,ratio);minMargin=Math.min(minMargin,q(t)-rhs);checks++;
}
const passes=[64,128,256].map(make),r=passes.at(-1),r0=passes.at(-2);
const round=x=>typeof x==="number"?Number(x.toFixed(8)):Array.isArray(x)?x.map(round):x&&typeof x==="object"?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,round(v)])):x;
assert(r.bands[0]>2.25&&r.bands[1]>.91&&r.bands[2]>.73&&r.total>3.7&&r.scaled94<3.7,"profile comparison");
assert(Math.abs(r.total-r0.total)<.0001,"quadrature convergence");
console.log(JSON.stringify(round({run:407,inputs:{a,b:3,c,box,ceiling,normalization:.00854,scaleRadius:19.6},synthetic:{checks,maxIdentity,minRatio,minMargin},passes,convergence:{totalChange:Math.abs(r.total-r0.total),bandMaxChange:Math.max(...r.bands.map((x,i)=>Math.abs(x-r0.bands[i]))),largestColumnChange:Math.max(...r.cols.flatMap((x,i)=>x.map((v,j)=>Math.abs(v-r0.cols[i][j]))))},scope:"Conditional spherical steady phase-mixed returning orbits; published model parameters, not a refit of observations or a dark-matter origin claim; radial allocation is a relaxation."}),null,2));
