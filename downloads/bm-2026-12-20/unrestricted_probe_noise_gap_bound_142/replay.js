"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const R=(n,d=1n)=>{const g=gcd(n,d);return[n/g,d/g];};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const val=a=>Number(a[0])/Number(a[1]);
const p=[[R(1n)],[R(0n),R(1n)]];
for(let l=1;l<12;l++){
 const z=Array.from({length:l+2},()=>R(0n));
 p[l].forEach((a,i)=>z[i+1]=add(z[i+1],mul(a,R(BigInt(2*l+1),BigInt(l+1)))));
 p[l-1].forEach((a,i)=>z[i]=add(z[i],mul(a,R(BigInt(-l),BigInt(l+1)))));
 p.push(z);
}
const U=Array.from({length:7},(_,e)=>[0,2,4,6].reduce((s,l)=>p[l][e]?add(s,mul(R(BigInt(2*l+1)),p[l][e])):s,R(0n)));
const V=p[6].map(a=>mul(a,R(13n)));
function expansion(poly,l){
 let s=R(0n);
 poly.forEach((a,i)=>poly.forEach((b,j)=>p[l].forEach((c,k)=>{
   if((i+j+k)%2===0)s=add(s,mul(mul(a,b),mul(c,R(BigInt(2*l+1),BigInt(i+j+k+1)))));
 })));
 return s;
}
const levels=[2,4,6,8,10,12].map(l=>{
 const a=expansion(V,l),b=expansion(U,l);if(a[0]<=0n||b[0]<=0n)throw Error("nonpositive");
 return {l,a,b,ratio:div(a,b)};
});
const least=levels.reduce((a,b)=>cmp(a.ratio,b.ratio)<0n?a:b);
const rows=[13,14,16,20,24,27].map(N=>{
 const energy=mul(least.ratio,R(BigInt(784-28*N),BigInt(N)));
 return {N,energy:energy.map(String),leastGainSquaredUpper:1-Math.sqrt(val(energy)/156)};
});
function leg(n,x){
 let a=1,b=x;if(!n)return a;
 for(let l=1;l<n;l++)[a,b]=[b,((2*l+1)*x*b-l*a)/(l+1)];
 return b;
}
let tests=0,seed=19,maxIdentity=0;
const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32);
for(const {N} of rows)for(let test=0;test<31;test++){
 const samples=Array.from({length:N},()=>{
  const z=2*rand()-1,t=2*Math.PI*rand(),r=Math.sqrt(1-z*z);
  return {x:[r*Math.cos(t),r*Math.sin(t),z],w:0.1+rand()};
 });
 const W=samples.reduce((z,x)=>z+x.w,0);
 let a=0,b=0,Ea=0,Eb=0;
 for(const u of samples)for(const v of samples){
  const d=u.x.reduce((s,x,i)=>s+x*v.x[i],0),w=u.w*v.w/(W*W);
  a+=w*(13*leg(6,d))**2;
  b+=w*([0,2,4,6].reduce((s,l)=>s+(2*l+1)*leg(l,d),0))**2;
  for(const {l,a,b} of levels){const z=w*leg(l,d);Ea+=z*val(a);Eb+=z*val(b);}
 }
 a-=13;b-=28;
 maxIdentity=Math.max(maxIdentity,Math.abs(a-Ea),Math.abs(b-Eb));
 if(a+1e-10<val(least.ratio)*b||b+1e-10<784/N-28||maxIdentity>1e-9)throw Error("energy");
 tests++;
}
console.log(JSON.stringify({ratios:levels.map(x=>({l:x.l,ratio:x.ratio.map(String)})),leastLevel:least.l,rows,tests,identityTolerance:1e-9,passed:maxIdentity<1e-9}));
