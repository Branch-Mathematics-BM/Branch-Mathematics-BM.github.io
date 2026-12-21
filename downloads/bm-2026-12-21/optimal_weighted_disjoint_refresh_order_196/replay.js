"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
function scan(A,B,order){
 let active=A.reduce((x,y)=>x+y,0),peak=active;
 for(const i of order){peak=Math.max(peak,active+B[i]);active+=B[i]-A[i];}
 assert(active===B.reduce((x,y)=>x+y,0));return peak;
}
function solve(A,B){
 const order=A.map((_,i)=>i).sort((i,j)=>{
  const left=B[i]<=A[i],right=B[j]<=A[j];
  return left!==right?(left?-1:1):left?B[i]-B[j]||i-j:A[j]-A[i]||i-j;
 });
 return {order,peak:scan(A,B,order)};
}
function oracle(A,B){
 const n=A.length,M=3**n,P=Array.from({length:n},(_,i)=>3**i),d=Array(M).fill(Infinity);
 const init=A.reduce((x,y)=>x+y,0);
 d[0]=init;
 for(let s=0;s<M;s++){
  if(!Number.isFinite(d[s]))continue;
  let weight=0;
  for(let i=0;i<n;i++){const r=Math.floor(s/P[i])%3;if(r!==2)weight+=A[i];if(r!==0)weight+=B[i];}
  for(let i=0;i<n;i++){
   const z=Math.floor(s/P[i])%3;
   if(z===0)d[s+P[i]]=Math.min(d[s+P[i]],Math.max(d[s],weight+B[i]));
   if(z===1)d[s+P[i]]=Math.min(d[s+P[i]],d[s]);
  }
 }
 return d[M-1];
}
let seed=19291068;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12);
const tally={cases:12000,betterThanInputOrder:0,maxPeakReduction:0};
for(let k=0;k<tally.cases;k++){
 const n=1+random()%7,A=Array.from({length:n},()=>random()%40),B=Array.from({length:n},()=>random()%40);
 const r=solve(A,B),natural=scan(A,B,A.map((_,i)=>i));
 assert(r.peak===oracle(A,B)&&r.peak<=natural);
 assert(r.peak<=Math.max(A.reduce((x,y)=>x+y,0),B.reduce((x,y)=>x+y,0))+Math.max(...B));
 tally.betterThanInputOrder+=Number(r.peak<natural);tally.maxPeakReduction=Math.max(tally.maxPeakReduction,natural-r.peak);
}
const A=[2,11],B=[11,2],witness={A,B,...solve(A,B),natural:scan(A,B,[0,1])};
assert(witness.peak===15&&witness.natural===24);
const n=100000,X=Array.from({length:n},()=>random()%100),Y=Array.from({length:n},()=>random()%100),r=solve(X,Y);
const large={n,initial:X.reduce((a,b)=>a+b,0),final:Y.reduce((a,b)=>a+b,0),peak:r.peak,natural:scan(X,Y,X.map((_,i)=>i))};
console.log(JSON.stringify({tally,witness,large},null,2));
