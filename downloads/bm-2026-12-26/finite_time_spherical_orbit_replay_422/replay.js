"use strict";
const R=1,central=.75,left=.75,right=1.5,span=right-left;
const fmt=x=>Number(x.toPrecision(10)),assert=(x,m)=>{if(!x)throw Error(m)};
function mixture(model,x){
 if(model==="A")return [[.5,1]];
 if(model==="B")return [[1/x-.5,1]];
 const a=.5/x,z=x-1,w=.5+(model==="C"?1:-1)*32*z**3/(1+4096*z**6);
 return [[a-.25,w/2],[a,1-w],[a+.25,w/2]];
}
function setup(model,n){
 let count=mixture(model,1).length*2,nn=n+1,h=span/n;
 let X=new Float64Array(count*nn),V=new Float64Array(X.length),L=new Float64Array(X.length),W=new Float64Array(X.length);
 for(let s=0;s<count;s++)for(let i=0;i<=n;i++){
  let j=s*nn+i,x=left+h*i,k=s>>1,p=mixture(model,x)[k][0];
  X[j]=x;V[j]=(s%2?1:-1)*Math.sqrt(p);L[j]=x*x*(1-p);
  if(i){let f=y=>mixture(model,y)[k][1]/2;W[j]=W[j-1]+h*(f(x-h)+4*f(x-h/2)+f(x))/6}
 }
 return {count,nn,n,X,V,L,W};
}
let checks={forceNodes:0,oracleNodes:0,positiveIntervals:0,fieldComparisons:0,initialMassNodes:0};
function oneMass(x,X,W,base,nn){
 if(x<=X[base])return 0;let u=base+nn-1;if(x>=X[u])return W[u];
 let l=base;while(u-l>1){let m=(l+u)>>1;if(X[m]<=x)l=m;else u=m}
 return W[l]+(W[u]-W[l])*(x-X[l])/(X[u]-X[l]);
}
function massAt(x,X,P){let z=central;for(let s=0;s<P.count;s++)z+=oneMass(x,X,P.W,s*P.nn,P.nn);return z}
function sweep(X,P,output,energy=false){
 const {count,nn,W}=P,idx=new Int32Array(count),sl=new Float64Array(count);let total=central,slope=0,prev=0,pot=0,minDx=Infinity;
 for(let it=0;it<X.length;it++){
  let s=-1,x=Infinity,j=-1;
  for(let a=0;a<count;a++)if(idx[a]<nn){let q=a*nn+idx[a];if(X[q]<x){x=X[q];s=a;j=q}}
  assert(x>0&&x>=prev,"ordered positive radii");
  if(prev&&x>prev&&energy){let d=x-prev;pot-=slope*((total-slope*prev)*Math.log1p(d/prev)+slope*d)}
  total+=slope*(x-prev);prev=x;output[j]=total;
  let ns=0;
  if(idx[s]+1<nn){let dx=X[j+1]-x;assert(dx>0,"stream map folded");minDx=Math.min(dx,minDx);ns=(W[j+1]-W[j])/dx;checks.positiveIntervals++}
  slope+=ns-sl[s];sl[s]=ns;idx[s]++;checks.forceNodes++;
 }
 assert(Math.abs(total-1.5)<3e-11,"mass conservation");
 return {pot,minDx};
}
function binaryForce(X,P,out){for(let j=0;j<X.length;j++){out[j]=massAt(X[j],X,P);checks.oracleNodes++;if(j%P.nn!==P.nn-1)assert(X[j+1]>X[j],"binary stream folded")}}
function simulate(model,n,steps,method="sweep",integrator="rk4"){
 const P=setup(model,n),{X,V,L,W,nn,count}=P,len=X.length,dt=.1/steps;
 const tmpX=new Float64Array(len),tmpV=new Float64Array(len),M=new Float64Array(len);
 const kx=Array.from({length:4},()=>new Float64Array(len)),kv=kx.map(()=>new Float64Array(len));
 function F(x,v,i){
   if(method==="sweep")sweep(x,P,M);else binaryForce(x,P,M);
   for(let j=0;j<len;j++){kx[i][j]=v[j];kv[i][j]=L[j]/x[j]**3-M[j]/x[j]**2}
 }
 function inter(i,frac){for(let j=0;j<len;j++){tmpX[j]=X[j]+frac*dt*kx[i][j];tmpV[j]=V[j]+frac*dt*kv[i][j]}}
 function report(t){
  const q=sweep(X,P,M,true);
  for(let j=0;j<len;j+=Math.max(1,Math.floor(len/137))){let v=massAt(X[j],X,P);assert(Math.abs(M[j]-v)<5e-11,"independent cumulative mass");checks.fieldComparisons++}
  let kinetic=0;
  for(let s=0;s<count;s++)for(let i=1;i<nn;i++){let j=s*nn+i,f=k=>(V[k]**2+L[k]/X[k]**2)/2;kinetic+=(W[j]-W[j-1])*(f(j)+f(j-1))/2}
  return {t,g:massAt(1,X,P),energy:kinetic+q.pot,minDxRatio:q.minDx/(span/n),mass:W.filter((_,j)=>j%nn===nn-1).reduce((a,b)=>a+b,central)};
 }
 const initial=report(0);
 for(let j=0;j<len;j++){assert(Math.abs(M[j]-X[j])<1e-10,"initial enclosed mass");checks.initialMassNodes++}
 const readings=[];
 for(let k=1;k<=steps;k++){
  F(X,V,0);inter(0,.5);F(tmpX,tmpV,1);
  if(integrator==="rk4"){inter(1,.5);F(tmpX,tmpV,2);inter(2,1);F(tmpX,tmpV,3)}
  for(let j=0;j<len;j++){
   if(integrator==="rk4"){X[j]+=dt*(kx[0][j]+2*kx[1][j]+2*kx[2][j]+kx[3][j])/6;V[j]+=dt*(kv[0][j]+2*kv[1][j]+2*kv[2][j]+kv[3][j])/6}
   else{X[j]+=dt*kx[1][j];V[j]+=dt*kv[1][j]}
  }
  if(k===steps/4||k===steps/2||k===steps){const p=report(.1*k/steps);readings.push({t:p.t,pct:(p.g-1)*100,energyDrift:p.energy-initial.energy,minDxRatio:p.minDxRatio,totalMass:p.mass})}
 }
 return {model,n,steps,method,integrator,readings};
}
let rows=[],cross=[];
for(let model of ["A","B","C","D"]){
 for(const [n,k] of [[128,40],[256,80],[512,80],[1024,160],[2048,160],[4096,320]])rows.push(simulate(model,n,k));
 const a=simulate(model,256,80,"binary"),b=rows.find(v=>v.model===model&&v.n===256);
 let max=0;for(let i=0;i<3;i++){max=Math.max(max,Math.abs(a.readings[i].pct-b.readings[i].pct));assert(Math.abs(a.readings[i].pct-b.readings[i].pct)<1e-9,"force method match")}
 const c=simulate(model,512,160,"sweep","midpoint"),d=simulate(model,512,160,"sweep","rk4");
 const maxTime=Math.max(...c.readings.map((x,i)=>Math.abs(x.pct-d.readings[i].pct)));
 cross.push({model,binaryVSSweepPctPoint:max,midpointVSRK4PctPoint:maxTime,midpoint:c.readings,rk4:d.readings});
}
const leading={A:.25,B:-.25,C:199/256,D:-57/256},powers={A:2,B:2,C:4,D:4},earlier={A:.250716,B:-.245083,C:.007699,D:-.002177};
let summary=[];
for(let model of ["A","B","C","D"]){
 const hi=rows.find(r=>r.model===model&&r.n===4096),prev=rows.find(r=>r.model===model&&r.n===2048),tc=leading[model];
 const rr=hi.readings.map((x,i)=>({t:x.t,pct:x.pct,leadingPct:100*tc*x.t**powers[model],effectiveCoefficient:x.pct/100/x.t**powers[model],lastRefinementPctPoint:Math.abs(x.pct-prev.readings[i].pct)}));
 summary.push({model,earlierPct:earlier[model],differenceFromEarlierPctPoint:hi.readings[2].pct-earlier[model],readings:rr});
}
let pairs=[];
for(const [a,b] of [["A","B"],["C","D"]]){
 let xx=summary.find(x=>x.model===a),yy=summary.find(x=>x.model===b);
 pairs.push({a,b,comparisons:xx.readings.map((x,i)=>({t:x.t,separationPctPoint:x.pct-yy.readings[i].pct,minimaxPctPoint:Math.abs(x.pct-yy.readings[i].pct)/2}))});
}
const rounded=JSON.parse(JSON.stringify({run:422,contract:{central,left,right,R,totalTime:.1},checks,rows,cross,summary,pairs},(_,v)=>typeof v==="number"?fmt(v):v));
console.log(JSON.stringify(rounded));
