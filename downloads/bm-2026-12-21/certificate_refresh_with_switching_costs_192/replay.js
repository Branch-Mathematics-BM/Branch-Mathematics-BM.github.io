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

function refresh(w,add,rem,old,locked,denied,I){
 const n=w.length,r=[],must=[],available=[],M=Array(n+1).fill(0),A=Array(n+1).fill(0);
 let base=0;
 for(let p=0;p<n;p++){
  assert(!locked[p]||old[p]);
  if(locked[p]&&denied[p])return null;
  if(old[p])base+=rem[p];
  r[p]=w[p]+(old[p]?-rem[p]:add[p]);
  if(!denied[p]&&(locked[p]||r[p]<0)){must.push(p);base+=r[p];M[p+1]++;}
  else if(!denied[p]){available.push(p);A[p+1]++;}
  M[p+1]+=M[p];A[p+1]+=A[p];
 }
 const residual=[];
 for(const [l,h] of I)if(M[h+1]===M[l]){
  if(A[h+1]===A[l])return null;
  residual.push([A[l],A[h+1]-1]);
 }
 const ans=solve(available.map(p=>r[p]),residual);
 const s=new Set(must.concat(ans.points.map(j=>available[j]))),points=[],present=Array(n+1).fill(0);
 for(let p=0;p<n;p++){if(s.has(p))points.push(p);present[p+1]=present[p]+Number(s.has(p));}
 assert(I.every(([l,h])=>present[h+1]>present[l]));
 assert(locked.every((x,p)=>!x||s.has(p))&&denied.every((x,p)=>!x||!s.has(p)));
 const direct=w.reduce((z,v,p)=>z+(s.has(p)?v+(old[p]?0:add[p]):old[p]?rem[p]:0),0);
 assert(direct===base+ans.cost);
 return {value:direct,points,must,residual:residual.length};
}
function brute(w,add,rem,old,locked,denied,I){
 const n=w.length,mask=xs=>xs.reduce((m,x,p)=>m+(x?1<<p:0),0);
 const X=mask(locked),Y=mask(denied),masks=I.map(([l,r])=>((1<<(r-l+1))-1)<<l);
 let best=Infinity;
 for(let s=0;s<(1<<n);s++){
  if((s&X)!==X||(s&Y)!==0||masks.some(m=>!(m&s)))continue;
  let z=0;for(let p=0;p<n;p++)z+=(s&(1<<p))?w[p]+(old[p]?0:add[p]):old[p]?rem[p]:0;
  best=Math.min(best,z);
 }
 return best===Infinity?null:best;
}
let seed=554639879;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>13);
const summary={cases:24000,feasible:0,infeasible:0,forcedOptional:0};
for(let i=0;i<summary.cases;i++){
 const n=1+random()%11;
 const w=Array.from({length:n},()=>random()%12),add=w.map(()=>random()%12),rem=w.map(()=>random()%12);
 const old=w.map(()=>random()%2===0), locked=old.map(b=>b&&random()%5===0),denied=w.map(()=>random()%9===0);
 const I=Array.from({length:random()%15},()=>{const a=random()%n,b=random()%n;return [Math.min(a,b),Math.max(a,b)];});
 const r=refresh(w,add,rem,old,locked,denied,I),answer=brute(w,add,rem,old,locked,denied,I);
 assert((r?r.value:null)===answer);
 if(r){summary.feasible++;summary.forcedOptional+=Number(r.must.some(p=>!locked[p]));}else summary.infeasible++;
}
const witnessArgs=[[2,4,5],[0,0,0],[3,0,0],[true,false,true],[false,false,false],[false,false,false],[[1,2]]];
const witness=refresh(...witnessArgs);
assert(witness.value===6&&witness.points.join()==="0,1");
console.log(JSON.stringify({summary,witnessArgs,witness},null,2));
