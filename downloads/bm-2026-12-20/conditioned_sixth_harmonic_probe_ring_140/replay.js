"use strict";
const factorial=n=>n<2?1n:BigInt(n)*factorial(n-1);
const fall=(e,m)=>factorial(e)/factorial(e-m);
const terms=[[6,231n],[4,-315n],[2,105n],[0,-5n]];
const mult=(a,b)=>{
 const z=Array(a.length+b.length-1).fill(0n);
 a.forEach((x,i)=>b.forEach((y,j)=>z[i+j]+=x*y));
 return z;
};
const P=Array.from({length:7},(_,m)=>{
 const parity=(6-m)%2,a=Array(1+Math.floor((6-m)/2)).fill(0n);
 for(const [e,c] of terms)if(e>=m)a[(e-m-parity)/2]=c*fall(e,m);
 let b=mult(a,a);if(parity)b.unshift(0n);
 for(let i=0;i<m;i++)b=mult(b,[1n,-1n]);
 return {p:b.map(v=>v*13n*factorial(6-m)),d:256n*factorial(6+m)};
});
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0];
function box(o,lo,hi,q){
 let a=0n,b=0n,den=1n;
 for(const c of [...o.p].reverse()){
   const v=[a*lo,a*hi,b*lo,b*hi];den*=q;
   a=v.reduce((x,y)=>x<y?x:y)+c*den;b=v.reduce((x,y)=>x>y?x:y)+c*den;
 }
 return [[a,den*o.d],[b,den*o.d]];
}
function smallest(xs){return xs.reduce((a,b)=>cmp(a,b)<=0?a:b);}
function at(i,q){return smallest(P.map(o=>box(o,i,i,q)[0]));}
const q=10000n;let best=[0n,1n],where=0n,upper=[0n,1n];
for(let i=0n;i<=q;i++){
 const t=at(i,q);if(cmp(t,best)>0){best=t;where=i;}
 if(i<q){
   const u=smallest(P.map(o=>box(o,i,i+1n,q)[1]));
   if(cmp(u,upper)>0)upper=u;
 }
}
const value=a=>Number(a[0])/Number(a[1]);
const from=at(1n,4n),old=value(from),lower=value(best),up=value(upper);
if(cmp(best,from)<=0||cmp(upper,best)<0||up-lower>0.012)throw Error("bound");
const samples=[...new Set([0,2500,Number(where),5000,10000])].map(i=>({heightSquared:i/10000,minGainSquared:value(at(BigInt(i),q)),modeGainSquared:P.map(o=>value(box(o,BigInt(i),BigInt(i),q)[0]))}));
console.log(JSON.stringify({gridPoints:10001,intervals:10000,bestHeightSquared:Number(where)/10000,bestHeight:Math.sqrt(Number(where)/10000),oldMinGainSquared:old,lower,upper:up,oldAmplification:1/Math.sqrt(old),candidateAmplification:1/Math.sqrt(lower),samples}));
