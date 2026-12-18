"use strict";
let seed=0xad31c290;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function f(X,T){return T.reduce((a,[u,v,w])=>a+w*Math.max(0,v*X[1]-u*X[0]),0);}
function optimum(P,T,K){
 const X=P.slice().sort((a,b)=>a[1]*b[0]-b[1]*a[0]),n=X.length;
 const D=Array.from({length:K+1},()=>Array(n+1).fill(-Infinity));D[0][0]=0;
 const S=Array.from({length:n},()=>Array(n+1).fill(0));
 for(let i=0;i<n;i++){
   let a=0,b=0;
   for(let j=i;j<n;j++){a+=X[j][0];b+=X[j][1];S[i][j+1]=f([a,b],T);}
 }
 for(let k=1;k<=K;k++)for(let j=k;j<=n;j++)for(let i=k-1;i<j;i++)D[k][j]=Math.max(D[k][j],D[k-1][i]+S[i][j]);
 return Math.max(...D.map(v=>v[n]));
}
function brute(P,T,K){
 let max=-Infinity,checks=0;
 const A=Array.from({length:K},()=>[0,0]);
 function rec(i,used){
   if(i===P.length){max=Math.max(max,A.reduce((z,x)=>z+f(x,T),0));checks++;return;}
   for(let j=0;j<Math.min(used+1,K);j++){
      A[j][0]+=P[i][0];A[j][1]+=P[i][1];rec(i+1,Math.max(used,j+1));A[j][0]-=P[i][0];A[j][1]-=P[i][1];
   }
 }
 rec(0,0);return {max,checks};
}
const stats={fixtures:3000,partitions_checked:0,strict_losses_with_tag_budget:0,one_prior_losses_after_change:0};
for(let j=0;j<stats.fixtures;j++){
 const n=3+rng(6),K=1+rng(Math.min(n,4));
 const P=Array.from({length:n},()=>[1,1]);
 for(let i=0;i<3*n;i++){P[rng(n)][0]++;P[rng(n)][1]++;}
 const T=Array.from({length:1+rng(4)},()=>[1+rng(7),1+rng(6),1+rng(4)]);
 const B=brute(P,T,K),A=optimum(P,T,K),full=P.reduce((a,x)=>a+f(x,T),0);
 if(A!==B.max)throw Error("partition");
 stats.partitions_checked+=B.checks;stats.strict_losses_with_tag_budget+=A<full;
 const positive=[0,0],negative=[0,0];
 for(const [a,b] of P){const z=b>=a?positive:negative;z[0]+=a;z[1]+=b;}
 const reduced=f(positive,T)+f(negative,T);
 stats.one_prior_losses_after_change+=reduced<full;
}
const raw=[[2,6],[3,4],[5,0]],tags=[[5,10],[5,0]];
const example=[1,2].map(u=>({threshold:u,raw:raw.reduce((a,x)=>a+f(x,[[u,1,1]]),0),two_tags:tags.reduce((a,x)=>a+f(x,[[u,1,1]]),0)}));
if(example[0].raw!==example[0].two_tags||example[1].raw<=example[1].two_tags)throw Error("prior witness");
console.log(JSON.stringify({stats,example,raw,tags},null,2));
