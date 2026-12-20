"use strict";
const N=4096n,S=10n**17n;
const f=(a,b=1n)=>[a,b], cmp=(x,y)=>x[0]*y[1]-y[0]*x[1];
const less=(x,y)=>cmp(x,y)<=0n?x:y, more=(x,y)=>cmp(x,y)>=0n?x:y;
const sub=(x,y)=>f(x[0]*y[1]-y[0]*x[1],x[1]*y[1]);
const div=(x,y)=>f(x[0]*y[1],x[1]*y[0]);
const val=x=>Number(x[0])/Number(x[1]);
function model(a,b,quad){
 const c=Number(a)/Number(b),K=1/Math.sqrt(1-c);
 const C=i=>quad?f(a*(5n*i*i*N*N-3n*i**4n),2n*b*N**4n):f(a*i*i,b*N*N);
 let low=0,high=0,mid=0,JL=0n,JU=0n,Jmid=0;
 for(let j=N;j>0n;j--){
  const i=j-1n,X=C(i),Y=C(j),L=less(X,Y);
  const U=quad&&6n*i*i<=5n*N*N&&5n*N*N<=6n*j*j?f(25n*a,24n*b):more(X,Y);
  const nlo=quad?f(a*i*(5n*N*N-3n*j*j),2n*b*N**3n):f(a*i,b*N);
  const nhi=quad?f(a*j*(5n*N*N-3n*i*i),2n*b*N**3n):f(a*j,b*N);
  const l=div(nlo,sub(f(1n),L)),u=div(nhi,sub(f(1n),U));
  low+=K*Math.exp(Number(JL)/Number(S)/2)/Math.sqrt(1-val(L))/Number(N);
  JL+=S*l[0]/(N*l[1]);JU+=(S*u[0]+N*u[1]-1n)/(N*u[1]);
  high+=K*Math.exp(Number(JU)/Number(S)/2)/Math.sqrt(1-val(U))/Number(N);
  const x=(Number(i)+.5)/Number(N),cc=c*(quad?(5*x*x-3*x**4)/2:x*x), delta=cc/(x*(1-cc))/Number(N);
  mid+=K*Math.exp((Jmid+delta/2)/2)/Math.sqrt(1-cc)/Number(N);Jmid+=delta;
 }
 if(!(low<=mid&&mid<=high))throw Error("midpoint");
 return {estimate:Number(mid.toFixed(9)),displayBracket:[Math.floor((low-1e-10)*1e8)/1e8,Math.ceil((high+1e-10)*1e8)/1e8]};
}
const rows=[[1n,5n],[2n,5n],[3n,5n],[16n,25n]].map(([a,b])=>{
 const uniform=model(a,b,false),quadratic=model(a,b,true);
 if(!(uniform.displayBracket[1]<quadratic.displayBracket[0]))throw Error("separation");
 return {compactness:[String(a),String(b)],uniform,quadratic};
});
const weak={uniform:model(1n,100000n,false).estimate,quadratic:model(1n,100000n,true).estimate};
if(Math.abs((weak.uniform-1)*1e5-5/6)>1e-4||Math.abs((weak.quadratic-1)*1e5-31/30)>1e-4)throw Error("weak field");
console.log(JSON.stringify({panelsPerModel:Number(N),rows,weak,firstOrderSlopes:[["5","6"],["31","30"]]}));
