"use strict";
const sq=x=>x*x, root=Math.sqrt, round=x=>Number(x.toFixed(9));
const potentials=[
 {name:"point",psi:r=>1/r},
 {name:"Plummer_c0.25",psi:r=>Math.pow(1+.25*.25,1.5)/root(r*r+.25*.25)},
 {name:"Plummer_c1",psi:r=>Math.pow(2,1.5)/root(r*r+1)},
 {name:"half_point_half_Plummer_c1",psi:r=>.5/r+.5*Math.pow(2,1.5)/root(r*r+1)},
 {name:"point_plus_exterior_shell",psi:r=>1/r+1.5/Math.max(r,2)}
];
function check(ok,msg){if(!ok)throw Error(msg)}
let velocity=0,density=0,sharp=0,mixtures=0,convexChecks=0,maxRelSharp=0;
let state=4162026;const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state+.5)/4294967296};
function limits(psi,a){const P=psi(1),pa=psi(a);return {P,u0:root(2*P),umin:root(2*P-2*a*a*pa)}}
function opt(psi,r,u){const P=psi(1),L2=Math.max(0,2*P-u*u);return u*u+2*(psi(r)-P)-L2*(1/(r*r)-1)}
function h(psi,r,u){return u/root(opt(psi,r,u))}
for(const {psi} of potentials)for(const a of [.005,.03,.1,.3]){
 const {P,u0,umin}=limits(psi,a);
 for(let i=0;i<120;i++){
  const E=(i%8===0)?0:rand()*5*P,L2=2*a*a*(E+psi(a))*rand()*.999999;
  const q=2*(E+P)-L2,u=root(q);check(u>=umin-1e-12,"flux floor");
  for(let j=1;j<40;j++){
   const r=a+(1-a)*j/40,V=2*(E+psi(r))-L2/(r*r);
   check(V>0&&V/q<=psi(r)/P+1e-10&&V/q<=1/r+1e-10,"velocity bound");velocity++;
   const best=opt(psi,r,u);check(V<=best+1e-9*Math.max(1,best),"fixed-speed optimum");density++;
   const Lstar=Math.max(0,2*P-q),Estar=(q+Lstar)/2-P;
   const actual=2*(Estar+psi(r))-Lstar/(r*r);
   check(Estar>=-1e-10&&Lstar<=2*a*a*(Estar+psi(a))+1e-9,"optimum crossing");
   const er=Math.abs(actual-best)/Math.max(1,Math.abs(best));maxRelSharp=Math.max(er,maxRelSharp);check(er<1e-9,"sharp reconstruction");sharp++;
  }
 }
 for(let i=0;i<400;i++){
  const r=a+(1-a)*(.01+.98*rand()),x=umin+(u0-umin)*(.001+.998*rand()),y=umin+(u0-umin)*(.001+.998*rand()),p=rand();
  check(p*h(psi,r,x)+(1-p)*h(psi,r,y)>=h(psi,r,p*x+(1-p)*y)-1e-9,"convex");convexChecks++;
  const es=[0,rand()*P,rand()*2*P],ls=es.map(E=>2*a*a*(E+psi(a))*rand()*.999);
  const us=es.map((E,i)=>root(2*(E+P)-ls[i])),weights=[rand(),rand(),rand()],W=weights.reduce((s,t)=>s+t),w=weights.map(t=>t/W);
  const mean=w.reduce((s,t,i)=>s+t*us[i],0);
  const direct=w.reduce((s,t,i)=>s+t*us[i]/root(2*(es[i]+psi(r))-ls[i]/sq(r)),0);
  check(direct>=h(psi,r,Math.min(mean,u0))-1e-9,"mixture Jensen");mixtures++;
 }
}
function gl(n){
 let out=[];for(let k=1;k<=n;k++){
  let z=Math.cos(Math.PI*(k-.25)/(n+.5)),p=0,dp=0;
  for(let iter=0;iter<30;iter++){
   let q=1;p=z;for(let j=2;j<=n;j++){const t=((2*j-1)*z*p-(j-1)*q)/j;q=p;p=t;}
   dp=n*(z*p-q)/(z*z-1);
   const next=z-p/dp;if(Math.abs(next-z)<2e-15){z=next;break}z=next;
  }
  out.push([(1+z)/2,1/((1-z*z)*dp*dp)]);
 }return out;
}
function integrate(f,a,b,N){if(!(b>a))return 0;return (b-a)*N.reduce((s,[x,w])=>s+w*f(a+(b-a)*x),0)}
const A=.01/8200,box=[2200/8200,1400/8200,1200/8200],scale=.0101*Math.pow(8200,3)/1e9;
function radial(psi,hi,a,u,N){
 if(hi<=a)return 0;
 const {u0}=limits(psi,a);
 // r=s^2 for regularity near tiny a, then s=sqrt(a)+t^2 for near-turning behavior.
 const lo=root(a),up=root(root(hi)-lo);
 return integrate(t=>{const s=lo+t*t,r=s*s;return h(psi,r,u)*4*s*t},0,up,N);
}
function boxInt(psi,a,u,N,analyticPoint=false){
 let sum=0;
 for(let i=0;i<3;i++){
  const b=box[i],U=box[(i+1)%3]/b,V=box[(i+2)%3]/b;
  for(const [x,w] of N)for(const [y,v] of N){
   const s=1+sq(U*x)+sq(V*y),hi=b*root(s);
   const I=analyticPoint?(2/3)*(Math.pow(hi,1.5)-Math.pow(a,1.5)):radial(psi,hi,a,u,N);
   sum+=w*v*U*V*I/Math.pow(s,1.5);
  }
 }
 return 8*scale*sum;
}
// Independent Simpson quadrature of the closed point-mass radial primitive.
function pointSimpson(n){
 let sum=0;
 for(let i=0;i<3;i++){
  const b=box[i],U=box[(i+1)%3]/b,V=box[(i+2)%3]/b;
  let val=0;
  for(let k=0;k<=n;k++)for(let l=0;l<=n;l++){
   const x=U*k/n,y=V*l/n,s=1+x*x+y*y,hi=b*root(s);
   const wx=(k===0||k===n)?1:k%2?4:2,wy=(l===0||l===n)?1:l%2?4:2;
   val+=wx*wy*(2/3)*(Math.pow(hi,1.5)-Math.pow(A,1.5))/Math.pow(s,1.5);
  }
  sum+=val*U*V/(9*n*n);
 }
 return 8*scale*sum;
}
const N24=gl(24),N48=gl(48),N80=gl(80);let rows=[],maxBoxDelta=0;
for(const {name,psi} of potentials){
 const {u0,umin}=limits(psi,A),m24=boxInt(psi,A,u0,N24),m48=boxInt(psi,A,u0,N48),m80=boxInt(psi,A,u0,N80);
 const d=Math.max(Math.abs(m48-m80),Math.abs(m24-m48));maxBoxDelta=Math.max(maxBoxDelta,d);
 check(Math.abs(m48-m80)<2e-6,"box convergence");
 const lowestFlux=4*Math.PI*sq(8200)*.0101*umin*232.8*31557600/3.0856775814913673e13;
 const minMassFlux=lowestFlux*u0/umin;
 rows.push({name,minBoxBillion:round(m80),nominalAllowedFraction:round(3.2/m80),illustrativeCeilingFraction:round(3.7/m80),uMinOverVc:round(umin),uParabolicOverVc:round(u0),minimumFluxSolarPerYear:round(lowestFlux),minimumMassFluxSolarPerYear:round(minMassFlux),quad24:round(m24),quad48:round(m48)});
}
const pointExact=boxInt(potentials[0].psi,A,root(2),N80,true),pointSim=pointSimpson(256);
check(Math.abs(pointSim-pointExact)<1e-7,"independent box integral");
const capRows=[];
for(const {name,psi} of potentials.slice(0,4)){
 const a=.1,{u0,umin}=limits(psi,a);
 for(const p of [.01,.25,.5,.75,1]){
  const cap=umin+(u0-umin)*p,r=.2;
  capRows.push({name,a,r,p,meanCap:round(cap),bestDensityOverLocal:round(h(psi,r,cap)/(r*r)),freeMinimum:round(h(psi,r,u0)/(r*r))});
 }
}
const out={seed:4162026,velocityChecks:velocity,fixedSpeedDominanceChecks:density,sharpReconstructionChecks:sharp,maxRelativeSharpError:Number(maxRelSharp.toPrecision(5)),convexChecks,mixtureChecks:mixtures,boxInputs:{R_pc:8200,a_pc:.01,rhoLocal:.0101,halfSides_pc:[2200,1400,1200],vc_km_s:232.8},modelRows:rows,pointIndependent:{analyticRadialGauss:round(pointExact),simpson256:round(pointSim)},maxQuadChange:Number(maxBoxDelta.toPrecision(5)),portailDensityPointMassBillion:round(pointExact*.0132/.0101),capExamples:capRows};
console.log(JSON.stringify(out,null,2));
