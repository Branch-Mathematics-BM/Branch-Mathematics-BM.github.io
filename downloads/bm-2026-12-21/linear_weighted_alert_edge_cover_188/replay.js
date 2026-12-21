"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
function linear(W,L,k){
 const m=L.length;if(!m)return {cost:0,chosen:[],push:0,pop:0};
 const dp=Array(m+1).fill(0),pick=[],P=[],V=[],N=[];
 let head=0,tail=0,cursor=L[m-1]+k-1,push=0,pop=0;
 for(let i=m-1;i>=0;i--){
  const R=L[i]+k-1;
  for(;cursor>=L[i];cursor--){
   const z=W[cursor]+dp[i+1];
   while(tail>head&&V[tail-1]>=z){tail--;pop++;}
   P[tail]=cursor;V[tail]=z;N[tail]=i+1;tail++;push++;
  }
  while(head<tail&&P[head]>R){head++;pop++;}
  assert(head<tail);dp[i]=V[head];pick[i]=[P[head],N[head]];
 }
 const chosen=[];for(let i=0;i<m;){const [p,j]=pick[i];chosen.push(p);i=j;}
 let j=0;for(const l of L){while(chosen[j]<l)j++;assert(chosen[j]>=l&&chosen[j]<l+k);}
 assert(chosen.reduce((s,j)=>s+W[j],0)===dp[0]);
 return {cost:dp[0],chosen,push,pop};
}
function scan(W,L,k){
 const dp=Array(L.length+1).fill(0),next=Array(W.length);let j=0,probes=0;
 for(let p=0;p<W.length;p++){while(j<L.length&&L[j]<=p)j++;next[p]=j;}
 for(let i=L.length-1;i>=0;i--){
  let best=Infinity;for(let p=L[i];p<L[i]+k;p++){best=Math.min(best,W[p]+dp[next[p]]);probes++;}dp[i]=best;
 }
 return {cost:dp[0],probes};
}
function brute(W,L,k){
 let best=Infinity;const cs=L.map(l=>((1<<k)-1)<<l),cost=Array(1<<W.length).fill(0);
 for(let h=0;h<cost.length;h++){if(h){const b=h&-h;cost[h]=cost[h^b]+W[Math.log2(b)];}if(cs.every(c=>c&h))best=Math.min(best,cost[h]);}
 return best;
}
let seed=0x5922e064;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function affected(n,k,M){const L=[];let count=0;for(let j=0;j<n;j++){count+=M[j];if(j>=k)count-=M[j-k];if(j>=k-1&&count)L.push(j-k+1);}return L;}
let complete=0,randomCases=0;
for(let n=1;n<=6;n++)for(let m=0;m<(1<<n);m++)for(let k=1;k<=n;k++)for(let z=0;z<(1<<n);z++){
 const M=Array.from({length:n},(_,i)=>(m>>i)&1),W=M.map((_,i)=>1+((z>>i)&1));
 const L=affected(n,k,M),r=linear(W,L,k);
 assert(r.cost===brute(W,L,k)&&r.cost===scan(W,L,k).cost);complete++;
}
for(let i=0;i<5000;i++){
 const n=1+random()%11,k=1+random()%n,W=Array.from({length:n},()=>((random()>>>16)%29)),M=W.map(()=>Number((random()>>>18)%5===0)),L=affected(n,k,M),r=linear(W,L,k);
 assert(r.cost===brute(W,L,k)&&r.cost===scan(W,L,k).cost);randomCases++;
}
const large=[];
for(const [n,k] of [[8192,128],[32768,512],[65536,1024]]){
 const W=Array.from({length:n},()=>((random()>>>16)%999)),M=W.map(()=>Number((random()>>>18)%53===0)),L=affected(n,k,M),r=linear(W,L,k),s=scan(W,L,k);
 assert(r.cost===s.cost);
 large.push({n,k,windows:L.length,cost:r.cost,chosen:r.chosen,push:r.push,pop:r.pop,scanProbes:s.probes});
}
console.log(JSON.stringify({complete,randomCases,large},null,2));
