"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
function solve(w,intervals){
 const n=w.length,B=Array(n).fill(n),I=[];
 for(const [l,r] of intervals){assert(0<=l&&l<=r&&r<n);B[l]=Math.min(B[l],r);}
 let low=n;
 for(let l=n-1;l>=0;l--)if(B[l]<low){low=B[l];I.push([l,low]);}
 I.reverse();
 let m=I.length,cur=m?I[m-1][1]:-1,head=0,tail=0,insert=0,remove=0;
 const dp=Array(m+1).fill(0),Q=[],pick=[];
 for(let i=m-1;i>=0;i--){
  const [l,r]=I[i];
  for(;cur>=l;cur--){
   const cost=w[cur]+dp[i+1];
   while(tail>head&&Q[tail-1][1]>=cost){tail--;remove++;}
   Q[tail++]=[cur,cost,i+1];insert++;
  }
  while(tail>head&&Q[head][0]>r){head++;remove++;}
  assert(tail>head);pick[i]=Q[head];dp[i]=Q[head][1];
 }
 const points=[];for(let i=0;i<m;){const [p,_,j]=pick[i];points.push(p);i=j;}
 assert(points.reduce((s,p)=>s+w[p],0)===dp[0]);
 const cumulative=Array(n+1).fill(0);for(const p of points)cumulative[p+1]++;
 for(let i=1;i<=n;i++)cumulative[i]+=cumulative[i-1];
 assert(intervals.every(([l,r])=>cumulative[r+1]>cumulative[l]));
 return {cost:dp[0],points,remaining:m,insert,remove};
}
function brute(w,I){
 const masks=I.map(([l,r])=>((1<<(r-l+1))-1)<<l),C=Array(1<<w.length).fill(0);
 let best=Infinity;for(let s=0;s<C.length;s++){
  if(s){const b=s&-s;C[s]=C[s^b]+w[Math.log2(b)];}
  if(C[s]<best&&masks.every(m=>m&s))best=C[s];
 }
 return best;
}
function simulate(w,A,B,check){
 const a=solve(w,A),b=solve(w,B),j=solve(w,A.concat(B));
 if(check)assert(j.cost===brute(w,A.concat(B))&&a.cost===brute(w,A)&&b.cost===brute(w,B));
 const glued=[...new Set(a.points.concat(b.points))].reduce((s,p)=>s+w[p],0);
 assert(j.cost<=glued&&j.cost<=a.cost+b.cost);
 return {a,b,j,glued};
}
let seed=893770993;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12);
function draw(n,m){return Array.from({length:m},()=>{const a=random()%n,b=random()%n;return [Math.min(a,b),Math.max(a,b)];});}
const small={cases:16000,jointBetter:0,betterThanGlued:0,maxSaving:0};
for(let i=0;i<small.cases;i++){
 const n=2+random()%10,w=Array.from({length:n},()=>random()%17),A=draw(n,random()%16),B=draw(n,random()%16),r=simulate(w,A,B,true);
 small.jointBetter+=Number(r.j.cost<r.a.cost+r.b.cost);
 small.betterThanGlued+=Number(r.j.cost<r.glued);
 small.maxSaving=Math.max(small.maxSaving,r.glued-r.j.cost);
}
const witness=simulate([2,3,2],[[0,1]],[[1,2]],true);
assert(witness.glued===4&&witness.j.cost===3);
const n=65536,w=Array.from({length:n},()=>random()%1000),A=draw(n,50000),B=draw(n,50000),r=simulate(w,A,B,false);
const brief=({points,...v})=>({...v,nPoints:points.length});
console.log(JSON.stringify({small,witness,large:{n,intervals:A.length+B.length,a:brief(r.a),b:brief(r.b),j:brief(r.j),glued:r.glued}},null,2));
