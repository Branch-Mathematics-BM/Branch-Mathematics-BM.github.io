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

function mask(points){return points.reduce((s,p)=>s+(1<<p),0);}
function brute(w,I,fixed){
 const masks=I.map(([l,r])=>((1<<(r-l+1))-1)<<l),C=Array(1<<w.length).fill(0);
 let best=Infinity;for(let s=0;s<C.length;s++){
  if(s){const b=s&-s;C[s]=C[s^b]+w[Math.log2(b)];}
  if((s&fixed)===fixed&&C[s]<best&&masks.every(m=>m&s))best=C[s];
 }return best;
}
function run(w,batches,check){
 let chosen=[], all=[], cost=0;
 const out=[];
 for(const B of batches){
  all=all.concat(B);
  const residual=B.filter(([l,r])=>!chosen.some(p=>p>=l&&p<=r));
  const add=solve(w,residual),joint=solve(w,all);
  if(check){assert(cost+add.cost===brute(w,all,mask(chosen)));assert(joint.cost===brute(w,all,0));}
  assert(add.points.every(p=>!chosen.includes(p)));
  chosen=chosen.concat(add.points);cost+=add.cost;
  assert(all.every(([l,r])=>chosen.some(p=>l<=p&&p<=r)));
  assert(joint.cost<=cost&&cost<=(out.length+1)*joint.cost);
  out.push({cost,joint:joint.cost,added:add.cost,points:chosen.slice(),jointPoints:joint.points});
 }
 return out;
}
let seed=992751319;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12);
const count={streams:10000,batches:0,strict:0,twoStrict:0};
for(let s=0;s<count.streams;s++){
 const n=2+random()%9,w=Array.from({length:n},()=>random()%21);
 const B=Array.from({length:2+random()%5},()=>Array.from({length:random()%7},()=>{
   const a=random()%n,b=random()%n;return [Math.min(a,b),Math.max(a,b)];
 }));
 const r=run(w,B,true);
 count.batches+=r.length;count.strict+=r.filter(x=>x.cost>x.joint).length;count.twoStrict+=Number(r[1].cost>r[1].joint);
}
const witnesses=[2,5,20,100].map(n=>{
 const w=Array.from({length:n},(_,i)=>100000+i),B=w.map((_,i)=>[[i,n-1]]),r=run(w,B,false);
 const score=r.at(-1);assert(score.cost===w.reduce((s,v)=>s+v,0)&&score.joint===w.at(-1));
 return {n,retained:score.cost,joint:score.joint,additions:r.map(x=>x.added)};
});
console.log(JSON.stringify({count,witnesses},null,2));
